import assert from 'node:assert/strict';
import test from 'node:test';
import { professorsRoutes } from './professors.routes.js';

test('professors route is registered as GET /', () => {
  const layers = (professorsRoutes as unknown as { stack: Array<{ route?: { path: string; methods: Record<string, boolean> } }> }).stack;
  const getRoot = layers.find((layer) => layer.route?.path === '/' && layer.route.methods.get);
  assert.ok(getRoot, 'GET / should exist');
});
