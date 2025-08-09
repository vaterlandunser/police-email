// ... (스크립트 상단 내용)

const fs = require('fs');
const path = require('path');
const AdmZip = require('adm-zip');

// Function to extract HTML, CSS, and JS files from a zip archive
function extractHtmlFromZip(zipFilePath, outputDir) {
  // Create an instance of AdmZip
  const zip = new AdmZip(zipFilePath);

  // Get all entries from the zip file
  const zipEntries = zip.getEntries();

  // Iterate over each entry
  zipEntries.forEach(zipEntry => {
    // Check if the entry is a file (not a directory) and has a .html, .css, or .js extension
    const entryNameLower = zipEntry.entryName.toLowerCase();
    if (!zipEntry.isDirectory && 
        (entryNameLower.endsWith('.html') || 
         entryNameLower.endsWith('.css') || 
         entryNameLower.endsWith('.js'))) {
      const fullPath = path.join(outputDir, zipEntry.entryName);
      const dirName = path.dirname(fullPath);

      // Ensure the directory for the file exists
      if (!fs.existsSync(dirName)) {
        fs.mkdirSync(dirName, { recursive: true });
      }

      // Extract the file
      fs.writeFileSync(fullPath, zipEntry.getData());
      console.log(`Extracted: ${fullPath}`);
      // No need to increment htmlFilesFound, as it's now for all relevant files
    }
  });
}

// --- Usage Example ---
// Replace 'path/to/your/file.zip' with the actual path to your zip file.
// Replace 'path/to/output/directory' with where you want to extract the HTML files.
const zipFile = './public/your-website.zip'; // 예시: 압축할 .zip 파일의 경로
const outputDirectory = './public/extracted-website'; // 예시: HTML 파일이 추출될 폴더 경로

// 이 함수를 호출하여 압축 해제 작업을 시작합니다.
extractHtmlFromZip(zipFile, outputDirectory);
