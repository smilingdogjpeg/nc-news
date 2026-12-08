:root {
    --bg: #fbfaf7;
    --surface: #ffffff;
    --text: #1d1d1b;
    --muted: #5f5e5a;
    --border: #e3e1da;
    --code-bg: #f3f2ee;
    --accent: #b8452b;
    --get: #2f6f3e;
    --post: #2a5d9f;
    --patch: #8a5a00;
    --delete: #a3322d;
    --radius: 10px;
    font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
    line-height: 1.6;
    color: var(--text);
    background: var(--bg);
}

@media (prefers-color-scheme: dark) {
:root {
        --bg: #161615;
        --surface: #1f1f1d;
        --text: #ecebe6;
        --muted: #a6a49c;
        --border: #353531;
        --code-bg: #262624;
        --accent: #e07a5f;
        --get: #6fbf7f;
        --post: #79a8e6;
        --patch: #e0b350;
        --delete: #ec7f79;
    }
}

* { box-sizing: border-box; }

body { margin: 0; }

.wrap {
    max-width: 860px;
    margin: 0 auto;
    padding: 0 24px;
}

a { color: var(--accent); }
a:hover { text-decoration-thickness: 2px; }

code, pre {
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    font-size: 0.9em;
}

:not(pre) > code {
    background: var(--code-bg);
    padding: 0.1em 0.35em;
    border-radius: 4px;
}

/* Header */
.hero {
    border-bottom: 1px solid var(--border);
    background: var(--surface);
    padding: 56px 0 40px;
    margin-bottom: 16px;
}
.eyebrow {
    margin: 0;
    color: var(--muted);
    font-size: 0.85rem;
    letter-spacing: 0.04em;
    text-transform: uppercase;
}
h1 {
    margin: 8px 0 12px;
    font-size: clamp(2rem, 5vw, 2.75rem);
    line-height: 1.15;
}
.lede {
    margin: 0;
    max-width: 60ch;
    font-size: 1.125rem;
    color: var(--muted);
}
.links {
    display: flex;
    flex-wrap: wrap;
    gap: 8px 20px;
    margin-top: 24px;
}
.links a { font-weight: 600; }

/* Sections */
section { padding: 24px 0; }
h2 {
    font-size: 1.4rem;
    margin: 0 0 12px;
}
.note, .status { color: var(--muted); }

pre.code {
    background: var(--code-bg);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 14px 16px;
    overflow-x: auto;
    margin: 8px 0 16px;
}

/* Endpoint cards */
.endpoint {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 18px 20px;
    margin-bottom: 14px;
}
.endpoint-head {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 10px;
}
.path {
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    font-weight: 600;
    word-break: break-all;
}
.endpoint p { margin: 8px 0 0; }

.method {
    display: inline-block;
    min-width: 64px;
    text-align: center;
    padding: 2px 10px;
    border-radius: 6px;
    font-size: 0.8rem;
    font-weight: 700;
    letter-spacing: 0.03em;
    color: #fff;
}
.method-GET { background: var(--get); }
.method-POST { background: var(--post); }
.method-PATCH { background: var(--patch); }
.method-DELETE { background: var(--delete); }
@media (prefers-color-scheme: dark) {
.method { color: #161615; }
}

.queries { margin: 10px 0 0; padding-left: 20px; }
.queries code { font-weight: 600; }

details { margin-top: 10px; }
summary {
    cursor: pointer;
    color: var(--accent);
    font-weight: 600;
}
details pre.code { margin-top: 8px; }

/* Errors table */
table {
    width: 100%;
    border-collapse: collapse;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    overflow: hidden;
}
th, td {
    text-align: left;
    vertical-align: top;
    padding: 10px 14px;
    border-bottom: 1px solid var(--border);
}
th { font-size: 0.9rem; color: var(--muted); }
tr:last-child td { border-bottom: none; }

.pill {
    display: inline-block;
    padding: 1px 8px;
    border-radius: 999px;
    font-weight: 700;
    font-size: 0.85rem;
}
.pill-warn { background: color-mix(in srgb, var(--patch) 18%, transparent); color: var(--patch); }
.pill-error { background: color-mix(in srgb, var(--delete) 18%, transparent); color: var(--delete); }

.footer {
    border-top: 1px solid var(--border);
    padding-top: 20px;
    padding-bottom: 40px;
    margin-top: 24px;
    color: var(--muted);
    font-size: 0.9rem;
}

@media (max-width: 560px) {
    th:nth-child(3), td:nth-child(3) { display: none; }
}