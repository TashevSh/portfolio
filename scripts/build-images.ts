import sharp from "sharp";
import { imageVariants, projectCover } from "../src/entities/project/model/image-variants";
import { defaults } from "../src/shared/content/model";

async function buildImages() {
  for (const name of ["titanium-poster", "titanium-frame"]) {
    const original = sharp(`public/images/${name}.webp`);
    const compress = { quality: 64, effort: 4 };
    await original.clone().resize(1280).avif(compress).toFile(`out/images/${name}-mobile.avif`);
    await original.avif(compress).toFile(`out/images/${name}.avif`);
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
        original.clone().resize(variant.width).webp({ quality: 84, smartSubsample: true }).toFile(`out${variant.src}`),
      ),
    );
  }
}

void buildImages();
