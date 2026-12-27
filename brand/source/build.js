// Draws brand/banner.png and brand/banner.gif from a fresh run of `main.py --help`. See README.md here.
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const puppeteer = require('puppeteer-core');

const HERE = __dirname;
const ROOT = path.join(HERE, '../..');
const OUT = path.join(HERE, 'out');
const W = 1600;
const H = 800;
const ROWS = 15;

const ITEMS = [
  { label: 'Your prompts', caption: 'Options for a system prompt and your own prompts',
    options: ['--system-prompt', '--user-prompts'] },
  { label: 'Temporary chat', caption: 'An option for ChatGPT’s temporary chat mode',
    options: ['--temporary-chat'] },
  { label: 'Sign-in choices', caption: 'Options for the account to sign in with',
    options: ['--account', '--accounts'] },
];

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function help() {
  const env = { ...process.env, POETRY_VIRTUALENVS_CREATE: 'true', POETRY_VIRTUALENVS_IN_PROJECT: 'true' };
  execFileSync('uvx', ['--managed-python', '--python', '3.9', 'poetry@1.8.5', 'install', '--no-root'],
    { cwd: ROOT, env, stdio: 'inherit' });
  // Only PATH and HOME from the shell. main.py still loads a .env file, so accounts and prompts set there do reach the
  // run; the help prints none of their values. COLUMNS fits the window.
  const out = execFileSync(path.join(ROOT, '.venv/bin/python'), ['-B', 'main.py', '--help'],
    { cwd: ROOT, env: { PATH: process.env.PATH, HOME: process.env.HOME, COLUMNS: '78' }, encoding: 'utf8' });
  // What the command prints before the usage line names its author and email address.
  const start = out.indexOf('usage:');
  if (start < 0) throw new Error('No usage line in the help output:\n' + out);
  const text = out.slice(start).trimEnd();
  if (text.includes('@')) throw new Error('The help output holds an address; the banner must not show it.');
  return text.split('\n');
}

// An option's entry is its "  --name" line and the deeper-indented lines under it.
function entry(lines, option) {
  const first = lines.findIndex(l => l.startsWith(`  ${option} `) || l === `  ${option}`);
  if (first < 0) throw new Error(`main.py --help no longer lists ${option}; the banner would be wrong.`);
  let end = first + 1;
  while (end < lines.length && lines[end].startsWith('    ')) end++;
  return Array.from({ length: end - first }, (_, i) => first + i);
}

function view(lines, item) {
  const lit = new Set(item.options.flatMap(o => entry(lines, o)));
  const top = Math.max(0, Math.min(Math.min(...lit) - 2, lines.length - ROWS));
  if (Math.max(...lit) >= top + ROWS) throw new Error(`The entries for ${item.label} do not fit in the window.`);
  return lines.slice(top, top + ROWS).map((l, i) => `<span class="${lit.has(top + i) ? 'lit' : 'dim'}">${esc(l)}</span>`);
}

const font = f => `data:font/woff2;base64,${fs.readFileSync(require.resolve(f)).toString('base64')}`;
const avatar = () => `data:image/png;base64,${fs.readFileSync(path.join(HERE, 'avatar.png')).toString('base64')}`;

const css = () => `
@font-face{font-family:LibreFranklin;src:url(data:font/ttf;base64,${fs.readFileSync(path.join(HERE, 'LibreFranklin.ttf')).toString('base64')});font-weight:100 900}
@font-face{font-family:GM;src:url(${font('@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2')});font-weight:100 900}
*{box-sizing:border-box;margin:0;padding:0;font-variant-ligatures:none}
body{width:${W}px;height:${H}px;background:#FFCDB8;color:#17121F;font-family:LibreFranklin;overflow:hidden;position:relative;-webkit-font-smoothing:antialiased}
.frame{position:absolute;inset:0;border:4px solid #17121F}
.left{position:absolute;left:56px;top:48px;width:392px;bottom:108px}
.org{display:flex;align-items:center;gap:20px;font-size:22px;font-weight:500}
.org img{width:58px;height:58px;display:block;margin:-7px}
.name{font-size:48px;font-weight:800;letter-spacing:-.035em;line-height:1.08;margin-top:22px;white-space:nowrap}
.sub{font-size:26px;line-height:1.25;color:#17121F;margin-top:12px;text-wrap:balance}
.rule{height:4px;background:#17121F;margin:22px 0 18px}
.item{height:62px;display:flex;align-items:center;font-size:31px;font-weight:500;color:#17121F;padding-left:20px;margin-left:-4px;white-space:nowrap}
.item.on{background:#5145DD;color:#fff;font-weight:700;box-shadow:inset 0 0 0 4px #17121F}
.win{position:absolute;left:484px;top:40px;width:1076px;height:644px;overflow:hidden;background:#17121F}
.bar{height:60px;display:flex;align-items:center;padding:0 28px;font:500 23px GM;border-bottom:2px solid #3B3366;color:#fff;white-space:pre}
.bar b{color:#A79FF8;font-weight:600;margin-right:14px}
.mono{padding:22px 24px;font:400 21.8px/35px GM;white-space:pre;color:#EDEAFB}
.mono span{display:block;height:35px}
.dim{color:#9A93BE}.lit{color:#FFFFFF;font-weight:600}
.entry{position:absolute;left:56px;bottom:48px;display:flex}
.entry i{width:46px;height:46px;margin:0 -4px 0 0;border:4px solid #17121F;background:#fff;font:800 29px/38px LibreFranklin;text-align:center}
.entry i:last-child{background:linear-gradient(#fff,#fff) 50% 78%/52% 4px no-repeat #5145DD}
.cap{position:absolute;left:484px;width:1076px;top:706px;text-align:center;font-size:31px;font-weight:500;letter-spacing:-.005em;white-space:nowrap}
`;

