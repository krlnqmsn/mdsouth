"use client";
import type { ChangeEvent, CSSProperties, FormEvent, ReactNode, RefObject } from "react";
import type { IconName } from "../data";
export const ICON_PATHS: Record<IconName, ReactNode> = {
  helmet: (<><path d="M3 14c0-5 4-9 9-9s9 4 9 9v3H9a6 6 0 0 1-6-3Z" /><path d="M11 14h10" /></>),
  key: (<><circle cx="7.5" cy="15.5" r="3.5" /><path d="M10 13 20 3M16 7l3 3M13 10l2 2" /></>),
  fuel: (<><path d="M5 21V4h9v17M3 21h13M14 9h3l2 2v6a1.5 1.5 0 0 0 3 0V8l-3-3M8 8h3" /></>),
  license: (<><rect x="3" y="5" width="18" height="14" /><circle cx="9" cy="11" r="2" /><path d="M6 16c.6-2 5.400-2 6 0M15 10h3M15 14h3" /></>),
  calendar: (<><rect x="3" y="5" width="18" height="16" /><path d="M3 10h18M8 3v4M16 3v4" /></>),
  pin: (<><path d="M12 21s7-6 7-11.500A7 7 0 0 0 5 9.500C5 15 12 21 12 21Z" /><circle cx="12" cy="9.500" r="2.500" /></>),
  wrench: (<path d="M14.700 6.300a1 1 0 0 0 0 1.400l1.600 1.600a1 1 0 0 0 1.400 0l3.770-3.770a6 6 0 0 1-7.940 7.940l-6.910 6.910a2.120 2.120 0 0 1-3-3l6.910-6.910a6 6 0 0 1 7.940-7.940l-3.760 3.760z" />),
  shield: (<><path d="M12 3 4 6v6c0 5 3.500 8 8 9 4.500-1 8-4 8-9V6Z" /><path d="m9 12 2 2 4-4" /></>),
  phone: (<path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />),
  mail: (<><rect x="3" y="5" width="18" height="14" /><path d="m3 7 9 6 9-6" /></>),
  clock: (<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>),
  check: (<path d="m5 12.500 4.500 4.500L19 7.500" />),
  star: (<path d="m12 3 2.800 5.800 6.200.9-4.500 4.400 1.100 6.200L12 17.300l-5.600 3 1.100-6.200L3 9.700l6.200-.9Z" fill="currentColor" />),
  arrow: (<path d="M4 12h15M13 6l6 6-6 6" />),
  menu: (<path d="M3 7h18M3 12h18M3 17h18" />),
  close: (<path d="M5 5l14 14M19 5 5 19" />),
  facebook: (<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8Z" />),
  whatsapp: (<><path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.5L3.5 20.5l1.6-4.3A8.5 8.5 0 1 1 20.5 11.5Z" /><path d="M9 8.5c.6 2.9 2.6 4.9 5.5 5.5l1.2-1.6 1.8.9-.4 1.9c-3.3.5-6.2-1-8-3.3S7.3 8 7.8 6.7l1.9-.4.9 1.8Z" /></>),
  plus: (<path d="M12 5v14M5 12h14" />),
};

export function Icon({ name, size = 24 }: { name: IconName; size?: number }) {
  return (
    <svg className="rb-ic" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth={1.75} strokeLinecap="square" strokeLinejoin="miter" aria-hidden="true" focusable="false">
      {ICON_PATHS[name]}
    </svg>
  );
}
