export const metadata = {
  title: "Snip — find the subscriptions draining your account",
  description:
    "Upload a bank statement and Snip finds every recurring charge, shows your true yearly spend, and gives step-by-step cancel guides. Free to scan, 100% private — runs in your browser.",
  metadataBase: new URL("https://snip.app"),
  openGraph: {
    title: "Snip — find the subscriptions draining your account",
    description:
      "Find every subscription quietly draining your account. Free to scan, runs in your browser.",
    type: "website",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0f1e3d",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
