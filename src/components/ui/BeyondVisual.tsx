import type { BeyondAccent, BeyondInterest } from "@/types";

/** Accent palette for the four Beyond Code cards. */
export const BEYOND_ACCENTS: Record<BeyondAccent, { hex: string; rgb: string }> = {
  cyan: { hex: "#8DB9F0", rgb: "141, 185, 240" },
  blue: { hex: "#E9E8F8", rgb: "233, 232, 248" },
  amber: { hex: "#F5B69E", rgb: "245, 182, 158" },
  violet: { hex: "#8DB9F0", rgb: "141, 185, 240" },
};

interface BeyondVisualProps {
  id: BeyondInterest["id"];
  accent: BeyondAccent;
}

/** Evenly spaced gear outline used by the Mechanical Design illustration. */
function gearPath(
  cx: number,
  cy: number,
  rootRadius: number,
  outerRadius: number,
  teeth: number,
): string {
  const step = (Math.PI * 2) / teeth;
  const points: string[] = [];

  for (let index = 0; index < teeth; index += 1) {
    const angle = index * step - Math.PI / 2;
    const angles: Array<[number, number]> = [
      [angle - step * 0.3, rootRadius],
      [angle - step * 0.18, outerRadius],
      [angle + step * 0.18, outerRadius],
      [angle + step * 0.3, rootRadius],
    ];
    angles.forEach(([theta, radius]) => {
      points.push(
        `${(cx + Math.cos(theta) * radius).toFixed(1)} ${(cy + Math.sin(theta) * radius).toFixed(1)}`,
      );
    });
  }

  return `M${points.join("L")}Z`;
}

const GEAR_OUTLINE = gearPath(240, 116, 47, 62, 10);

/**
 * Vector-only technical illustrations for the Beyond Code cards.
 * Every visual is decorative and self-contained (no network requests).
 */
