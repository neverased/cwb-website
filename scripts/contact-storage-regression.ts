import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import {
  chmod,
  mkdir,
  mkdtemp,
  rm,
  stat,
  symlink,
  writeFile,
} from "node:fs/promises";
import { syncBuiltinESMExports } from "node:module";
import os, { tmpdir, userInfo } from "node:os";
import path from "node:path";
import { test, type TestContext } from "node:test";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";

import { buildContactBootstrap } from "../src/lib/contact";
const windows = process.platform === "win32";
const bootstrapOptions = (storageDir: string) => ({
  storage_dir: storageDir,
  now: 1_700_000_000,
  nonce: "sample",
  challenge_first: 2,
  challenge_second: 3,
});
const ownScript = fileURLToPath(import.meta.url);
const child = (mode: string, dir: string) =>
  promisify(execFile)(
    process.execPath,
    ["--import", "tsx", ownScript, mode, dir],
    { timeout: 30_000 },
  );
delete process.env.CONTACT_FORM_SECRET;
if (process.argv[2] === "sign") {
  const result = await buildContactBootstrap(bootstrapOptions(process.argv[3]));
  process.stdout.write(result.token);
  process.exit(0);
}
if (process.argv[2] === "old-host") {
  const fixture = process.argv[3];
  os.homedir = () => fixture;
  syncBuiltinESMExports();
  process.env.TMPDIR = fixture;
  delete process.env.CONTACT_STORAGE_DIR;
  process.env.NEXT_RUNTIME = "nodejs";
  await (await import("../src/instrumentation")).register();
  process.exit(0);
}

test(
  "Windows bootstrap rejects a configured path outside the service profile",
  { skip: !windows },
  async () => {
    await assert.rejects(
      () =>
        buildContactBootstrap({
          storage_dir: path.join(
            path.dirname(userInfo().homedir),
            "contact-regression-outside-profile",
          ),
        }),
      /profile/,
    );
  },
);

const fixture = async (t: TestContext) => {
  const dir = await mkdtemp(
    path.join(windows ? userInfo().homedir : tmpdir(), "cwb-contact-storage-"),
  );
  t.after(() => rm(dir, { recursive: true, force: true }));
  return dir;
};

test(
  "bootstrap storage is private on fresh and existing service volumes",
  { skip: windows },
  async (t) => {
    const parent = await fixture(t);
    const storageDir = path.join(parent, "contact");
    await mkdir(storageDir, { mode: 0o755 });
    await buildContactBootstrap({ storage_dir: storageDir });
    assert.equal((await stat(storageDir)).mode & 0o777, 0o700);
  },
);

test("concurrent first bootstraps share a durable signing identity", async (t) => {
  const storageDir = await fixture(t);
  const processes = await Promise.all(
    Array.from({ length: 4 }, () => child("sign", storageDir)),
  );
  const later = await buildContactBootstrap(bootstrapOptions(storageDir));
  assert.ok(processes.every((process) => process.stdout === later.token));
});

test("existing service-owned signers survive the upgrade in private state", async (t) => {
  const storageDir = await fixture(t);
  const runtime = path.join(storageDir, "runtime");
  await mkdir(runtime, { mode: 0o755 });
  const legacy = "fixture-only-key";
  await writeFile(path.join(runtime, "contact-form-secret.txt"), legacy, {
    mode: 0o600,
  });
  const options = {
    storage_dir: storageDir,
    now: 1_700_000_000,
    nonce: "sample",
    challenge_first: 2,
    challenge_second: 3,
  };
  assert.deepEqual(
    await buildContactBootstrap(options),
    await buildContactBootstrap({ ...options, secret: legacy }),
  );
  if (!windows)
    assert.equal(
      (await stat(path.join(storageDir, "contact-state.sqlite"))).mode & 0o777,
      0o600,
    );
});

