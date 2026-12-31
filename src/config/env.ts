import "dotenv/config";
import { z } from "zod";

const schema = z.object({
  DISCORD_TOKEN: z.string().min(1),
  DISCORD_CLIENT_ID: z.string().min(1),
  DISCORD_GUILD_ID: z.string().optional().default(""),
  BOT_ACTIVITY: z.string().optional().default("your favourite music")
});

export const env = schema.parse(process.env);
