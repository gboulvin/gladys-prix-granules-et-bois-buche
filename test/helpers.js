import { readFile, mkdtemp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

export const html = await readFile(new URL('./fixtures/propellet.html', import.meta.url), 'utf8');

// A fetch stand-in serving the fixture: tests never touch the network.
export const fakeFetch =
  (body = html, ok = true, status = 200) =>
  async () => ({
    ok,
    status,
    text: async () => body,
  });

export async function tempStateFile() {
  return join(await mkdtemp(join(tmpdir(), 'pellet-')), 'state.json');
}
