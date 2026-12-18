import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import driver, {
	generateStaticParams as drivers,
} from "../src/app/drivers/[name]/opengraph-image";
import patch, {
	generateStaticParams as patches,
} from "../src/app/games/[game]/[patch]/opengraph-image";

async function save(path: string, png: Buffer) {
	const file = "public/og/" + path + ".png";
	await mkdir(dirname(file), { recursive: true });
	await writeFile(file, png);
}
for (const page of [
	"",
	"about",
	"compare",
	"drivers",
	"faq",
	"games",
	"rating-system",
	"teams",
	"timeline",
	"updates",
]) {
	const image = await import(
		"../src/app/" + (page ? page + "/" : "") + "opengraph-image.tsx"
	);
	await save(page || "index", await image.default());
}
for (const params of drivers())
	await save(
		"drivers/" + params.name,
		await driver({ params: Promise.resolve(params) }),
	);
for (const params of patches())
	await save(
		"games/" + params.game + "/" + params.patch,
		await patch({ params: Promise.resolve(params) }),
	);
