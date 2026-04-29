import * as xlsx from 'xlsx';
import mammoth from 'mammoth';
import pdf from 'pdf-parse';

export interface ProcessedFile {
  base64: string;
  mimeType: string;
  fileType: string;
}

export const processFile = async (
  buffer: Buffer,
  mimeType: string
): Promise<ProcessedFile> => {
  let fileType = 'document';
  let finalBase64 = buffer.toString('base64');
  let finalMimeType = mimeType;

  if (mimeType.includes('image')) {
    fileType = 'image';
  } else if (mimeType === 'application/pdf') {
    fileType = 'pdf';
    try {
      const data = await pdf(buffer);
      if (data.text && data.text.trim().length > 0) {
        // If we can get text, we'll provide it as a fallback for text-only models
        // But we keep the original base64/mimeType for vision models like Gemini/Claude
        // We'll let the provider decide which to use
      }
    } catch (e) {
      console.error('PDF Text Extraction failed:', e);
    }
  } else if (
    mimeType === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' ||
    mimeType === 'application/vnd.ms-excel'
  ) {
    fileType = 'xlsx';
    const workbook = xlsx.read(buffer, { type: 'buffer' });
    let text = '';
    workbook.SheetNames.forEach((sheetName) => {
      const worksheet = workbook.Sheets[sheetName];
      text += xlsx.utils.sheet_to_txt(worksheet);
    });
    finalBase64 = Buffer.from(text).toString('base64');
    finalMimeType = 'text/plain';
  } else if (
    mimeType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
    mimeType === 'application/msword'
  ) {
    fileType = 'docx';
    const result = await mammoth.extractRawText({ buffer });
    finalBase64 = Buffer.from(result.value).toString('base64');
    finalMimeType = 'text/plain';
  }

  return {
    base64: finalBase64,
    mimeType: finalMimeType,
    fileType: fileType,
  };
};