const html = (views, i, shown) => `<!doctype html><meta charset="utf-8"><style>${css()}</style>
<div class="frame"></div>
<div class="left"><div class="org"><img src="${avatar()}">Daily Coding Problem</div>
<div class="name">ChatGPT Scraper</div><div class="sub">Selenium automation for ChatGPT</div><div class="rule"></div>
${ITEMS.map((x, j) => `<div class="item${j === i ? ' on' : ''}">${x.label}</div>`).join('')}</div><div class="entry"><i>S</i><i>C</i><i>R</i><i>A</i><i>P</i><i>E</i><i></i></div>
<div class="win"><div class="bar"><b>$</b>python main.py --help</div>
<div class="mono">${views[i].slice(0, Math.ceil(views[i].length * shown)).join('')}</div></div>
<div class="cap">${ITEMS[i].caption}</div>`;

async function main() {
  if (!process.env.CHROME) throw new Error('Set CHROME to a Chrome or chrome-headless-shell executable.');
  const lines = help();
  const views = ITEMS.map(item => view(lines, item));
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT);
  let total = 0;
  const browser = await puppeteer.launch({ executablePath: process.env.CHROME, headless: 'shell', args: ['--hide-scrollbars'] });
  try {
    const page = await browser.newPage();
    await page.setViewport({ width: W, height: H });
    const shot = async (i, shown, file) => {
      await page.setContent(html(views, i, shown), { waitUntil: 'load' });
      await page.evaluate(() => document.fonts.ready);
      const clipped = await page.evaluate(() => {
        const box = s => document.querySelector(s).getBoundingClientRect();
        const wide = [...document.querySelectorAll('.name,.item,.cap,.bar,.mono')].some(e => e.scrollWidth > e.clientWidth);
        return wide || box('.mono').bottom > box('.win').bottom;
      });
      if (clipped) throw new Error(`Banner state ${i} does not fit.`);
      await page.screenshot({ path: file });
    };
    await shot(0, 1, path.join(ROOT, 'brand/banner.png'));
    let list = '';
    let frame = 0;
    for (let i = 0; i < ITEMS.length; i++) {
      await shot(i, 1, path.join(OUT, `state-${i}.png`));
      for (const [shown, seconds] of [[0.15, 0.35], [0.45, 0.3], [0.75, 0.3], [1, 2.4]]) {
        const name = `${String(frame++).padStart(3, '0')}.png`;
        await shot(i, shown, path.join(OUT, name));
        list += `file '${name}'\nduration ${seconds}\n`;
        total += seconds;
      }
    }
    // The concat demuxer ignores the last duration unless the last frame is listed again, and then applies it twice,
    // so ffmpeg is cut off at the summed durations.
    list += `file '${String(frame - 1).padStart(3, '0')}.png'\n`;
    fs.writeFileSync(path.join(OUT, 'list.txt'), list);
  } finally {
    await browser.close();
  }
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-i', path.join(OUT, 'list.txt'),
    '-t', total.toFixed(2), '-vf',
    'fps=10,split[a][b];[a]palettegen=max_colors=96:stats_mode=diff[p];[b][p]paletteuse=dither=none:diff_mode=rectangle',
    '-loop', '0', path.join(ROOT, 'brand/banner.gif')], { stdio: 'inherit' });
  console.log('Wrote brand/banner.png and brand/banner.gif');
}

main().catch(e => { console.error(e.message); process.exit(1); });
