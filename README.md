# Luojie Liu · Academic Homepage

An academic homepage built directly from the supplied customized copy of the open-source [academic-homepage](https://github.com/luost26/academic-homepage) template.

- Academic website: https://ljliu1025.github.io/academic/
- Personal portfolio: https://ljliu1025.github.io/

The original template's CSS, JavaScript, layouts and publication widgets have been retained, with only necessary project-site compatibility and content adjustments. The original MIT license and attribution are retained in `LICENSE` and the footer.

## Edit content
- `_data/profile.yml`: biography, contact information, education, experience, honors.
- `_data/authors.yml`: author highlighting.
- `_publications/2026/`: each publication has one Markdown file with paper metadata, DOI, cover image and BibTeX link.
- `_news/`: academic news; month-only dates use the first day internally for sorting.
- `_showcase/projects/`: four project entries using the existing Showcase layout.
- `_blogs/`: empty until you add your own posts.
- `assets/`: stylesheet, scripts, images and BibTeX files.

## Run locally
Install Ruby and Bundler, run `bundle install`, then `bundle exec jekyll serve`. Open the displayed local address under `/academic/`.

## Deployment
Enable GitHub Pages in the `academic` repository, using `main` and `/ (root)` as the source. See `DEPLOY.md`.

No original template owner's profile, papers, photos, blog posts, research data, PDF files, or custom domain configuration are included. Figure attribution from the personal portfolio is retained; verify permission to reuse publication images before publishing. Full-text papers, CV, Google Scholar and ORCID links are not included unless confirmed. Future degree entries are marked Planned.

## V1.2
- Original academic-homepage visual template retained.
- Local English/Chinese toggle, remembered between pages.
- Honors moved to a separate home card and a dedicated /honors/ page; /blogs/ redirects to Honors.
- Project cards use normal responsive grid flow, avoiding overlaps when details expand.
- Browser title and portrait favicon updated.
- Publication author names, journal names, DOI and BibTeX remain in their canonical forms.
