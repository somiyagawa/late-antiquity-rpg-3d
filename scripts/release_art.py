"""Move embedded game illustrations out of the hosted HTML and JavaScript."""
import base64
import hashlib
from release_title import source_bytes
import re


# Only complete literal URLs are rewritten. Dynamic URLs, placeholders and the
# small SVG icons deliberately stay inline. Relative URLs resolve at the game
# document, including a GitHub Pages project subdirectory.
EMBEDDED = re.compile(rb'''(["'])data:image/(webp|png);base64,([A-Za-z0-9+/]+={0,2})\1''')
HOSTED = re.compile(rb'''(["'])\./assets/illustrations/([a-f0-9]{64})\.(webp|png)\1''')
HIDDEN_PROLOGUE_IMG = re.compile(rb'(id="opening(?:Cosmology|Dawn|Mani|Scribe|Journey|Harbor)Image" decoding="async")(?=\s*/?>)')


def illustrations(body, public, restore=False):
    directory = public / 'assets' / 'illustrations'

    def externalize(match):
        quote, ext, encoded = match.groups()
        data = base64.b64decode(encoded, validate=True)
        if base64.b64encode(data) != encoded:
            raise ValueError('Noncanonical embedded image encoding')
        if ext == b'webp' and (data[:4], data[8:12]) != (b'RIFF', b'WEBP'):
            raise ValueError('Invalid embedded WebP')
        if ext == b'png' and not data.startswith(b'\x89PNG\r\n\x1a\n'):
            raise ValueError('Invalid embedded PNG')
        filename = hashlib.sha256(data).hexdigest() + '.' + ext.decode()
        directory.mkdir(parents=True, exist_ok=True)
        path = directory / filename
        if not path.exists():
            path.write_bytes(data)
        return quote + b'./assets/illustrations/' + filename.encode() + quote

    def embed(match):
        quote, expected, ext = match.groups()
        data = source_bytes(directory / (expected + b'.' + ext).decode())
        if hashlib.sha256(data).hexdigest().encode() != expected:
            raise ValueError('Illustration failed its content hash: ' + expected.decode())
        return quote + b'data:image/' + ext + b';base64,' + base64.b64encode(data) + quote

    if restore:
        return HOSTED.sub(embed, body)
    if b'./assets/illustrations/' in body:
        raise ValueError('The standalone already uses the hosted illustration directory')
    if b'data:image/webp;base64,' not in body and b'data:image/png;base64,' not in body:
        return body
    return EMBEDDED.sub(externalize, body)


def html_illustrations(index, public, restore=False):
    # The six hidden source images are shared by the prologue and the starter
    # chooser. Their consumers read .src into a visible image when needed.
    if restore:
        index = index.replace(b' loading="lazy" data-release-illustration', b'')
    else:
        index = HIDDEN_PROLOGUE_IMG.sub(rb'\1 loading="lazy" data-release-illustration', index)
    return illustrations(index, public, restore)
