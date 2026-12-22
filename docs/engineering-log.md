[🇫🇷 Version française](engineering-log.fr.md) | 🇬🇧 English version

---

# Engineering Log

The Engineering Log is a dated chronology of posts drawn from the projects: achievements, milestones and lessons, each backed by its sources. One timeline for every project, not one log per project.

## Files

```
src/content/log/
  fr/<slug>.md     French version, published at /journal/<slug>/
  en/<slug>.md     English version, published at /en/log/<slug>/
```

The same file name in `fr/` and `en/` links the two versions of a post. `example.md` is the template: copy it under a new slug.

## Format

The **frontmatter** holds the metadata, validated at build time. The **Markdown body** is the post.

| Field                    | Content                                                                                                                                             |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `title`, `summary`       | Title, and what was done or learned in one or two sentences                                                                                         |
| `date`                   | Publication date, `YYYY-MM-DD`                                                                                                                      |
| `category`               | `activity` (an achievement), `milestone` (a step of a project) or `insight` (a lesson)                                                              |
| `projects`               | GitHub repository names, at least one: a post links to the sheet of each project that has one, and the sheet lists the post among its related posts |
| `topics`, `technologies` | Filtering fields, optional, not shown yet                                                                                                           |
| `sources`                | Pull requests, commits or documents the post is based on, at least one, https                                                                       |
| `draft`                  | `true` by default                                                                                                                                   |

## Publication

The log (`/journal/`, `/en/log/`) lists the published posts of a language, newest first. The log and its banner link only appear once the language has a published post.

- A post is a **draft by default**, visible with `npm run dev` only.
- Publishing takes an explicit `draft: false`, after the developer has confirmed the facts.
- Both language versions are published together: the build fails otherwise.

## Writing rules

Checked by the unit tests: no em dash, straight quotes only, body headings start at level 2.

Checked at review:

- every fact comes from the sources listed, nothing is invented;
- a post is a dated document: `date` is the day it is published, the body states when the facts happened; exact figures are allowed, they hold at the date of the facts and are never refreshed afterwards;
- no confidential information and no exploitable infrastructure detail (server, keys, paths).
