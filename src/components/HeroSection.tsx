"use client";

import React, { useEffect, useId, useState } from "react";
import { useSite } from "./SiteProvider";

function CrayonFilter({
  id,
  wobble = 3.5,
  grain = true,
}: {
  id: string;
  wobble?: number;
  grain?: boolean;
}) {
  return (
    <filter
      id={id}
      x="-8%"
      y="-8%"
      width="116%"
      height="116%"
      colorInterpolationFilters="sRGB"
    >
      <feTurbulence
        type="fractalNoise"
        baseFrequency="0.028"
        numOctaves={2}
        seed={2}
        result="wob"
      >
        <animate
          attributeName="seed"
          values="2;6;11"
          dur="1.1s"
          calcMode="discrete"
          repeatCount="indefinite"
        />
      </feTurbulence>
      <feDisplacementMap
        in="SourceGraphic"
        in2="wob"
        scale={wobble}
        xChannelSelector="R"
        yChannelSelector="G"
        result="wobbly"
      />
      {grain ? (
        <>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.95 0.32"
            numOctaves={2}
            seed={13}
            result="tooth"
          />
          <feColorMatrix
            in="tooth"
            type="matrix"
            values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -3.2 2.2"
            result="toothA"
          />
          <feComposite
            in="wobbly"
            in2="toothA"
            operator="in"
            result="grainy"
          />
          <feComponentTransfer in="wobbly" result="under">
            <feFuncA type="linear" slope={0.72} />
          </feComponentTransfer>
          <feMerge result="painted">
            <feMergeNode in="under" />
            <feMergeNode in="grainy" />
          </feMerge>
        </>
      ) : (
        <feMerge result="painted">
          <feMergeNode in="wobbly" />
        </feMerge>
      )}
      <feTurbulence
        type="fractalNoise"
        baseFrequency="0.014"
        numOctaves={3}
        seed={5}
        result="mottle"
      />
      <feColorMatrix
        in="mottle"
        type="matrix"
        values="0.4 0 0 0 0.72  0.4 0 0 0 0.72  0.4 0 0 0 0.72  0 0 0 0 1"
        result="tone"
      />
      <feBlend in="painted" in2="tone" mode="multiply" result="toned" />
      <feComposite in="toned" in2="painted" operator="in" />
    </filter>
  );
}

const DESIGN_LEAVES = [
  { x: 1.5, y: 8.2, turn: -150, delay: 0.35 },
  { x: 32, y: 9.6, turn: -80, delay: 0.7 },
  { x: 34.8, y: 25.4, turn: 160, delay: 0.85 },
  { x: 55.6, y: 16.8, turn: -70, delay: 1 },
];

const SKETCH_GRID = [14, 20, 26, 32, 38, 44, 50, 56, 62, 68];
const SKETCH_RULER = Array.from({ length: 22 }, (_, i) => 14 + 1.5 * i);
const SKETCH_PINS: [number, number][] = [
  [14.5, 15.5],
  [65.5, 15.5],
];

