// Compares the size of each formula with what Chrome makes of it in the same font. For tests only.
//   node tools/compare.js KATEX_DIR pages/corpus.txt SIZES
// KaTeX only turns LaTeX into MathML here; Chrome does the typesetting. SIZES is what `demo sizes` printed.
const fs = require('fs'), os = require('os'), path = require('path'), { execFileSync } = require('child_process')
const [, , dir, file, sizes] = process.argv
const katex = require(path.resolve(dir))
const chrome = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const lines = fs.readFileSync(file, 'utf8').split('\n').filter(l => l && !l.startsWith('#'))
const ours = fs.readFileSync(sizes, 'utf8').trim().split('\n').map(l => l.split(' ').map(Number))
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'compare-'))
const rows = lines.map(l => { try { return katex.renderToString(l, { output: 'mathml', displayMode: true, strict: false }) } catch { return '<i>no</i>' } })
fs.writeFileSync(tmp + '/a.html', `<!doctype html><meta charset=utf8><style>math{font-family:"STIX Two Math";font-size:100px;display:inline-block math!important}p{width:9000px;margin:0}.katex-display{display:inline}</style>
${rows.map(r => `<p>${r}</p>`).join('\n')}<pre id=o></pre><script>
document.fonts.ready.then(()=>{o.textContent='@@'+[...document.querySelectorAll('p')].map(p=>{const m=p.querySelector('math');if(!m)return 'no';const b=(m.querySelector('semantics')||m).firstElementChild.getBoundingClientRect();return b.width/100+' '+b.height/100}).join('\\n')+'@@'})</script>`)
const out = execFileSync(chrome, ['--headless', '--disable-gpu', '--user-data-dir=' + tmp + '/profile', '--virtual-time-budget=4000', '--dump-dom', 'file://' + tmp + '/a.html'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], timeout: 50000 })
fs.rmSync(tmp, { recursive: true, force: true })
const theirs = (out.split('@@')[1] || '').split('\n').map(l => l.split(' ').map(Number))
const off = []
lines.forEach((l, i) => { if (!theirs[i] || !(theirs[i][0] > 0)) return console.log('not read by KaTeX: ' + l); off.push([ours[i][0] / theirs[i][0] - 1, ours[i][1] + ours[i][2] - theirs[i][1], i]) })
off.sort((a, b) => Math.abs(a[0]) - Math.abs(b[0]))
const at = q => (Math.abs(off[Math.floor((off.length - 1) * q)][0]) * 100).toFixed(1) + '%'
console.log(`${off.length} formulas, width off by: median ${at(.5)}, 90% ${at(.9)}, worst ${at(1)}`)
for (const [w, h, i] of off.slice(-14).reverse()) console.log(`${(w * 100).toFixed(1).padStart(6)}% ${h.toFixed(2).padStart(6)} em  ours ${ours[i][0].toFixed(2)} theirs ${theirs[i][0].toFixed(2)}  ${lines[i].slice(0, 100)}`)
