import { cp, mkdir, readdir, rm } from "node:fs/promises";
import path from "node:path";

const projectRoot = process.cwd();
const sourceRoot = path.join(projectRoot, "dist");
const outputRoot = path.join(projectRoot, "output", "tencent-cos-site");

const publicAssets = [
  "assets/fonts",
  "assets/figma/logo-black.svg",
  "assets/figma/linkedin.png",
  "assets/figma/profile-photo-optimized.jpg",
  "assets/figma/hero-strip-1-optimized.jpg",
  "assets/figma/hero-strip-2-optimized.jpg",
  "assets/figma/hero-strip-3-optimized.jpg",
  "assets/figma/hero-strip-4-optimized.jpg",
  "assets/figma/hero-strip-5-optimized.jpg",
  "assets/covers-official/fresheye-optimized.jpg",
  "assets/covers-official/monash-app-optimized.jpg",
  "assets/covers-official/moha-optimized.jpg",
  "assets/covers-official/cloudmate-optimized.jpg",
  "assets/case-studies/moha/hero-web.webp",
  "assets/case-studies/moha/zh",
  "assets/case-studies/moha/section-1-web.webp",
  "assets/case-studies/moha/section-2-web.webp",
  "assets/case-studies/moha/section-3-web.webp",
  "assets/case-studies/ingage/hero.jpg",
  "assets/case-studies/ingage/zh",
  "assets/case-studies/ingage/section-1-web.jpg",
  "assets/case-studies/ingage/section-2-web.jpg",
  "assets/case-studies/ingage/section-3-web.jpg",
  "assets/case-studies/ingage/section-4-web.jpg",
  "assets/case-studies/ingage/section-5-web.jpg",
  "assets/case-studies/ingage/color-system-hd.png",
  "assets/case-studies/ingage/loop-panels",
  "assets/case-studies/fresheye/hero-background-web.jpg",
  "assets/case-studies/fresheye/zh",
  "assets/case-studies/fresheye/hero-text.png",
  "assets/case-studies/fresheye/fresheye-final-page-web.jpg",
  "assets/case-studies/fresheye/glow-texture-large.png",
  "assets/case-studies/fresheye/glow-texture-wide.png",
  "assets/case-studies/fresheye/product-goal-video.mp4",
  "assets/case-studies/cloudmate/hero-web.jpg",
  "assets/case-studies/cloudmate/zh",
  "assets/case-studies/cloudmate/section-1-web.jpg",
  "assets/case-studies/cloudmate/section-2-web.jpg",
];

await rm(outputRoot, { recursive: true, force: true });
await mkdir(path.join(outputRoot, "assets"), { recursive: true });

await cp(path.join(sourceRoot, "index.html"), path.join(outputRoot, "index.html"));
await cp(path.join(sourceRoot, "index.html"), path.join(outputRoot, "404.html"));

const builtAssetFiles = await readdir(path.join(sourceRoot, "assets"));
for (const filename of builtAssetFiles.filter((name) => /^index-.*\.(css|js)$/.test(name))) {
  await cp(path.join(sourceRoot, "assets", filename), path.join(outputRoot, "assets", filename));
}

for (const relativePath of publicAssets) {
  const source = path.join(sourceRoot, relativePath);
  const destination = path.join(outputRoot, relativePath);
  await mkdir(path.dirname(destination), { recursive: true });
  await cp(source, destination, { recursive: true });
}

console.log(`Tencent COS deployment package prepared at ${outputRoot}`);