export function HeroSection() {
  const { playClick } = useSite();
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const [avatarOpen, setAvatarOpen] = useState(false);
  const [roleOpen, setRoleOpen] = useState<"design" | "engineer" | null>(null);
  const [teardownOpen, setTeardownOpen] = useState(false);
  const [isDesktopHover, setIsDesktopHover] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (hover: hover)");
    setIsDesktopHover(mq.matches);
    const onChange = () => setIsDesktopHover(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (isDesktopHover) return;
    const onDocDown = (e: PointerEvent) => {
      if (!(e.target instanceof Element)) return;
      if (!e.target.closest("[data-avatar-trigger]")) setAvatarOpen(false);
      if (!e.target.closest("[data-role-word]")) setRoleOpen(null);
      if (!e.target.closest("[data-teardown]")) setTeardownOpen(false);
    };
    document.addEventListener("pointerdown", onDocDown);
    return () => document.removeEventListener("pointerdown", onDocDown);
  }, [isDesktopHover]);

  const hoverBind = (
    setter: (open: boolean) => void,
    toggle: () => void,
    pitch: number
  ) =>
    isDesktopHover
      ? {
          onMouseEnter: () => {
            setter(true);
            playClick(pitch);
          },
          onMouseLeave: () => setter(false),
          onClick: () => setter(true),
          onFocus: (e: React.FocusEvent<HTMLButtonElement>) => {
            if (e.currentTarget.matches(":focus-visible")) setter(true);
          },
          onBlur: () => setter(false),
          onKeyDown: (e: React.KeyboardEvent) => {
            if (e.key === "Escape") setter(false);
          },
        }
      : {
          onClick: () => {
            toggle();
            playClick(pitch);
          },
        };

  const isDesign = roleOpen === "design";
  const isEngineer = roleOpen === "engineer";

  return (
    <>
      <h1
        className="animate-in relative hover:z-50 has-data-[state=open]:z-50"
        style={{ animationDelay: "0ms" }}
      >
        <button
          type="button"
          data-avatar-trigger="true"
          data-cuelume-tap="true"
          data-state={avatarOpen ? "open" : "closed"}
          aria-expanded={avatarOpen}
          className="text-foreground relative inline-block cursor-pointer font-medium"
          {...hoverBind(
            setAvatarOpen,
            () => setAvatarOpen((v) => !v),
            620
          )}
        >
          Sibhi Balamurugan
          {avatarOpen && (
            <span
              className={`pointer-events-none absolute z-50 ${
                isDesktopHover
                  ? "top-1/2 right-full -translate-y-1/2 pr-3"
                  : "top-full left-1/2 -translate-x-1/2 pt-2"
              }`}
            >
              <span className="animate-in relative block size-24">
                <svg
                  width="0"
                  height="0"
                  className="absolute"
                  aria-hidden="true"
                >
                  <filter
                    id={`bleed-${uid}`}
                    x="-30%"
                    y="-30%"
                    width="160%"
                    height="170%"
                  >
                    <feTurbulence
                      type="fractalNoise"
                      baseFrequency="0.09 0.018"
                      numOctaves={2}
                      seed={4}
                    />
                    <feDisplacementMap
                      in="SourceGraphic"
                      scale={22}
                      xChannelSelector="R"
                      yChannelSelector="G"
                    />
                    <feGaussianBlur stdDeviation="1.4" />
                  </filter>
                </svg>
                <span
                  className="absolute inset-0 scale-110 opacity-80 [mask-image:linear-gradient(to_right,transparent,black_18%,black_82%,transparent),linear-gradient(to_bottom,transparent,black_18%,black_82%,transparent)] [mask-composite:intersect]"
                  style={{ filter: `url(#bleed-${uid})` }}
                >
                  <img
                    src="/avatar.webp"
                    alt=""
                    width={96}
                    height={96}
                    className="size-full rounded-xl object-cover"
                  />
                </span>
                <img
                  src="/avatar.webp"
                  alt="Sibhi Balamurugan"
                  width={96}
                  height={96}
                  className="relative size-full rounded-xl object-cover [mask-image:linear-gradient(to_right,transparent,black_18%,black_82%,transparent),linear-gradient(to_bottom,transparent,black_18%,black_82%,transparent)] [mask-composite:intersect]"
                />
              </span>
            </span>
          )}
        </button>
        <span className="text-muted-foreground block font-normal">
        <button
          type="button"
          data-role-word="true"
          data-cuelume-tap="true"
          data-state={isDesign ? "open" : "closed"}
          aria-expanded={isDesign}
          className={`relative inline-block cursor-help underline decoration-dashed decoration-1 underline-offset-4 transition-colors duration-(--motion-dur-slow) ${
            isDesign
              ? "text-[#588823] decoration-transparent dark:text-lime-400"
              : "text-foreground decoration-lime-700/45 hover:decoration-lime-700/80 dark:decoration-lime-400/45 dark:hover:decoration-lime-400/80"
          }`}
          {...hoverBind(
            (o) => setRoleOpen(o ? "design" : null),
            () => setRoleOpen((v) => (v === "design" ? null : "design")),
            680
          )}
        >
          Systems
          {isDesign && (
            <>
              <svg
                viewBox="0 0 59 29"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 size-full overflow-visible"
              >
                <defs>
                  <CrayonFilter
                    id={`role-crayon-${uid}-word`}
                    wobble={1.2}
                    grain={false}
                  />
                </defs>
                <g filter={`url(#role-crayon-${uid}-word)`}>
                  <path
                    d="M2 23C16 20 38 20 57 22"
                    fill="none"
                    stroke="#588823"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    pathLength={1}
                    className="animate-[draw_550ms_var(--motion-ease-in-out)_150ms_forwards] [stroke-dasharray:1] [stroke-dashoffset:1]"
                  />
                  {DESIGN_LEAVES.map((l) => (
                    <g
                      key={l.x}
                      transform={`translate(${l.x} ${l.y}) rotate(${l.turn})`}
                    >
                      <g
                        style={{
                          animation: `bab-place 0.3s var(--motion-ease-out) ${l.delay}s both`,
                        }}
                      >
                        <path
                          d="M0 0C1.5 -1.8 4.5 -1.8 6 0C4.5 1.8 1.5 1.8 0 0Z"
                          fill="#75A52E"
                        />
                        <path
                          d="M0 0C1.5 -1.8 4.5 -1.8 6 0Z"
                          fill="#A2C364"
                        />
                      </g>
                    </g>
                  ))}
                </g>
              </svg>
              {isDesktopHover && (
                <span className="pointer-events-none absolute top-1/2 right-full z-50 -translate-y-1/2 pr-3">
                  <span className="relative block size-24 -translate-y-12">
                    <svg
                      viewBox="0 0 120 120"
                      className="absolute inset-0 overflow-visible"
                      aria-hidden="true"
                    >
                      <defs>
                        <CrayonFilter
                          id={`role-crayon-${uid}-stem`}
                          wobble={1.6}
                          grain={false}
                        />
                      </defs>
                      <g filter={`url(#role-crayon-${uid}-stem)`}>
                        <path
                          d="M63.6 100C64.4 112 70 117.5 84 118.6C100 119.8 120 118.5 133 114.5"
                          fill="none"
                          stroke="#588823"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          pathLength={1}
                          className="animate-[draw_350ms_ease-out_forwards] [stroke-dasharray:1] [stroke-dashoffset:1]"
                        />
                        <g
                          transform="translate(75 117) rotate(-30)"
                          style={{
                            animation:
                              "bab-place 0.35s var(--motion-ease-out) 0.25s both",
                          }}
                        >
                          <path
                            d="M0 0C4 -5 12 -5 16 0C12 5 4 5 0 0Z"
                            fill="#75A52E"
                          />
                          <path
                            d="M0 0C4 -5 12 -5 16 0Z"
                            fill="#A2C364"
                          />
                        </g>
                        <g
                          transform="translate(96 118) rotate(22)"
                          style={{
                            animation:
                              "bab-place 0.35s var(--motion-ease-out) 0.4s both",
                          }}
                        >
                          <path
                            d="M0 0C4 -5 12 -5 16 0C12 5 4 5 0 0Z"
                            fill="#75A52E"
                          />
                          <path
                            d="M0 0C4 -5 12 -5 16 0Z"
                            fill="#A2C364"
                          />
                        </g>
                      </g>
                    </svg>
                  </span>
                </span>
              )}
            </>
          )}
        </button>{" "}
        <button
          type="button"
          data-role-word="true"
          data-cuelume-tap="true"
          data-state={isEngineer ? "open" : "closed"}
          aria-expanded={isEngineer}
          className={`relative inline-block cursor-help underline decoration-dashed decoration-1 underline-offset-4 transition-colors duration-(--motion-dur-slow) ${
            isEngineer
              ? "text-transparent decoration-transparent"
              : "text-foreground decoration-blue-700/45 hover:decoration-blue-700/80 dark:decoration-blue-400/45 dark:hover:decoration-blue-400/80"
          }`}
          {...hoverBind(
            (o) => setRoleOpen(o ? "engineer" : null),
            () => setRoleOpen((v) => (v === "engineer" ? null : "engineer")),
            740
          )}
        >
          Security
          {isEngineer && (
            <>
              <svg
                viewBox="0 0 72 29"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 size-full overflow-visible"
              >
                <g className="blueprint-guides" stroke="#2a5ca8" strokeWidth="0.6" opacity="0.6">
                  <path d="M-4 6H76" className="blueprint-row" />
                  <path d="M-4 22H76" className="blueprint-row" />
                  <path d="M0 2V27" className="blueprint-col" />
                  <path d="M70 2V27" className="blueprint-col" />
                </g>
                <text
                  x="0"
                  y="20"
                  fill="none"
                  stroke="#2a5ca8"
                  strokeWidth="1.2"
                  fontSize="16"
                  fontWeight="500"
                  className="blueprint-box"
                >
                  Security
                </text>
              </svg>
              <span
                className={`pointer-events-none absolute z-50 ${
                  isDesktopHover
                    ? "top-1/2 left-full -translate-y-1/2 pl-3"
                    : "top-full left-1/2 -translate-x-1/2 pt-2"
                }`}
              >
                <svg
                  viewBox="0 0 80 80"
                  className="block size-22"
                  aria-hidden="true"
                >
                  <defs>
                    <CrayonFilter id={`sk-crayon-${uid}`} />
                  </defs>
                  <rect
                    className="sk-paper"
                    x="10.5"
                    y="12.5"
                    width="59"
                    height="55"
                    rx="2"
                    fill="#2a5ca8"
                    transform="rotate(-3 40 40)"
                  />
                  <g filter={`url(#sk-crayon-${uid})`}>
                    <g className="sk-paper" transform="rotate(-3 40 40)">
                      <rect
                        x="9"
                        y="11"
                        width="62"
                        height="58"
                        rx="2.5"
                        fill="#2a5ca8"
                      />
                      <g stroke="#4f80c6" strokeWidth="0.3">
                        {SKETCH_GRID.map((v) => (
                          <path key={`v${v}`} d={`M${v} 12V68`} />
                        ))}
                        {SKETCH_GRID.slice(0, 9).map((h) => (
                          <path key={`h${h}`} d={`M10 ${h}H70`} />
                        ))}
                      </g>
                      <g fill="none" stroke="#cfe0f7" strokeWidth="0.4">
                        <rect x="11.5" y="13.5" width="57" height="53" rx="0.6" />
                        <rect x="52" y="59" width="16.5" height="7.5" />
                        <path d="M52 62.5H68.5M60 59V62.5" />
                        <path
                          d="M53.5 61H57.5M61.5 61H66.5M53.5 64.8H58.5"
                          strokeWidth="0.55"
                          opacity="0.7"
                        />
                      </g>
                      <g>
                        <rect
                          x="13"
                          y="58.6"
                          width="35"
                          height="4.6"
                          rx="0.5"
                          fill="#dfe4ea"
                        />
                        <rect
                          x="13"
                          y="62.4"
                          width="35"
                          height="0.8"
                          fill="#b3bcc6"
                        />
                        {SKETCH_RULER.map((x, idx) => (
                          <path
                            key={x}
                            d={`M${x} 58.6V${idx % 5 === 0 ? 60.8 : 59.7}`}
                            stroke="#5f6b78"
                            strokeWidth="0.25"
                          />
                        ))}
                      </g>
                      {SKETCH_PINS.map(([cx, cy]) => (
                        <g key={cx}>
                          <circle
                            cx={cx + 0.6}
                            cy={cy + 0.7}
                            r="1.7"
                            fill="#163a72"
                            opacity="0.6"
                          />
                          <circle cx={cx} cy={cy} r="1.7" fill="#e5484d" />
                          <circle
                            cx={cx - 0.55}
                            cy={cy - 0.55}
                            r="0.6"
                            fill="#ffb3b3"
                          />
                        </g>
                      ))}
                    </g>

                    <g transform="rotate(-30 40 40)">
                      <g
                        className="sk-guides"
                        fill="none"
                        stroke="#eaf2ff"
                        strokeWidth="0.35"
                      >
                        <path d="M6 40H74" />
                        <path d="M16 30V50M64 30V50" />
                      </g>
                      <path
                        className="sk-line"
                        pathLength={1}
                        d="M22.54 37.5L55.93 37.5A7.5 7.5 0 0 1 69.5 36.25L63.6 37.4L63.6 42.6L69.5 43.75A7.5 7.5 0 0 1 55.93 42.5L22.54 42.5A7 7 0 1 1 22.54 37.5Z"
                        fill="none"
                        stroke="#ffffff"
                        strokeWidth="0.9"
                      />
                      <path
                        className="sk-hole"
                        pathLength={1}
                        d="M19.6 40A3.6 3.6 0 1 0 12.4 40A3.6 3.6 0 1 0 19.6 40Z"
                        fill="none"
                        stroke="#ffffff"
                        strokeWidth="0.8"
                      />
                      <g className="sk-part">
                        <path
                          className="sk-shadow"
                          d="M22.54 37.5L55.93 37.5A7.5 7.5 0 0 1 69.5 36.25L63.6 37.4L63.6 42.6L69.5 43.75A7.5 7.5 0 0 1 55.93 42.5L22.54 42.5A7 7 0 1 1 22.54 37.5Z"
                          fill="#163a72"
                          transform="translate(1.4 2.2)"
                        />
                        <path
                          d="M22.54 37.5L55.93 37.5A7.5 7.5 0 0 1 69.5 36.25L63.6 37.4L63.6 42.6L69.5 43.75A7.5 7.5 0 0 1 55.93 42.5L22.54 42.5A7 7 0 1 1 22.54 37.5Z"
                          fill="#d8dfe6"
                        />
                        <circle cx="16" cy="40" r="3.6" fill="#2a5ca8" />
                      </g>
                    </g>

                    <g className="sk-pencil">
                      <g transform="rotate(35)">
                        <rect
                          x="-1.6"
                          y="-26"
                          width="3.2"
                          height="20"
                          rx="0.4"
                          fill="#f4b942"
                        />
                        <polygon points="-1.6,-6 1.6,-6 0,0" fill="#f2d6b3" />
                        <polygon points="-0.6,-2.2 0.6,-2.2 0,0" fill="#222" />
                        <rect
                          x="-1.6"
                          y="-29"
                          width="3.2"
                          height="3"
                          fill="#cfd5dc"
                        />
                        <path
                          d="M-1.6 -29H1.6V-31.5Q0 -33 -1.6 -31.5Z"
                          fill="#ff86b6"
                        />
                      </g>
                    </g>
                  </g>
                </svg>
              </span>
            </>
          )}
        </button>
        </span>
      </h1>

      <p
        className="animate-in text-muted-foreground leading-relaxed"
        style={{ animationDelay: "0ms" }}
      >
        I build systems, I break systems, I build systems that build systems,
        and I build systems that break systems.
      </p>

      <p
        className="animate-in text-muted-foreground relative leading-relaxed hover:z-50 has-data-[state=open]:z-50"
        style={{ animationDelay: "60ms" }}
      >
        Started programming at 13, exploring Cyber Security, software, and
        hardware. I like to{" "}
        <button
          type="button"
          data-teardown="true"
          data-cuelume-tap="true"
          data-state={teardownOpen ? "open" : "closed"}
          aria-expanded={teardownOpen}
          className="text-foreground relative inline-block cursor-help underline decoration-amber-500/45 decoration-dashed decoration-1 underline-offset-4 transition-colors hover:decoration-amber-500/80"
          {...hoverBind(
            setTeardownOpen,
            () => setTeardownOpen((v) => !v),
            560
          )}
        >
          reverse-engineer
          {teardownOpen && (
            <span className="pointer-events-none absolute bottom-full left-1/2 z-50 -translate-x-1/2 pb-2">
              <span className="relative flex flex-col items-center rounded-2xl bg-[radial-gradient(closest-side,var(--background)_55%,transparent)] p-3">
                <svg
                  viewBox="0 0 80 80"
                  className="block size-22"
                  aria-hidden="true"
                >
                  <defs>
                    <CrayonFilter id={`td-crayon-${uid}`} />
                  </defs>
                  <path
                    className="td-guide"
                    d="M40 4V74"
                    stroke="#9aa4b1"
                    strokeWidth="0.5"
                    strokeDasharray="1.6 1.4"
                    fill="none"
                  />
                  <g filter={`url(#td-crayon-${uid})`}>
                    <ellipse
                      cx="40"
                      cy="74"
                      rx="15"
                      ry="1.8"
                      fill="#1f2328"
                      opacity="0.14"
                    />
                    <g>
                      <path
                        d="M27 59H53L52 66H28Z"
                        fill="#2f343b"
                      />
                      <path
                        d="M33.5 66H35V70.5H33.5ZM45 66H46.5V70.5H45Z"
                        fill="#9aa4b1"
                      />
                    </g>
                    <g
                      className="td-part"
                      style={
                        {
                          "--td-delay": "0.05s",
                          "--td-from": "14px",
                        } as React.CSSProperties
                      }
                    >
                      <path
                        d="M37 45Q40 47 43 45M37 48.5Q40 50.5 43 48.5M37 52Q40 54 43 52"
                        fill="none"
                        stroke="#c3ccd5"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                      />
                    </g>
                    <g
                      className="td-part"
                      style={
                        {
                          "--td-delay": "0.08s",
                          "--td-from": "16px",
                        } as React.CSSProperties
                      }
                    >
                      <rect
                        x="33"
                        y="33"
                        width="14"
                        height="8"
                        rx="1.5"
                        fill="#4a5058"
                      />
                      <rect
                        x="37.5"
                        y="29"
                        width="5"
                        height="5"
                        rx="0.8"
                        fill="#e5484d"
                      />
                    </g>
                    <g
                      className="td-part"
                      style={
                        {
                          "--td-delay": "0.1s",
                          "--td-from": "20px",
                        } as React.CSSProperties
                      }
                    >
                      <path
                        d="M26 18H54L57 25Q57 27 55 27H25Q23 27 23 25Z"
                        fill="#dcd6ca"
                      />
                      <path
                        d="M30 10H50Q52 10 52.5 12L54 18H26L27.5 12Q28 10 30 10Z"
                        fill="#f4f1ea"
                      />
                      <path
                        d="M31 13.5Q40 16 49 13.5"
                        fill="none"
                        stroke="#fffdf8"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                      />
                    </g>
                  </g>
                </svg>
                <span className="font-handwriting -mt-1 rotate-[-5deg] text-sm text-amber-700 dark:text-amber-400">
                  coming soon
                </span>
              </span>
            </span>
          )}
        </button>{" "}
        things and rebuild from scratch.
      </p>
    </>
  );
}
