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
  rollupConfig: {
    input: './index.ts',
    output: {
      dir: './dist',
      format: 'es',
      sourcemap: true,
    },
    // plugins: [
    //   typescript({
    //   // We explicitly override the `outDir` and `declarationDir`
    //   // to ensure they are inside the Rollup 'dir'
    //     tsconfig: './tsconfig.json',
    //     compilerOptions: {
    //     // outDir must be relative to Rollup's `dir`
    //       outDir: './dist',
    //       // declarationDir must also be relative to Rollup's `dir`
    //       declarationDir: './dist',
    //     },
    //   }),
    // ],
    plugins: [
      typescript({
        // This tells Rollup to read your tsconfig.json
        tsconfig: './tsconfig.json',
        // The crucial part: ensure declarations are generated
        // alongside the JavaScript output.
        compilerOptions: {
          declaration: true,
          declarationDir: './dist', // Output declarations to the same directory
        },
      }),
    ],
  },
})
