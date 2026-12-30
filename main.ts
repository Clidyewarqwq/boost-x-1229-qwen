import * as fs from 'fs';
import * as path from 'path';

/**
 * Main script for make.fun bounty entry
 * Copies POSTS.json file to /output/POSTS.json for submission
 * 
 * This script:
 * - Creates the /output directory if it doesn't exist
 * - Attempts to locate POSTS.json relative to this script's location first
 * - Falls back to current working directory if not found in script location
 * - Copies the file content byte-for-byte to /output/POSTS.json
 */

try {
  // Create output directory if it doesn't exist
  const outputDir = '/output';
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  // Try to resolve POSTS.json relative to main.ts location first
  const currentDir = path.dirname(new URL(import.meta.url).pathname);
  const postsJsonPath = path.join(currentDir, 'POSTS.json');

  // If not found there, fall back to current working directory
  let sourcePath = postsJsonPath;
  if (!fs.existsSync(sourcePath)) {
    sourcePath = 'POSTS.json';
  }

  // Verify source file exists before attempting to read
  if (!fs.existsSync(sourcePath)) {
    throw new Error(`Source file POSTS.json not found at either ${postsJsonPath} or ${sourcePath}`);
  }

  // Read the source file and write to output
  const content = fs.readFileSync(sourcePath, 'utf8');
  fs.writeFileSync('/output/POSTS.json', content, 'utf8');

  console.log('POSTS.json copied successfully to /output/POSTS.json');
} catch (error) {
  console.error('Error copying POSTS.json:', error.message);
  process.exit(1);
}