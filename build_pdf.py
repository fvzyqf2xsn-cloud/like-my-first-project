import markdown
from weasyprint import HTML, CSS
from pathlib import Path

REPO = Path(__file__).parent
FILES = [
    "README.md",
    "01-foundation.md",
    "02-client-acquisition.md",
    "03-funnel.md",
    "04-sales.md",
    "05-delivery.md",
    "06-operations.md",
    "07-content.md",
    "08-scaling.md",
    "09-execution-plan.md",
]

CSS_TEXT = """
@page {
  size: A4;
  margin: 22mm 18mm;
  @bottom-center {
    content: counter(page) " / " counter(pages);
    font-family: -apple-system, "Segoe UI", Helvetica, Arial, sans-serif;
    font-size: 9pt;
    color: #888;
  }
}
html { font-size: 10.5pt; }
body {
  font-family: -apple-system, "Segoe UI", Helvetica, Arial, sans-serif;
  color: #1a1a1a;
  line-height: 1.5;
}
h1 {
  font-size: 22pt;
  border-bottom: 2px solid #111;
  padding-bottom: 6px;
  margin-top: 0;
  page-break-before: always;
}
h1.cover, h1:first-of-type { page-break-before: avoid; }
.section h1 { page-break-before: always; }
h2 { font-size: 15pt; margin-top: 1.4em; border-bottom: 1px solid #ddd; padding-bottom: 3px; }
h3 { font-size: 12pt; margin-top: 1.2em; }
h4 { font-size: 11pt; margin-top: 1em; }
p, li { font-size: 10.5pt; }
ul, ol { padding-left: 22px; }
li { margin-bottom: 3px; }
code {
  font-family: "SF Mono", Menlo, Consolas, monospace;
  background: #f3f3f3;
  padding: 1px 5px;
  border-radius: 3px;
  font-size: 9.5pt;
}
pre {
  background: #f6f8fa;
  border: 1px solid #e1e4e8;
  border-radius: 5px;
  padding: 12px;
  overflow-x: auto;
  page-break-inside: avoid;
  font-size: 9pt;
  line-height: 1.4;
}
pre code { background: transparent; padding: 0; font-size: 9pt; }
blockquote {
  border-left: 4px solid #b48cff;
  background: #faf7ff;
  margin: 12px 0;
  padding: 8px 14px;
  color: #333;
  page-break-inside: avoid;
}
table {
  border-collapse: collapse;
  width: 100%;
  margin: 12px 0;
  font-size: 9.5pt;
  page-break-inside: avoid;
}
th, td {
  border: 1px solid #ddd;
  padding: 6px 8px;
  text-align: left;
  vertical-align: top;
}
th { background: #f3f3f3; font-weight: 600; }
hr { border: none; border-top: 1px solid #ccc; margin: 18px 0; }
a { color: #5a3dbf; text-decoration: none; }

.cover {
  page-break-after: always;
  text-align: left;
  padding-top: 40mm;
}
.cover .title { font-size: 36pt; font-weight: 700; margin-bottom: 6px; line-height: 1.1; }
.cover .subtitle { font-size: 14pt; color: #555; margin-bottom: 60mm; }
.cover .meta { font-size: 10pt; color: #777; }

.toc { page-break-after: always; }
.toc h1 { border: none; }
.toc ol { font-size: 11pt; line-height: 1.8; padding-left: 18px; }
.toc a { color: #1a1a1a; }
"""

def render_markdown(text: str) -> str:
    return markdown.markdown(
        text,
        extensions=["extra", "sane_lists", "tables", "fenced_code"],
    )

def build():
    parts = []

    parts.append("""
    <div class="cover">
      <div class="title">Copywriting Business OS</div>
      <div class="subtitle">A complete, execution-ready system for starting a DTC retention copywriting business from $0.</div>
      <div class="meta">10 sections &middot; ~1,900 lines &middot; Built for execution, not theory.</div>
    </div>
    """)

    parts.append('<div class="toc"><h1>Contents</h1><ol>')
    titles = [
        "Overview &amp; how to use",
        "Business Foundation",
        "Client Acquisition System",
        "Funnel Structure",
        "Sales System",
        "Delivery System",
        "Operations System",
        "Content Engine",
        "Scaling Plan",
        "14-Day Launch Plan",
    ]
    for t in titles:
        parts.append(f"<li>{t}</li>")
    parts.append("</ol></div>")

    for fname in FILES:
        md_text = (REPO / fname).read_text()
        body = render_markdown(md_text)
        parts.append(f'<div class="section">{body}</div>')

    html = f"""<!doctype html>
<html><head><meta charset='utf-8'><title>Copywriting Business OS</title></head>
<body>{''.join(parts)}</body></html>"""

    out = REPO / "Copywriting-Business-OS.pdf"
    HTML(string=html, base_url=str(REPO)).write_pdf(out, stylesheets=[CSS(string=CSS_TEXT)])
    print(f"Wrote {out} ({out.stat().st_size // 1024} KB)")

if __name__ == "__main__":
    build()
