export const buildPrompt = (fileType: string): string => {
  return `
    You are an expert invoice processing assistant. 
    Extract the following information from the provided invoice file (type: ${fileType}) and return it as a clean JSON object.
    
    JSON STRUCTURE:
    {
      "invoice_number": string,
      "invoice_date": string (ISO format or as seen),
      "due_date": string,
      "currency": string (e.g. USD, EUR, $),
      "job_number": string,
      "project_name": string,
      "project_address": string,
      "check_number": string,
      "vendor": { 
        "name": string (The entity SENDING the bill. Look for "From", "Remit To", or "Received From"), 
        "address": string, 
        "email": string, 
        "phone": string, 
        "tax_id": string 
      },
      "customer": { 
        "name": string (The entity PAYING the bill. Look for "Bill To", "Sold To", or "Client"), 
        "address": string, 
        "email": string, 
        "phone": string 
      },
      "line_items": [
        { 
          "description": string, 
          "quantity": number, 
          "unit": string,
          "unit_price": number, 
          "total": number 
        }
      ],
      "subtotal": number,
      "tax_amount": number,
      "tax_rate": number (as decimal, e.g. 0.08 for 8%),
      "discount": number,
      "total_amount": number,
      "payment_terms": string,
      "notes": string
    }
    
    SPECIAL INSTRUCTIONS:
    - currency: Extract the currency symbol (e.g. $, £, €) exactly as it appears on the invoice. Prefer symbols over ISO codes (USD, EUR) if the symbol is visible.
    - invoice_number: The primary identification number for the invoice itself. Look for labels like "Invoice #", "Inv No", or "Bill No". Only remove leading special characters like "##", "#", or "-" if they appear at the very start. DO NOT remove internal characters or prefixes that are part of the ID (e.g. keep "L-101" exactly as is).
    - job_number: A reference number for the specific work or project, separate from the invoice number. Look for "Job #", "Project #", "Work Order", or "WO #". If a number is clearly a project reference, put it here, not in invoice_number.
    - project_name & project_address: LEAVE AS NULL if there is no separate "Ship To" or "Project" section. DO NOT COPY CUSTOMER DATA HERE.
    - vendor vs customer: The Vendor is the one charging money (look for "Received From", "Remit To", or big company logos). The Customer is the one being billed (look for "Bill To", "Sold To", or "Client").
    - line_items: Extract only the actual data rows. NEVER include header rows, subheader rows, or generic labels like "Col1", "Col2", "Description", "Total", etc., as items in the array.
    - Table Headers: When processing data from Excel or tables, completely ignore generic headers like "Col1", "Col2", "Column 1", etc. Do not treat them as data.
    - line_items[].unit: Extract units like EA, LBS, HOURS, etc.
    - Format all numbers as plain numbers, no currency symbols or commas in the JSON values.
    - Return ONLY the JSON object. No other text.
  `;
};
