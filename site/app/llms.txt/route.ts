import { llmsTxt, markdownResponse } from "@/lib/markdown"

export const dynamic = "force-static"

export const GET = () => markdownResponse(llmsTxt, "text/plain")
