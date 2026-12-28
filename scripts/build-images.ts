import sharp from "sharp";
import { imageVariants, projectCover } from "../src/entities/project/model/image-variants";
import { defaults } from "../src/shared/content/model";

async function buildImages() {
  for (const name of ["titanium-poster", "titanium-frame"]) {
    // Keep every source pixel for the fine ridges, including on high-DPI phones.
    await sharp(`public/images/${name}.webp`)
      .avif({ quality: 70, effort: 4 })
      .toFile(`out/images/${name}.avif`);
  }

  const covers = defaults.projects.map(projectCover);
  const shots = Object.values(defaults.studies).flatMap(({ chapters }) =>
    chapters.flatMap(({ image }) => image ?? []),
  );

  // Limit concurrency to the variants of one image at a time.
  for (const { src, width = 1600 } of [...covers, ...shots]) {
    const original = sharp(`public${src}`);
    if ((await original.metadata()).width !== width) {
      throw new Error(`Incorrect source width for ${src}. Update project image dimensions.`);
    }
    await Promise.all(
      imageVariants(src, width).map((variant) =>
        original.clone().resize(variant.width).webp({ quality: 92, smartSubsample: true }).toFile(`out${variant.src}`),
      ),
    );
  }
}

void buildImages();
