## Installing the environment

Dependencies are managed with [uv](https://docs.astral.sh/uv/), and pinned in `uv.lock`.

- Install uv, e.g. with `brew install uv` or `curl -LsSf https://astral.sh/uv/install.sh | sh`.
- From this folder, run `uv sync`. This creates `./.venv`, provisions the Python version given in `.python-version`, and installs the dependencies from `uv.lock`.
- If you have an old `./venv` from before the switch to uv, you can delete it.

There's no need to activate the environment: prefixing a command with `uv run` runs it in the environment, re-syncing first if the lockfile has changed. If you'd rather activate it anyway, run `source ./.venv/bin/activate`, and `deactivate` to exit.

## Updating dependencies

- `pyproject.toml` lists the direct dependencies; `uv.lock` is generated from it, so don't edit it by hand.
- To use a new version of the `analytics` package, change its `analytics-X.Y.Z` tag under `[tool.uv.sources]` in `pyproject.toml`, then run `uv lock`.
- `uv lock` keeps the existing pins; run `uv lock --upgrade-package <name>` to move one package to its latest release, or `uv lock --upgrade` to move every pin, for example to pick up security fixes.

## Generating the Static Analytics Site
- Ensure GA4 credentials are at `../.credentials/hca_ga4_credentials.json`
- Update `CURRENT_MONTH` in `constants.py` to the desired report month
- Run `uv run python generate_static_site.py` — you will be prompted to authenticate via Google OAuth
- The site is generated in `./site/` — preview locally with `cd site && python -m http.server 8080`
- Commit the generated `site/` directory; the GitHub Actions workflow deploys it to GitHub Pages on push to main
