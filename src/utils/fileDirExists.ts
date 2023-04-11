import { access } from 'fs/promises';

// checks if a file or directory exists, async
export default async function fileDirExists(path: string) {
  try {
    await access(path);

    // no error === exists
    return true;
  } catch (error) {
    // error === exists
    return false;
  }
}