test(
  "bootstrap refuses linked storage, runtime, signing and SQLite files",
  { skip: windows },
  async (t) => {
    for (const relativePath of [
      ".",
      "runtime",
      "runtime/contact-form-secret.txt",
      "contact-state.sqlite",
      "contact-state.sqlite-journal",
      "contact-state.sqlite-wal",
      "contact-state.sqlite-shm",
    ]) {
      const parent = await fixture(t);
      const storageDir = path.join(parent, "contact");
      const file = path.join(storageDir, relativePath);
      const target = path.join(parent, "fixture");
      await mkdir(path.dirname(file), { recursive: true, mode: 0o700 });
      if (relativePath === "." || relativePath === "runtime")
        await mkdir(target);
      else await writeFile(target, "", { mode: 0o600 });
      await symlink(target, file);
      await assert.rejects(
        () => buildContactBootstrap({ storage_dir: storageDir }),
        /unsafe contact storage/i,
        relativePath,
      );
    }
  },
);

test("server startup and the next UTC day expire idle quarantine records", async (t) => {
  const storageDir = await fixture(t);
  const quarantine = path.join(storageDir, "quarantine");
  await mkdir(quarantine, { mode: 0o700 });
  const partition = (date: string) => path.join(quarantine, date + ".jsonl");
  for (const date of ["2026-12-01", "2026-12-02", "2026-12-08"]) {
    await writeFile(partition(date), "{}\n", { mode: 0o600 });
  }
  process.env.CONTACT_STORAGE_DIR = storageDir;
  process.env.NEXT_RUNTIME = "nodejs";
  t.mock.timers.enable({
    apis: ["Date", "setTimeout"],
    now: new Date("2026-12-08T23:59:30Z"),
  });
  const { register } = await import("../src/instrumentation");
  await register();
  await assert.rejects(stat(partition("2026-12-01")), { code: "ENOENT" });
  assert.ok((await stat(partition("2026-12-02"))).isFile());
  t.mock.timers.tick(30_000);
  await assert.rejects(stat(partition("2026-12-02")), { code: "ENOENT" });
  assert.ok((await stat(partition("2026-12-08"))).isFile());
});

test(
  "a configured general-purpose directory keeps its permissions and contents",
  { skip: windows },
  async (t) => {
    const directory = await fixture(t);
    const unrelated = path.join(directory, "unrelated.txt");
    await writeFile(unrelated, "fixture only");
    await chmod(directory, 0o755);
    await assert.rejects(
      () => buildContactBootstrap({ storage_dir: directory }),
      /dedicated contact storage/i,
    );
    assert.equal((await stat(directory)).mode & 0o777, 0o755);
  },
);

test(
  "bootstrap refuses a writable non-sticky parent without creating state",
  { skip: windows },
  async (t) => {
    const parent = await fixture(t);
    const shared = path.join(parent, "shared");
    await mkdir(shared);
    await chmod(shared, 0o777);
    const directory = path.join(shared, "contact");
    await assert.rejects(
      () => buildContactBootstrap({ storage_dir: directory }),
      /unsafe contact storage/i,
    );
    await assert.rejects(stat(directory), { code: "ENOENT" });
    assert.equal((await stat(shared)).mode & 0o777, 0o777);
  },
);

test(
  "host upgrade expires only verified legacy quarantine with no submissions",
  { skip: windows },
  async (t) => {
    const parent = await fixture(t);
    const legacy = path.join(parent, "cwb-contact");
    const quarantine = path.join(legacy, "quarantine");
    await mkdir(quarantine, { recursive: true, mode: 0o700 });
    const old = path.join(quarantine, "2001-01-01.jsonl");
    const fresh = path.join(
      quarantine,
      new Date().toISOString().slice(0, 10) + ".jsonl",
    );
    await writeFile(old, "{}\n", { mode: 0o600 });
    await writeFile(fresh, "{}\n", { mode: 0o600 });
    const oldSigner = path.join(legacy, "runtime");
    await symlink(parent, oldSigner);
    await child("old-host", parent);
    await assert.rejects(stat(old), { code: "ENOENT" });
    assert.ok((await stat(fresh)).isFile());
    await assert.rejects(stat(path.join(legacy, "contact-state.sqlite")), {
      code: "ENOENT",
    });
    await assert.rejects(stat(path.join(parent, ".cwb-contact")), {
      code: "ENOENT",
    });
    await writeFile(old, "{}\n", { mode: 0o600 });
    await chmod(legacy, 0o777);
    const unsafe = await child("old-host", parent);
    assert.match(unsafe.stderr, /legacy contact quarantine/i);
    assert.ok((await stat(old)).isFile());
    assert.equal((await stat(legacy)).mode & 0o777, 0o777);
  },
);
