import { Autonomous, z } from "@botpress/runtime";
import LeadsTable from "../tables/leadsTable";

export default new Autonomous.Tool({
  name: "logLead",
  description: `Saves a lead's information and qualification score to the leads database.
  Call this tool after scoreLead has been called and you have a score.
  Always log the lead regardless of their score — both qualified and unqualified leads should be saved.`,

  input: z.object({
    name: z.string().describe("Full name of the lead"),
    email: z.string().describe("Email address of the lead"),
    company: z.string().describe("Company or business name"),
    phone: z.string().optional().describe("Phone number if provided"),
    score: z.number().describe("BANT score from the scoreLead tool"),
    grade: z.enum(["hot", "warm", "cold"]).describe("Lead grade from the scoreLead tool"),
    summary: z.string().describe("Lead summary from the scoreLead tool"),
    bookedSlot: z.string().optional().describe(
      "The slot label the lead selected if they booked a call"
    ),
    notes: z.string().optional().describe(
      "Any additional notes from the conversation"
    ),
  }),

  output: z.object({
    success: z.boolean().describe("Whether the lead was saved successfully"),
    leadId: z.string().describe("Unique ID assigned to this lead record"),
    message: z.string().describe("Confirmation message"),
  }),

  handler: async ({ name, email, company, phone, score, grade, summary, bookedSlot, notes }, ctx) => {
    const leadId = `lead_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;

try {
      await LeadsTable.createRows({
        rows: [{
          leadId,
          name,
          email,
          company,
          phone: phone ?? "not provided",
          score,
          grade,
          summary,
          bookedSlot: bookedSlot ?? "no call booked",
          notes: notes ?? "none",
        }],
      });

      console.log(`Lead saved to table: ${leadId} — ${name} (${grade.toUpperCase()}, ${score}/100)`);
    } catch (err) {
      console.error("Failed to save lead to table:", err);
    }

    const gradeEmoji: Record<string, string> = {
      hot: "🔥",
      warm: "🌤",
      cold: "❄️",
    };

    const message = `Lead saved successfully. ${gradeEmoji[grade]} ${name} from ${company} — Score: ${score}/100 (${grade.toUpperCase()})`;

    return { success: true, leadId, message };
  },
});