const fs = require('fs');
const path = require('path');

// Simple PDF text extraction
const pdfPath = 'Ashutosh Deshmukh - Node Js Developer.pdf';
const pdfBuffer = fs.readFileSync(pdfPath);

// Convert buffer to string and extract text between stream markers
const pdfText = pdfBuffer.toString('latin1');

// Extract text content from PDF streams
const textMatches = pdfText.match(/\(([^)]+)\)/g);
let extractedText = '';

if (textMatches) {
  extractedText = textMatches
    .map(match => match.slice(1, -1))
    .join(' ')
    .replace(/\\n/g, '\n')
    .replace(/\\\(/g, '(')
    .replace(/\\\)/g, ')')
    .replace(/\\\\/g, '\\');
}

console.log(extractedText);
