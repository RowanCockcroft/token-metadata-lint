'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { validateMetadata } = require('./index');
const valid = { name: 'Example', symbol: 'EXM', description: 'Example metadata', image: 'https://example.com/image.png' };
test('accepts valid metadata', () => assert.deepEqual(validateMetadata(valid), []));
test('rejects malformed symbols and URIs', () => { assert.equal(validateMetadata({ ...valid, symbol: 'bad-symbol' }).length, 1); assert.equal(validateMetadata({ ...valid, image: 'javascript:alert(1)' }).length, 1); });
test('requires a description', () => assert.ok(validateMetadata({ ...valid, description: '' }).length > 0));
