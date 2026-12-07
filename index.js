import express, { json, response } from "express";
import { ANIMALS } from "./animals.js";
const app = express();
const PORT = 4000;

app.get("/", (req, res) => {
  res.send("🐾 Амьтдын server ажиллаж байна!");
});
app.get("/count", (req, res) => {
  res.json({ count: ANIMALS.length });
});
app.get("/random", (req, res) => {
  const random = Math.floor(Math.random() * ANIMALS.length);
  res.json(ANIMALS[random]);
});
app.listen(PORT, (error) => {
  if (error) throw error;
  console.log(`🐾 Server: http://localhost:${PORT}`);
});
app.get("/names", (req, res) => {
  const names = ANIMALS.map((animal) => {
    return animal.name;
  });
  res.json(names);
});
app.get("/animals", (request, response) => {
  response.json(ANIMALS);
});
