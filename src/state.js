// -----------------------------------------------------------------------------
// Last published index, kept under /data (the only writable volume) so a
// restart does not fire the "new index" scene trigger again for a period that
// was already announced. Best effort: an unreadable or unwritable file only
// means the next fetch may announce the current period once more.
// -----------------------------------------------------------------------------

import { readFile, writeFile } from 'node:fs/promises';

export const STATE_FILE = process.env.PELLET_STATE_FILE ?? '/data/last-index.json';

export async function loadLastIndex(file = STATE_FILE) {
  try {
    return JSON.parse(await readFile(file, 'utf8'));
  } catch {
    return null;
  }
}

export async function saveLastIndex(index, file = STATE_FILE) {
  try {
    await writeFile(file, JSON.stringify(index));
  } catch {
    // Read-only or missing volume: ignored on purpose.
  }
}
