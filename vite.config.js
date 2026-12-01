import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// base 用相对路径，配合 hash 路由，可以部署到任意子路径（GitHub Pages 无需改配置）
export default defineConfig({
  base: './',
  plugins: [vue()],
})
