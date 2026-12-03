import { defineConfig } from "vite";
import { packageBinBuild } from "@moyarich/vite-package-bin";

export default defineConfig({
  plugins: [
    packageBinBuild({
      outDir: "dist/bin",
      entries: {
        pattern: "src/cli/**/*.ts",
      },
      emptyOutDir: true,
      external: [/^@inquirer\//, "@vscode/test-electron", "chalk", "commander"],
    }),
  ],
});
