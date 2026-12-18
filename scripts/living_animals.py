"""Add animal anatomy and gait to the field engine, keeping the release reversible."""
from pathlib import Path


def animals(name, body, restore=False):
    if name != 'mihr3d-engine.js':
        return body
    code = Path(__file__).with_suffix('.js').read_text()
    start = 'function mhAnimalParts(kind, o = {}) {'
    pose = '  const breath = (a.asleep ? .012 : .004)'
    edits = [
        (start, code+'\n'+start),
        ('const A = MH_ANIMALS[kind], C = h => Ee(h), cv =', "const A = kind==='donkey'?mhBurro:MH_ANIMALS[kind], C = h => Ee(h), cv ="),
        ('if (A.panniers) for (const s of [-1, 1]) {', "if(kind==='donkey')mhBurroTack(S,!!o.draught,o.variant||0);\n    else if (A.panniers) for (const s of [-1, 1]) {"),
        ('if (e) S.loft(\'y\', [[e[1],', "if (e && kind!=='donkey') S.loft('y', [[e[1],"),
        ("mesh.cylinder(s * H[k][2] * .86,", "if(kind==='hen')mesh.cylinder(s * H[k][2] * .86,"),
        ('if (!A.small) mesh.cylinder(s * H[H.length - 1][2] * .6,', "if (!A.small && kind!=='donkey' && kind!=='camel') mesh.cylinder(s * H[H.length - 1][2] * .6,"),
        ('  return parts;\n}\n// The pose of an animal', '''  mhFurDetails(parts,kind,A,coat,pale,dark,part,rest);
  return parts;
}
// The pose of an animal'''),
        (pose, "  if (K === 'donkey') mhBurroGait(r, a, t, u, speed);\n"+pose),
        ("mhAnimalParts('donkey',{variant:1})", "mhAnimalParts('donkey',{variant:1,draught:true})"),
        ('a.walkU=v.roll*1.87;', 'a.walkU=v.roll*.55/.242;'),
    ]
    for old, new in reversed(edits) if restore else edits:
        a,b=(new,old) if restore else (old,new)
        if body.count(a.encode())!=1:
            raise ValueError(('animal hook',a[:64],body.count(a.encode())))
        body=body.replace(a.encode(),b.encode(),1)
    return body
