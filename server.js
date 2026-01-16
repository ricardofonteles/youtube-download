const express = require("express");
const ytdl = require("ytdl-core");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.static("public"));

app.get("/download", async (req, res) => {
  const { url, type, quality } = req.query;

  if (!ytdl.validateURL(url)) {
    return res.status(400).send("URL inválida");
  }

  const info = await ytdl.getInfo(url);
  const title = info.videoDetails.title.replace(/[^\w\s]/gi, "");

  if (type === "audio") {
    res.header("Content-Disposition", `attachment; filename="${title}.mp3"`);
    ytdl(url, { filter: "audioonly", quality: "highestaudio" }).pipe(res);
  } else {
    res.header("Content-Disposition", `attachment; filename="${title}.mp4"`);
    ytdl(url, { filter: "audioandvideo", quality: quality || "highest" }).pipe(res);
  }
});

app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});
