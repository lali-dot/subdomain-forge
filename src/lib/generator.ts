export type GeneratorMode = "realistic" | "complex" | "standard";

export interface GeneratorOptions {
    prefixes: string[];
    baseNames: string[];
    domains: string[];
    count: number;
    mode: GeneratorMode;
}

export interface GeneratedResult {
    id: string;
    full: string;
    subdomain: string;
    domain: string;
}

const SEPARATORS = [".", "-"] as const;

function pickRandom<T>(arr: T[]): T {
    return arr[Math.floor(Math.random() * arr.length)];
}

function sanitize(s: string): string {
    return s.toLowerCase().trim().replace(/[^a-z0-9.\-]/g, "").replace(/\.{2,}/g, ".").replace(/-{2,}/g, "-");
}

function generateSubdomain(prefixes: string[], baseNames: string[], mode: GeneratorMode): string {
    const base = pickRandom(baseNames);
    const sep = pickRandom([...SEPARATORS]);

    let prefixCount: number;
    if (mode === "realistic") {
        prefixCount = Math.random() < 0.7 ? 1 : 2;
    } else if (mode === "complex") {
        prefixCount = Math.floor(Math.random() * 3) + 2;
    } else {
        prefixCount = Math.floor(Math.random() * 3) + 1;
    }

    const shuffled = [...prefixes].sort(() => Math.random() - 0.5);
    const chosen = shuffled.slice(0, Math.min(prefixCount, shuffled.length));
    const subdomain = chosen.join(sep);

    return sanitize(`${subdomain}.${base}`);
}

export function generateResults(options: GeneratorOptions): GeneratedResult[] {
    const { prefixes, baseNames, domains, mode } = options;

    if (!prefixes.length || !baseNames.length || !domains.length) return [];

    const results: GeneratedResult[] = [];

    for (const domain of domains) {
        const cleanDomain = sanitize(domain);
        if (!cleanDomain) continue;

        const subdomain = generateSubdomain(prefixes, baseNames, mode);
        const full = `${subdomain}.${cleanDomain}`;

        results.push({
            id: crypto.randomUUID(),
            full,
            subdomain,
            domain: cleanDomain,
        });
    }

    return results;
}