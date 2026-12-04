## Installing the environment
- Use Python 3.12
- Run `python -m venv ./venv` to create a new environment under `./venv`
- Run `source ./venv/bin/activate` to activate the environment
- Run `pip install -r ./requirements.txt` to install requirements

## Deactivating/reactivating
- To deactivate the environment, run `deactivate`
- To activate the environment again, run `source ./venv/bin/activate`

## Updating requirements
- `requirements.in` lists the direct dependencies; `requirements.txt` is generated from it, so don't edit it by hand
- To use a new version of the `analytics` package, change its `analytics-X.Y.Z` tag in `requirements.in`
- Regenerate `requirements.txt` with [uv](https://docs.astral.sh/uv/): `uv pip compile requirements.in --python-version 3.12 -o requirements.txt`
- That command keeps the existing pins; add `--upgrade` to move every pin to its latest release, for example to pick up security fixes

## Generating the Static Analytics Site
- Ensure GA4 credentials are at `../.credentials/hca_ga4_credentials.json`
- Update `CURRENT_MONTH` in `constants.py` to the desired report month
- Run `python generate_static_site.py` — you will be prompted to authenticate via Google OAuth
- The site is generated in `./site/` — preview locally with `cd site && python -m http.server 8080`
- Commit the generated `site/` directory; the GitHub Actions workflow deploys it to GitHub Pages on push to main
