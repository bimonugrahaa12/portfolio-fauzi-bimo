/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SERVER_MODE?: 'normal' | '500' | string;
  readonly VITE_SERVER_DOWN?: 'true' | 'false' | string;
  readonly VITE_SUPABASE_URL?: string;
  readonly VITE_SUPABASE_ANON_KEY?: string;
  readonly VITE_WEB3FORMS_ACCESS_KEY?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
