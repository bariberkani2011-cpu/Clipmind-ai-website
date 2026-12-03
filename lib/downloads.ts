// Single source of truth for every download on the site.
// To ship a new version: change `version`, `size`, `fileName` and `url` below, then redeploy. Nothing else needs editing.
export type Download = {
  id: "windows" | "android";
  label: string;        // card title
  platform: string;     // short platform label
  format: "ZIP" | "APK";
  fileName: string | null;
  version: string | null; // e.g. "1.0.0" — shown only when set
  size: string | null;    // e.g. "120 MB" — shown only when set
  url: string | null;     // exact download page/file URL
  available: boolean;     // must be true AND url must be set for the button to be active
};

export const WINDOWS: Download = {
  id: "windows",
  label: "ClipMind AI for Windows",
  platform: "Windows x64",
  format: "ZIP",
  fileName: "ClipMindAI-Windows-x64.zip",
  version: null,
  size: null,
  url: "https://www.mediafire.com/file/fjcsld0rwsi85lh/ClipMindAI-Windows-x64.zip/file",
  available: true,
};

export const ANDROID: Download = {
  id: "android",
  label: "ClipMind AI for Android",
  platform: "Android",
  format: "APK",
  fileName: null,
  version: null,
  size: null,
  url: null,        // set the real APK URL here, then set available: true
  available: false,
};

export const isReady = (d: Download) => d.available && !!d.url;
