"""Bind-space limb, hand and drapery refinements for the hosted field."""
from pathlib import Path


def figures(name, body, restore=False):
    if name != 'mihr3d-engine.js':
        return body

    def insert(mark, part, indent):
        snippet = Path(__file__).with_name(f'living_figures_{part}.js').read_text()
        lines = ''.join(' ' * indent + line + '\n' for line in snippet.splitlines())
        return mark, lines + mark

    edits = [
        insert('  const torsoTs = [-.03, -.005, .02, .045, .062,', 'drape', 2),
        ('cell: cellCol, tone: (j, i) => armor && torsoTs[j] > .078 ? .92 + .1 * ((i + j) % 2) : 1',
         'cell: cellCol, tone: armor ? (j, i) => torsoTs[j] > .078 ? .92 + .1 * ((i + j) % 2) : 1 : bodyTone(L,false)'),
        ('mhSheet(parts.skirt, L.grid, {axis: L.axis, cell:',
         'mhSheet(parts.skirt, L.grid, {axis: L.axis, tone: armor ? null : bodyTone(L,true), cell:'),
        ('mhSheet(parts.neck, L.grid, {axis: L.axis, color: skin});',
         'mhSheet(parts.neck, L.grid, {axis: L.axis, color: skin, tone: (j,i)=>1-.28*mhBell(j,4,1.6)*(.65+.35*Math.cos(L.meta[j][i][0]))-.18*mhBell(j,2,1)});'),
        insert('    // upper arm: the limb, and the sleeve over it', 'arms', 4),
        ("color: coverU && sleeve === 'long' ? sleeveC : skin",
         "color: fabricLong ? sleeveC : skin, tone: shapeArm(UL,true,fabricLong)"),
        ('mhSheet(U, SL.grid, {axis: SL.axis, cell:',
         'mhSheet(U, SL.grid, {axis: SL.axis, tone: shapeArm(SL,true,true), cell:'),
        ('mhSheet(U, ML.grid, {axis: ML.axis, color: mantle});',
         'mhSheet(U, ML.grid, {axis: ML.axis, color: mantle, tone: shapeArm(ML,true,true)});'),
        ('mhSheet(Lw, FL.grid, {axis: FL.axis, cell: j => long ?',
         'mhSheet(Lw, FL.grid, {axis: FL.axis, tone: shapeArm(FL,false,long), cell: j => long ?'),
        ('const hk2 = [[-.252, -s * .004, .008, .004, .007, .007, .9], [-.238, -s * .004, .007, .0085, .017, .016, .9], [-.205, -s * .002, .004, .0105, .022, .021, .9],',
         'const hk2 = [[-.201, -s * .001, .003, .002, .014, .014, .85], [-.196, 0, .003, .007, .022, .021, .8], [-.19, 0, .003, .0095, .023, .022, .78],'),
        ('mhRange(-.252, -.146, 9), mhRing(12)', '[-.201,-.196,-.188,-.175,-.16,-.141], mhRing(10)'),
        ('mhSheet(Lw, HL.grid, {axis: HL.axis, color: skin});',
         'mhSheet(Lw, HL.grid, {axis: HL.axis, color: skin, tone:(j,i)=>.93+.09*s*Math.sin(HL.meta[j][i][0])-.11*mhBell(j,0,1)});'),
        insert('    const tk = [[-.21, -s * .006, .03, .005, .005, .005],', 'digits', 4),
        ('const tk = [[-.21, -s * .006, .03, .005, .005, .005], [-.19, -s * .007, .026, .007, .007, .007], [-.165, -s * .004, .018, .009, .009, .009]];',
         '''const tk = [[-.21, -s*(held?.018:.01), held?.024:.032, .002, .002, .002],
      [-.205, -s*(held?.017:.009), .030, .0057, .0058, .0058],
      [-.19, -s*.008, .026, .007, .007, .007],
      [-.165, -s*.004, .016, .009, .009, .009]].map(([t,x,z,r])=>[t,x*handK,z*handK,r*handK,r*handK,r*handK]);'''),
        ('mhLoft(tk, mhRange(-.21, -.165, 4), mhRing(8))',
         'mhLoft(tk, [-.21,-.205,-.196,-.184,-.165], mhRing(6))')
    ]
    for old, new in reversed(edits) if restore else edits:
        a, b = (new, old) if restore else (old, new)
        a, b = a.encode(), b.encode()
        if body.count(a) != 1:
            raise ValueError((name, a[:84], body.count(a)))
        body = body.replace(a, b, 1)
    return body
