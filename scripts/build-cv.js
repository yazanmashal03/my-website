const { spawnSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const output = fs.mkdtempSync(path.join(os.tmpdir(), "website-cv-"));

try {
  // Two passes resolve links and references. Only replace the published PDF
  // after both passes succeed; auxiliary files stay out of public/.
  for (let pass = 0; pass < 2; pass += 1) {
    const result = spawnSync("pdflatex", [
      "-no-shell-escape",
      "-interaction=nonstopmode",
      "-halt-on-error",
      "-file-line-error",
      `-output-directory=${output}`,
      "cv/cv.tex",
    ], { cwd: root, encoding: "utf8" });

    if (result.error || result.status !== 0) {
      if (result.error?.code === "ENOENT") {
        throw new Error("pdflatex was not found. Install a LaTeX distribution (such as MacTeX or TeX Live) and make sure pdflatex is on your PATH.");
      }
      process.stderr.write(result.stdout || "");
      process.stderr.write(result.stderr || "");
      throw new Error(result.error?.message || "CV compilation failed. Fix cv/cv.tex before deploying.");
    }
    if (/Overfull \\[hv]box/.test(result.stdout)) {
      throw new Error("CV content overflows the page or a column. Adjust cv/cv.tex before deploying.");
    }
  }
  fs.copyFileSync(path.join(output, "cv.pdf"), path.join(root, "public", "cv.pdf"));
  console.log("Compiled cv/cv.tex → public/cv.pdf");
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  fs.rmSync(output, { recursive: true, force: true });
}
