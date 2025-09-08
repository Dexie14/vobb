export type Stage =
  | "Lead Generated"
  | "Contacted"
  | "Application Submitted"
  | "Application Under Review"
  | "Deal Finalized"
  | "Payment Confirmed"
  | "Completed"
  | "Lost";

export interface Deal {
  id?: string;
  clientId: string;
  clientName: string;
  productId: string;
  productName: string;
  stage: Stage;
  createdDate: string;
  notes?: string;
}

export interface Product {
  id: string;
  name: string;
}
export interface Client {
  id: string;
  name: string;
}
