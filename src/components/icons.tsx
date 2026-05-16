import type { ReactNode } from "react";

export interface IconBaseProps {
  size?: number;
  fill?: string;
}

interface IconProps extends IconBaseProps {
  d: ReactNode;
}

export const Icon = ({ d, size = 18, fill = "none" }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={fill}
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {d}
  </svg>
);

export const IconCalendar = (p: IconBaseProps) => (
  <Icon
    {...p}
    d={
      <>
        <rect x="3" y="4.5" width="18" height="16" rx="2.5" />
        <path d="M3 9.5h18M8 2.5v4M16 2.5v4" />
      </>
    }
  />
);
export const IconGrid = (p: IconBaseProps) => (
  <Icon
    {...p}
    d={
      <>
        <rect x="3" y="3" width="7.5" height="7.5" rx="1.5" />
        <rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5" />
        <rect x="3" y="13.5" width="7.5" height="7.5" rx="1.5" />
        <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.5" />
      </>
    }
  />
);
export const IconFilm = (p: IconBaseProps) => (
  <Icon
    {...p}
    d={
      <>
        <rect x="2.5" y="3.5" width="19" height="17" rx="2.5" />
        <path d="M7 3.5v17M17 3.5v17M2.5 9h4.5M2.5 15h4.5M17 9h4.5M17 15h4.5" />
      </>
    }
  />
);
export const IconLayers = (p: IconBaseProps) => (
  <Icon
    {...p}
    d={
      <>
        <path d="M12 2.5 2.5 7.5 12 12.5l9.5-5L12 2.5Z" />
        <path d="M2.5 13 12 18l9.5-5M2.5 16.5 12 21.5l9.5-5" />
      </>
    }
  />
);
export const IconPlus = (p: IconBaseProps) => (
  <Icon {...p} d={<path d="M12 5v14M5 12h14" />} />
);
export const IconEdit = (p: IconBaseProps) => (
  <Icon
    {...p}
    d={
      <>
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5Z" />
      </>
    }
  />
);
export const IconTrash = (p: IconBaseProps) => (
  <Icon
    {...p}
    d={
      <>
        <path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14" />
      </>
    }
  />
);
export const IconClose = (p: IconBaseProps) => (
  <Icon {...p} d={<path d="M18 6 6 18M6 6l12 12" />} />
);
export const IconLink = (p: IconBaseProps) => (
  <Icon
    {...p}
    d={
      <>
        <path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1" />
        <path d="M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1" />
      </>
    }
  />
);
export const IconChevron = (p: IconBaseProps) => (
  <Icon {...p} d={<path d="M9 6l6 6-6 6" />} />
);
export const IconCheck = (p: IconBaseProps) => (
  <Icon {...p} d={<path d="M20 6 9 17l-5-5" />} />
);
export const IconLock = (p: IconBaseProps) => (
  <Icon
    {...p}
    d={
      <>
        <rect x="4.5" y="11" width="15" height="10" rx="2" />
        <path d="M8 11V7a4 4 0 0 1 8 0v4" />
      </>
    }
  />
);
export const IconUser = (p: IconBaseProps) => (
  <Icon
    {...p}
    d={
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21c0-4 3.6-6 8-6s8 2 8 6" />
      </>
    }
  />
);
export const IconDownload = (p: IconBaseProps) => (
  <Icon
    {...p}
    d={
      <>
        <path d="M12 3v12M7 11l5 4 5-4" />
        <path d="M4 20h16" />
      </>
    }
  />
);
export const IconFolder = (p: IconBaseProps) => (
  <Icon
    {...p}
    d={
      <path d="M3 7a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" />
    }
  />
);
