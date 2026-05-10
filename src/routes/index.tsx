import { createFileRoute } from "@tanstack/react-router";
import * as React from "react";
import { Button } from "@/components/ui/button";
import { useGitHubRepo } from "@/hooks/use-github-repo";
import {
  Copy,
  Check,
  Terminal,
  FolderTree,
  Database,
  Layers,
  Code2,
  Zap,
  Paintbrush,
  Star,
  GitFork,
  AlertCircle,
  RefreshCw,
  ArrowRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  component: Home,
});

const STACK = [
  "React 19",
  "TanStack Router",
  "TanStack Query",
  "Vite 8",
  "shadcn/ui",
  "Tailwind v4",
  "TypeScript",
  "Bun",
];

const FEATURES = [
  {
    icon: FolderTree,
    label: "TanStack Router",
    title: "File-Based Routing",
    desc: "Type-safe navigation with automatic code splitting. Routes are files — zero config, full TypeScript autocomplete on every link.",
    code: "src/routes/hello.tsx  →  /hello",
    span: "md:col-span-2",
  },
  {
    icon: Database,
    label: "TanStack Query",
    title: "Smart Caching",
    desc: "Automatic background refetching, stale-while-revalidate, and query invalidation out of the box.",
    code: null,
    span: "md:col-span-1",
  },
  {
    icon: Layers,
    label: "shadcn/ui",
    title: "Your Components",
    desc: "Accessible, styled components you own. Not a dependency — the source lives in your repo.",
    code: null,
    span: "md:col-span-1",
  },
  {
    icon: Zap,
    label: "Vite 8",
    title: "Instant HMR",
    desc: "Sub-millisecond hot module replacement. The build tool gets completely out of your way.",
    code: "bun dev  →  localhost:5173",
    span: "md:col-span-2",
  },
  {
    icon: Code2,
    label: "TypeScript",
    title: "End-to-End Types",
    desc: "Routes, query keys, and component props typed end-to-end. Catch mistakes before the browser does.",
    code: null,
    span: "md:col-span-1",
  },
  {
    icon: Paintbrush,
    label: "Tailwind v4",
    title: "Modern CSS",
    desc: "OKLCH colors, zero config file, and native CSS layering with the new Vite plugin.",
    code: null,
    span: "md:col-span-1",
  },
];

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = React.useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(text).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={copy}
      aria-label={copied ? "Copied!" : "Copy to clipboard"}
      className="p-2 rounded text-white/45 hover:text-white/80 hover:bg-white/[0.06] transition-all"
    >
      {copied ? (
        <Check className="w-3.5 h-3.5 text-white/60" />
      ) : (
        <Copy className="w-3.5 h-3.5" />
      )}
    </button>
  );
}

