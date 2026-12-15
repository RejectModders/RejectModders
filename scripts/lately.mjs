// Rewrites the "Lately" table in README.md from the latest GitHub releases of my public repos.
// Node 18+, no dependencies. Run: node scripts/lately.mjs
import { readFileSync, writeFileSync } from "node:fs"

const repos = [
  ["VulnRadar/vulnradar.dev", "VulnRadar"],
  ["VulnRadar/vulnradar-cli", "VulnRadar CLI"],
  ["VulnRadar/vulnradar-extension", "Browser extension"],
  ["VulnRadar/Python-SDK", "Python SDK"],
  ["VulnRadar/ModMail-Bot", "ModMail bot"],
  ["RejectModders/rejectmodders.dev", "rejectmodders.dev"],
]
const ROWS = 8
const headers = { accept: "application/vnd.github+json", "user-agent": "profile-lately" }
if (process.env.GITHUB_TOKEN) headers.authorization = `Bearer ${process.env.GITHUB_TOKEN}`

const all = []
for (const [repo, name] of repos) {
  const res = await fetch(`https://api.github.com/repos/${repo}/releases?per_page=3`, { headers })
  if (!res.ok) throw new Error(`${repo}: HTTP ${res.status}`)
  for (const r of await res.json()) if (!r.draft && !r.prerelease) all.push({ name, tag: r.tag_name, url: r.html_url, at: r.published_at })
}
all.sort((a, b) => b.at.localeCompare(a.at))

const rows = all.slice(0, ROWS).map((r) => `| ${r.at.slice(0, 10)} | [${r.name} ${r.tag.replace(/^v/, "")}](${r.url}) |`)
const table = ["| Date | Release |", "|---|---|", ...rows].join("\n")

const file = new URL("../README.md", import.meta.url)
const md = readFileSync(file, "utf8")
const next = md.replace(/(<!-- lately:start -->)[\s\S]*?(<!-- lately:end -->)/, `$1\n${table}\n$2`)
if (next === md) console.log("README.md already up to date (or the markers are missing)")
else writeFileSync(file, next)
console.log(table)
