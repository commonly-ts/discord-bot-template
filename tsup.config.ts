import { defineConfig } from "tsup";

export default defineConfig({
	entry: ["src/**/*.ts"],
	format: ["esm"],
	outDir: "lib",
	target: "node22",
	clean: true,
	minify: true,
	sourcemap: true,
	splitting: true,
	skipNodeModulesBundle: true,
});
