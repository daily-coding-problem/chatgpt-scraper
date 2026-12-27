# Banner source

`brand/banner.png` and `brand/banner.gif` are drawn from a fresh run of `main.py --help`: the build installs the
project, runs the command and shows the options it prints. Nothing opens a browser or signs in to ChatGPT. The command
gets only `PATH`, `HOME` and `COLUMNS` from your shell, but `main.py` still loads your `.env` file; the help prints no
values from it. The build stops if an option the banner names is gone.

It needs Node 22.12 or later, `uv`, `ffmpeg`, a Chrome or `chrome-headless-shell` executable, the
`lib/chatgpt-scraper-lib` submodule and network access.

```sh
git submodule update --init
cd brand/source
npm ci
CHROME=/path/to/chrome npm run build
```

`avatar.png` is the organization's mark. Geist Mono comes from the `@fontsource-variable` package and Libre Franklin from `LibreFranklin.ttf`, both
under the SIL Open Font License 1.1; see `LibreFranklin-OFL.txt`.
