"use client";

import { useState } from "react";
import styles from "./page.module.css";

type Mode = "standard" | "realistic" | "complex";

export default function Home() {
  const [prefixText, setPrefixText] = useState("");
  const [baseText, setBaseText] = useState("");
  const [domainText, setDomainText] = useState("");
  const [mode, setMode] = useState<Mode>("standard");
  const [subdomains, setSubdomains] = useState<string[]>([]);
  const [selected, setSelected] = useState<string>("");
  const [finalResults, setFinalResults] = useState<string[]>([]);
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const parseLines = (text: string) =>
    text.split("\n").map((l) => l.trim()).filter(Boolean);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>, setter: (v: string) => void) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setter(ev.target?.result as string);
    reader.readAsText(file);
  };

  const generateSubdomains = async () => {
    const prefixes = parseLines(prefixText);
    const baseNames = parseLines(baseText);

    setLoading(true);
    try {
      const autoPrefixes = [
        "cloudcore", "cloudforge", "cloudpulse", "cloudgrid", "cloudstack", "cloudhub", "cloudnode", "cloudvault", "cloudbridge", "cloudstream",
        "techflow", "techcore", "techgrid", "techvault", "techpulse", "techhub", "techforge", "techstack", "techbridge", "techstream",
        "datapulse", "datacore", "datagrid", "datavault", "datastream", "databridge", "datalab", "datanode", "datasync", "datamind",
        "webstack", "webcore", "webflow", "webgrid", "webvault", "webhub", "webforge", "webpulse", "weblink", "webnode",
        "netcraft", "netcore", "netgrid", "netflow", "netvault", "nethub", "netnode", "netbridge", "netpulse", "netstack",
        "devpoint", "devcore", "devgrid", "devflow", "devvault", "devhub", "devstack", "devbridge", "devpulse", "devlab",
        "aicore", "aihub", "aigrid", "aivault", "aipulse", "aiforge", "aistream", "ainode", "aibridge", "aistack",
        "cybercore", "cyberhub", "cybervault", "cybergrid", "cyberpulse", "cyberforge", "cyberlink", "cybernode", "cyberbridge", "cyberstack",
        "classroom", "examoffice", "virtualcourt", "newspulse", "newsgrid", "newscore", "reviewhub", "reviewstack", "reviewpulse", "academycore",
        "skillforge", "learnhub", "studycore", "codeforge", "logiclane", "neuralnest", "systembridge", "pixelshift", "quantalab",
        "hostzone", "skyhub", "devpoint", "barnews", "barreview",
      ];

      const autoBase = [
        "autonomy", "cognition", "inference", "model", "agent", "reasoning", "synthesis", "abstraction", "learning", "training",
        "finetune", "embedding", "transformer", "attention", "diffusion", "classifier", "regression", "labeling", "dataset", "feature",
        "vectorization", "hyperparameter", "evaluation", "benchmark", "microservice", "container", "virtualization", "orchestration", "serverless", "function",
        "api", "endpoint", "webhook", "sdk", "library", "framework", "plugin", "extension", "module", "package",
        "repository", "registry", "build", "deploy", "release", "version", "commit", "branch", "merge", "diff",
        "patch", "review", "testing", "unit", "integration", "staging", "production", "sandbox",
        "encryption", "decryption", "hashing", "indexing", "search", "ranking", "recommendation", "analytics", "telemetry", "observability",
        "logging", "tracing", "event", "streaming", "batch", "realtime", "latency", "throughput",
        "scalability", "resilience", "redundancy", "failover", "backup", "restore", "compliance", "governance", "policy",
        "identity", "access", "authentication", "authorization", "session", "token", "automation", "devops", "mlops",
        "aiops", "simulation", "digitaltwin", "workflow", "jobscheduling",
      ];

      const prefixPool = prefixes.length > 0 ? prefixes : autoPrefixes;
      const basePool = baseNames.length > 0 ? baseNames : autoBase;
      const results: string[] = [];
      const seen = new Set<string>();
      let tries = 0;

      while (results.length < 50 && tries < 2000) {
        tries++;
        const sep = Math.random() < 0.7 ? "-" : ".";
        const base = basePool[Math.floor(Math.random() * basePool.length)];

        let prefixCount = 1;
        if (mode === "standard") prefixCount = Math.floor(Math.random() * 3) + 1;
        if (mode === "complex") prefixCount = Math.floor(Math.random() * 3) + 2;
        if (mode === "realistic") prefixCount = Math.random() < 0.7 ? 1 : 2;

        const shuffled = [...prefixPool].sort(() => Math.random() - 0.5);
        const chosen = shuffled.slice(0, Math.min(prefixCount, shuffled.length));
        const subdomain = chosen.join(sep) + "." + base;
        const clean = subdomain.toLowerCase().replace(/[^a-z0-9.\-]/g, "");

        if (!seen.has(clean)) {
          seen.add(clean);
          results.push(clean);
        }
      }

      setSubdomains(results);
      setSelected("");
      setFinalResults([]);
      setStep(2);
    } finally {
      setLoading(false);
    }
  };

  const applyToDomains = () => {
    if (!selected) {
      alert("Please pick a subdomain first!");
      return;
    }
    const domains = parseLines(domainText);
    const results = domains.length > 0
      ? domains.map((d) => `${selected}.${d.trim()}`)
      : [selected];
    setFinalResults(results);
    setStep(3);
  };

  const copyAll = () => {
    navigator.clipboard.writeText(finalResults.join("\n"));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const download = () => {
    const blob = new Blob([finalResults.join("\n")], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `subdomains-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main className={styles.main}>
      <div className={styles.bgGlow} />

      <header className={styles.header}>
        <div className={styles.logoRow}>
          <div className={styles.logo}>⬡</div>
          <span className={styles.logoText}>SubForge</span>
        </div>
        <h1 className={styles.title}>
          Subdomain <span className={styles.accent}>Generator</span>
        </h1>
        <p className={styles.subtitle}>
          Enter your word lists, pick a subdomain, apply to your domains.
        </p>

        <div className={styles.stepper}>
          {["Word Lists", "Pick Subdomain", "Apply & Export"].map((s, i) => (
            <div key={i} className={styles.stepWrap}>
              <div className={`${styles.stepCircle} ${step === i + 1 ? styles.stepCircleActive : ""} ${step > i + 1 ? styles.stepCircleDone : ""}`}>
                {step > i + 1 ? "✓" : i + 1}
              </div>
              <span className={`${styles.stepLabel} ${step === i + 1 ? styles.stepLabelActive : ""}`}>{s}</span>
              {i < 2 && <div className={`${styles.stepLine} ${step > i + 1 ? styles.stepLineDone : ""}`} />}
            </div>
          ))}
        </div>
      </header>

      {/* STEP 1 */}
      <section className={styles.card}>
        <div className={styles.cardHeader}>
          <div className={styles.cardIcon}>01</div>
          <div>
            <h2 className={styles.cardTitle}>Your Word Lists</h2>
            <p className={styles.cardDesc}>Enter prefixes and base names — one per line or upload a file.</p>
          </div>
        </div>

        <div className={styles.modeRow}>
          <span className={styles.modeLabel}>Combination depth:</span>
          {(["realistic", "standard", "complex"] as Mode[]).map((m) => (
            <button key={m} onClick={() => setMode(m)}
              className={`${styles.modeBtn} ${mode === m ? styles.modeBtnActive : ""}`}>
              {m === "realistic" ? "1–2 prefixes" : m === "standard" ? "1–3 prefixes" : "2–4 prefixes"}
            </button>
          ))}
        </div>

        <div className={styles.twoCol}>
          {/* PREFIXES */}
          <div className={styles.inputGroup}>
            <div className={styles.inputLabel}>
              <span className={styles.pill}>A</span>
              PREFIXES
              {prefixText && <span className={styles.counter}>{parseLines(prefixText).length} words</span>}
            </div>
            <textarea
              className={styles.textarea}
              rows={8}
              placeholder={"secure\nmessage\nrelay\nlogin\napi\n\n← optional, leave empty\n   for auto prefixes!"}
              value={prefixText}
              onChange={(e) => setPrefixText(e.target.value)}
            />
            <label className={styles.fileBtn}>
              <span>📂</span> Upload .txt
              <input type="file" accept=".txt" onChange={(e) => handleFile(e, setPrefixText)} hidden />
            </label>
          </div>

          {/* BASE NAMES */}
          <div className={styles.inputGroup}>
            <div className={styles.inputLabel}>
              <span className={styles.pill}>B</span>
              BASE NAMES
              {baseText && <span className={styles.counter}>{parseLines(baseText).length} words</span>}
            </div>
            <textarea
              className={styles.textarea}
              rows={8}
              placeholder={"nexora\nveltrix\ncorevia\nsendora\n\n← optional, leave empty\n   for auto names!"}
              value={baseText}
              onChange={(e) => setBaseText(e.target.value)}
            />
            <div style={{ display: "flex", gap: "8px", alignItems: "center", flexWrap: "wrap" }}>
              <label className={styles.fileBtn}>
                <span>📂</span> Upload .txt
                <input type="file" accept=".txt" onChange={(e) => handleFile(e, setBaseText)} hidden />
              </label>
              {baseText && (
                <button onClick={() => setBaseText("")} className={styles.clearBtn}>
                  ✕ Clear (use auto)
                </button>
              )}
            </div>
          </div>
        </div>

        <div className={styles.autoNotice}>
          ✨ <strong>Base Names are optional</strong> — leave that box empty and built-in names will be used automatically
        </div>

        <button onClick={generateSubdomains} disabled={loading} className={styles.primaryBtn}>
          {loading ? <><span className={styles.spinner} /> Generating...</> : "⚡ Generate 50 Subdomains"}
        </button>
      </section>

      {/* STEP 2 */}
      {subdomains.length > 0 && (
        <section className={styles.card}>
          <div className={styles.cardHeader}>
            <div className={styles.cardIcon}>02</div>
            <div>
              <h2 className={styles.cardTitle}>Pick Your Subdomain</h2>
              <p className={styles.cardDesc}>Click any subdomain below to select it, then scroll down to Step 3.</p>
            </div>
          </div>

          <div className={styles.subGrid}>
            {subdomains.map((s, i) => (
              <button
                key={i}
                onClick={() => setSelected(s)}
                className={`${styles.subChip} ${selected === s ? styles.subChipActive : ""}`}
              >
                <span className={styles.subIndex}>{String(i + 1).padStart(2, "0")}</span>
                {s}
              </button>
            ))}
          </div>

          {selected && (
            <div className={styles.selectedBanner}>
              <span className={styles.selectedLabel}>Selected</span>
              <span className={styles.selectedValue}>{selected}</span>
              <button onClick={() => setSelected("")} className={styles.clearBtn}>✕ Clear</button>
            </div>
          )}
        </section>
      )}

      {/* STEP 3 */}
      {subdomains.length > 0 && (
        <section className={styles.card}>
          <div className={styles.cardHeader}>
            <div className={styles.cardIcon}>03</div>
            <div>
              <h2 className={styles.cardTitle}>Your Domain List</h2>
              <p className={styles.cardDesc}>
                {selected
                  ? <><strong className={styles.accent}>{selected}</strong>.yourdomain.com</>
                  : "← Pick a subdomain in Step 2 first."}
                <span style={{ color: "#6b5a7e", marginLeft: "6px" }}>(optional — leave empty to just export the subdomain)</span>
              </p>
            </div>
          </div>

          <div className={styles.inputGroup}>
            <div className={styles.inputLabel}>
              DOMAINS
              {domainText && <span className={styles.counter}>{parseLines(domainText).length} domains</span>}
            </div>
            <textarea
              className={styles.textarea}
              rows={6}
              placeholder={"mydomain.com\nanotherdomain.net\nexample.org"}
              value={domainText}
              onChange={(e) => setDomainText(e.target.value)}
            />
            <label className={styles.fileBtn}>
              <span>📂</span> Upload .txt — supports up to 3,000 domains
              <input type="file" accept=".txt" onChange={(e) => handleFile(e, setDomainText)} hidden />
            </label>
          </div>

          <button onClick={applyToDomains} className={styles.primaryBtn} disabled={!selected}>
            🔗 Apply &amp; Build Final List
          </button>
        </section>
      )}

      {/* RESULTS */}
      {finalResults.length > 0 && (
        <section className={styles.card}>
          <div className={styles.resultsTop}>
            <div className={styles.cardHeader} style={{ marginBottom: 0 }}>
              <div className={styles.cardIcon} style={{ background: "#c084fc20", color: "#c084fc" }}>✓</div>
              <div>
                <h2 className={styles.cardTitle}>Final Results</h2>
                <p className={styles.cardDesc}>{finalResults.length} entries generated</p>
              </div>
            </div>
            <div className={styles.exportBtns}>
              <button onClick={copyAll} className={styles.outlineBtn}>
                {copied ? "✓ Copied!" : "⎘ Copy All"}
              </button>
              <button onClick={download} className={styles.primaryBtn} style={{ padding: "10px 24px", fontSize: "13px" }}>
                ↓ Export .txt
              </button>
            </div>
          </div>

          <div className={styles.resultsList}>
            {finalResults.slice(0, 200).map((r, i) => (
              <div key={i} className={styles.resultRow}>
                <span className={styles.resultIndex}>{i + 1}</span>
                <span>{r}</span>
              </div>
            ))}
            {finalResults.length > 200 && (
              <div className={styles.moreBanner}>
                Showing 200 of {finalResults.length} — download the file to see all
              </div>
            )}
          </div>
        </section>
      )}
    </main>
  );
}