import { Autonomous, z } from "@botpress/runtime";

export default new Autonomous.Tool({
  name: "scoreLead",
  description: `Calculates a BANT qualification score (0-100) for a lead based on the conversation so far.
  Call this tool once you have gathered enough information about the lead's Budget, Authority, Need, and Timeline.
  A score of 70 or above means the lead is qualified and ready for human handoff.`,

  input: z.object({
    name: z.string().describe("Full name of the lead"),
    email: z.string().describe("Email address of the lead"),
    company: z.string().describe("Company or business name"),
    budget: z.enum(["under_1k", "1k_5k", "5k_20k", "over_20k"]).describe(
      "Monthly budget range the lead has indicated"
    ),
    hasAuthority: z.boolean().describe(
      "Whether the lead is a decision maker or has buying authority"
    ),
    needStrength: z.enum(["low", "medium", "high"]).describe(
      "How strong and urgent the lead's need is"
    ),
    timeline: z.enum(["immediate", "1_3_months", "3_6_months", "over_6_months"]).describe(
      "How soon the lead wants to get started"
    ),
    notes: z.string().optional().describe(
      "Any extra context from the conversation worth noting"
    ),
  }),

  output: z.object({
    score: z.number().describe("BANT qualification score from 0 to 100"),
    grade: z.enum(["hot", "warm", "cold"]).describe(
      "hot = score 70+, warm = 40-69, cold = below 40"
    ),
    summary: z.string().describe("One sentence summary of the lead quality"),
    readyForHandoff: z.boolean().describe(
      "True if score is 70 or above and lead should be passed to a human sales rep"
    ),
  }),

  handler: async ({ budget, hasAuthority, needStrength, timeline, name, company }) => {
    let score = 0;

    // Budget scoring (0-25 points)
    const budgetScore: Record<string, number> = {
      under_1k: 5,
      "1k_5k": 12,
      "5k_20k": 20,
      over_20k: 25,
    };
    score += budgetScore[budget] ?? 0;

    // Authority scoring (0-25 points)
    score += hasAuthority ? 25 : 8;

    // Need scoring (0-25 points)
    const needScore: Record<string, number> = {
      low: 5,
      medium: 15,
      high: 25,
    };
    score += needScore[needStrength] ?? 0;

    // Timeline scoring (0-25 points)
    const timelineScore: Record<string, number> = {
      immediate: 25,
      "1_3_months": 20,
      "3_6_months": 10,
      over_6_months: 3,
    };
    score += timelineScore[timeline] ?? 0;

    const grade = (score >= 70 ? "hot" : score >= 40 ? "warm" : "cold") as "hot" | "warm" | "cold";
    const readyForHandoff = score >= 70;

    const gradeLabel: Record<string, string> = {
      hot: "highly qualified",
      warm: "moderately qualified",
      cold: "not yet qualified",
    };

    const summary = `${name} from ${company} is ${gradeLabel[grade]} with a BANT score of ${score}/100.`;

    return { score, grade, summary, readyForHandoff };
  },
});