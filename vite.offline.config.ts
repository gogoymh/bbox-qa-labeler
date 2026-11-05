import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { viteSingleFile } from "vite-plugin-singlefile";

// 폐쇄망 배포용: JS/CSS/pdf.js 워커까지 index.html 한 파일에 넣는다.
// 서버 없이 index.html 을 더블클릭(file://)해서 바로 열 수 있다.
export default defineConfig({
  base: "./",
  plugins: [react(), viteSingleFile()],
  // 폐쇄망 PC 의 구버전 Chrome/Edge 에서도 PDF 가 열리도록 pdf.js legacy 빌드를 쓴다.
  resolve: {
    alias: [
      { find: /^pdfjs-dist\/build\/(.*)$/, replacement: "pdfjs-dist/legacy/build/$1" },
      { find: /^pdfjs-dist$/, replacement: "pdfjs-dist/legacy/build/pdf.mjs" },
    ],
  },
  build: {
    outDir: "dist-offline",
    assetsInlineLimit: Number.MAX_SAFE_INTEGER,
  },
});
