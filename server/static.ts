import express, { type Express } from "express";
import fs from "fs";
import path from "path";
import { injectSeo } from "./seo";

export function serveStatic(app: Express) {
  const distPath = path.resolve(__dirname, "public");
  if (!fs.existsSync(distPath)) {
    throw new Error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`,
    );
  }

  // index: false so "/" also goes through the SEO injection below.
  app.use(express.static(distPath, { index: false }));

  const indexHtml = fs.readFileSync(path.resolve(distPath, "index.html"), "utf-8");

  // fall through to index.html (with page-specific SEO tags) if the file doesn't exist
  app.use("/{*path}", (req, res) => {
    res.status(200).set({ "Content-Type": "text/html; charset=utf-8" }).send(injectSeo(indexHtml, req.originalUrl));
  });
}
