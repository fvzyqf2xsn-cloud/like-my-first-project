/**
 * GroomOS dog illustrations.
 *
 * Warm, flat, on-brand inline SVGs in the blush palette
 * (rose #C9756B · blush #E8A8A0 · soft #F6DAD5 · cream #FCF6F4).
 * Geometric and friendly — drawn here, never stock.
 */

/* Palette constants kept local so the art stays self-contained. */
const ROSE = "#C9756B";
const ROSE_DEEP = "#8F463E";
const BLUSH = "#E8A8A0";
const SOFT = "#F6DAD5";
const CREAM = "#FCF6F4";
const INK = "#2B201E";

/**
 * Hero dog — a freshly-groomed doodle sitting proud, with a top-knot tuft and
 * a little rose bandana. The brand's friendly face on the landing page.
 */
export function HeroDog({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 240"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="A freshly groomed dog"
    >
      {/* fluffy tail peeking behind the body */}
      <circle cx="176" cy="158" r="22" fill={SOFT} />
      <circle cx="190" cy="146" r="13" fill={BLUSH} />

      {/* haunches / body */}
      <ellipse cx="120" cy="156" rx="58" ry="52" fill={SOFT} />
      <path
        d="M120 104c30 0 54 24 54 54 0 10-3 19-7 27H73c-4-8-7-17-7-27 0-30 24-54 54-54Z"
        fill={SOFT}
      />
      {/* belly highlight */}
      <ellipse cx="120" cy="168" rx="34" ry="32" fill={CREAM} />

      {/* front legs + paws */}
      <rect x="92" y="158" width="20" height="46" rx="10" fill={CREAM} />
      <rect x="128" y="158" width="20" height="46" rx="10" fill={CREAM} />
      <ellipse cx="102" cy="202" rx="13" ry="8" fill={CREAM} />
      <ellipse cx="138" cy="202" rx="13" ry="8" fill={CREAM} />
      <path
        d="M98 200v6M102 200v6M106 200v6M134 200v6M138 200v6M142 200v6"
        stroke={BLUSH}
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* rose bandana */}
      <path
        d="M84 120c12 12 60 12 72 0l6 16c-26 12-58 12-84 0l6-16Z"
        fill={ROSE}
      />
      <path d="M120 130l9 6-9 5-9-5 9-6Z" fill={ROSE_DEEP} opacity="0.5" />

      {/* floppy ears behind the head */}
      <ellipse
        cx="74"
        cy="92"
        rx="18"
        ry="34"
        transform="rotate(-14 74 92)"
        fill={BLUSH}
      />
      <ellipse
        cx="166"
        cy="92"
        rx="18"
        ry="34"
        transform="rotate(14 166 92)"
        fill={BLUSH}
      />

      {/* head */}
      <circle cx="120" cy="86" r="46" fill={SOFT} />

      {/* groomed top-knot tuft */}
      <circle cx="120" cy="44" r="11" fill={CREAM} />
      <circle cx="108" cy="50" r="9" fill={CREAM} />
      <circle cx="132" cy="50" r="9" fill={CREAM} />

      {/* muzzle */}
      <ellipse cx="120" cy="100" rx="27" ry="21" fill={CREAM} />

      {/* cheeks */}
      <circle cx="90" cy="98" r="8" fill={BLUSH} opacity="0.55" />
      <circle cx="150" cy="98" r="8" fill={BLUSH} opacity="0.55" />

      {/* eyes */}
      <circle cx="104" cy="80" r="5.2" fill={INK} />
      <circle cx="136" cy="80" r="5.2" fill={INK} />
      <circle cx="105.6" cy="78.2" r="1.7" fill={CREAM} />
      <circle cx="137.6" cy="78.2" r="1.7" fill={CREAM} />

      {/* nose + smile */}
      <ellipse cx="120" cy="93" rx="6" ry="4.6" fill={INK} />
      <path
        d="M120 98v6m0 0c-4 6-12 6-15 1m15-1c4 6 12 6 15 1"
        stroke={INK}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

/**
 * Sleeping dog — curled up, content. Used in empty states so a blank view still
 * feels warm rather than broken.
 */
export function SleepingDog({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 160 110"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="A sleeping dog curled up"
    >
      {/* cushion */}
      <ellipse cx="80" cy="92" rx="62" ry="13" fill={SOFT} opacity="0.7" />

      {/* curled body */}
      <path
        d="M44 84c-14 0-24-11-24-26 0-20 17-34 40-34 26 0 46 16 46 38 0 13-9 22-22 22H44Z"
        fill={BLUSH}
      />
      <path
        d="M52 84c-9 0-16-7-16-18 0-15 13-25 30-25 19 0 33 12 33 28 0 9-6 15-15 15H52Z"
        fill={SOFT}
      />

      {/* tail curling over */}
      <path
        d="M104 70c12-2 20-9 20-20 0-5-3-9-7-11 2 4 1 9-3 12-5 4-12 4-17 1"
        fill={SOFT}
      />

      {/* head resting */}
      <circle cx="48" cy="66" r="20" fill={SOFT} />
      <ellipse
        cx="32"
        cy="64"
        rx="8"
        ry="15"
        transform="rotate(-26 32 64)"
        fill={BLUSH}
      />
      {/* muzzle */}
      <ellipse cx="40" cy="74" rx="13" ry="9" fill={CREAM} />
      <ellipse cx="30" cy="74" rx="3" ry="2.4" fill={INK} />
      {/* closed sleepy eye */}
      <path
        d="M44 64c3 2 7 2 10 0"
        stroke={INK}
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* zzz */}
      <path
        d="M120 38h10l-10 10h10"
        stroke={ROSE}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M134 22h7l-7 7h7"
        stroke={BLUSH}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Small paw accent — soft, decorative. */
export function Paw({
  className,
  fill = "currentColor",
}: {
  className?: string;
  fill?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <ellipse cx="12" cy="16" rx="6" ry="5" fill={fill} />
      <circle cx="6" cy="10" r="2.4" fill={fill} />
      <circle cx="18" cy="10" r="2.4" fill={fill} />
      <circle cx="9.5" cy="6" r="2.1" fill={fill} />
      <circle cx="14.5" cy="6" r="2.1" fill={fill} />
    </svg>
  );
}

/** Small bone accent. */
export function Bone({
  className,
  fill = "currentColor",
}: {
  className?: string;
  fill?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M6.5 8.5a2.6 2.6 0 1 0-2.2 2.2 2.6 2.6 0 1 0 2.2 2.2l11-11a2.6 2.6 0 1 0 2.2-2.2 2.6 2.6 0 1 0-2.2-2.2l-11 11Z"
        transform="rotate(45 12 12)"
        fill={fill}
      />
    </svg>
  );
}
