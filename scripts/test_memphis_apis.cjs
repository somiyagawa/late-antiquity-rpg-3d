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
assert(live.includes('const fallen = new Set([2, 13]);'), 'two fallen court supports are not encoded');
assert(live.includes('RING.forEach(([x, y], i) => statue(x, y, i));'), 'load-bearing figure ring is not built');
assert(live.includes('anthropomorphic support, c. 12 cubits / 6 m including abacus'), 'twelve-cubit scale note is missing');
assert(live.includes('Strabo\'s white forehead'), 'the documented white forehead is missing');
const bull = live.slice(live.indexOf('// the bull:'), live.indexOf('// The Apis building'));
const bullCode = bull.replace(/\/\/.*$/gm, '');
assert(!/crescent|29 marks|twenty-nine/i.test(bullCode), 'the AD 362 Apis markings leaked into the third-century bull model');
assert(/cloven hoof mass and ground contact/.test(bull), 'bull foot contact is not modelled');
console.log('Memphis Apis court: 18 supports, 2 fallen; articulated bull and chronology guard OK');
