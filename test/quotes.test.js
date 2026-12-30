import { test } from 'node:test';
import assert from 'node:assert/strict';
import { toTemplate } from '../src/habits.js';

test('paired quotes become text placeholders', () => {
  assert.equal(toTemplate('rename ‘foo’ to ‘bar’'), 'rename {text} to {text2}');
  assert.equal(toTemplate('translate «merhaba» now'), 'translate {text} now');
  assert.equal(toTemplate('übersetze „hallo“ bitte'), 'übersetze {text} bitte');
  assert.equal(toTemplate('say ‘don’t panic’'), 'say {text}');
});

test('apostrophes and unclosed quotes remain literal', () => {
  for (const prompt of ['the user’s name', 'Ayşe’nin dosyası', '‘unfinished', '«one\ntwo»']) {
    assert.equal(toTemplate(prompt), prompt);
  }
});
