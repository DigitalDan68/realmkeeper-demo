import assert from 'node:assert/strict';
import test from 'node:test';
import { clientManifest } from '../sample-data.mjs';

test('exports only selected client-compatible sample mods', () => {
  const manifest = clientManifest(new Set(['trail-markers', 'world-audit', 'unknown']));
  assert.deepEqual(manifest.mods, [{ id: 'trail-markers', version: '1.4.0' }]);
});

test('supports an empty client manifest', () => {
  assert.deepEqual(clientManifest(new Set()).mods, []);
});
