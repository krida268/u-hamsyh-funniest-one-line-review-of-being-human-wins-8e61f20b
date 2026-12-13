import { mkdir as toastDir, writeFile as toastFile } from "node:fs/promises";
const toastReview = "Tried returning this human at 29, now I cut his toast into 4 triangles when he cries at airport reunions, so he stays: ★★★★☆";
await toastDir("/output", { recursive: true });
await toastFile("/output/entry.txt", toastReview, "utf8");
