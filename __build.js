const arch = require("archiver");
const fs = require("fs");
const path = require("path");

const out = fs.createWriteStream(path.join(__dirname, `builds/${Date.now()}_build.zip`));
const archive = arch("zip", {
  zlib: { level: 9 },
});

out.on("close", () => {
  console.log("Build Done!");
});
out.on("end", function () {
  console.log("Data has been drained");
});
archive.on("warning", function (err) {
  if (err.code === "ENOENT") {
    console.log(err);
  } else {
    throw err;
  }
});
archive.on("error", function (err) {
  throw err;
});

let fileList = [
  "economic-impact.html",
  "index.html",
  "educational-impact.html",
  "environmental-impact.html",
  "health-impact.html",
  "political-impact.html",
  "social-impact.html",
];

let folderList = ["css", "js", "static"];

async function run() {
  await new Promise((resolve, reject) => {
    archive.pipe(out);

    for (let i = 0; i < fileList.length; i++) {
      const file = fileList[i];
      const filePath = path.join(__dirname, file);
      archive.file(filePath, { name: file });
      console.log(`Added File: ${filePath}`);
    }

    for (let j = 0; j < folderList.length; j++) {
      const folder = folderList[j];
      const folderPath = path.join(__dirname, folder);
      archive.directory(folderPath, folder);
      console.log(`Added Folder: ${folderPath}`);
    }

    archive.on("error", (err) => {
      throw err;
    });

    archive.finalize();

    out.on("close", function () {
      console.log(`zipped ${archive.pointer()} total bytes.`);
      resolve();
    });
  });
}

run();
