import { test, expect } from 'vitest';


test('can be imported without DOM (e.g. in a web worker)', async () => {

  // given
  const worker = new Worker(new URL('./fixtures/import-worker.js', import.meta.url), { type: 'module' });

  // when
  const result = await new Promise((resolve, reject) => {
    worker.onmessage = event => resolve(event.data);
    worker.onerror = event => reject(new Error(event.message || 'worker failed to load'));
  }).finally(() => worker.terminate());

  // then
  expect(result).toBe('function');
});
