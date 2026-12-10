import type { APIRoute } from "astro";

import { resumeJson } from "@/lib/machine-profile";

export const GET: APIRoute = ({ site }) =>
  new Response(JSON.stringify(resumeJson(site!), null, 2), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
