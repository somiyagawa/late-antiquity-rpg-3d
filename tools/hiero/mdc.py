"""Manuel de Codage subset -> nested structure of Gardiner codes present in Unicode."""
import re, unicodedata
ALIAS = {
 'A':'G1','i':'M17','y':'Z4','a':'D36','w':'G43','W':'Z7','b':'D58','p':'Q3','f':'I9','m':'G17','M':'Aa15','n':'N35','N':'S3',
 'r':'D21','l':'E23','h':'O4','H':'V28','x':'Aa1','X':'F32','s':'S29','z':'O34','S':'N37','q':'N29','k':'V31','g':'W11',
 't':'X1','T':'V13','d':'D46','D':'I10',
 'ra':'N5','mn':'Y5','xpr':'L1','kA':'D28','nb':'V30','nfr':'F35','wsr':'F12','stp':'U21','HqA':'S38','iwn':'O28','nTr':'R8',
 'anx':'S34','ms':'F31','sw':'M23','mr':'U6','wA':'V4','st':'Q1','Htp':'R4','iwa':'F44','ir':'D4','sxm':'S42','xa':'N28',
 'zA':'G39','stX':'E20','tA':'N16','nw':'W24','rw':'E23','Hr':'D2','ib':'F34','xpS':'F23','wr':'G36','aA':'O29','pr':'O1',
 'mi':'W19','DHwty':'G26','nDm':'M29','mAat':'C10','Sw':'H6','Dsr':'D45','di':'X8','wAs':'S40','Dd':'R11','pt':'N1','bit':'L2',
 'md':'S43','Hm':'U36','mAa':'Aa11','wAD':'M13','Hb':'W3','imn':'M17','sn':'T22','nxt':'D40','ti':'U33','mwt':'G14','tp':'D1',
 'Hwt':'O6','niwt':'O49','xnt':'W17','Ab':'U23','Dw':'N26','bH':'F18','imnt':'R14','Hz':'W14','in':'W25','wn':'E34','sA':'V16',
 'Xnm':'W9','xrw':'P8','HH':'C11','zS':'Y3','zp':'O50','wp':'F13','ns':'F20','Ax':'G25','bA':'G29','pA':'G40','mA':'U1','DA':'U28','sk':'V29',
 'nbw':'S12','HD':'T3','dSr':'G27','Sma':'M26','mH':'V22','HAt':'F4','pH':'F22','rd':'D56','Ts':'S24','Smsw':'T18','wHm':'F25',
 'Aw':'F40','sDm':'F21','wDAt':'D10','gb':'G38','km':'I6','tm':'U15','Xr':'T28','Hna':'O34','aSA':'I1','Sps':'A50','wDa':'Aa21',
 'sSm':'T31','rnp':'M4','Ax2':'G25','qd':'Aa28','xt':'M3','tyw':'G4','ab':'F16','sbA':'N14','dwA':'N14','Hnk':'D39','wab':'D60',
}
def uni(code):
    m = re.fullmatch(r'([A-Z][a]?)(\d+)([A-Za-z]?)', code)
    if not m: return None
    name = 'EGYPTIAN HIEROGLYPH %s%03d%s' % (m.group(1).upper(), int(m.group(2)), m.group(3).upper())
    try: return unicodedata.lookup(name)
    except KeyError: return None
def sign(tok):
    mirror = tok.endswith('\\')
    tok = tok.rstrip('\\')
    code = ALIAS.get(tok, tok)
    ch = uni(code)
    if ch is None: raise ValueError('unknown sign: ' + tok)
    return code + ('!' if mirror else '')
def tokenize(s):
    return re.findall(r'[A-Za-z0-9]+\\?|[:*()&]', s)
def parse_group(s):
    """one group (no '-') -> nested ('v'|'h'|'o', [..]) or sign code."""
    s = s.replace('stp&n&ra', '(ra*stp):n').replace('zA&ra', 'zA&ra')
    s = re.sub(r'D&+\(?t:(N1[678])\)?', r'D&(t:\1)', s)
    toks = tokenize(s); pos = 0
    def atom():
        nonlocal pos
        t = toks[pos]
        if t == '(':
            pos += 1; e = expr()
            if toks[pos] != ')': raise ValueError('paren')
            pos += 1; return e
        pos += 1; return sign(t)
    def lig():
        nonlocal pos
        a = atom()
        while pos < len(toks) and toks[pos] == '&':
            pos += 1; b = atom(); a = ('o', [a, b])
        return a
    def horiz():
        nonlocal pos
        items = [lig()]
        while pos < len(toks) and toks[pos] == '*':
            pos += 1; items.append(lig())
        return items[0] if len(items) == 1 else ('h', items)
    def expr():
        nonlocal pos
        items = [horiz()]
        while pos < len(toks) and toks[pos] == ':':
            pos += 1; items.append(horiz())
        return items[0] if len(items) == 1 else ('v', items)
    e = expr()
    if pos != len(toks): raise ValueError('trailing: ' + ' '.join(toks[pos:]))
    return e
def parse(s):
    """full text: groups separated by '-'; '<' and '>' (own tokens) open and close a cartouche."""
    out = []
    for g in re.split(r'[- ]+', s.strip()):
        if not g: continue
        while g.startswith('<'): out.append('<'); g = g[1:]
        close = 0
        while g.endswith('>'): close += 1; g = g[:-1]
        if g: out.append(parse_group(g))
        out.extend(['>'] * close)
    return out
def signs_of(tree, acc=None):
    acc = set() if acc is None else acc
    for g in tree if isinstance(tree, list) else [tree]:
        if isinstance(g, str):
            if g not in '<>': acc.add(g.rstrip('!'))
        else: signs_of(g[1], acc)
    return acc
def to_js(tree):
    if isinstance(tree, str): return tree
    if isinstance(tree, list): return [to_js(x) for x in tree]
    return {tree[0]: [to_js(x) for x in tree[1]]}
def unicode_string(tree):
    out = ''
    for g in tree if isinstance(tree, list) else [tree]:
        if isinstance(g, str): out += '' if g in '<>' else uni(g.rstrip('!'))
        else: out += unicode_string(g[1])
    return out
if __name__ == '__main__':
    import sys, json
    for s in sys.argv[1:]:
        t = parse(s); print(s, '->', json.dumps(to_js(t)), unicode_string(t))
