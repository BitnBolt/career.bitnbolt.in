import { mkdir, writeFile, stat } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

const files = [
  ["public/hero.jpg", "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&h=675&q=80"],
  ["public/images/sections/cap.jpg", "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&h=500&q=80"],
  ["public/images/sections/about.jpg", "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&h=500&q=80"],
  ["public/images/sections/internships.jpg", "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&h=500&q=80"],
  ["public/images/sections/faq-banner.jpg", "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&h=500&q=80"],
  ["public/images/sections/intro.jpg", "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&h=600&q=80"],
  ["public/images/sections/what-we-offer.jpg", "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=960&h=540&q=80"],
  ["public/images/sections/eligibility.jpg", "https://images.unsplash.com/photo-1434030218241-b39af0c585e3?auto=format&fit=crop&w=800&h=600&q=80"],
  ["public/images/sections/why-bitnbolt.jpg", "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=960&h=540&q=80"],
  ["public/images/sections/testimonials.jpg", "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=960&h=540&q=80"],
  ["public/images/sections/how-it-works.jpg", "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=800&h=600&q=80"],
  ["public/images/sections/faq.jpg", "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=720&h=600&q=80"],
  ["public/images/sections/offer-hands-on.jpg", "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&h=600&q=80"],
  ["public/images/sections/offer-duration.jpg", "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=800&h=600&q=80"],
  ["public/images/sections/offer-mentorship.jpg", "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&h=600&q=80"],
  ["public/images/sections/offer-path.jpg", "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=800&h=600&q=80"],
  ["public/images/sections/why-hardware.jpg", "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=800&h=600&q=80"],
  ["public/images/sections/why-exposure.jpg", "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=800&h=600&q=80"],
  ["public/images/sections/why-guidance.jpg", "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&h=600&q=80"],
  ["public/images/sections/why-production.jpg", "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&h=600&q=80"],
  ["public/images/sections/cap-overview.jpg", "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&h=600&q=80"],
  ["public/images/sections/cap-who.jpg", "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&h=600&q=80"],
  ["public/images/sections/about-team.jpg", "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&h=600&q=80"],
  ["public/images/sections/about-lab.jpg", "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=800&h=600&q=80"],
  ["public/images/sections/avatar-1.jpg", "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=320&h=320&q=80"],
  ["public/images/sections/avatar-2.jpg", "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=320&h=320&q=80"],
  ["public/images/sections/avatar-3.jpg", "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=320&h=320&q=80"],
  ["public/images/sections/cap-phase-1.jpg", "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&h=600&q=80"],
  ["public/images/sections/cap-phase-2.jpg", "https://images.unsplash.com/photo-1461749283334-0ba2bb30338e?auto=format&fit=crop&w=800&h=600&q=80"],
  ["public/images/sections/cap-phase-3.jpg", "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&h=600&q=80"],
  ["public/images/sections/cap-phase-4.jpg", "https://images.unsplash.com/photo-1451188502541-1492625e0c27?auto=format&fit=crop&w=800&h=600&q=80"],
  ["public/images/sections/cap-phase-5.jpg", "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&h=600&q=80"],
  ["public/images/sections/cap-phase-6.jpg", "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&h=600&q=80"],
];

const headers = {
  "User-Agent":
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
  Accept: "image/avif,image/webp,image/apng,image/*,*/*;q=0.8",
};

async function download([rel, url]) {
  const dest = resolve(root, rel);
  await mkdir(dirname(dest), { recursive: true });
  const res = await fetch(url, { headers, redirect: "follow" });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 2000) throw new Error(`too small (${buf.length} bytes)`);
  await writeFile(dest, buf);
  const info = await stat(dest);
  console.log(`OK ${rel} (${info.size})`);
}

const failed = [];
for (const file of files) {
  try {
    await download(file);
  } catch (err) {
    console.error(`FAIL ${file[0]}: ${err.message}`);
    failed.push(file);
  }
}

if (failed.length) {
  console.error(`\n${failed.length} failed`);
  process.exitCode = 1;
} else {
  console.log(`\nDownloaded ${files.length} images`);
}
