import * as xlsx from 'xlsx';
import mammoth from 'mammoth';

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
