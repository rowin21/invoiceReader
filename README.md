# Invoice Reader AI

A monolithic Node.js monorepo application for extracting structured data from invoices using AI (Gemini, Claude, or OpenAI).

## Features
- **AI-Powered Extraction**: Support for Google Gemini 1.5 Flash, Claude 3.5, and GPT-4o.
- **Multi-Format Support**: Process PDF, JPG, PNG, DOCX, and XLSX invoices.
- **Handwriting Recognition**: Specialized handling for handwritten or scanned invoices.
- **Structured Data**: Always returns a standardized JSON schema.
- **Clean UI**: Minimalist React frontend with real-time status updates and JSON preview.

## Folder Structure
```text
invoice-reader/
├── client/         # React + Vite (Frontend)
├── server/         # Express + TypeScript (Backend)
├── shared/         # Shared TypeScript interfaces & schemas
├── .env.example    # Template for API keys
└── package.json    # Root scripts for monorepo management
```

## Prerequisites
- Node.js 18 or higher
- npm
- API keys for at least one provider (Gemini, Claude, or OpenAI)

## Setup Instructions

1. **Clone the repository**
2. **Install all dependencies**
   ```bash
   npm run install:all
   ```
3. **Configure environment variables**
   - Copy `.env.example` to `.env`
   - Add your API keys and select your preferred `AI_PROVIDER`
   ```bash
   cp .env.example .env
   ```
4. **Run in development mode**
   ```bash
   npm run dev
   ```
   - Client: http://localhost:5173
   - Server: http://localhost:5000

## Switching AI Providers
Simply change the `AI_PROVIDER` value in your `.env` file and restart the server:
- `AI_PROVIDER=gemini`
- `AI_PROVIDER=claude`
- `AI_PROVIDER=openai`

## API Documentation
### `POST /api/extract-invoice`
Extracts data from an invoice file.
- **Request**: `multipart/form-data`
- **Body**: `file` (the invoice file)
- **Response**:
  ```json
  {
    "success": true,
    "data": { ...invoiceData },
    "provider": "gemini"
  }
  ```

## Standard Invoice Schema
The application always returns the following keys (set to `null` if not found):
- `invoice_number`, `invoice_date`, `due_date`, `currency`
- `vendor`: `{ name, address, email, phone, tax_id }`
- `customer`: `{ name, address, email, phone }`
- `line_items`: `[{ description, quantity, unit_price, total }]`
- `subtotal`, `tax_amount`, `tax_rate`, `discount`, `total_amount`
- `payment_terms`, `notes`, `file_type`, `confidence_score`

## Testing Checklist
To ensure full functionality, test the following scenarios:
- [ ] Upload a PDF invoice
- [ ] Upload a JPG invoice photo
- [ ] Upload a handwritten invoice photo
- [ ] Upload a DOCX invoice
- [ ] Upload an XLSX invoice
- [ ] Switch `AI_PROVIDER` in `.env`, restart, and re-test
- [ ] Upload an invalid file type (e.g., .txt) and confirm the error message

## Troubleshooting
- **Missing API Key**: If the server fails to start, ensure the API key for your chosen `AI_PROVIDER` is present in `.env`.
- **CORS Errors**: Ensure the client is running on port 5173 and the server on port 5000.
- **Invalid JSON**: If the AI returns malformed JSON, the server will catch it and return a `422 Unprocessable Entity` error.
