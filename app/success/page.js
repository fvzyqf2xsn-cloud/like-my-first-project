import Link from "next/link";

export const metadata = { title: "You're in — Snip" };

export default function SuccessPage() {
  return (
    <main
      style={{
        fontFamily: "'Archivo', system-ui, sans-serif",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#f7f8fa",
        padding: 24,
        textAlign: "center",
      }}
    >
      <div style={{ maxWidth: 520 }}>
        <div
          style={{
            width: 64,
            height: 64,
            borderRadius: "50%",
            background: "#0d9b6c",
            color: "#fff",
            fontSize: 32,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 24px",
          }}
        >
          ✓
        </div>
        <h1
          style={{
            fontSize: 34,
            fontWeight: 700,
            color: "#0f1e3d",
            letterSpacing: -1,
            marginBottom: 14,
          }}
        >
          Your free trial has started.
        </h1>
        <p style={{ fontSize: 17, lineHeight: 1.6, color: "#475569", marginBottom: 28 }}>
          You won&apos;t be charged for 7 days, and you can cancel any time before
          then and pay nothing. We&apos;ve emailed your receipt and details.
        </p>
        <Link
          href="/"
          style={{
            display: "inline-block",
            background: "#0d9b6c",
            color: "#fff",
            fontWeight: 500,
            fontSize: 16,
            padding: "14px 30px",
            borderRadius: 100,
            textDecoration: "none",
          }}
        >
          Back to Snip →
        </Link>
      </div>
    </main>
  );
}
