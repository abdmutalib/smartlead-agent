import { Table, z } from "@botpress/runtime";

export default new Table({
  name: "LeadsTable",
  columns: {
    leadId: z.string(),
    name: z.string(),
    email: z.string(),
    company: z.string(),
    phone: z.string(),
    score: z.number(),
    grade: z.string(),
    summary: z.string(),
    bookedSlot: z.string(),
    notes: z.string(),
  },
});