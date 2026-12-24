// Entry program for the make.fun "Boost make.fun's newest posts on X" bounty.
// Reads POSTS.json (the X posts entered) and prints them. Node 22+, standard library only.
import { readFileSync } from "node:fs";

const posts: string[] = JSON.parse(readFileSync(new URL("./POSTS.json", import.meta.url), "utf8"));
console.log(`Entered ${posts.length} post(s):`);
for (const url of posts) console.log("-", url);
