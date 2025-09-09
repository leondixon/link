import typescript from '@rollup/plugin-typescript'
import { defineNitroConfig } from 'nitropack/config'

// https://nitro.build/config
export default defineNitroConfig({
  compatibilityDate: 'latest',
  srcDir: 'server',
  imports: {
    dirs: [
      './server/router/**/*',
      './server/db/**',
      './server/schemas/**',
    ],
  },
  buildDir: './dist',
  // rollupConfig: {
  //   input: ['./index.ts', './server/router/index.ts'],
  //   output: {
  //     dir: 'dist',
  //     format: 'es',
  //     sourcemap: true,
  //   },
  //   plugins: [
  //     typescript({
  //     // We explicitly override the `outDir` and `declarationDir`
  //     // to ensure they are inside the Rollup 'dir'
  //       tsconfig: './tsconfig.json',
  //       compilerOptions: {
  //       // outDir must be relative to Rollup's `dir`
  //         outDir: './dist',
  //         // declarationDir must also be relative to Rollup's `dir`
  //         declarationDir: './dist',
  //       },
  //     }),
  //   ],
  // },
})
