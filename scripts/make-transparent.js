// 흰색 근접 픽셀을 투명 처리. THRESH=245 (near-pure white only, preserves interior white details)
const sharp = require("sharp");
const path = require("path");
const fs = require("fs");

const SRC = path.join(__dirname, "..", "img");
const OUT = path.join(__dirname, "..", "assets", "characters");

const map = {
  "KakaoTalk_20260628_191726819_01.png": "doge.png",
  "KakaoTalk_20260628_191726819_02.png": "mew.png",
  "KakaoTalk_20260628_191726819_05.png": "shib.png",
  "KakaoTalk_20260628_191726819_04.png": "pepe.png",
  "KakaoTalk_20260628_191726819.png": "bonk.png",
  "KakaoTalk_20260628_191726819_03.png": "pengu.png",
};

// THRESH=245: only near-pure white background removed, preserves white fur/belly details
const THRESH = 245;

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  for (const [src, out] of Object.entries(map)) {
    const srcPath = path.join(SRC, src);
    const outPath = path.join(OUT, out);

    const img = sharp(srcPath).ensureAlpha();
    const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });

    for (let i = 0; i < data.length; i += info.channels) {
      if (
        data[i] >= THRESH &&
        data[i + 1] >= THRESH &&
        data[i + 2] >= THRESH
      ) {
        data[i + 3] = 0;
      }
    }

    await sharp(data, {
      raw: { width: info.width, height: info.height, channels: info.channels },
    })
      .png()
      .toFile(outPath);

    const stat = fs.statSync(outPath);
    console.log(`wrote ${out} (${(stat.size / 1024).toFixed(1)} KB)`);
  }
  console.log("Done.");
})();
