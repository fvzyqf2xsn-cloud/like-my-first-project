import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  /** Render just the mark, without the wordmark. */
  markOnly?: boolean;
}

/**
 * GroomOS dog-face glyph.
 *
 * A friendly, minimal groomed-dog face — rounded head, two soft drop ears, a
 * little top tuft, calm eyes and a heart-ish nose. Single illustration, used
 * for the header/footer mark and the favicon. Reads cleanly down to 16px.
 *
 * `tone="solid"` paints a cream face on the rose tile (the brand lockup).
 * `tone="line"` paints the face in the current accent colour on transparent.
 */
export function DogFaceGlyph({
  className,
  tone = "solid",
}: {
  className?: string;
  tone?: "solid" | "line";
}) {
  const face = tone === "solid" ? "#FCF6F4" : "currentColor";
  const feature = tone === "solid" ? "#C9756B" : "#FCF6F4";
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* ears */}
      <ellipse
        cx="8.6"
        cy="13.4"
        rx="3.5"
        ry="5.4"
        transform="rotate(-20 8.6 13.4)"
        fill={face}
      />
      <ellipse
        cx="23.4"
        cy="13.4"
        rx="3.5"
        ry="5.4"
        transform="rotate(20 23.4 13.4)"
        fill={face}
      />
      {/* top tuft (the "groomed" detail) */}
      <path
        d="M16 5.4c1.7 0 2.7 1.3 2.4 2.9-.7-.6-1.5-.9-2.4-.9s-1.7.3-2.4.9c-.3-1.6.7-2.9 2.4-2.9Z"
        fill={face}
      />
      {/* head */}
      <circle cx="16" cy="16.8" r="7.8" fill={face} />
      {/* eyes */}
      <circle cx="12.9" cy="15.6" r="1.05" fill={feature} />
      <circle cx="19.1" cy="15.6" r="1.05" fill={feature} />
      {/* nose */}
      <ellipse cx="16" cy="18.5" rx="1.6" ry="1.25" fill={feature} />
      {/* muzzle smile */}
      <path
        d="M13.7 20.2c.7.9 1.5 1.3 2.3 1.3s1.6-.4 2.3-1.3"
        stroke={feature}
        strokeWidth="1.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** The rose-tile brand mark used in the header and footer. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-accent-400 to-accent-600 shadow-sm",
        className,
      )}
      aria-hidden="true"
    >
      <DogFaceGlyph className="h-6 w-6" tone="solid" />
    </span>
  );
}

/**
 * Full GroomOS wordmark. "Groom" in ink, "OS" in the rose accent — the
 * deliberate place the accent appears in type.
 */
export function Logo({ className, markOnly = false }: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark />
      {!markOnly && (
        <span className="text-lg font-semibold tracking-tight text-ink">
          Groom<span className="text-accent">OS</span>
        </span>
      )}
    </span>
  );
}
