// Our own Turbopack CSS loader for Tailwind CSS v4, so styles apply across the whole app.
// Uses Tailwind's engine (@tailwindcss/node + @tailwindcss/oxide, installed with
// @tailwindcss/vite) instead of the @tailwindcss/turbopack package.
// Turbopack loaders are CommonJS, so require() is expected here.
/* eslint-disable @typescript-eslint/no-require-imports */
const path = require("node:path");
const { compile, optimize, Features } = require("@tailwindcss/node");
const { Scanner } = require("@tailwindcss/oxide");

const TAILWIND_FEATURES =
  Features.AtApply |
  Features.JsPluginCompat |
  Features.ThemeFunction |
  Features.Utilities |
  Features.Variants;

async function transform(loader, source) {
  const compiler = await compile(source, {
    base: path.dirname(loader.resourcePath),
    shouldRewriteUrls: true,
    onDependency: (file) => loader.addDependency(file),
  });

  // Plain CSS file with no Tailwind directives: leave it untouched.
  if (!(compiler.features & TAILWIND_FEATURES)) return source;

  let candidates = [];
  if (compiler.features & Features.Utilities) {
    const root =
      compiler.root === "none"
        ? []
        : compiler.root === null
          ? [{ base: process.cwd(), pattern: "**/*", negated: false }]
          : [{ ...compiler.root, negated: false }];

    const scanner = new Scanner({ sources: [...root, ...compiler.sources] });
    candidates = scanner.scan();

    // Rebuild CSS when a scanned file changes or a new file appears.
    for (const file of scanner.files) loader.addDependency(file);
    for (const glob of scanner.globs) {
      if (!glob.pattern.startsWith("!")) loader.addContextDependency?.(glob.base);
    }
  }

  const css = compiler.build(candidates);
  return process.env.NODE_ENV === "production" ? optimize(css, { minify: true }).code : css;
}

module.exports = function tailwindLoader(source) {
  const callback = this.async();
  transform(this, source).then(
    (css) => callback(null, css),
    (error) => callback(error),
  );
};
