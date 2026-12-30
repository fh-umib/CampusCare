import assert from 'node:assert/strict';
import test from 'node:test';
import type { Request, Response } from 'express';
import { professorsRoutes } from './professors.routes.js';

test('professors route is registered as GET /', () => {
  const layers = (professorsRoutes as unknown as { stack: Array<{ route?: { path: string; methods: Record<string, boolean>; stack: Array<{ handle: (req: Request, res: Response) => void }> } }> }).stack;
  const getRoot = layers.find((layer) => layer.route?.path === '/' && layer.route.methods.get);
  assert.ok(getRoot?.route, 'GET / should exist');

  let body: { professors: Array<{ isSample: boolean; sourceUrl: string | null; checkedAt: string | null }> } | undefined;
  getRoot.route.stack[0].handle({} as Request, { json: (data: unknown) => { body = data as typeof body; } } as unknown as Response);
  assert.ok(body && body.professors.length > 0);
  for (const prof of body.professors) {
    if (prof.isSample) {
      assert.equal(prof.sourceUrl, null);
      assert.equal(prof.checkedAt, null);
    }
  }
});
