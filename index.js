import express from "express";
import cors from "cors";

import {
  obtenirVideo,
  obtenirMiniature,
  listerVideos,
} from "./src/controllers/videoController.js";

// Déclarer un server
const serveur = express();

// Activation de cors
serveur.use(cors());

serveur.get("/", listerVideos);
serveur.get("/uploads/:nomDuFichier", obtenirVideo);
serveur.get("/uploads/thumbnails/:nomDuFichier", obtenirMiniature);

serveur.listen(3000);
