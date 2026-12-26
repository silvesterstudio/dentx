import { handleFeedback, type FeedbackEnv } from "../lib/feedback";

// Only /api/* reaches this Worker (run_worker_first in wrangler.jsonc). Every
// page and image is served directly from the static files in /out.
const worker = {
  async fetch(req: Request, env: FeedbackEnv): Promise<Response> {
    if (new URL(req.url).pathname !== "/api/feedback") {
      return Response.json({ ok: false, error: "not_found" }, { status: 404 });
    }
    if (req.method !== "POST") {
      return new Response(null, { status: 405, headers: { Allow: "POST" } });
    }
    return handleFeedback(req, env, { strict: true });
  },
};

export default worker;
