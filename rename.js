const fs = require("fs");
const path = require("path");

const rootDir = "C:\\Users\\Vic\\Videos";

function renameFilesRecursively(dirPath) {
  fs.readdirSync(dirPath).forEach((item) => {
    const fullPath = path.join(dirPath, item);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      // Recurse into subdirectory
      renameFilesRecursively(fullPath);
    } else if (stat.isFile()) {
      if (item.includes("_")) {
        const newName = item.replace(/_/g, " ");
        const newFullPath = path.join(dirPath, newName);

        fs.renameSync(fullPath, newFullPath);
        console.log(`Renamed: ${item} → ${newName}`);
      }
    }
  });
}

renameFilesRecursively(rootDir);
console.log("Done.");
