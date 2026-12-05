import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import VueDevTools from 'vite-plugin-vue-devtools'

export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const enableVueDevTools = command === 'serve' && env.VITE_ENABLE_VUE_DEVTOOLS !== 'false'

  return {
    plugins: [...(enableVueDevTools ? [VueDevTools()] : []), vue()],
    server: { host: '0.0.0.0', port: 5173 }
  }
})