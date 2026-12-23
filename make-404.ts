import { copyFile } from "node:fs/promises";

(async () => {
  await copyFile("./build/client/404/index.html", "./build/client/404.html");
})();
