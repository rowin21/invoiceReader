import { Router, Request, Response, NextFunction } from 'express';
import { upload } from '../middleware/upload';
import { extractInvoiceData } from '../services/invoiceExtractor';
import { aiConfig } from '../config/aiConfig';

const router = Router();

router.post(
  '/extract-invoice',
  upload.single('file'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      if (!req.file) {
        return res.status(400).json({ success: false, error: 'No file uploaded' });
      }

      const fileType = req.body.fileType || 'pdf'; // Default to pdf if not provided
      const data = await extractInvoiceData(req.file.buffer, req.file.mimetype, fileType);

      res.json({
        success: true,
        data: data,
        provider: aiConfig.provider,
      });
    } catch (error) {
      next(error);
    }
  }
);

export default router;
