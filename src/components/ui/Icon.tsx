import { Children, cloneElement, Fragment, isValidElement, type SVGProps } from "react";
import type { IconKey } from "@/data/services";

type Props = SVGProps<SVGSVGElement> & {
  name: IconKey | UIIcon;
  size?: number;
  /** Draw the strokes when an ancestor (or the wrapper) carries `.is-active`. */
  animate?: boolean;
};

export type UIIcon =
  | "arrow"
  | "arrowUpRight"
  | "chevron"
  | "menu"
  | "close"
  | "sun"
  | "moon"
  | "check"
  | "quote"
  | "mail"
  | "phone"
  | "external"
  | "filter"
  | "spark"
  | "alert"
  | "lock"
  | "doc";

/**
 * Hand-drawn technical icon set. Every path declares pathLength={1} so the
 * stroke-draw animation is uniform across icons of different complexity.
 */
const paths: Record<IconKey | UIIcon, React.ReactNode> = {
  core: (
    <>
      <path d="M12 2.6 20.4 7v10L12 21.4 3.6 17V7z" />
      <path d="M12 8.1 16.2 10.4v4.6L12 17.3 7.8 15v-4.6z" />
      <path d="M12 2.6v5.5M20.4 17l-4.2-2M3.6 17l4.2-2" />
    </>
  ),
  web: (
    <>
      <rect x="2.6" y="4.2" width="18.8" height="15.6" rx="2" />
      <path d="M2.6 8.6h18.8M5.6 6.4h.01M8 6.4h.01" />
      <path d="m9.4 12-2.2 2.6 2.2 2.6M14.6 12l2.2 2.6-2.2 2.6M13.2 11.2l-2.4 7.2" />
    </>
  ),
  crm: (
    <>
      <path d="M3 4.4h18l-6.6 7.6v6.4L9.6 21v-9z" />
      <path d="M6.2 8.2h11.6" />
      <circle cx="12" cy="14.6" r="0.01" />
    </>
  ),
  erp: (
    <>
      <path d="M3.2 6.6 12 2.8l8.8 3.8L12 10.4z" />
      <path d="M3.2 12 12 15.8 20.8 12" />
      <path d="M3.2 17.2 12 21l8.8-3.8" />
    </>
  ),
  mobile: (
    <>
      <rect x="6.4" y="2.4" width="11.2" height="19.2" rx="2.4" />
      <path d="M10.6 5.2h2.8" />
      <path d="M9.8 18.6h4.4" />
      <path d="M12 9.4v4.4M12 13.8l-1.8-1.8M12 13.8l1.8-1.8" />
    </>
  ),
  agent: (
    <>
      <circle cx="12" cy="12" r="2.6" />
      <path d="M12 2.8v6.6M12 14.6v6.6M2.8 12h6.6M14.6 12h6.6" />
      <path d="m5.4 5.4 3.4 3.4M18.6 5.4l-3.4 3.4M5.4 18.6l3.4-3.4M18.6 18.6l-3.4-3.4" />
    </>
  ),
  saas: (
    <>
      <rect x="2.8" y="8.4" width="13" height="12.8" rx="1.8" />
      <path d="M7.6 8.4V4.6a1.8 1.8 0 0 1 1.8-1.8h10a1.8 1.8 0 0 1 1.8 1.8v9.6a1.8 1.8 0 0 1-1.8 1.8h-3.8" />
      <path d="m5.8 17.4 2.6-3.2 2.2 1.8 2.6-3.6" />
    </>
  ),
  support: (
    <>
      <path d="M20.4 12a8.4 8.4 0 1 1-3.1-6.5" />
      <path d="M20.8 3.6v5.2h-5.2" />
      <path d="m8.6 12.2 2.3 2.3 4.5-4.7" />
    </>
  ),
  design: (
    <>
      <path d="M12 2.8 18.4 9 12 21.2 5.6 9z" />
      <path d="M5.6 9h12.8M12 2.8v18.4" />
      <path d="M8.8 12.6h6.4" />
    </>
  ),
  data: (
    <>
      <ellipse cx="12" cy="5.8" rx="7.6" ry="3" />
      <path d="M4.4 5.8v12.4c0 1.7 3.4 3 7.6 3s7.6-1.3 7.6-3V5.8" />
      <path d="M4.4 12c0 1.7 3.4 3 7.6 3s7.6-1.3 7.6-3" />
    </>
  ),
  shield: (
    <>
      <path d="M12 2.6 20 5.4v6.2c0 4.6-3.3 8.2-8 9.8-4.7-1.6-8-5.2-8-9.8V5.4z" />
      <path d="m8.6 11.8 2.4 2.4 4.4-4.6" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 6.8V12l3.4 2.2" />
      <path d="M18.8 3.4 21 5.6" />
    </>
  ),
  arrow: <path d="M4 12h15.4m-5.6-5.6L19.4 12l-5.6 5.6" />,
  arrowUpRight: <path d="M6.6 17.4 17.4 6.6m-8.6 0h8.6v8.6" />,
  chevron: <path d="m6.4 9.2 5.6 5.6 5.6-5.6" />,
  menu: (
    <>
      <path d="M3.4 7.4h17.2M3.4 12h17.2M3.4 16.6h11.4" />
    </>
  ),
  close: <path d="M5.6 5.6 18.4 18.4M18.4 5.6 5.6 18.4" />,
  sun: (
    <>
      <circle cx="12" cy="12" r="4.2" />
      <path d="M12 2.4v2.4M12 19.2v2.4M2.4 12h2.4M19.2 12h2.4M5.2 5.2l1.7 1.7M17.1 17.1l1.7 1.7M18.8 5.2l-1.7 1.7M6.9 17.1l-1.7 1.7" />
    </>
  ),
  moon: <path d="M20 14.2A8.4 8.4 0 0 1 9.8 4a8.6 8.6 0 1 0 10.2 10.2" />,
  check: <path d="m4.8 12.6 4.6 4.6 9.8-10.4" />,
  quote: (
    <>
      <path d="M9.4 5.6C6.2 7 4.4 9.6 4.4 13.2c0 3 1.7 5.2 4.2 5.2 2.2 0 3.8-1.6 3.8-3.7 0-2-1.4-3.5-3.3-3.5-.4 0-.8 0-1.1.2.3-1.7 1.5-3.2 3.4-4.2z" />
      <path d="M19.6 5.6c-3.2 1.4-5 4-5 7.6 0 3 1.7 5.2 4.2 5.2 2.2 0 3.8-1.6 3.8-3.7 0-2-1.4-3.5-3.3-3.5-.4 0-.8 0-1.1.2.3-1.7 1.5-3.2 3.4-4.2z" />
    </>
  ),
  mail: (
    <>
      <rect x="2.6" y="4.8" width="18.8" height="14.4" rx="2" />
      <path d="m3.4 6.6 8.6 6.4 8.6-6.4" />
    </>
  ),
  phone: (
    <path d="M7.4 3.2 9.8 8 8 9.8c.9 2.3 2.7 4.1 5 5l1.8-1.8 4.8 2.4v3.2c0 .9-.7 1.6-1.6 1.6C10.6 20.2 3.8 13.4 3.8 4.8c0-.9.7-1.6 1.6-1.6z" />
  ),
  external: (
    <>
      <path d="M14 4h6v6M20 4l-8.4 8.4" />
      <path d="M18 14.4v4.2a1.6 1.6 0 0 1-1.6 1.6H5.4a1.6 1.6 0 0 1-1.6-1.6V7.4a1.6 1.6 0 0 1 1.6-1.6h4.2" />
    </>
  ),
  filter: <path d="M3.4 5.4h17.2l-6.6 7.8v5.6l-4 2.2v-7.8z" />,
  spark: (
    <>
      <path d="M12 2.8 13.9 9l6.2 1.9-6.2 1.9L12 19l-1.9-6.2L3.9 10.9 10.1 9z" />
      <path d="M18.6 17.2 19.4 19.6 21.8 20.4 19.4 21.2 18.6 23.6" />
    </>
  ),
  alert: (
    <>
      <path d="M12 3.4 22 20.2H2z" />
      <path d="M12 9.4v4.6M12 17h.01" />
    </>
  ),
  lock: (
    <>
      <rect x="4.2" y="10" width="15.6" height="11" rx="2" />
      <path d="M8 10V7.4a4 4 0 0 1 8 0V10" />
    </>
  ),
  doc: (
    <>
      <path d="M13.4 2.8H6.6a1.8 1.8 0 0 0-1.8 1.8v14.8a1.8 1.8 0 0 0 1.8 1.8h10.8a1.8 1.8 0 0 0 1.8-1.8V8.6z" />
      <path d="M13.4 2.8v5.8h5.8M8.4 13h7.2M8.4 16.6h4.8" />
    </>
  ),
};

/** Normalises every shape so a unit dasharray draws the whole stroke. */
function withPathLength(node: React.ReactNode): React.ReactNode {
  return Children.map(node, (child) => {
    if (!isValidElement<{ children?: React.ReactNode; pathLength?: number }>(child)) {
      return child;
    }
    if (child.type === Fragment) {
      return withPathLength(child.props.children);
    }
    return cloneElement(child, { pathLength: 1 });
  });
}

export function Icon({ name, size = 24, animate, className, ...rest }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...rest}
    >
      <g className={animate ? "icon-draw" : undefined}>{withPathLength(paths[name])}</g>
    </svg>
  );
}
