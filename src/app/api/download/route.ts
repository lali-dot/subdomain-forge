import { NextRequest, NextResponse } from "next/server";
import { generateResults, GeneratorOptions } from "@/lib/generator";

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const options: GeneratorOptions = {
            prefixes: body.prefixes || [],
            baseNames: body.baseNames || [],
            domains: body.domains || [],
            count: body.count || 50,
            mode: body.mode || "standard",
        };
        const results = generateResults(options);
        const text = results.map((r) => r.full).join("\n");
        return new NextResponse(text, {
            headers: {
                "Content-Type": "text/plain",
                "Content-Disposition": `attachment; filename="subdomains-${Date.now()}.txt"`,
            },
        });
    } catch {
        return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }
}