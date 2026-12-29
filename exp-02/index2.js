const fs = require('fs');
const path = require('path');

const dirPath = path.join(__dirname, 'demo-dir');
const filePath = path.join(dirPath, 'note.txt');
const renamedFilePath = path.join(dirPath, 'updated-note.txt');

fs.mkdirSync(dirPath, { recursive: true });
console.log('1. Directory created:', dirPath);

fs.writeFileSync(filePath, 'Hello, this is a file created using Node.js fs module.\n');
console.log('2. File created:', filePath);

const initialContent = fs.readFileSync(filePath, 'utf-8');
console.log('3. Read file content:\n' + initialContent);

fs.appendFileSync(filePath, 'This line was appended during the Update step.\n');
console.log('4. File updated (appended new content).');

const updatedContent = fs.readFileSync(filePath, 'utf-8');
console.log('5. Read updated content:\n' + updatedContent);

fs.renameSync(filePath, renamedFilePath);
console.log('6. File renamed to:', renamedFilePath);

const files = fs.readdirSync(dirPath);
console.log('7. Files in directory:', files);

fs.unlinkSync(renamedFilePath);
console.log('8. File deleted:', renamedFilePath);

fs.rmdirSync(dirPath);
console.log('9. Directory deleted:', dirPath);