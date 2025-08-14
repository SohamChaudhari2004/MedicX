import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const uploadDir = path.join(process.cwd(), "public", "uploads");
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    const form = await request.formData();

    const patientName = form.get("patientName")?.toString() || null;
    const doctorName = form.get("doctorName")?.toString() || null;
    const date = form.get("date")?.toString() || null;
    const medications = form.get("medications")?.toString() || null;

    const attachments: string[] = [];
    const files = form.getAll("attachments");

    for (const f of files) {
      // Web File object
      const file: any = f as any;
      if (file && typeof file.arrayBuffer === "function") {
        const buffer = Buffer.from(await file.arrayBuffer());
        const safeName = `${Date.now()}-${(file.name || "file").replace(
          /[^a-zA-Z0-9._-]/g,
          "_"
        )}`;
        const outPath = path.join(uploadDir, safeName);
        // write buffer as any to satisfy Node typings in this environment
        fs.writeFileSync(outPath, buffer as any);
        attachments.push(`/uploads/${safeName}`);
      }
    }

    const id = Date.now().toString();
    const created = {
      id,
      patientName,
      doctorName,
      date,
      medications,
      attachments,
    };

    return NextResponse.json(created);
  } catch (err: any) {
    console.error("Error handling prescription upload", err);
    return NextResponse.json(
      { error: err?.message || "Server error" },
      { status: 500 }
    );
  }
}
