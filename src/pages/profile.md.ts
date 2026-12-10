import type { APIRoute } from "astro";

import { profileMarkdown } from "@/lib/machine-profile";

export const GET: APIRoute = ({ site }) =>
  new Response(profileMarkdown(site!), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
