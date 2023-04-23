import { mkdir, readdir, copyFile, stat } from 'fs/promises';
import { join } from 'path';

import fileDirExists from './fileDirExists';

export default async function copyRecursive(src: string, dest: string) {
  const exists = await fileDirExists(src);
  if (exists) {
    const stats = await stat(src);
    const isDirectory = stats.isDirectory();
    if (isDirectory) {
      await mkdir(dest).catch((r) => r); // ignore EEXIST error
      (await readdir(src)).forEach(async (childItemName: string) => {
        copyRecursive(join(src, childItemName), join(dest, childItemName));
      });
    } else {
      await copyFile(src, dest);
    }
  }
}
