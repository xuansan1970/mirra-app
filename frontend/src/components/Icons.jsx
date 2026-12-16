import React from "react";

const P = {
  className: "ic",
  width: "18",
  height: "18",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "1.9",
  strokeLinecap: "round",
  strokeLinejoin: "round"
};

export const BrandIcon = () => (
  <svg {...P}>
    <rect x="4" y="4" width="16" height="16" rx="4.5" />
    <path d="M9 15V9l3 3.5L15 9v6" />
  </svg>
);
export const PolarityIcon = () => (
  <svg {...P}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor" fillOpacity="0.14" />
  </svg>
);
export const MirrorIcon = () => (
  <svg {...P}>
    <path d="M12 3l2.4 5.4L20 9.4l-4.1 3.9 1 5.7L12 16.2 7.1 19l1-5.7L4 9.4l5.6-1z" />
  </svg>
);
export const GlanceIcon = () => (
  <svg {...P}>
    <path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2" />
    <circle cx="12" cy="11.5" r="3" />
  </svg>
);
export const AgeIcon = () => (
  <svg {...P}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3.2 2" />
  </svg>
);
export const ExploreIcon = () => (
  <svg {...P}>
    <rect x="3" y="3" width="7.5" height="7.5" rx="2" />
    <rect x="13.5" y="3" width="7.5" height="7.5" rx="2" />
    <rect x="3" y="13.5" width="7.5" height="7.5" rx="2" />
    <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2" />
  </svg>
);
export const DnaIcon = () => (
  <svg {...P}>
    <polygon points="12 2.5 21 12 12 21.5 3 12 12 2.5" />
    <circle cx="12" cy="12" r="2.5" />
  </svg>
);
export const MatchIcon = () => (
  <svg {...P}>
    <circle cx="9" cy="12" r="5" />
    <circle cx="15" cy="12" r="5" />
  </svg>
);
export const ProfileIcon = () => (
  <svg {...P}>
    <circle cx="12" cy="8" r="4" />
    <path d="M5 20a7 7 0 0 1 14 0" />
  </svg>
);
export const LockIcon = () => (
  <svg {...P}>
    <rect x="4" y="11" width="16" height="10" rx="2" />
    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
  </svg>
);
export const DownloadIcon = () => (
  <svg {...P}>
    <path d="M12 4v12m0 0l-4-4m4 4l4-4" />
    <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
  </svg>
);
export const CopyIcon = () => (
  <svg {...P}>
    <rect x="9" y="9" width="11" height="11" rx="2" />
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </svg>
);
export const UploadIcon = () => (
  <svg {...P}>
    <path d="M12 16V4m0 0l-4 4m4-4l4 4" />
    <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
  </svg>
);
export const CameraIcon = () => (
  <svg {...P}>
    <path d="M4 8a2 2 0 0 1 2-2h2l1.5-2h5L16 6h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />
    <circle cx="12" cy="13" r="3.2" />
  </svg>
);
export const SparkIcon = () => (
  <svg {...P}>
    <path d="M12 3l2.2 5.2L19.5 10l-4.2 3.8 1.2 5.7L12 16.5 7.5 19.5l1.2-5.7L4.5 10l5.3-1.8z" />
  </svg>
);
export const CloseIcon = () => (
  <svg {...P} strokeWidth="2.3">
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);
export const MoonIcon = () => (
  <svg {...P}>
    <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" />
  </svg>
);
export const SunIcon = () => (
  <svg {...P}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
);
export const AlertIcon = () => (
  <svg {...P}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 8v5" />
    <circle cx="12" cy="16.5" r="0.7" fill="currentColor" />
  </svg>
);
export const CheckIcon = () => (
  <svg {...P} strokeWidth="2.4">
    <path d="M5 12l5 5 9-10" />
  </svg>
);
export const ShareIcon = () => (
  <svg {...P}>
    <circle cx="18" cy="5" r="3" />
    <circle cx="6" cy="12" r="3" />
    <circle cx="18" cy="19" r="3" />
    <path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4" />
  </svg>
);
export const PrintIcon = () => (
  <svg {...P}>
    <path d="M6 9V4h12v5" />
    <rect x="6" y="14" width="12" height="6" rx="1" />
    <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
  </svg>
);
export const LinkIcon = () => (
  <svg {...P}>
    <path d="M10 13a5 5 0 0 0 7.07 0l2.12-2.12a5 5 0 0 0-7.07-7.07L10.7 5.2" />
    <path d="M14 11a5 5 0 0 0-7.07 0L4.8 13.1a5 5 0 0 0 7.07 7.07l1.4-1.4" />
  </svg>
);
export const KeyIcon = () => (
  <svg {...P}>
    <circle cx="8" cy="15" r="4" />
    <path d="M10.85 12.15L19 4M18 5l2 2M15 8l2 2" />
  </svg>
);
export const SearchIcon = () => (
  <svg {...P}>
    <circle cx="11" cy="11" r="7" />
    <path d="M20 20l-3.5-3.5" />
  </svg>
);
export const PulseIcon = () => (
  <svg {...P}>
    <path d="M3 12h4l2.5-6 4 12 2.5-6H21" />
  </svg>
);
export const ShieldIcon = () => (
  <svg {...P}>
    <path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3z" />
    <path d="M9 12l2 2 4-4" />
  </svg>
);
export const ImageIcon = () => (
  <svg {...P}>
    <rect x="3" y="4" width="18" height="16" rx="2.5" />
    <circle cx="8.5" cy="9.5" r="1.5" />
    <path d="M21 15l-4.5-4.5L9 18" />
  </svg>
);
export const CompareIcon = () => (
  <svg {...P}>
    <path d="M8 7h12M16 3l4 4-4 4" />
    <path d="M16 17H4M8 13l-4 4 4 4" />
  </svg>
);
export const NoteIcon = () => (
  <svg {...P}>
    <path d="M12 20h9" />
    <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
  </svg>
);
export const SendIcon = () => (
  <svg {...P}>
    <path d="M22 2L11 13" />
    <path d="M22 2l-7 20-4-9-9-4 20-7z" />
  </svg>
);
export const ChevronRightIcon = () => (
  <svg {...P}>
    <path d="M9 6l6 6-6 6" />
  </svg>
);
export const ClockIcon = () => (
  <svg {...P}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 1.5" />
  </svg>
);

export function AppGlyph({ appKey }) {
  if (appKey === "polarity") return <PolarityIcon />;
  if (appKey === "mindmirror") return <MirrorIcon />;
  if (appKey === "firstglance") return <GlanceIcon />;
  return <AgeIcon />;
}
