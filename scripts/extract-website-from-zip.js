import AdmZip from 'adm-zip';
import path from 'path';
import fs from 'fs';

async function extractWebsiteFromZip(zipFilePath, outputDir) {
  try {
    // Ensure the output directory exists
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    const zip = new AdmZip(zipFilePath);
    const zipEntries = zip.getEntries(); // get all entries from zip

    console.log(`Extracting files from: ${zipFilePath}`);
    console.log(`Output directory: ${outputDir}`);

    let filesExtracted = 0;

    zipEntries.forEach(zipEntry => {
      // Check if the entry is a file (not a directory) and has a common web extension
      const entryNameLower = zipEntry.entryName.toLowerCase();
      const isWebFile = 
        entryNameLower.endsWith('.html') || 
        entryNameLower.endsWith('.css') || 
        entryNameLower.endsWith('.js') ||
        entryNameLower.endsWith('.jpg') || 
        entryNameLower.endsWith('.jpeg') ||
        entryNameLower.endsWith('.png') || 
        entryNameLower.endsWith('.gif') ||
        entryNameLower.endsWith('.svg') ||
        entryNameLower.endsWith('.webp') || // WebP 이미지 형식 추가
        entryNameLower.endsWith('.ico') ||  // 파비콘 아이콘 추가
        entryNameLower.endsWith('.json') || // JSON 데이터 파일 추가
        entryNameLower.endsWith('.xml') ||  // XML 데이터 파일 추가
        entryNameLower.endsWith('.txt') ||  // 텍스트 파일 추가
        entryNameLower.endsWith('.pdf') ||  // PDF 파일 추가
        entryNameLower.endsWith('.woff') || // 웹 폰트 형식 추가
        entryNameLower.endsWith('.woff2') ||
        entryNameLower.endsWith('.ttf') ||
        entryNameLower.endsWith('.otf');

      if (!zipEntry.isDirectory && isWebFile) {
        const fullPath = path.join(outputDir, zipEntry.entryName);
        const dirName = path.dirname(fullPath);

        // Ensure the directory for the file exists
        if (!fs.existsSync(dirName)) {
          fs.mkdirSync(dirName, { recursive: true });
        }

        // Extract the file
        fs.writeFileSync(fullPath, zipEntry.getData());
        console.log(`Extracted: ${fullPath}`);
        filesExtracted++;
      }
    });

    if (filesExtracted === 0) {
      console.log('No common web files found in the zip archive.');
    } else {
      console.log(`Successfully extracted ${filesExtracted} file(s).`);
    }

  } catch (e) {
    console.error(`Error extracting zip file: ${e}`);
  }
}

// --- Usage Example ---
// ⚠️ IMPORTANT: Replace these paths with your actual file and directory names.
const zipFile = './public/your-website.zip'; // 다운로드한 .zip 파일의 경로
const outputDirectory = './public/extracted-website'; // 추출된 파일이 저장될 폴더

// Call the function to start the extraction process
extractWebsiteFromZip(zipFile, outputDirectory);
