<div align="center">

![RejectModders](https://capsule-render.vercel.app/api?type=waving&color=5865f2&height=200&section=header&text=RejectModders&fontSize=60&fontColor=ffffff&animation=fadeIn&fontAlignY=38&desc=Cyber%20Security%20%7C%20Programming%20%7C%20System%20Ops&descAlignY=60&descAlign=50)

<img src="https://readme-typing-svg.herokuapp.com?font=Fira+Code&weight=700&size=20&pause=1200&color=5865f2&center=true&vCenter=true&random=false&width=620&height=50&lines=Cybersecurity+dev+from+Missouri;Building+VulnRadar%2C+845%2B+checks+and+counting;Running+WSLATL%2C+hosting+that+picks+up;Always+breaking+and+fixing+things" alt="Cybersecurity dev from Missouri, building VulnRadar, running WSLATL" />

<br/>

[![Discord](https://img.shields.io/badge/Discord-5865F2?style=for-the-badge&logo=discord&logoColor=white)](https://discord.gg/28RuT8WsKT)
[![rejectmodders.dev](https://img.shields.io/badge/rejectmodders.dev-000000?style=for-the-badge&logo=About.me&logoColor=white)](https://rejectmodders.dev)
[![VulnRadar](https://img.shields.io/badge/VulnRadar-e63946?style=for-the-badge&logo=shield&logoColor=white)](https://vulnradar.dev)
[![WSLATL](https://img.shields.io/badge/WSLATL-0ea5e9?style=for-the-badge&logo=serverfault&logoColor=white)](https://wslatl.com)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/RejectModders)

<img src="https://komarev.com/ghpvc/?username=RejectModders&label=Profile%20Views&color=5865f2&style=flat&base=4629" alt="Profile views" />

</div>

## About

Cybersecurity-focused dev from Missouri. I build security tools, run a hosting company, and care a lot about why things break and what keeps them up. Coding since 2020, Linux daily, always in a terminal.

I write the scanner, the CLI, the browser extension and the SDK that make up **VulnRadar**, and I run **WSLATL**, where I get to put the uptime part into practice. This README is the short version; the long one is at **[rejectmodders.dev](https://rejectmodders.dev)**, which is a whole desktop OS in your browser.

> I spend way too much time watching cop videos 🚓

<div align="center">

<a href="https://discord.com/users/418941954252996609"><img src="https://lanyard.cnrad.dev/api/418941954252996609?bg=1f1f1f&borderRadius=8px&idleMessage=Probably%20breaking%20or%20fixing%20something..." alt="Discord status" width="400"></a>
<a href="https://wakatime.com/@RejectModders"><img src="https://github-readme-stats.vercel.app/api/wakatime?username=RejectModders&layout=compact&langs_count=6&hide_progress=true&theme=tokyonight&border_color=5865f2&border_radius=10&custom_title=Weekly%20Coding%20Activity" alt="Weekly coding activity from WakaTime" width="400"></a>

</div>

## Featured projects

<div align="center">

<a href="https://github.com/VulnRadar/vulnradar.dev"><img src="https://github-readme-stats.vercel.app/api/pin/?username=VulnRadar&repo=vulnradar.dev&theme=tokyonight&border_color=5865f2&border_radius=10&description_lines_count=2" alt="vulnradar.dev repository card" width="400"></a>
<a href="https://github.com/VulnRadar/vulnradar-cli"><img src="https://github-readme-stats.vercel.app/api/pin/?username=VulnRadar&repo=vulnradar-cli&theme=tokyonight&border_color=5865f2&border_radius=10&description_lines_count=2" alt="vulnradar-cli repository card" width="400"></a>
<a href="https://github.com/VulnRadar/vulnradar-extension"><img src="https://github-readme-stats.vercel.app/api/pin/?username=VulnRadar&repo=vulnradar-extension&theme=tokyonight&border_color=5865f2&border_radius=10&description_lines_count=2" alt="vulnradar-extension repository card" width="400"></a>
<a href="https://github.com/VulnRadar/Python-SDK"><img src="https://github-readme-stats.vercel.app/api/pin/?username=VulnRadar&repo=Python-SDK&theme=tokyonight&border_color=5865f2&border_radius=10&description_lines_count=2" alt="Python-SDK repository card" width="400"></a>
<a href="https://github.com/VulnRadar/ModMail-Bot"><img src="https://github-readme-stats.vercel.app/api/pin/?username=VulnRadar&repo=ModMail-Bot&theme=tokyonight&border_color=5865f2&border_radius=10&description_lines_count=2" alt="ModMail-Bot repository card" width="400"></a>
<a href="https://github.com/RejectModders/rejectmodders.dev"><img src="https://github-readme-stats.vercel.app/api/pin/?username=RejectModders&repo=rejectmodders.dev&theme=tokyonight&border_color=5865f2&border_radius=10&description_lines_count=2" alt="rejectmodders.dev repository card" width="400"></a>

</div>

## VulnRadar

An open-source web vulnerability scanner I built because nothing else did exactly what I wanted. Paste a URL and get **845+ deterministic checks** across 18 categories back, each with the evidence behind it, a finding ID that stays the same between runs, and the config line that fixes it. GPL-3.0, self-hostable, no telemetry.

| Piece | What it does |
|---|---|
| **[The scanner](https://github.com/VulnRadar/vulnradar.dev)** | Hosted at [vulnradar.dev](https://vulnradar.dev), try it with no account at [/demo](https://vulnradar.dev/demo), or self-host it with Docker |
| **[CLI](https://github.com/VulnRadar/vulnradar-cli)** | `npx vulnradar scan <url> --max-high 0` fails your CI when findings cross a threshold |
| **[Browser extension](https://github.com/VulnRadar/vulnradar-extension)** | Scan the tab you are on, for [Chrome](https://chromewebstore.google.com/detail/nbmifpplhhejdfokaglpomdnbaifngfj) and [Firefox](https://addons.mozilla.org/en-US/firefox/addon/vulnradar-website-scanner/) |
| **[Python SDK](https://github.com/VulnRadar/Python-SDK)** | `pip install vulnradar`, typed results for the API, on [PyPI](https://pypi.org/project/vulnradar/) |
| **[ModMail bot](https://github.com/VulnRadar/ModMail-Bot)** | The Discord support bot, with a [ticket dashboard](https://modmail.vulnradar.dev) |

```bash
npx vulnradar scan https://your-staging-url.com --max-high 0
```

```python
from vulnradar import VulnRadar

client = VulnRadar()  # reads VULNRADAR_TOKEN
result = client.scan("https://example.com")
print(result.summary.total, "findings")
```

**[vulnradar.dev](https://vulnradar.dev)** &nbsp;|&nbsp; **[Docs](https://vulnradar.dev/docs)** &nbsp;|&nbsp; **[GitHub org](https://github.com/VulnRadar)**

## WSLATL

I run **[WSLATL](https://wslatl.com)**, a small Missouri hosting company with every price published: VPS, game servers, dedicated servers and web hosting. New accounts are reviewed by a person, and support picks up.

[wslatl.com](https://wslatl.com) &nbsp;|&nbsp; [status.wslatl.com](https://status.wslatl.com) &nbsp;|&nbsp; [knowledge.wslatl.com](https://knowledge.wslatl.com) &nbsp;|&nbsp; [github.com/wslatl](https://github.com/wslatl)

## rejectmodders.dev

My site is a desktop operating system in the browser: windows, apps, a terminal, a gallery, and a phone and tablet shell of its own. It is Next.js and TypeScript, and the server updates itself from signed releases only. The whole thing is open source.

**[Open it](https://rejectmodders.dev)** &nbsp;|&nbsp; **[Source](https://github.com/RejectModders/rejectmodders.dev)**

## Self-hosting

I like running my own things. VulnRadar ships as a Docker image with its own Postgres, the site runs on my own server behind Cloudflare, and WSLATL is the same habit turned into a company. Linux, Docker, monitoring and boring, repeatable infrastructure are the parts I enjoy most.

## Now

- Shipping VulnRadar: more checks, better evidence, and the CLI, extension and SDK kept in step with it.
- Keeping WSLATL fast and honest: status page, knowledge base, real people answering.
- Making rejectmodders.dev safe to run unattended: signed releases, an audit before every release, a rollback when an update fails.
- Learning: advanced networking and system architecture.

## Stack

<div align="center">

<img src="https://skillicons.dev/icons?i=ts,js,py,nodejs,nextjs,react,tailwind,postgres,docker,linux,githubactions,cloudflare&perline=6" alt="TypeScript, JavaScript, Python, Node.js, Next.js, React, Tailwind, PostgreSQL, Docker, Linux, GitHub Actions, Cloudflare" />

</div>

## Activity

<div align="center">

<a href="https://github.com/RejectModders"><img src="https://github-readme-stats.vercel.app/api?username=RejectModders&show_icons=true&theme=tokyonight&border_color=5865f2&border_radius=10" alt="GitHub stats" width="400"></a>
<a href="https://git.io/streak-stats"><img src="https://streak-stats.demolab.com?user=RejectModders&theme=tokyonight&border_radius=10&stroke=5865f2" alt="GitHub streak" width="400"></a>

<picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/RejectModders/RejectModders/output/github-contribution-grid-snake-dark.svg"><source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/RejectModders/RejectModders/output/github-contribution-grid-snake.svg"><img src="https://raw.githubusercontent.com/RejectModders/RejectModders/output/github-contribution-grid-snake.svg" alt="Contribution snake" width="100%"></picture>

</div>

## Currently playing

<div align="center">

<a href="https://spotify-github-profile.kittinanx.com/api/view?uid=31tfph3mamrlj4uch76albbptgay&redirect=true"><img src="https://spotify-github-profile.kittinanx.com/api/view?uid=31tfph3mamrlj4uch76albbptgay&cover_image=true&theme=default&show_offline=true&background_color=121212&interchange=true" width="350" alt="Spotify now playing"/></a>

<img src="https://spotify-recently-played-readme.vercel.app/api?user=31tfph3mamrlj4uch76albbptgay&count=5&unique=true&width=600" width="600" alt="Recently played on Spotify"/>

<br/><br/>

**[rejectmodders.dev](https://rejectmodders.dev)** &nbsp;|&nbsp; **[vulnradar.dev](https://vulnradar.dev)** &nbsp;|&nbsp; **[wslatl.com](https://wslatl.com)** &nbsp;|&nbsp; **[Discord](https://discord.gg/28RuT8WsKT)**

<img src="https://capsule-render.vercel.app/api?type=waving&color=5865f2&height=100&section=footer" width="100%" alt=""/>

</div>
