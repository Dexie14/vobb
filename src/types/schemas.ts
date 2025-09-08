import { z } from "zod";

export const dealSchema = z.object({
  id: z.string().optional(), // optional when creating new
  clientId: z.string().min(1, "Client is required"),
  clientName: z.string().min(1, "Client name is required"),
  productId: z.string().min(1, "Product is required"),
  productName: z.string().min(1, "Product name is required"),
  stage: z.enum([
    "Lead Generated",
    "Contacted",
    "Application Submitted",
    "Application Under Review",
    "Deal Finalized",
    "Payment Confirmed",
    "Completed",
    "Lost",
  ]),
  createdDate: z.string().optional(),
  notes: z.string().optional(),
});

export type Deal = z.infer<typeof dealSchema>;
