#!/usr/bin/env node
'use strict';

const fs = require('fs');
const assert = require('assert');
const moduleText = fs.readFileSync('public/assets/modules/monument-sites.js', 'utf8');
const template = fs.readFileSync('tools/patches/memphis-ptah.template.js', 'utf8');
const begin = '    /*mh-memphis-ptah*/';
const end = '    /*mh-memphis-ptah-end*/';
const a = moduleText.indexOf(begin), b = moduleText.indexOf(end, a);
assert(a >= 0 && b > a, 'Memphis Ptah block is missing');
const live = moduleText.slice(a, b + end.length);
assert.strictEqual(live, template.trimEnd(), 'published Memphis block differs from its patch template');
assert(!live.includes('span(STALL.x0 - .5, STALL.x1 + .5, STALL.y0 - .5, STALL.y1 + .5, 0, 3.6'), 'the old solid stall block remains');
assert(live.includes('deep west-facing opening'), 'the documented viewing opening is not identified');
assert(live.includes('const SW = .46, SH = 3.35'), 'the hollow stall perimeter is not built');
assert(live.toLowerCase().includes('partial roof'), 'partial stall roof is not encoded');
assert(live.includes('no living cow or invented cult image'), 'mother-shrine chronology guard is missing');
assert(live.includes("fill(STALL.x0, STALL.x1, STALL.y0, STALL.y1, 'L'); fill(DAM.x0, DAM.x1, DAM.y0, DAM.y1, 'L');"), 'stall and shrine collision footprints changed');
assert(!live.includes('for (const z of [34.7, 35, 35.3])'), 'the unsupported viewing grille remains');
console.log('Memphis Apis stall: hollow sanctuary, deep viewing opening, two-door reading and empty dam shrine OK');
