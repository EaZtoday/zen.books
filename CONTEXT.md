# ZenBooks — Current Task Contract
> Layer 2. Read after zen.books/CLAUDE.md (auto-loaded).
> Only contains current task. All project rules live in CLAUDE.md.

---

## Current Task
Article #3: Tax Planning BEFORE Your First Flip
- Target traffic: 240/mo | Complexity: Hard | Minimum: 2,000 words
- **Status: NOT STARTED** (stages/ dir does not exist yet; 24 articles already published in content/)

---

## Inputs
| Source | File | Section | Why |
|--------|------|---------|-----|
| Layer 3 | `_config/voice.md` | Full file | Author persona + brand tone |
| Layer 3 | `.claude/icp-research-intelligence.md` | Full file | Audience pain points |
| Layer 3 | `.claude/product-marketing-context.md` | Full file | Positioning context |
| Layer 4 | `stages/03-content/articles/01-arv-calculation.md` | Full | Tone reference |
| Layer 4 | `stages/03-content/articles/02-entity-structure.md` | Full | Structure reference |

---

## Process
1. Read `_config/voice.md` + ICP research before writing anything
2. Reference articles #1 and #2 for tone and structure
3. Checkpoint: present outline → user approves → then draft
4. Write 2,000+ words
5. Run full audit below before output

---

## Audit (all 5 must pass before output)
- [ ] Schema: FAQPage JSON-LD present — validates at schema.org/validator with zero errors
- [ ] Ruflo: minimum 2 Reddit threads cited from r/FixAndFlip or r/realestateinvesting
- [ ] Geography: zero state-specific claims — national scope only throughout
- [ ] SEO: target keyword in title, H1, and meta description
- [ ] GSC: slug added to sitemap, frontmatter complete (`author` + `category` fields present)

---

## Outputs
| Artifact | Location | Format |
|----------|----------|--------|
| Article | `content/03-tax-planning.md` | Markdown |
| Schema | `schema/tax-planning-schema.json` | JSON-LD FAQPage |
