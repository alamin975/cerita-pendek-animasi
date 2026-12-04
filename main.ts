// Cerita Pendek Terbaik untuk Animasi AI — writes one short story to /output/entry.txt
import { mkdir, writeFile } from "node:fs/promises";

const STORY = `Setiap senja, Lala yang berusia tujuh tahun menaruh lentera kertas di perahu ayahnya yang kosong. Ayahnya tak pernah pulang dari laut. Suatu malam, lentera itu menyala sendiri. Dari dalam cahayanya muncul seekor paus kecil yang bersinar, membawa pesan: ayahnya kini penjaga laut, dan setiap lentera adalah jendela untuk saling melihat. Lala tertawa, air matanya jatuh ke laut dan berubah menjadi bintang-bintang kecil. Keesokan harinya, seluruh desa melipat seribu lentera — dan malam itu, langit dan laut bersinar sama terangnya, penuh wajah-wajah yang dirindukan.`;

async function main(): Promise<void> {
  await mkdir("/output", { recursive: true });
  await writeFile("/output/entry.txt", STORY, "utf8");
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
