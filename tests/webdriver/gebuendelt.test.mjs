// Phase 12 – dieselben Trainer-Tests (WT01–WT05) gegen die gebündelte Nutzungsfassung dist/
// (vorher: npm run baue). Für echtes Safari in der Cloud.
process.env.TRAINER_URL ??= '/dist/';
await import('./trainer.test.mjs');
