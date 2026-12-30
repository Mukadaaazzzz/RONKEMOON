import { readFile } from "node:fs/promises";
import path from "node:path";

export const dynamic = "force-static";

export async function GET() {
  const logo = await readFile(path.join(process.cwd(), "public", "logo.png"));

  return new Response(logo, {
    headers: {
      "Content-Type": "image/png",
    },
  });
}
