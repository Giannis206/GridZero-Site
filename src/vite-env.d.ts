/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_GYM_BOOKING_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
