/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_URL?: string
  readonly VITE_MCP_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

interface Window {
  readonly __FOLLOWUPFLOW_API_URL__?: string
  readonly __FOLLOWUPFLOW_MCP_URL__?: string
}
