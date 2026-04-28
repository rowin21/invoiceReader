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
        "name": string, 
        "address": string, 
        "email": string, 
        "phone": string, 
        "tax_id": string 
      },
      "customer": { 
        "name": string, 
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
    - job_number: Look for project-specific IDs or job references.
    - project_name & project_address: Look for "Ship To" or project location details.
    - check_number: Capture any reference to a payment check number if present.
    - line_items[].unit: Extract units like EA, LBS, HOURS, etc.
    - Format all numbers as plain numbers, no currency symbols or commas in the JSON values.
    - Return ONLY the JSON object. No other text.
  `;
};
