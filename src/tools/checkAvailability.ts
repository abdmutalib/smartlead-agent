import { Autonomous, z } from "@botpress/runtime";

export default new Autonomous.Tool({
  name: "checkAvailability",
  description: `Returns a list of available time slots for a sales call.
  Call this tool after a lead has been scored as warm or hot and they have expressed interest in booking a call.
  Present the slots to the lead and ask them to pick one.`,

  input: z.object({
    timezone: z.string().optional().describe(
      "The lead's timezone if mentioned, e.g. 'EST', 'GMT+1'. Defaults to UTC."
    ),
  }),

  output: z.object({
    slots: z.array(z.object({
      id: z.string().describe("Unique slot identifier"),
      label: z.string().describe("Human readable date and time, e.g. 'Monday March 24 at 2:00 PM UTC'"),
      isoTime: z.string().describe("ISO 8601 formatted time string"),
    })).describe("List of available booking slots"),
    bookingMessage: z.string().describe(
      "A ready-to-send message listing the available slots for the lead"
    ),
  }),

  handler: async ({ timezone }) => {
    const tz = timezone ?? "UTC";

    // Generate slots for the next 5 business days
    const slots = [];
    const now = new Date();
    let daysAdded = 0;
    let dayOffset = 1;

    while (daysAdded < 5) {
      const date = new Date(now);
      date.setDate(now.getDate() + dayOffset);
      dayOffset++;

      // Skip weekends
      const dayOfWeek = date.getDay();
      if (dayOfWeek === 0 || dayOfWeek === 6) continue;

      // Two slots per day: 10am and 2pm UTC
      const hours = [10, 14];
      for (const hour of hours) {
        date.setUTCHours(hour, 0, 0, 0);

        const dayName = date.toLocaleDateString("en-US", {
          weekday: "long",
          month: "long",
          day: "numeric",
          timeZone: "UTC",
        });

        const timeLabel = hour === 10 ? "10:00 AM" : "2:00 PM";

        slots.push({
          id: `slot_${date.getTime()}`,
          label: `${dayName} at ${timeLabel} ${tz}`,
          isoTime: date.toISOString(),
        });
      }

      daysAdded++;
    }

    const slotList = slots
      .map((s, i) => `  ${i + 1}. ${s.label}`)
      .join("\n");

    const bookingMessage = `Here are the next available slots for a quick 30-minute call:\n\n${slotList}\n\nWhich one works best for you?`;

    return { slots, bookingMessage };
  },
});