import { llmsFullTxt, markdownResponse } from "@/lib/markdown"

export const dynamic = "force-static"

export const GET = () => markdownResponse(llmsFullTxt, "text/plain")
