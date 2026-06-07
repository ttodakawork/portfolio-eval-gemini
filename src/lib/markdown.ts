import fs from 'fs';
import path from 'path';

export async function getMarkdownContent(filename: string) {
  const filePath = path.join(process.cwd(), 'data', filename);
  const fileContents = fs.readFileSync(filePath, 'utf8');
  return fileContents;
}
