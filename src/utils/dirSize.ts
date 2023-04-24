import { readdir, stat } from 'fs/promises';
import { join } from 'path';

export default async function dirSize(directory: string) {
  const files = await readdir(directory);
  const stats = files.map((file) => stat(join(directory, file)));

  return (await Promise.all(stats)).reduce(
    (accumulator, { size }) => accumulator + size,
    0
  );
}
