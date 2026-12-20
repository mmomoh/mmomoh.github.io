# Mambu Momoh website

This folder is the source of the website. GitHub Pages builds it automatically each time something changes.

## Editing without code

1. Go to https://app.pagescms.org and sign in with GitHub.
2. Open this repository.
3. Pick a section on the left (Field journal, Publications, Collaborators and so on), edit the form, and press Save.
4. The live site updates about a minute later.

## What lives where

- `_data/*.yml`: the text you edit (the form editor writes these files).
- `index.html`: the home page. `talks.html`, `collaborators.html` and `journal.html` are the Talks, Collaborators and Field journal pages (www.mmomoh.com/talks/ and so on). Edit only if you know HTML.
- `_includes/`: the header, footer and head shared by every page, and the Work in progress list.
- `assets/css/site.css`: the design (colors, type, layout) for every page. `assets/js/`: the menu, light and dark switch, and photo viewer.
- `404.html`: the page shown for a wrong address.
- `assets/img`: photos, and `share.jpg`, the picture LinkedIn and other sites show when the link is posted.
- `assets/cv`: the CV files people download.

## The parts that update by themselves

- **Meeting notice.** `_data/event.yml` holds the ASTMH details. The bar at the top and the strip under your name change their wording by the clock (before, on the morning, while you are presenting, afterwards) and disappear after the `hide_after` date. For the next meeting, change the details and dates in that one file.
- **Citation figures and newest papers.** Read from OpenAlex (openalex.org) using your ORCID each time someone opens the site. This feeds the line under the research record, the colour of the wells on the plate, and the "Most recent" list.

If OpenAlex cannot be reached, the site shows the figures saved in `_data/live.yml` with their date. The feed can be switched off there (`show_openalex`). The WHO outbreak notices were removed in December 2026.

## Papers by theme

Each paper in `_data/publications.yml` has a `theme` key (dx, imm, surv, gen, gh or clin). The list under the plate groups papers by these themes, in the order of `themes` at the top of that file, and each group can light its papers on the plate.

## Work in progress

`_data/media.yml` lists stories and videos on the way. They appear on the home page under Talks and news and beside the field journal. Add the link and change the status when one is published.

## The plate

Each paper in `_data/publications.yml` fills one well, in list order, down the columns from A1. Add a paper to the list and it takes the next well. The plate holds 96.

## Before you switch on the Questions section

The answers in `_data/questions.yml` are drafts. Read and approve every answer, then set "Show this section on the website" to on.
