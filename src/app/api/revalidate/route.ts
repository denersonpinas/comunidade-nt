import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";

/**
 * Webhook de revalidação sob demanda (ISR).
 *
 * Configure no WordPress (ex: via plugin de webhook) para chamar:
 *   POST /api/revalidate?secret=REVALIDATE_SECRET
 *   Body: { "path": "/blog/meu-post" }  ou  { "tag": "posts" }
 */
const bodySchema = z
  .object({
    path: z.string().optional(),
    tag: z.string().optional(),
  })
  .refine((data) => data.path || data.tag, {
    message: "Informe 'path' ou 'tag' para revalidar.",
  });

export async function POST(request: NextRequest) {
  const secret = request.nextUrl.searchParams.get("secret");

  if (secret !== process.env.REVALIDATE_SECRET) {
    return NextResponse.json({ message: "Token inválido." }, { status: 401 });
  }

  const parsed = bodySchema.safeParse(await request.json().catch(() => ({})));

  if (!parsed.success) {
    return NextResponse.json({ message: parsed.error.message }, { status: 400 });
  }

  const { path, tag } = parsed.data;

  if (path) revalidatePath(path);
  if (tag) revalidateTag(tag);

  return NextResponse.json({ revalidated: true, path: path ?? null, tag: tag ?? null });
}
