import * as esbuild from "esbuild";
import constants from "./client/data/740/constants.json" with { "type": "json" };

await esbuild.build({
  entryPoints: ["client/src/app/index.js", "client/css/main.css"],
  bundle: true,
  minify: true,
  outdir: "client/dist",
  entryNames: "bundle",
  external: ["/png/*"],
  define: {
    "PROTOCOL_VERSION": JSON.stringify(constants.PROTOCOL.VERSION)
  }
});
