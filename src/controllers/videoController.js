import fs from "fs";
import path from "path";

function recupereDateCreationFichier(file) {
  const { birthtime } = fs.statSync(file);

  return birthtime;
}

export function listerVideos(requete, reponse) {
  // Lister les vidéos qui sont dans le répertoire uploads

  const nomDossier = "uploads";

  fs.readdir(nomDossier, { recursive: false }, (err, fichiers) => {
    let tableau = [];

    fichiers.forEach((nomFichier, id) => {
      if (nomFichier == "thumbnails") return;
      console.log(nomFichier);

      let nomFichierSansExtension = nomFichier.split(".mp4")[0];

      tableau.push({
        id: id + 1,
        url: nomFichier,
        thumbnail:
          "http://localhost:3000/uploads/thumbnails/" +
          nomFichierSansExtension +
          ".png",
        uploaded_at: recupereDateCreationFichier(nomDossier + "/" + nomFichier),
      });
    });
    reponse.json(tableau);
  });
}

export function obtenirVideo(req, res) {
  const cheminDuFichier = path.resolve("./uploads/" + req.params.nomDuFichier);
  res.sendFile(cheminDuFichier);
}

export function obtenirMiniature(req, res) {
  const cheminDuFichier = path.resolve(
    "./uploads/thumbnails/" + req.params.nomDuFichier
  );
  res.sendFile(cheminDuFichier);
}
