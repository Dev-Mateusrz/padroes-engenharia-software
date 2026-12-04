import test from 'node:test';
import assert from 'node:assert/strict';
import { previewPosition } from './preview-position.js';

const panel = { width: 384, height: 440 };
const viewport = { width: 1280, height: 720 };

test('preview uses free space beside a card or a table title without covering it', () => {
  const anchor = { left: 288, right: 592, top: 238, bottom: 480 };
  assert.deepEqual(previewPosition(anchor, panel, viewport), {
    left: 604,
    top: 238,
  });
  const rightCard = { left: 900, right: 1200, top: 400, bottom: 640 };
  const placement = previewPosition(rightCard, panel, viewport);
  assert.equal(placement.left + panel.width + 12, rightCard.left);
  assert.equal(placement.top + panel.height, 708);
});

test('preview chooses below or above before falling back inside the viewport', () => {
  const narrow = { width: 430, height: 900 };
  assert.deepEqual(
    previewPosition(
      { left: 20, right: 410, top: 100, bottom: 180 },
      panel,
      narrow,
    ),
    { left: 20, top: 192 },
  );
  assert.deepEqual(
    previewPosition(
      { left: 20, right: 410, top: 700, bottom: 760 },
      panel,
      narrow,
    ),
    { left: 20, top: 248 },
  );
  const placement = previewPosition(
    { left: 20, right: 410, top: 300, bottom: 360 },
    panel,
    { width: 430, height: 600 },
  );
  assert.ok(placement.top >= 12);
  assert.ok(placement.top + panel.height <= 588);
  assert.ok(placement.left >= 12);
  assert.ok(placement.left + panel.width <= 418);
});

test('mouse previews stay next to the pointer regardless of the row width', () => {
  const wideRow = { left: 48, right: 1500, top: 170, bottom: 238 };
  const wideViewport = { width: 1660, height: 900 };
  assert.deepEqual(
    previewPosition(wideRow, panel, wideViewport, { x: 160, y: 200 }),
    { left: 172, top: 212 },
  );
  assert.deepEqual(
    previewPosition(wideRow, panel, wideViewport, { x: 1000, y: 200 }),
    { left: 1012, top: 212 },
  );
  const rightEdge = previewPosition(wideRow, panel, wideViewport, {
    x: 1600,
    y: 700,
  });
  assert.equal(rightEdge.left + panel.width, 1588);
  assert.equal(rightEdge.top + panel.height, 688);
});
