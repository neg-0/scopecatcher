export type ChangeOrder = {
  id: string;
  subName: string;
  gcName: string;
  workDescription: string;
  laborHours?: number;
  laborRate?: number;
  materialCosts?: number;
  totalEstimate: number;
  status: 'draft' | 'pending_signature' | 'signed' | 'voided';
  createdAt: string;
  signedAt?: string;
  signatureImage?: string; // base64 for MVP
};

export type ExtractionResponse = {
  work_description: string;
  labor_hours?: number;
  material_costs?: number;
  total_estimate?: number;
  confidence: number;
};
