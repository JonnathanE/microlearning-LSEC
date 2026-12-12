/// <reference types="vite/client" />

interface ImportMetaEnv {
    /** API base URL, `<server>/api` */
    readonly VITE_API_URL?: string;
}

interface ImportMeta {
    readonly env: ImportMetaEnv;
}
