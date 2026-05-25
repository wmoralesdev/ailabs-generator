---
name: ailabs-generator-context
description: Default workspace and vocabulary for ailabs-generator (branded social graphics tool). Use when the user attaches this skill, names ailabs-generator, or wants generator-specific terms without re-explaining the repo.
---

# Ai /abs Generator (this repo)

Assume **this workspace** is **ailabs-generator**: internal tool to author, preview, and export branded social graphics. Public site is **ailabs.sv** (ailabs-web), not this app.

## Terms (use consistently)

| Term | Meaning here |
|------|----------------|
| **content** | Data object that drives what renders in the preview; can represent an event pitch, carousel, etc. |
| **template** | Content **kind** / layout family (how it is structured), not a one-off file name. |
| **format** | Output dimensions / platform preset (export size for IG, LinkedIn, X, etc.). |

## Cross-repo ambiguity

**Event** in **ailabs-events** (Markdown, Luma, logistics) is not the same as **event-related content** inside the generator. **Whenever** a term could mean both (event, post, partner, etc.), **ask the user which repo or meaning** before deciding.
