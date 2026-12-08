# AGENTS.md

A public npm package: every push publishes. Setup, hooks and releases are in [CONTRIBUTING.md](CONTRIBUTING.md).

- **Nothing private:** no product, person, place or host name of an app that uses the package, in code, comments,
  tests or docs; role names only (`Clerk`, `sales`). Test numbers are fictional US `555` numbers: the privacy scan
  refuses a Brazilian-shaped number even when it is made up. JIDs (`@s.whatsapp.net`, `@g.us`) are allowed by
  `.gitleaks.toml`; the phone rule still reads their digits.
- **No environment reads in `src/`:** the host passes values in (`sttConfig({ url, token })`); a default name, prefix
  or URL of one host does not belong here.
- **One entry point:** every export goes through `src/index.ts`; no subpath exports.
- **Behaviour the hosts rely on:** the handler's order (files to the inbox, voice notes, pass, stamp, dispatch), the
  pass being unforgeable from a request body (`test/pass.test.ts`) and the log lines' shape
  (`[<log>] ignored message <id>: <reason>`). A change there is a minor version at least, with a line in the release
  notes.
- **Proof before a push:** `bun run format:check && bun run typecheck && bun test && bun run build` and
  `sh scripts/privacy-scan.sh --staged`; the pre-push hook scans every outgoing commit.
- **Release:** bump `version`, push, publish a GitHub release `vX.Y.Z`; `publish.yml` publishes through npm trusted
  publishing.

## This repository is public

A push publishes at once, on any branch, and a later commit that removes something leaves it in the history. The
privacy hooks (`scripts/privacy-scan.sh`) refuse known secret formats and the exact strings on the personal
blocklist; they do not see what a person did or how our systems are built. That judgement is yours:

- **Nothing about a person:** names, contacts, what someone bought, searched for, said, earns or suffers from, where
  they live or work, whose session something happened in. A lesson from a session goes in as the rule and a neutral
  example ("a session sat 36 minutes on …"), never as the story (who, what they were doing, the date).
- **Nothing internal:** host names and addresses, where secrets and keys are kept, the names and interfaces of private
  tools and services, how servers and containers are locked down, backup schedules. They belong in the `AGENTS.md` of
  the private repository that owns them.
- Examples use neutral names (`example.com`, `<dev>`, `my-app`).
- Before committing, read the staged diff once against this list, as you would for a secret. Something already
  pushed: remove it in a new commit and tell the developer; rewriting public history is their call.
