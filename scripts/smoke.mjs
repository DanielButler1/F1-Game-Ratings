import assert from "node:assert/strict";
const base = process.argv[2] ?? "http://127.0.0.1:8812";
const sitemap = await (await fetch(base + "/sitemap.xml")).text();
const paths = Array.from(
	sitemap.matchAll(/<loc>([^<]+)<\/loc>/g),
	(m) => new URL(m[1]).pathname,
);
assert.ok(paths.length >= 80, "Missing sitemap pages");
async function check(path) {
	const r = await fetch(base + path);
	assert.equal(r.status, 200, path);
	const html = await r.text();
	assert.match(html, /<title>[^<]+<\/title>/, path);
	assert.doesNotMatch(html, /Something went wrong|Internal Server Error/, path);
	const image = html.match(/property="og:image" content="([^"]+)"/)?.[1];
	assert.ok(image, path);
	const png = await fetch(base + new URL(image).pathname, { method: "HEAD" });
	assert.equal(png.headers.get("content-type"), "image/png", image);
}
for (let i = 0; i < paths.length; i += 4)
	await Promise.all(paths.slice(i, i + 4).map(check));
for (const path of [
	"/drivers/does-not-exist",
	"/games/f1-24/no-such-patch",
	"/invalid-page",
])
	assert.equal((await fetch(base + path)).status, 404, path);
const timeline = await (
	await fetch(base + "/timeline?driver=Lewis%20Hamilton")
).text();
assert.match(timeline, /Lewis Hamilton Timeline/);
console.log(
	paths.length +
		" pages and share images, missing routes and timeline metadata passed",
);
