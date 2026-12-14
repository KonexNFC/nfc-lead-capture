/**
 * One-time (re-runnable) copy of every uploaded file from Replit Object Storage
 * to Cloudinary.
 *
 * Run it INSIDE the Replit workspace (only Replit can read its object storage):
 *
 *   export CLOUDINARY_URL='cloudinary://<key>:<secret>@<cloud>'
 *   npx tsx script/migrate-uploads-to-cloudinary.ts            # copy
 *   npx tsx script/migrate-uploads-to-cloudinary.ts --dry-run  # list only
 *
 * Each file `<PRIVATE_OBJECT_DIR>/uploads/<id>` becomes Cloudinary public_id
 * `konex/uploads/<id>`, which is exactly what the self-hosted app serves for
 * `/objects/uploads/<id>`. No database changes are needed.
 *
 * Safe to run again: files already on Cloudinary are skipped, so a final run
 * at cutover only copies what was uploaded since the previous run.
 */
import { objectStorageClient } from "../server/replit_integrations/object_storage";
import {
  findDeliveryUrl,
  getCloudinaryConfig,
  isValidUploadId,
  uploadToCloudinary,
} from "../server/cloudinary";

const DRY_RUN = process.argv.includes("--dry-run");
const CONCURRENCY = 4;

function parseObjectPath(path: string) {
  const parts = (path.startsWith("/") ? path : `/${path}`).split("/");
  if (parts.length < 3) throw new Error(`Invalid object path: ${path}`);
  return { bucketName: parts[1], objectName: parts.slice(2).join("/") };
}

async function main() {
  if (!getCloudinaryConfig()) {
    throw new Error(
      "Set CLOUDINARY_URL first: export CLOUDINARY_URL='cloudinary://<key>:<secret>@<cloud>'",
    );
  }
  const privateDir = process.env.PRIVATE_OBJECT_DIR;
  if (!privateDir) throw new Error("PRIVATE_OBJECT_DIR is not set (run this inside Replit)");

  const { bucketName, objectName } = parseObjectPath(privateDir.replace(/\/+$/, ""));
  const prefix = `${objectName}/uploads/`;
  const bucket = objectStorageClient.bucket(bucketName);
  const [files] = await bucket.getFiles({ prefix });
  const uploads = files.filter((f) => !f.name.endsWith("/"));

  console.log(`Found ${uploads.length} uploaded file(s) in Replit storage.`);
  if (DRY_RUN) console.log("Dry run: nothing will be copied.");

  let copied = 0;
  let skipped = 0;
  let bytes = 0;
  const failed: string[] = [];

  let next = 0;
  async function worker() {
    while (next < uploads.length) {
      const file = uploads[next++];
      const id = file.name.slice(prefix.length);
      if (!isValidUploadId(id)) {
        failed.push(`${id} (unexpected name, not copied)`);
        continue;
      }
      try {
        if (await findDeliveryUrl(id)) {
          skipped++;
          continue;
        }
        if (DRY_RUN) {
          copied++;
          continue;
        }
        const [metadata] = await file.getMetadata();
        const [data] = await file.download();
        await uploadToCloudinary(id, data, String(metadata.contentType || ""));
        copied++;
        bytes += data.length;
        if (copied % 10 === 0) console.log(`  ...${copied} copied`);
      } catch (err: any) {
        failed.push(`${id}: ${err?.message ?? err}`);
      }
    }
  }
  await Promise.all(Array.from({ length: CONCURRENCY }, worker));

  console.log("");
  console.log(`${DRY_RUN ? "Would copy" : "Copied"}: ${copied}`);
  console.log(`Already on Cloudinary (skipped): ${skipped}`);
  if (!DRY_RUN) console.log(`Data copied: ${(bytes / 1024 / 1024).toFixed(1)} MB`);
  console.log(`Failed: ${failed.length}`);
  for (const f of failed) console.log(`  - ${f}`);
  console.log(failed.length === 0 ? "MIGRATION_OK" : "MIGRATION_HAD_FAILURES");
  process.exit(failed.length === 0 ? 0 : 1);
}

main().catch((err) => {
  console.error(err?.message ?? err);
  process.exit(1);
});
