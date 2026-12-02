import test from 'node:test';
import assert from 'node:assert/strict';
import { INITIAL_PITCH_SLIDES } from '../data/pitchDeckData';
import {
  addSlideBullet,
  exportDeckAsMarkdown,
  navigateSlideIndex,
  parseStoredSlides,
  removeSlideBullet,
  updateSlideBullet,
  updateSlideFields,
} from './pitchDeckLogic';

test('deck contains 14 investor-ready slides covering every requested topic', () => {
  assert.equal(INITIAL_PITCH_SLIDES.length, 14);
  assert.equal(INITIAL_PITCH_SLIDES[0].layout, 'cover');
  assert.equal(INITIAL_PITCH_SLIDES[13].layout, 'vision');
  assert.ok(INITIAL_PITCH_SLIDES[6].citation?.includes('MarketsandMarkets'));
});

test('navigateSlideIndex clamps cleanly within bounds', () => {
  assert.equal(navigateSlideIndex(0, -1, 14), 0);
  assert.equal(navigateSlideIndex(0, 1, 14), 1);
  assert.equal(navigateSlideIndex(13, 1, 14), 13);
  assert.equal(navigateSlideIndex(5, -2, 14), 3);
});

test('slide field edits and bullet CRUD update immutably', () => {
  const edited = updateSlideFields(INITIAL_PITCH_SLIDES, 'slide-01', {
    title: 'Dristi — Ambient Interface for Autonomous Agents',
  });
  assert.equal(edited[0].title, 'Dristi — Ambient Interface for Autonomous Agents');
  assert.equal(INITIAL_PITCH_SLIDES[0].title, 'Dristi — See What Your AI Is Doing.');

  const withBullet = addSlideBullet(
    edited,
    'slide-02',
    'Delayed Error Detection',
    'Failed overnight automations go unnoticed until mid-morning.',
    1700000000000
  );
  const slide2 = withBullet.find((s) => s.id === 'slide-02')!;
  assert.equal(slide2.bullets.length, 4);

  // Empty bullet rejected
  const unchanged = addSlideBullet(withBullet, 'slide-02', '  ', 'detail');
  assert.equal(unchanged.find((s) => s.id === 'slide-02')!.bullets.length, 4);

  // Update bullet
  const addedBulletId = slide2.bullets[3].id;
  const updated = updateSlideBullet(withBullet, 'slide-02', addedBulletId, {
    label: 'Silent Failure Risk',
  });
  assert.equal(
    updated.find((s) => s.id === 'slide-02')!.bullets[3].label,
    'Silent Failure Risk'
  );

  // Remove bullet
  const removed = removeSlideBullet(updated, 'slide-02', addedBulletId);
  assert.equal(removed.find((s) => s.id === 'slide-02')!.bullets.length, 3);
});

test('parseStoredSlides validates serialized decks safely and markdown export works', () => {
  const raw = JSON.stringify(INITIAL_PITCH_SLIDES);
  const restored = parseStoredSlides(raw, []);
  assert.equal(restored.length, 14);

  const fallback = parseStoredSlides('invalid-json', INITIAL_PITCH_SLIDES);
  assert.equal(fallback.length, 14);

  const md = exportDeckAsMarkdown(INITIAL_PITCH_SLIDES);
  assert.ok(md.includes('# Slide 01: Dristi — See What Your AI Is Doing.'));
  assert.ok(md.includes('MarketsandMarkets'));
});
