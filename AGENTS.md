# Agent notes

Commit your changes first: Bellows checks only committed changes, so uncommitted edits are not tested.

Run the local check before opening a pull request:

```sh
bellows verify --repository daily-coding-problem/chatgpt-scraper --base origin/main --profile local --submodules recursive
```

It installs the project with Poetry 1.8.5 on uv's Python 3.9 and runs `main.py --help`. It proves only that the project installs and starts; the repository has no unit tests, and scraping needs a ChatGPT account.
