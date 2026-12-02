# guilinhu.github.io

Personal academic website, built with Jekyll and served by GitHub Pages from the `master` branch.

## Updating content

Almost everything lives in small data files, so you rarely need to touch HTML:

| What | File |
| --- | --- |
| Name, email, CV link, Scholar/ORCID/GitHub/LinkedIn | `_config.yml` |
| Bio and internship callout | `_pages/about.md` |
| News (sorted by date automatically) | `_data/news.yml` |
| Publications (+ which ones appear on the homepage) | `_data/publications.yml` |
| Experience, education, honors, service | `_data/cv.yml` |
| Top navigation | `_data/navigation.yml` |
| Gallery photos (files in `images/gallery/`) | `_data/gallery.yml` |
| CV | replace `files/Guilin_Hu_CV.pdf` (keep the same name) |
| Styles / colors | `assets/css/main.css` |

## Preview locally

Requires Ruby 3.x and Bundler.

```sh
bundle config set --local path vendor/bundle
bundle install
bundle exec jekyll serve      # then open http://localhost:4000
```

## Publish

```sh
git add -A
git commit -m "Update website"
git push origin master
```

GitHub Pages rebuilds the site automatically within a minute or two.
