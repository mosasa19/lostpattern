import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The Base44 preview proxy reaches the dev server through a host that carries the
// sandbox id (https://3000-<public host suffix>). In preview mode only, extend
// Vite's host allowlist to cover that host. With the flag unset or any other
// value, Vite's default protection is untouched.
const previewHosts = [
  process.env.BASE44_PUBLIC_HOST_SUFFIX && `3000-${process.env.BASE44_PUBLIC_HOST_SUFFIX}`,
  process.env.BASE44_PUBLIC_HOST_SUFFIX && `.${process.env.BASE44_PUBLIC_HOST_SUFFIX}`,
  process.env.BASE44_SANDBOX_HOST_DOMAIN && `.${process.env.BASE44_SANDBOX_HOST_DOMAIN}`,
  ...(process.env.__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS?.split(',') ?? []),
].filter(Boolean)

export default defineConfig({
  plugins: [react()],
  server: {
    ...(process.env.BASE44_PREVIEW_MODE === '1' && previewHosts.length
      ? { allowedHosts: previewHosts }
      : {}),
  },
})
