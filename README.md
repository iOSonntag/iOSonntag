<p><a href="https://rattlebell.com">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/iOSonntag/iOSonntag/cards/banner-dark.svg">
  <img src="https://raw.githubusercontent.com/iOSonntag/iOSonntag/cards/banner-light.svg" width="100%" alt="Oliver Sonntag, Empty Stack Developer from Planet Earth. Make it, so you don’t need to fake it. Beside the name sits the cat of rattlebell under a sky in which every star is a proved package.">
</picture>
</a></p>

<p><a href="contract/src/lib.rt">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/iOSonntag/iOSonntag/cards/contract-dark.svg">
  <img src="https://raw.githubusercontent.com/iOSonntag/iOSonntag/cards/contract-light.svg" width="100%" alt="Oliver Sonntag as a contract in Rattle. The function stack ensures an empty stack of titles, the function next_project ensures work that is made and not faked, and bell check answers: every contract holds.">
</picture>
</a></p>

This is no mockup. The code lives in [`contract/`](contract/src/lib.rt), and the image above goes live only after `bell check` has proved it.

## Hi, I'm Oliver

There was a time when _fullstack developer_ meant something. Today everybody is one, so I emptied my stack. Titles say little anyway: look at what somebody **made**.

My road so far: **iOS and Swift**, which explains the username, then **Flutter and Dart**, then **TypeScript on AWS**, and now **Rattle**, a language in which a function states what it guarantees and the compiler wants to see the proof.

## rattlebell: proved, not promised

