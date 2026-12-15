import * as esbuild from "esbuild";
import constants from "./data/740/constants.json" with { type: "json" };
import path from "node:path";
import { fileURLToPath } from "node:url";

let __dirname = path.dirname(fileURLToPath(import.meta.url));

await esbuild.build({
  entryPoints: [
    path.join(__dirname, "src/app/index.js"),
    path.join(__dirname, "css/main.css")
  ],
  bundle: true,
  minify: true,
  outdir: path.join(__dirname, "dist"),
  entryNames: "bundle",
  external: ["/png/*"],
  define: {
    PROTOCOL_VERSION: JSON.stringify(constants.PROTOCOL.VERSION)
  }
});