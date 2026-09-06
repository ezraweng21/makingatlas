// Exercise real route handlers against SQLite and an in-memory R2 adapter.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const Module = require('node:module');
const ts = require('typescript');
const { DatabaseSync } = require('node:sqlite');
require.extensions['.ts'] = (module, filename) =>
  module._compile(
    ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2022,
      },
    }).outputText,
    filename,
  );
const sqlite = new DatabaseSync(':memory:');
sqlite.exec('PRAGMA foreign_keys=ON');
for (const file of fs.readdirSync('drizzle').filter((f) => f.endsWith('.sql')))
  sqlite.exec(fs.readFileSync(path.join('drizzle', file), 'utf8'));
function prepared(sql, args = []) {
  return {
    bind(...values) {
      return prepared(sql, values);
    },
    async first() {
      return sqlite.prepare(sql).get(...args) || null;
    },
    async all() {
      return { results: sqlite.prepare(sql).all(...args) };
    },
    async run() {
      const r = sqlite.prepare(sql).run(...args);
      return { meta: { changes: Number(r.changes) } };
    },
  };
}
const db = {
  prepare: prepared,
  async batch(statements) {
    sqlite.exec('BEGIN');
    try {
      const results = [];
      for (const s of statements) results.push(await s.run());
      sqlite.exec('COMMIT');
      return results;
    } catch (e) {
      sqlite.exec('ROLLBACK');
      throw e;
    }
  },
};
const objects = new Map();
let failUpload = false;
const store = {
  async put(key, bytes) {
    if (failUpload) throw new Error('R2 unavailable');
    objects.set(key, bytes.slice());
  },
  async get(key) {
    return objects.has(key) ? { body: objects.get(key) } : null;
  },
  async delete(key) {
    objects.delete(key);
  },
};
let user = null;
const oldLoad = Module._load;
Module._load = function (request, parent, isMain) {
  if (request === 'cloudflare:workers')
    return { env: { DB: db, EVIDENCE: store } };
  if (request.endsWith('/chatgpt-auth'))
    return { getChatGPTUser: async () => user };
  return oldLoad.apply(this, arguments);
};
const journal = require('../app/api/journal/route.ts'),
  upload = require('../app/api/journal/images/route.ts'),
  image = require('../app/api/journal/images/[id]/route.ts'),
  attempt = require('../app/api/journal/[id]/route.ts');
const origin = 'https://making-atlas.ezraweng21.chatgpt.site';
const lesson = 'cooking:Control heat without guessing';
const draft = {
  lesson,
  setup: 'Test baseline',
  prediction: 'Gentle heat',
  change: 'Smaller batch',
  result: 'Less pooling',
  next: 'Repeat',
};
function request(url, method = 'GET', body, headers = {}) {
  return new Request(origin + url, {
    method,
    headers: { origin, 'x-atlas-request': '1', ...headers },
    ...(body === undefined ? {} : { body }),
  });
}
async function run() {
  assert.equal((await journal.GET(request('/api/journal'))).status, 401);
  user = { userId: 'alice', email: 'alice@example.test' };
  assert.equal(
    (
      await journal.POST(
        request('/api/journal', 'POST', JSON.stringify(draft), {
          origin: 'https://other.example',
        }),
      )
    ).status,
    403,
  );
  assert.equal(
    (
      await journal.POST(
        request(
          '/api/journal',
          'POST',
          JSON.stringify({ ...draft, lesson: 'drawing:missing' }),
        ),
      )
    ).status,
    400,
  );
  assert.equal(
    (await journal.POST(request('/api/journal', 'POST', 'x'.repeat(150001))))
      .status,
    413,
  );
  const made = await journal.POST(
    request('/api/journal', 'POST', JSON.stringify(draft)),
  );
  assert.equal(made.status, 201);
  const a = (await made.json()).attempt;
  assert.equal(
    (
      await upload.POST(
        request('/api/journal/images?attempt=' + a.id, 'POST', '<svg/>'),
      )
    ).status,
    415,
  );
  const png = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10, 0, 0]);
  const uploaded = await upload.POST(
    request('/api/journal/images?attempt=' + a.id, 'POST', png),
  );
  assert.equal(uploaded.status, 201);
  const im = (await uploaded.json()).image;
  let response = await image.GET(request('/api/journal/images/' + im.id), {
    params: Promise.resolve({ id: im.id }),
  });
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('cache-control'), 'private, no-store');
  user = { userId: 'bob', email: 'bob@example.test' };
  assert.equal((await journal.GET(request('/api/journal'))).status, 200);
  assert.deepEqual(
    (await (await journal.GET(request('/api/journal'))).json()).attempts,
    [],
  );
  assert.equal(
    (
      await image.GET(request('/api/journal/images/' + im.id), {
        params: Promise.resolve({ id: im.id }),
      })
    ).status,
    404,
  );
  assert.equal(
    (
      await image.DELETE(request('/api/journal/images/' + im.id, 'DELETE'), {
        params: Promise.resolve({ id: im.id }),
      })
    ).status,
    404,
  );
  assert.equal(
    (
      await attempt.DELETE(request('/api/journal/' + a.id, 'DELETE'), {
        params: Promise.resolve({ id: a.id }),
      })
    ).status,
    404,
  );
  assert.equal(
    (
      await upload.POST(
        request('/api/journal/images?attempt=' + a.id, 'POST', png),
      )
    ).status,
    404,
  );
  user = { userId: 'alice', email: 'alice@example.test' };
  failUpload = true;
  assert.equal(
    (
      await upload.POST(
        request('/api/journal/images?attempt=' + a.id, 'POST', png),
      )
    ).status,
    503,
  );
  assert.equal(sqlite.prepare('SELECT count(*) AS n FROM evidence').get().n, 1);
  failUpload = false;
  assert.equal(
    (
      await upload.POST(
        request('/api/journal/images?attempt=' + a.id, 'POST', png),
      )
    ).status,
    201,
  );
  assert.equal(
    (
      await upload.POST(
        request('/api/journal/images?attempt=' + a.id, 'POST', png),
      )
    ).status,
    409,
  );
  assert.equal(
    (
      await upload.POST(
        request(
          '/api/journal/images?attempt=' + a.id,
          'POST',
          new Uint8Array(2000001),
        ),
      )
    ).status,
    413,
  );
  assert.equal(
    (
      await attempt.DELETE(request('/api/journal/' + a.id, 'DELETE'), {
        params: Promise.resolve({ id: a.id }),
      })
    ).status,
    200,
  );
  assert.equal(objects.size, 0);
  assert.equal(sqlite.prepare('SELECT count(*) AS n FROM evidence').get().n, 0);
  const contract = require('../app/journal-contract.ts');
  assert.equal(contract.validDraft({ ...draft, result: '' }), false);
  assert.equal(contract.imageType(new Uint8Array([1, 2, 3])), null);
  console.log(
    'PASS: anonymous rejection, cross-origin writes, input limits, lesson validation, two-account isolation, private image reads, upload rollback, image quota, and owner deletion.',
  );
  sqlite.close();
}
run().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
