// Offline presentation. The embedded exercise is independent of atlas progress.
const pick = (selector) => document.querySelector(selector)
const many = (selector) => document.querySelectorAll(selector)
if (new URLSearchParams(location.search).has('poster')) document.body.classList.add('poster')
const deviceCopy = {
  desktop: pick('.device-text').textContent,
  anatomy: '学习系统支持独立调节皮肤、肌群和骨骼的透明度。切换到屈肘姿势，三层模型同步变化。穴位仍标在体表，骨肌结构仅作教学参照。',
  mobile: '在手机上点开内关（PC6），回顾手厥阴心包经的走向。用一组闯关练习检验记忆，再查看自己的学习进度。'
}
for (const tab of many('[data-device]')) {
  tab.addEventListener('click', () => {
    const active = tab.dataset.device
    many('[data-device]').forEach(b => b.setAttribute('aria-pressed', b === tab))
    many('[data-enlarge]').forEach(b => { b.hidden = b.dataset.enlarge !== active })
    pick('.device-text').textContent = deviceCopy[active]
  })
}
pick('a[href="#credits"]').addEventListener('click', () => { pick('#credits').open = true })
if (location.hash === '#credits') pick('#credits').open = true
const modal = pick('dialog')
const magnifier = pick('#magnify')
for (const button of many('[data-enlarge]')) {
  button.addEventListener('click', () => {
    const source = button.querySelector('img')
    const enlarged = modal.querySelector('img')
    enlarged.src = source.src
    enlarged.alt = source.alt
    magnifier.setAttribute('aria-pressed', 'false')
    modal.showModal()
    modal.scrollTo(0, 0)
  })
}
magnifier.addEventListener('click', e => {
  const {width,height,left,top} = magnifier.getBoundingClientRect()
  const x = e.detail ? (e.clientX - left) / width : 0.5
  const y = e.detail ? (e.clientY - top) / height : 0.5
  const expand = magnifier.getAttribute('aria-pressed') === 'false'
  magnifier.setAttribute('aria-pressed', expand)
  if (expand) {
    modal.scrollLeft = magnifier.offsetWidth * x - modal.clientWidth / 2
    modal.scrollTop = magnifier.offsetHeight * y - modal.clientHeight / 2
  }
})
pick('#dismiss').addEventListener('click', () => modal.close())
modal.addEventListener('click', e => {
  if (e.target === modal) modal.close()
})
pick('[data-print]').addEventListener('click', () => window.print())

// Independent exercise with direct links to the relevant standard clauses.
const checks = [
  { code:'ST36', name:'足三里', question:'在足阳明胃经中，\nST36 是哪一个穴位？',
    choices:['上巨虚','足三里','条口'], target:1, section:'5.3.36', page:20,
    feedback:'足三里的编号是 ST36。上巨虚、条口分别是 ST37 和 ST38。' },
  { code:'PC6', name:'内关', question:'内关属于手厥阴心包经。\n它位于身体的哪个部位？',
    choices:['前臂','胸部','小腿'], target:0, section:'5.9.6', page:33,
    feedback:'内关（PC6）位于前臂前侧，记忆时可以用腕部作参照。' },
  { code:'GV20', name:'百会', question:'百会位于头部。\n它属于哪一条经脉？',
    choices:['任脉','胃经','督脉'], target:2, section:'5.13.20', page:43,
    feedback:'百会（GV20）属于督脉。编号中的 GV 代表督脉。' }
]
const next = pick('#continue')
const card = pick('#trial')
const feedback = pick('#result')
const options = pick('#choices')
const title = pick('#question')
const source = pick('#trial-source')
let current = 0
let score = 0
function updateSource(check) {
  source.textContent = 'GB/T 12346—2021《经穴名称与定位》' + (check ? '第 ' + check.section + ' 条' : '第 5 章')
  source.href = 'https://www.ntcamsac.ac.cn/upload/std_info/202306192125376309.pdf#page=' + (check?.page || 14)
}
function loadQuestion() {
  card.classList.remove('completed')
  next.hidden = true
  feedback.textContent = ''
  options.replaceChildren()
  const check = checks[current]
  updateSource(check)
  pick('#counter').textContent = '0' + (current + 1) + ' / 0' + checks.length
  pick('#code').textContent = check.code
  title.textContent = check.question
  check.choices.forEach((label,index) => {
    const option = document.createElement('button')
    option.type = 'button'
    option.textContent = label
    option.addEventListener('click', () => {
      const correct = index === check.target
      if (correct) score++
      Array.from(options.children).forEach((el, i) => {
        el.disabled = true
        if (i === check.target) el.classList.add('right')
        else if (option === el) el.classList.add('wrong')
      })
      feedback.textContent = (correct ? '答对了。' : '再记一次。') + check.feedback
      next.querySelector('span').textContent = current === checks.length - 1 ? '查看回顾' : '下一题'
      next.hidden = false
      if (document.activeElement === document.body) next.focus({preventScroll:true})
    })
    options.append(option)
  })
}
next.addEventListener('click', () => {
  current++
  if (current === checks.length) {
    card.classList.add('completed')
    options.replaceChildren()
    title.textContent = '答对 ' + score + ' 题，回顾三个经穴。'
    pick('#code').textContent = score + ' / ' + checks.length
    pick('#counter').textContent = '回顾'
    feedback.textContent = checks.map(({name, code}) => code + ' ' + name).join('  ·  ')
    next.querySelector('span').textContent = '重新练习'
    updateSource(null)
  } else {
    if (current > checks.length) {
      score = 0
      current = 0
    }
    loadQuestion()
  }
  title.focus({preventScroll:true})
})
loadQuestion()
// Decorative wave contours, drawn locally with no fonts or external scripts.
const svgNS = 'http://www.w3.org/2000/svg'
const field = document.createElementNS(svgNS,'svg')
field.setAttribute('viewBox','0 0 1440 530')
field.setAttribute('preserveAspectRatio','none')
field.setAttribute('fill','none')
for (let i = 0; i < 38; i++) {
  const line = document.createElementNS(svgNS,'path')
  const t = i / 37
  line.setAttribute('d',[
    'M',-30,342+191*t,
    'C',165,420-5*t,277,517-80*t,582,392+80*t,
    'S',975,131+457*t,1135,218+151*t,
    'S',1360,233-192*t,1490,11+136*t
  ].join(' '))
  const bright = i === 8 || i === 25
  line.setAttribute('stroke',bright ? '#f0c778' : '#66cebf')
  line.setAttribute('stroke-width',bright ? '1.25' : '.8')
  line.setAttribute('opacity',bright ? '.72' : String(.09 + .09*t))
  if (bright) {
    line.classList.add('pulse')
    line.setAttribute('stroke-dasharray','526 26 12 7 2 7 2 7 2 9')
  }
  field.append(line)
}
pick('.silk').append(field)
