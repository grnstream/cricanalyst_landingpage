/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_PLATFORM_URL: string;
  readonly VITE_BASE_URL: string;
  readonly VITE_CRICANALYST_LK_URL?: string;
  readonly VITE_CRICANALYST_INTERNATIONAL_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
