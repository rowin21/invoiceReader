import { Router, Request, Response, NextFunction } from 'express';
import { upload } from '../middleware/upload';
import { extractInvoiceData, extractInvoiceDataFromAll } from '../services/invoiceExtractor';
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

      const fileType = req.body.fileType || 'pdf'; 
      const requestedProvider = req.body.provider;
      
      if (requestedProvider === 'all') {
        const results = await extractInvoiceDataFromAll(req.file.buffer, req.file.mimetype, fileType);
        return res.json({
          success: true,
          results: results,
          provider: 'all'
        });
      }

      const data = await extractInvoiceData(req.file.buffer, req.file.mimetype, fileType, requestedProvider);

      res.json({
        success: true,
        data: data,
        provider: requestedProvider || aiConfig.provider,
      });
    } catch (error) {
      next(error);
    }
  }
);

export default router;
