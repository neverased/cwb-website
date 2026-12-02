import {
  chmodSync,
  closeSync,
  constants,
  lstatSync,
  mkdirSync,
  openSync,
  readdirSync,
  realpathSync,
} from "node:fs";
import { homedir, tmpdir, userInfo } from "node:os";
import path from "node:path";

import { prepareWindowsContactStorage } from "./contact_windows_storage";

export const contactStorageDir = (
  configured = process.env.CONTACT_STORAGE_DIR,
) => {
  const directory = path.resolve(
    configured ||
      path.join(
        process.platform === "win32" ? userInfo().homedir : homedir(),
        ".cwb-contact",
      ),
  );
  const generalDirectories = [process.cwd(), homedir(), tmpdir()];
  if (
    directory === path.parse(directory).root ||
    generalDirectories.some(
      (target) =>
        target === directory || target.startsWith(directory + path.sep),
    )
  ) {
    throw new Error("Choose a dedicated contact storage directory");
  }
  return directory;
};

// Check each ancestor before using its child. A trusted sticky directory
// (e.g. /tmp) protects the service-owned child from replacement by other users.
export function ensureContactDirectory(
  directory: string,
  privateLeaf = true,
  inspectOnly = false,
) {
  if (process.platform === "win32") {
    // prepareContactDatabase has verified this profile tree, including
    // existing children. Only the service and administrators may add entries.
    if (!inspectOnly) mkdirSync(directory, { recursive: true });
    if (!lstatSync(directory).isDirectory())
      throw new Error("Unsafe contact storage directory");
    return;
  }
  const uid = process.geteuid?.();
  if (uid === undefined)
    throw new Error("Contact storage requires POSIX ownership checks");
  const resolved = path.resolve(directory);
  const root = path.parse(resolved).root;
  if (resolved === root && privateLeaf)
    throw new Error("Invalid contact storage directory");
  let current = root;
  for (const component of resolved
    .slice(root.length)
    .split(path.sep)
    .filter(Boolean)) {
    current = path.join(current, component);
    const leaf = privateLeaf && current === resolved;
    let entry = lstatSync(current, { throwIfNoEntry: false });
    if (!entry) {
      if (inspectOnly) throw new Error("Missing legacy contact directory");
      try {
        mkdirSync(current, { mode: 0o700 });
      } catch (error) {
        if ((error as NodeJS.ErrnoException).code !== "EEXIST") throw error;
      }
      entry = lstatSync(current);
    }
    // macOS exposes /var and /tmp through root-owned system aliases.
    if (!leaf && entry.isSymbolicLink() && entry.uid === 0) {
      ensureContactDirectory(realpathSync(current), false, inspectOnly);
      continue;
    }
    const ownerIsTrusted = entry.uid === uid || (!leaf && entry.uid === 0);
    const writableParent =
      !leaf && (entry.mode & 0o022) !== 0 && (entry.mode & 0o1000) === 0;
    if (!entry.isDirectory() || !ownerIsTrusted || writableParent) {
      throw new Error("Unsafe contact storage directory");
    }
    if (leaf && inspectOnly) {
      if ((entry.mode & 0o7022) !== 0)
        throw new Error("Unsafe legacy contact storage directory");
    } else if (leaf && (entry.mode & 0o7777) !== 0o700) {
      // Older service volumes may be 0755. Never change permissions of
      // an unrelated directory accidentally supplied as the state path.
      const stateName =
        /^(?:runtime|rate-limit|quarantine|contact-form-secret\.txt|contact-state\.sqlite(?:-journal|-wal|-shm)?|\d{4}-\d{2}-\d{2}\.jsonl)$/;
      if (
        (entry.mode & 0o7000) !== 0 ||
        !readdirSync(current).every((name) => stateName.test(name))
      ) {
        throw new Error("Choose a dedicated contact storage directory");
      }
      chmodSync(current, 0o700);
    }
  }
}

// Call after securing the parent. SQLite opens its own files by path and may
// also reopen rollback journals left by an interrupted transaction.
export function checkContactFile(file: string, inspectOnly = false) {
  const entry = lstatSync(file, { throwIfNoEntry: false });
  if (!entry) return undefined;
  if (
    !entry.isFile() ||
    entry.nlink !== 1 ||
    (process.platform !== "win32" &&
      (entry.uid !== process.geteuid?.() || (entry.mode & 0o022) !== 0))
  ) {
    throw new Error("Unsafe contact storage file");
  }
  if (process.platform !== "win32" && (entry.mode & 0o7777) !== 0o600) {
    if (inspectOnly) throw new Error("Unsafe legacy contact file permissions");
    chmodSync(file, 0o600);
  }
  return entry;
}

export function legacyQuarantineDir() {
  const directory = path.join(tmpdir(), "cwb-contact");
  if (!lstatSync(directory, { throwIfNoEntry: false })) return;
  if (process.platform === "win32")
    prepareWindowsContactStorage(directory, true);
  ensureContactDirectory(directory, true, true);
  const quarantine = path.join(directory, "quarantine");
  if (!lstatSync(quarantine, { throwIfNoEntry: false })) return;
  ensureContactDirectory(quarantine, true, true);
  return quarantine;
}

export function prepareContactDatabase(directory: string) {
  if (process.platform === "win32") prepareWindowsContactStorage(directory);
  ensureContactDirectory(directory);
  const file = path.join(directory, "contact-state.sqlite");
  if (!checkContactFile(file)) {
    try {
      closeSync(
        openSync(
          file,
          constants.O_WRONLY |
            constants.O_CREAT |
            constants.O_EXCL |
            (process.platform === "win32" ? 0 : constants.O_NOFOLLOW),
          0o600,
        ),
      );
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "EEXIST") throw error;
      checkContactFile(file);
    }
  }
  for (const suffix of ["-journal", "-wal", "-shm"])
    checkContactFile(file + suffix);
  return file;
}