function RepoCard({ repo }: { repo: string }) {
  const { data, isLoading, error, refetch, isFetching } = useGitHubRepo(repo);

  return (
    <div className="rounded-xl border border-white/[0.22] bg-white/[0.07] p-5">
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className={cn(
              "w-1.5 h-1.5 rounded-full shrink-0",
              isLoading || isFetching
                ? "bg-white/25 animate-pulse"
                : error
                  ? "bg-red-400/50"
                  : "bg-emerald-400/50",
            )}
          />
          <code className="text-[11px] font-mono text-white/60 truncate">
            {repo}
          </code>
        </div>
        <button
          onClick={() => refetch()}
          disabled={isFetching}
          className="p-1 rounded text-white/40 hover:text-white/70 transition-all disabled:opacity-30 shrink-0"
        >
          <RefreshCw className={cn("w-3 h-3", isFetching && "animate-spin")} />
        </button>
      </div>

      <div className="mb-1">
        <span className="text-[10px] font-mono text-white/40 px-2 py-0.5 rounded border border-white/[0.16] bg-white/[0.07]">
          {`queryKey: ["github-repo", "${repo}"]`}
        </span>
      </div>

      <div className="mt-3">
        {isLoading && (
          <div className="space-y-2 py-1">
            <div className="h-2.5 rounded-full bg-white/5 animate-pulse w-4/5" />
            <div className="h-2.5 rounded-full bg-white/5 animate-pulse w-3/5" />
          </div>
        )}

        {error && (
          <p className="text-xs text-red-400/60 flex items-center gap-1.5 py-1">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            Failed — GitHub rate limit. Try refreshing in 60s.
          </p>
        )}

        {data && (
          <>
            <p className="text-sm text-white/65 leading-relaxed mb-3 line-clamp-2">
              {data.description}
            </p>
            <div className="flex gap-5 pt-3 border-t border-white/[0.12]">
              {[
                { icon: Star, value: data.stargazers_count },
                { icon: GitFork, value: data.forks_count },
                { icon: AlertCircle, value: data.open_issues_count },
              ].map(({ icon: Icon, value }, i) => (
                <div
                  key={i}
                  className="flex items-center gap-1.5 text-xs text-white/60"
                >
                  <Icon className="w-3 h-3" />
                  <span className="font-mono">{value.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

const DISPLAY = { fontFamily: "var(--font-display, inherit)" };

function Home() {
  return (
    <div className="min-h-screen bg-[oklch(0.09_0_0)] text-white">
      {/* ── Hero ──────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6 py-24">
        {/* grid backdrop */}
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: [
              "linear-gradient(oklch(1 0 0 / 0.07) 1px, transparent 1px)",
              "linear-gradient(90deg, oklch(1 0 0 / 0.07) 1px, transparent 1px)",
            ].join(", "),
            backgroundSize: "44px 44px",
          }}
        />
        {/* top radial glow */}
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 80% 45% at 50% -2%, oklch(1 0 0 / 0.14) 0%, transparent 65%)",
          }}
        />
        {/* bottom fade */}
        <div
          aria-hidden
          className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none bg-gradient-to-t from-[oklch(0.09_0_0)] to-transparent"
        />
        {/* ghost code in bg */}
        <div
          aria-hidden
          className="absolute right-8 top-[22%] text-white/[0.06] font-mono text-xs leading-7 select-none pointer-events-none hidden xl:block text-right"
        >
          <div>{"import { useQuery } from '@tanstack/react-query'"}</div>
          <div>
            {"import { createFileRoute } from '@tanstack/react-router'"}
          </div>
          <div>{""}</div>
          <div>
            {"export const Route = createFileRoute('/')({ component: Home })"}
          </div>
          <div>{""}</div>
          <div>{"function Home() {"}</div>
          <div>{"  const { data } = useGitHubRepo('TanStack/router')"}</div>
          <div>{"  return <div>{data?.stargazers_count}</div>"}</div>
          <div>{"}"}</div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center w-full">
          {/* live pill */}
          <div
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-white/[0.22] bg-white/[0.09] text-[11px] text-white/60 mb-10"
            style={{ animation: "fadeUp 0.5s ease-out both" }}
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white/30 opacity-75" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-white/50" />
            </span>
            Production-ready starter template
          </div>

          {/* headline */}
          <h1
            className="font-black leading-[0.88] tracking-tight text-white mb-5"
            style={{
              ...DISPLAY,
              fontSize: "clamp(3rem, 9vw, 7.5rem)",
              animation: "fadeUp 0.6s ease-out 0.08s both",
            }}
          >
            Start building.
            <br />
            <span
              style={{
                background:
                  "linear-gradient(90deg, oklch(0.5 0 0), oklch(0.95 0 0) 45%, oklch(0.5 0 0))",
                backgroundSize: "300% auto",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                animation: "shimmer 5s linear infinite",
                display: "inline-block",
              }}
            >
              Ship your dream.
            </span>
          </h1>

          {/* subheading */}
          <p
            className="text-base text-white/65 max-w-md mx-auto mb-12 leading-relaxed"
            style={{ animation: "fadeUp 0.6s ease-out 0.16s both" }}
          >
            Modern React stack with file-based routing, server state management,
            and beautiful components — configured and ready from commit one.
          </p>

          {/* terminal */}
          <div
            className="max-w-sm mx-auto mb-10"
            style={{ animation: "fadeUp 0.6s ease-out 0.24s both" }}
          >
            <div className="rounded-lg border border-white/[0.22] bg-[oklch(0.13_0_0)] overflow-hidden text-left">
              <div className="px-4 py-2.5 border-b border-white/[0.12] flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-white/[0.09]" />
                <span className="w-2 h-2 rounded-full bg-white/[0.09]" />
                <span className="w-2 h-2 rounded-full bg-white/[0.09]" />
                <span className="text-[10px] font-mono text-white/[0.15] ml-2">
                  Terminal
                </span>
              </div>
              <div className="p-4 space-y-2">
                <div className="flex items-center gap-2.5">
                  <Terminal className="w-3 h-3 text-white/40 shrink-0" />
                  <code className="font-mono text-[12px] text-white/68">
                    git clone &lt;your-repo&gt; my-app
                  </code>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <Terminal className="w-3 h-3 text-white/40 shrink-0" />
                    <code className="font-mono text-[12px] text-white/68">
                      bun install{" "}
                      <span className="text-white/45">&amp;&amp;</span> bun dev
                    </code>
                  </div>
                  <CopyButton text="bun install && bun dev" />
                </div>
              </div>
            </div>
          </div>

          {/* stack badges */}
          <div
            className="flex flex-wrap items-center justify-center gap-2"
            style={{ animation: "fadeUp 0.6s ease-out 0.32s both" }}
          >
            {STACK.map((name) => (
              <span
                key={name}
                className="px-3 py-1 rounded-full text-[11px] text-white/60 border border-white/[0.20] bg-white/[0.07] hover:border-white/[0.35] hover:text-white/75 transition-colors cursor-default"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ──────────────────────────────────────────── */}
      <section className="max-w-5xl mx-auto px-6 pb-28">
        <div className="mb-12">
          <p className="text-[11px] font-mono text-white/40 uppercase tracking-[0.14em] mb-3">
            The Stack
          </p>
          <h2 className="text-4xl font-bold text-white/95" style={DISPLAY}>
            Everything you need.
          </h2>
          <p className="text-white/60 mt-2 text-sm">
            Handpicked tools that compose beautifully together.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {FEATURES.map((f, i) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className={cn(
                  "group rounded-xl border border-white/[0.20] bg-white/[0.06] p-5",
                  "hover:border-white/[0.35] hover:bg-white/[0.09] transition-all duration-200",
                  f.span,
                )}
                style={{ animation: `fadeUp 0.5s ease-out ${i * 0.07}s both` }}
              >
                <div className="flex items-start justify-between gap-2 mb-4">
                  <div className="p-2 rounded-lg border border-white/[0.20] bg-white/[0.12] group-hover:border-white/[0.30] transition-colors">
                    <Icon className="w-4 h-4 text-white/68" />
                  </div>
                  <span className="text-[10px] font-mono text-white/40 pt-1">
                    {f.label}
                  </span>
                </div>
                <h3 className="text-sm font-semibold text-white/90 mb-1.5">
                  {f.title}
                </h3>
                <p className="text-[13px] text-white/62 leading-relaxed">
                  {f.desc}
                </p>
                {f.code && (
                  <div className="mt-4 px-3 py-2 rounded-md bg-[oklch(0.12_0_0)] border border-white/[0.12]">
                    <code className="text-[11px] font-mono text-white/45">
                      {f.code}
                    </code>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ── Query Demo ────────────────────────────────────────── */}
      <section className="max-w-5xl mx-auto px-6 py-24 border-t border-white/[0.12]">
        <div className="mb-12">
          <p className="text-[11px] font-mono text-white/40 uppercase tracking-[0.14em] mb-3">
            Live Demo
          </p>
          <h2 className="text-4xl font-bold text-white/95" style={DISPLAY}>
            TanStack Query, live.
          </h2>
          <p className="text-white/60 mt-2 text-sm">
            Real GitHub API data. The hook in{" "}
            <code className="font-mono text-white/68 text-[11px]">
              src/hooks/api.ts
            </code>{" "}
            is running right now.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 items-start">
          {/* code snippet */}
          <div className="rounded-xl border border-white/[0.22] overflow-hidden">
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/[0.16] bg-white/[0.06]">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-white/[0.08]" />
                <span className="w-2 h-2 rounded-full bg-white/[0.08]" />
                <span className="w-2 h-2 rounded-full bg-white/[0.08]" />
              </div>
              <span className="text-[10px] font-mono text-white/40">
                src/hooks/api.ts
              </span>
              <CopyButton
                text={[
                  `import { useQuery } from "@tanstack/react-query";`,
                  `import redaxios from "redaxios";`,
                  ``,
                  `export function useGitHubRepo(repo: string) {`,
                  `  return useQuery({`,
                  `    queryKey: ["github-repo", repo],`,
                  `    queryFn: async () => {`,
                  `      const { data } = await redaxios.get(`,
                  `        \`https://api.github.com/repos/\${repo}\``,
                  `      );`,
                  `      return data;`,
                  `    },`,
                  `    staleTime: 1000 * 60 * 5,`,
                  `  });`,
                  `}`,
                ].join("\n")}
              />
            </div>
            <pre className="text-[11.5px] font-mono text-white/65 leading-[1.85] p-5 bg-[oklch(0.11_0_0)] overflow-x-auto">
              <code>{`import { useQuery } from "@tanstack/react-query";
import redaxios from "redaxios";

export function useGitHubRepo(repo: string) {
  return useQuery({
    queryKey: ["github-repo", repo],
    queryFn: async () => {
      const { data } = await redaxios.get(
        \`https://api.github.com/repos/\${repo}\`
      );
      return data;
    },
    staleTime: 1000 * 60 * 5,
  });
}`}</code>
            </pre>
          </div>

          {/* live cards */}
          <div className="space-y-3">
            <RepoCard repo="TanStack/router" />
            <RepoCard repo="TanStack/query" />
            <p className="text-[11px] text-white/40 font-mono text-center pt-1">
              ↑ live data · click ↺ to refetch · devtools bottom-right
            </p>
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────── */}
      <section className="relative py-36 px-6 overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: [
              "linear-gradient(oklch(1 0 0 / 0.05) 1px, transparent 1px)",
              "linear-gradient(90deg, oklch(1 0 0 / 0.05) 1px, transparent 1px)",
            ].join(", "),
            backgroundSize: "44px 44px",
          }}
        />
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 55% 55% at 50% 50%, oklch(1 0 0 / 0.09) 0%, transparent 65%)",
          }}
        />
        <div className="relative max-w-2xl mx-auto text-center">
          <h2
            className="font-black leading-[0.9] tracking-tight text-white/95 mb-5"
            style={{
              ...DISPLAY,
              fontSize: "clamp(2.5rem, 6vw, 5rem)",
            }}
          >
            Your ideas deserve
            <br />
            <span className="text-white/55">great infrastructure.</span>
          </h2>
          <p className="text-sm text-white/55 mb-10 max-w-sm mx-auto leading-relaxed">
            Stop wrestling with config. Clone this template, run{" "}
            <code className="font-mono text-white/68 text-[11px]">bun dev</code>
            , and ship the thing you&apos;ve been imagining.
          </p>
          <div className="flex items-center justify-center gap-3 flex-wrap">
            <Button
              size="lg"
              className="gap-2 bg-white text-black hover:bg-white/90 font-semibold px-7"
            >
              Clone Template
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="gap-2 border-white/[0.25] text-white/70 hover:border-white/40 hover:text-white/75 bg-transparent px-7"
            >
              <Terminal className="w-4 h-4" />
              View Docs
            </Button>
          </div>
        </div>
      </section>

      {/* ── Footer ────────────────────────────────────────────── */}
      <footer className="border-t border-white/[0.12] px-6 py-8">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] font-mono text-white/40">
          <span>
            Built with TanStack Router · Query · shadcn/ui · Vite 8 · Tailwind
            v4
          </span>
          <span>Your template. Your rules.</span>
        </div>
      </footer>
    </div>
  );
}
