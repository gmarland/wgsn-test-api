import express from "express";
import cors from "cors";
import fs from "fs";
import path from "path";
import { IMAGES } from "./images";

const app = express();
const PORT = 4000;
const IMAGE_DIR = path.join(__dirname, "..", "images");

app.use(cors());
app.use(express.json());

function toResponse(image: any) {
  return {
    id: image.id,
    alt: image.alt,
    url: "http://localhost:" + PORT + "/files/" + image.file,
  };
}

app.get("/images", (req, res) => {
  res.json(IMAGES.map((image) => toResponse(image)));
});

app.get("/images/:id", (req, res) => {
  const image = IMAGES.find((image: any) => image.id == req.params.id);
  res.json(toResponse(image));
});

app.get("/files/:name", (req, res) => {
  const filePath = IMAGE_DIR + "/" + req.params.name;
  const data = fs.readFileSync(filePath);
  res.setHeader("Content-Type", "image/jpeg");
  res.send(data);
});

app.listen(PORT, () => {
  console.log("Image API listening on http://localhost:" + PORT);
});