export function BeyondVisual({ id, accent }: BeyondVisualProps) {
  const { hex: color } = BEYOND_ACCENTS[accent];
  const uid = `beyond-${id}`;

  if (id === "cybersecurity") {
    return (
      <svg
        viewBox="0 0 480 240"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        aria-hidden="true"
        focusable="false"
        className="h-full w-full"
      >
        <defs>
          <linearGradient id={`${uid}-base`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={color} stopOpacity="0.16" />
            <stop offset="0.55" stopColor={color} stopOpacity="0.03" />
            <stop offset="1" stopColor="#05060b" stopOpacity="0.35" />
          </linearGradient>
          <radialGradient id={`${uid}-halo`} cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor={color} stopOpacity="0.32" />
            <stop offset="1" stopColor={color} stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`${uid}-stroke`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={color} stopOpacity="0.35" />
            <stop offset="0.5" stopColor={color} stopOpacity="1" />
            <stop offset="1" stopColor="#E9E8F8" stopOpacity="0.75" />
          </linearGradient>
          <linearGradient id={`${uid}-shield`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={color} stopOpacity="0.22" />
            <stop offset="1" stopColor={color} stopOpacity="0.02" />
          </linearGradient>
          <pattern id={`${uid}-grid`} width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M32 0H0V32" stroke={color} strokeOpacity="0.13" strokeWidth="0.7" />
          </pattern>
        </defs>

        <rect width="480" height="240" fill="#05060b" />
        <rect width="480" height="240" fill={`url(#${uid}-grid)`} />
        <rect width="480" height="240" fill={`url(#${uid}-base)`} />
        <circle cx="240" cy="120" r="142" fill={`url(#${uid}-halo)`} />

        <g stroke={color} strokeOpacity="0.22" strokeWidth="1">
          <circle cx="240" cy="120" r="106" strokeDasharray="2 8" />
          <circle cx="240" cy="120" r="86" />
          <path d="M240 4V236M118 120H362" strokeDasharray="3 10" />
        </g>

        <g
          stroke={`url(#${uid}-stroke)`}
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M174 94H132V68H92" />
          <path d="M174 126H112V154H68" />
          <path d="M306 94H348V66H392" />
          <path d="M306 132H360V160H412" />
          <path d="M214 60V40H188" />
          <path d="M266 60V40H294" />
        </g>
        <g fill={color}>
          <circle cx="92" cy="68" r="3" />
          <circle cx="68" cy="154" r="3" />
          <circle cx="392" cy="66" r="3" />
          <circle cx="412" cy="160" r="3" />
          <circle cx="188" cy="40" r="2.5" />
          <circle cx="294" cy="40" r="2.5" />
        </g>

        <path
          d="M240 46L306 72V124C306 162 278 188 240 204C202 188 174 162 174 124V72L240 46Z"
          fill={`url(#${uid}-shield)`}
          stroke={`url(#${uid}-stroke)`}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M240 59L293 80V124C293 154 270 176 240 190C210 176 187 154 187 124V80L240 59Z"
          stroke={color}
          strokeOpacity="0.28"
          strokeWidth="1"
        />

        <rect
          x="221"
          y="119"
          width="38"
          height="31"
          rx="7"
          fill={color}
          fillOpacity="0.14"
          stroke={color}
          strokeWidth="1.8"
        />
        <path
          d="M229 119V109A11 11 0 0 1 251 109V119"
          stroke={color}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx="240" cy="132" r="4" fill={color} />
        <path d="M240 136V144" stroke={color} strokeWidth="2.4" strokeLinecap="round" />

        <g fill={color} fillOpacity="0.7">
          <circle cx="102" cy="184" r="2" />
          <circle cx="384" cy="182" r="2" />
          <circle cx="422" cy="96" r="1.5" />
          <circle cx="58" cy="104" r="1.5" />
        </g>
      </svg>
    );
  }

  if (id === "networking") {
    return (
      <svg
        viewBox="0 0 480 240"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        aria-hidden="true"
        focusable="false"
        className="h-full w-full"
      >
        <defs>
          <linearGradient id={`${uid}-base`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={color} stopOpacity="0.17" />
            <stop offset="0.55" stopColor={color} stopOpacity="0.03" />
            <stop offset="1" stopColor="#05060b" stopOpacity="0.35" />
          </linearGradient>
          <radialGradient id={`${uid}-halo`} cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor={color} stopOpacity="0.3" />
            <stop offset="1" stopColor={color} stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`${uid}-stroke`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={color} stopOpacity="0.3" />
            <stop offset="0.5" stopColor={color} stopOpacity="1" />
            <stop offset="1" stopColor="#E9E8F8" stopOpacity="0.7" />
          </linearGradient>
          <pattern id={`${uid}-dots`} width="24" height="24" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1" fill={color} fillOpacity="0.16" />
          </pattern>
        </defs>

        <rect width="480" height="240" fill="#05060b" />
        <rect width="480" height="240" fill={`url(#${uid}-dots)`} />
        <rect width="480" height="240" fill={`url(#${uid}-base)`} />
        <circle cx="240" cy="118" r="142" fill={`url(#${uid}-halo)`} />

        {/* Mesh links */}
        <g stroke={`url(#${uid}-stroke)`} strokeWidth="1.5" strokeLinecap="round">
          <path d="M114 74C150 88 186 100 220 114" />
          <path d="M220 114C190 100 154 82 114 74" />
          <path d="M260 114C296 98 332 76 366 58" />
          <path d="M260 124C304 110 356 106 398 126" />
          <path d="M256 136C296 154 332 178 362 194" />
          <path d="M224 136C186 152 150 176 118 192" />
          <path d="M214 124C176 118 118 128 82 136" />
          <path d="M114 74C144 50 214 42 282 48C316 51 344 54 366 58" strokeOpacity="0.55" />
          <path d="M366 58C396 74 412 100 398 126" strokeDasharray="3 7" />
          <path d="M398 126C420 152 402 182 362 194" strokeOpacity="0.6" />
          <path d="M362 194C308 204 232 206 172 196C150 194 130 192 118 192" strokeDasharray="3 7" />
          <path d="M118 192C84 178 64 158 82 136" strokeOpacity="0.6" />
          <path d="M82 136C60 118 74 86 114 74" strokeDasharray="3 7" />
        </g>

        {/* Inner signal rings */}
        <g stroke={color} strokeOpacity="0.32" strokeWidth="1">
          <circle cx="240" cy="120" r="42" strokeDasharray="2 6" />
          <circle cx="240" cy="120" r="62" strokeOpacity="0.16" />
        </g>

        {/* Data packets */}
        <g fill={color}>
          <circle cx="163" cy="96" r="3" />
          <circle cx="320" cy="95" r="3" />
          <circle cx="338" cy="158" r="2.5" />
          <circle cx="166" cy="158" r="2.5" />
          <circle cx="276" cy="52" r="2" />
          <circle cx="352" cy="188" r="2" />
        </g>

        {/* Outer nodes */}
        <g>
          {[
            [114, 74],
            [366, 58],
            [398, 126],
            [362, 194],
            [118, 192],
            [82, 136],
          ].map(([x, y]) => (
            <g key={`${x}-${y}`}>
              <circle cx={x} cy={y} r="12" fill="#0a0e1a" stroke={color} strokeOpacity="0.38" />
              <circle cx={x} cy={y} r="4.5" fill={color} fillOpacity="0.85" />
            </g>
          ))}
        </g>

        {/* Hub */}
        <circle cx="240" cy="120" r="27" fill="#0a0e1a" stroke={`url(#${uid}-stroke)`} strokeWidth="2" />
        <circle cx="240" cy="120" r="17" fill={color} fillOpacity="0.16" />
        <circle cx="240" cy="120" r="7" fill={color} />
        <path
          d="M240 93V104M240 136V147M213 120H224M256 120H267"
          stroke={color}
          strokeOpacity="0.65"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (id === "electronics") {
    return (
      <svg
        viewBox="0 0 480 240"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        aria-hidden="true"
        focusable="false"
        className="h-full w-full"
      >
        <defs>
          <linearGradient id={`${uid}-base`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={color} stopOpacity="0.16" />
            <stop offset="0.55" stopColor={color} stopOpacity="0.03" />
            <stop offset="1" stopColor="#05060b" stopOpacity="0.35" />
          </linearGradient>
          <radialGradient id={`${uid}-halo`} cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor={color} stopOpacity="0.3" />
            <stop offset="1" stopColor={color} stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`${uid}-stroke`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={color} stopOpacity="0.35" />
            <stop offset="0.5" stopColor={color} stopOpacity="1" />
            <stop offset="1" stopColor="#E9E8F8" stopOpacity="0.8" />
          </linearGradient>
          <pattern id={`${uid}-grid`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M24 0H0V24" stroke={color} strokeOpacity="0.11" strokeWidth="0.7" />
          </pattern>
        </defs>

        <rect width="480" height="240" fill="#05060b" />
        <rect width="480" height="240" fill={`url(#${uid}-grid)`} />
        <rect width="480" height="240" fill={`url(#${uid}-base)`} />
        <circle cx="240" cy="118" r="140" fill={`url(#${uid}-halo)`} />

        {/* Circuit traces */}
        <g
          stroke={`url(#${uid}-stroke)`}
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M190 96H150V70H104" />
          <path d="M190 112H132V140H92" />
          <path d="M190 145H154V176H114" />
          <path d="M290 96H330V66H378" />
          <path d="M290 112H350V138H392" />
          <path d="M290 145H326V176H368" />
          <path d="M212 82V54H176" />
          <path d="M242 82V42H286" />
          <path d="M268 158V190H306" />
          <path d="M226 158V190H182" />
        </g>
        <g fill={color}>
          <circle cx="104" cy="70" r="3.2" />
          <circle cx="92" cy="140" r="3.2" />
          <circle cx="114" cy="176" r="3.2" />
          <circle cx="378" cy="66" r="3.2" />
          <circle cx="392" cy="138" r="3.2" />
          <circle cx="368" cy="176" r="3.2" />
          <circle cx="176" cy="54" r="2.8" />
          <circle cx="286" cy="42" r="2.8" />
          <circle cx="306" cy="190" r="2.8" />
          <circle cx="182" cy="190" r="2.8" />
        </g>

        {/* MCU package */}
        <g stroke={color} strokeWidth="1.8" strokeLinecap="round">
          <path d="M206 82V68M222 82V68M238 82V68M254 82V68M270 82V68M286 82V68" />
          <path d="M206 160V174M222 160V174M238 160V174M254 160V174M270 160V174M286 160V174" />
          <path d="M190 98H176M190 114H176M190 130H176M190 146H176" />
          <path d="M290 98H304M290 114H304M290 130H304M290 146H304" />
        </g>
        <rect
          x="190"
          y="82"
          width="100"
          height="78"
          rx="12"
          fill="#0a0e1a"
          stroke={`url(#${uid}-stroke)`}
          strokeWidth="2.2"
        />
        <rect
          x="202"
          y="94"
          width="76"
          height="54"
          rx="7"
          stroke={color}
          strokeOpacity="0.32"
          strokeWidth="1"
        />
        <rect
          x="226"
          y="109"
          width="28"
          height="24"
          rx="4"
          fill={color}
          fillOpacity="0.2"
          stroke={color}
          strokeOpacity="0.5"
          strokeWidth="1"
        />
        <circle cx="240" cy="121" r="3.5" fill={color} />
        <g stroke={color} strokeOpacity="0.55" strokeWidth="1.4" strokeLinecap="round">
          <path d="M214 106H220M214 114H220M214 122H220M214 130H220M214 138H220" />
          <path d="M260 106H266M260 114H266M260 122H266M260 130H266M260 138H266" />
        </g>

        {/* Sensor waves + waveform */}
        <g stroke={color} strokeLinecap="round">
          <path d="M322 96A24 24 0 0 1 322 132" strokeOpacity="0.6" strokeWidth="1.8" />
          <path d="M334 88A36 36 0 0 1 334 140" strokeOpacity="0.32" strokeWidth="1.6" />
          <path
            d="M72 204C96 204 96 192 120 192C144 192 144 216 168 216C192 216 192 196 216 196C240 196 240 212 264 212C288 212 288 194 312 194C336 194 336 214 360 214C380 214 388 204 408 204"
            strokeOpacity="0.55"
            strokeWidth="1.6"
          />
        </g>
        <circle cx="408" cy="204" r="3" fill={color} />
      </svg>
    );
  }

  // Mechanical Design & CAD
  return (
    <svg
      viewBox="0 0 480 240"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="h-full w-full"
    >
      <defs>
        <linearGradient id={`${uid}-base`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={color} stopOpacity="0.16" />
          <stop offset="0.55" stopColor={color} stopOpacity="0.03" />
          <stop offset="1" stopColor="#05060b" stopOpacity="0.35" />
        </linearGradient>
        <radialGradient id={`${uid}-halo`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={color} stopOpacity="0.3" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-stroke`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={color} stopOpacity="0.35" />
          <stop offset="0.5" stopColor={color} stopOpacity="1" />
          <stop offset="1" stopColor="#E9E8F8" stopOpacity="0.8" />
        </linearGradient>
        <pattern id={`${uid}-blueprint`} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" stroke={color} strokeOpacity="0.12" strokeWidth="0.6" />
        </pattern>
      </defs>

      <rect width="480" height="240" fill="#05060b" />
      <rect width="480" height="240" fill={`url(#${uid}-blueprint)`} />
      <rect width="480" height="240" fill={`url(#${uid}-base)`} />
      <circle cx="240" cy="116" r="142" fill={`url(#${uid}-halo)`} />

      {/* Drafting guides */}
      <g stroke={color} strokeOpacity="0.24" strokeWidth="1">
        <path d="M240 12V72M240 160V224M76 116H152M328 116H404" strokeDasharray="4 6" />
        <circle cx="240" cy="116" r="76" strokeDasharray="3 8" />
        <path d="M92 36H118V62M388 36H362V62M92 196H118V170M388 196H362V170" strokeOpacity="0.4" />
      </g>

      {/* Gear */}
      <g className="beyond-gear">
        <path
          d={GEAR_OUTLINE}
          fill={color}
          fillOpacity="0.07"
          stroke={`url(#${uid}-stroke)`}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <circle cx="240" cy="116" r="48" stroke={color} strokeOpacity="0.38" strokeWidth="1.2" />
        <circle cx="240" cy="116" r="24" stroke={color} strokeOpacity="0.55" strokeWidth="1.6" />
        <circle cx="240" cy="116" r="12" fill={color} fillOpacity="0.16" stroke={color} strokeWidth="1.6" />
        <g stroke={color} strokeOpacity="0.5" strokeWidth="1.6" strokeLinecap="round">
          <path d="M240 92V70M240 140V162M216 116H194M264 116H286" />
        </g>
        <g fill={color} fillOpacity="0.8">
          <circle cx="240" cy="116" r="3.5" />
        </g>
      </g>

      {/* Dimension line */}
      <g stroke={color} strokeOpacity="0.6" strokeWidth="1.2" strokeLinecap="round">
        <path d="M178 196V214M302 196V214M178 207H302" />
        <path d="M185 203L176 207L185 211M295 203L304 207L295 211" strokeOpacity="0.85" />
      </g>

      {/* Isometric corner study */}
      <g
        stroke={color}
        strokeOpacity="0.4"
        strokeWidth="1.2"
        strokeLinejoin="round"
        transform="translate(368 152)"
      >
        <path d="M0 14L26 0L52 14V42L26 56L0 42Z" />
        <path d="M0 14L26 28L52 14M26 28V56" />
        <path d="M0 14L26 0L52 14L26 28Z" fill={color} fillOpacity="0.06" />
      </g>
      <g fill={color} fillOpacity="0.7">
        <circle cx="116" cy="74" r="2" />
        <circle cx="356" cy="62" r="2" />
        <circle cx="108" cy="154" r="1.6" />
      </g>
    </svg>
  );
}
