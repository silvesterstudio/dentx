import { handleFeedback } from "@/lib/feedback";

// The ".server.ts" extension keeps this route out of the static Cloudflare
// build (see pageExtensions in next.config.ts); there, cloudflare/worker.ts
// answers /api/feedback instead.
export const runtime = "nodejs";

export async function POST(req: Request) {
  return handleFeedback(req, {
    TELEGRAM_BOT_TOKEN: process.env.TELEGRAM_BOT_TOKEN,
    TELEGRAM_CHAT_ID: process.env.TELEGRAM_CHAT_ID,
  });
}
