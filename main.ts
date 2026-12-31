// Boost X daily 2026-12-31 entry for @mrprabz.
// The entry is four quote posts on X, each quoting a different
// @makefunai pool post, carrying the @makefunai tag and one play
// code, with the original post liked. POSTS.json lists the post
// addresses; this program validates and republishes that list.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

type PostsFile = { posts: string[] };

const raw = readFileSync(new URL("./POSTS.json", import.meta.url), "utf8");
const data = JSON.parse(raw) as PostsFile;
if (!Array.isArray(data.posts)) throw new Error("POSTS.json: posts must be an array");
if (data.posts.length > 4) throw new Error("POSTS.json: at most 4 posts");

const seen = new Set<string>();
let handle: string | null = null;
for (const url of data.posts) {
  const m = /^https:\/\/x\.com\/([A-Za-z0-9_]+)\/status\/(\d+)$/.exec(url);
  if (!m) throw new Error(`POSTS.json: bad post address ${url}`);
  if (handle === null) handle = m[1];
  if (m[1] !== handle) throw new Error("POSTS.json: all posts must be one X account");
  if (seen.has(url)) throw new Error(`POSTS.json: duplicate ${url}`);
  seen.add(url);
}

mkdirSync(new URL("./out/", import.meta.url), { recursive: true });
writeFileSync(
  new URL("./out/POSTS.json", import.meta.url),
  JSON.stringify({ posts: data.posts }, null, 2) + "\n",
);
console.log(`boost entry: ${data.posts.length} post(s) from @${handle ?? "none"}`);
