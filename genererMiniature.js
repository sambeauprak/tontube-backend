// generate-thumbnails.js
import { existsSync, mkdirSync, readdirSync } from "fs";
import { join, parse } from "path";
import ffmpeg from "fluent-ffmpeg";

// Dossier uploads (là où sont tes .mp4)
const uploadsDir = join("uploads");
// Dossier thumbnails
const thumbsDir = join(uploadsDir, "thumbnails");

// Crée le dossier thumbnails s'il n'existe pas
if (!existsSync(thumbsDir)) {
  mkdirSync(thumbsDir, { recursive: true });
}

// Récupère tous les fichiers vidéos dans uploads/
const files = readdirSync(uploadsDir);
const videoFiles = files.filter((file) => /\.mp4$/i.test(file));

if (videoFiles.length === 0) {
  console.log("Aucune vidéo .mp4 trouvée dans le dossier uploads/");
  process.exit(0);
}

console.log(`Vidéos détectées : ${videoFiles.length}`);
console.log("----------------------------------------");

let processed = 0;

videoFiles.forEach((filename) => {
  const basename = parse(filename).name; // ex : "308073"
  const inputPath = join(uploadsDir, filename);
  const outputPath = join(thumbsDir, `${basename}.png`);

  // Si le thumbnail existe déjà → on peut sauter (optionnel)
  if (existsSync(outputPath)) {
    console.log(`⏩ Thumbnail déjà présent pour ${filename}, on passe.`);
    processed++;
    return;
  }

  console.log(`🎬 Génération du thumbnail pour : ${filename}`);

  ffmpeg(inputPath)
    .on("end", () => {
      console.log(`✅ Thumbnail créé : thumbnails/${basename}.png`);
      processed++;
      if (processed === videoFiles.length) {
        console.log("\n--- FIN ---");
        console.log(`Thumbnails générés / vérifiés : ${processed}`);
      }
    })
    .on("error", (err) => {
      console.error(`❌ Erreur avec ${filename} :`, err.message);
      processed++;
      if (processed === videoFiles.length) {
        console.log("\n--- FIN (avec erreurs) ---");
      }
    })
    .screenshots({
      timestamps: [1], // 1 seconde dans la vidéo
      filename: `${basename}.png`,
      folder: thumbsDir,
    });
});
