import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

// OpenAI retired the GPT-4o and GPT-4.1 families on 14 Jan 2027.
const RETIRED_DEFAULT = /\|\|\s*['"]gpt-4(o|\.1)/;

test('OpenAI vision calls never default to a retired model', async () => {
  const config = await readFile('src/config/image-config.ts', 'utf8');
  const analysis = await readFile('src/utils/image-analysis.ts', 'utf8');

  assert.equal(RETIRED_DEFAULT.test(config), false);
  assert.equal(RETIRED_DEFAULT.test(analysis), false);
  // A .env that still names a retired model must fall back to the current default.
  assert.match(config, /openai: openaiVisionModel\(process\.env\.VISION_MODEL_OPENAI\)/);
  // Reasoning stays off so `temperature` and the 500-token cap remain valid.
  assert.match(analysis, /reasoning_effort: 'none'/);
});