**[rattlebell.com](https://rattlebell.com)** is the package registry I build for [Rattle](https://github.com/anthropics/rattle), and `bell` is its package manager. The registry takes nobody's word for it: it builds **every published version itself**, in a container of its own, and checks the proofs. An install takes only what passed.

<p><a href="https://rattlebell.com/packages">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/iOSonntag/iOSonntag/cards/registry-dark.svg">
  <img src="https://raw.githubusercontent.com/iOSonntag/iOSonntag/cards/registry-light.svg" width="100%" alt="The state of rattlebell.com today: how many packages are proved, which contracts say the most, and which packages are the newest.">
</picture>
</a></p>

What you get without knowing a single flag:

- **Only proved versions.** A version that failed its check gets into your project only if you name it yourself.
- **72 hours of patience.** Nothing younger gets installed, so others can spot a version that was pushed with a stolen account.
- **No install scripts.** Installing a package runs none of its code on your machine.
- **A lockfile that decides.** In CI it is frozen: you get what you committed, or the run fails.
- **Errors that carry their fix.** Each one comes with a ready prompt, for you or for your agent.

### Try it

```sh
curl -fsSL https://rattlebell.com/install | sh
```

Homebrew, npm, pnpm, and bun [work too](https://rattlebell.com/docs/install-the-cli), and [Getting started](https://rattlebell.com/docs/getting-started) takes you from `bell init` to your first proof. You would rather let your agent do it? Paste this:

```text
Read https://rattlebell.com/llms.txt and install rattlebell.
```

### Put a star in my sky

Every star in the banner is a proved package. Wrote something in Rattle? Run [`bell publish`](https://rattlebell.com/docs/publishing), and once the registry has proved it, **the next star is yours!**

Found a bug, or have a better idea? [Issues](https://github.com/rattlebell/rattlebell/issues) and [pull requests](https://github.com/rattlebell/rattlebell/blob/main/CONTRIBUTING.md) are open. Try it, break it, tell us.

<sub>rattlebell is in beta, and nobody has audited it yet. <em>Proved</em> means that the code keeps the contracts it states, not that those contracts are the ones you need: a package that states none passes too. Its <a href="https://rattlebell.com/docs/package-scores">score</a>, once the registry has measured it, shows how much it says. The project is independent: Anthropic created Rattle, the volunteers of the <a href="https://github.com/rattle-foundation/rattle">Rattle Foundation</a> make the compiler, and neither of them endorses rattlebell.</sub>

## What stands on it

A registry without packages is a very secure empty room. So I am filling it:

| Repository | What it is, and how far it is |
| --- | --- |
| [**fundamentals**](https://github.com/rattlebell/fundamentals) | What a program needs on day one, without any IO: JSON, URLs, time zones, cron, cryptography, and a TLS 1.3 client that never touches a socket. **Published**, with contracts arriving package by package. |
| [**io**](https://github.com/rattlebell/io) | The part that does touch the socket: HTTP, TLS, WebSocket, PostgreSQL, and Redis, all async. **Published**, without contracts so far. |
| [**rattlevel**](https://github.com/rattlebell/rattlevel) | A web framework modelled on Laravel for Rust: routing, models, auth, queues, mail. **Fresh** at 0.1, without contracts so far. |
| [**sqlite**](https://github.com/rattlebell/sqlite) | SQLite, ported to Rattle without a line of C, on the same files as the original. **In the making**, without contracts so far. |

## Working with agents

I build with agents, usually while dribbling N+1 Claude Code sessions. What I learn there ends up in the open:

- **[ask-score](https://github.com/iOSonntag/ai-tools/tree/HEAD/ask-score)** puts a likelihood on each option when Claude asks you something. Claude does the rating but never sees the figure, so it cannot steer you.
- **[How to /compact like a neurodivergent 4D chess player](https://iosonntag.substack.com/p/how-to-compact-like-a-neurodivergent)** shows the hook that ended the drift after a compaction.
- **[Stop playing office with your agents](https://iosonntag.substack.com/p/stop-playing-office-with-your-agents)** explains why one agent with skills is taking over the subagents' jobs.

## Tools I made because I needed them

| Tool | What it does |
| --- | --- |
| [**TreeFocus**](https://github.com/iOSonntag/obsidian-plugin-treefocus)<br>for Obsidian | Highlights and dims files and folders by rules, so your vault shows what matters. Over **8,000 downloads**. |
| [**Bonsai**](https://github.com/iOSonntag/vscode-bonsai)<br>for VS Code | Hides every file your current task does not need. |
| [**EasyLocalization**](https://github.com/iOSonntag/vscode-flutter-easylocalization)<br>for Flutter in VS Code | Turns a hard-coded string into a translated one with a single shortcut. |
| [**magic-free-disk-space**](https://github.com/iOSonntag/magic-free-disk-space)<br>for macOS | Finds what quietly eats your disk, and deletes only what you pick. |

## Idea lab

Here the names are further along than the code:

- **[made-by-human](https://github.com/iOSonntag/made-by-human)**: a global standard for marking work that a human made.
- **[mode](https://github.com/iOSonntag/mode)**: a full replacement for the Node and Deno runtimes. Modest, I know.
- **[InCa Lang](https://github.com/iOSonntag/inca-lang)**: a language made for intelligent coding agents.

## Writing

On [Substack](https://iosonntag.substack.com) I try to figure things out in public:

- [Anthropic: 7 People Play 4D Chess Against Wall Street](https://iosonntag.substack.com/p/anthropic-7-people-play-4d-chess)
- [AI didn't solve P vs. NP — but an earthquake in science still arrived](https://iosonntag.substack.com/p/ai-didnt-solve-p-vs-np-but-an-earthquake)
- [The right amount of AI skepticism](https://iosonntag.substack.com/p/the-right-amount-of-ai-skepticism)

<p><a href="https://github.com/iOSonntag">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/iOSonntag/iOSonntag/cards/contributions-dark.svg">
  <img src="https://raw.githubusercontent.com/iOSonntag/iOSonntag/cards/contributions-light.svg" width="100%" alt="The last year as a night sky: one star for each day with a contribution on GitHub, brighter the more there were.">
</picture>
</a></p>

<p align="center">
  <a href="https://rattlebell.com"><b>rattlebell.com</b></a> &nbsp;·&nbsp;
  <a href="https://iosonntag.substack.com"><b>Substack</b></a> &nbsp;·&nbsp;
  <a href="https://x.com/iOSonntag"><b>X</b></a>
</p>

<p align="center"><sub>The images are drawn anew every day by <a href="src/main.ts">a small program</a> with zero dependencies. An empty stack, if you will.</sub></p>
