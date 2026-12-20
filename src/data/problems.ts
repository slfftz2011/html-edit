import type { Problem } from '../api/types';

export const MOCK_PROBLEMS: Problem[] = [
    {
    id: 'P1001',
    title: '基础文档结构',
    difficulty: 'beginner',
    tags: ['HTML', '基础', '结构'],
    description: `根据提示，从零敲出一个标准的 HTML5 文档骨架。

要求：
- 第一行为 <!DOCTYPE html> 声明
- 包含 <html> 标签，且设置语言属性 lang="zh-CN"
- 包含 <head> 标签，且必须有 <meta charset="UTF-8"> 和不为空的 <title>
- 包含 <body> 标签（里面暂时留空即可）`,
    requirements: [
      {
        type: 'interaction',
        id: 'doctype',
        description: '包含 <!DOCTYPE html> 声明',
        script: `
          // document.doctype 会返回 DOCTYPE 节点信息
          return document.doctype !== null && document.doctype.name.toLowerCase() === 'html';
        `
      },
      { 
        type: 'structure', 
        id: 'html-lang', 
        description: 'html 标签设置了 lang="zh-CN"', 
        selector: 'html[lang="zh-CN"]' 
      },
      { 
        type: 'structure', 
        id: 'meta-charset', 
        description: 'head 中包含 charset="UTF-8" 的 meta 标签', 
        selector: 'head meta[charset="UTF-8"]' 
      },
      {
        type: 'interaction',
        id: 'title-not-empty',
        description: 'head 中包含非空的 title 标签',
        script: `
          const title = document.querySelector('head title');
          return !!(title && title.textContent && title.textContent.trim().length > 0);
        `
      },
      { 
        type: 'structure', 
        id: 'body', 
        description: '包含 <body> 标签', 
        selector: 'body' 
      },
    ],
    starterCode: `<!-- 请在此处从 <!DOCTYPE html> 开始，敲出完整的标准网页骨架 -->\n\n\n`,
    hint: '在 VS Code 中输入英文感叹号 ! 然后按 Tab 键，可以一键生成标准骨架；记得把 html 的 lang="en" 改为 lang="zh-CN"，并修改 title 标签里的内容。',
    acceptance: 0,
    totalSubmissions: 0,
  },
  {
    id: 'P1002',
    title: '标题、段落与文本标签',
    difficulty: 'beginner',
    tags: ['HTML', '基础', '文本'],
    description: `用本节学的标签，写一篇结构清晰的短文介绍自己。

要求：
- 有且只有一个 <h1> 作为主标题
- 至少两个 <h2> 小节标题，标题按层级使用，不要跳级
- 至少两个 <p> 段落作为正文
- 至少用一次 <strong> 表示重要内容，一次 <em> 表示语气强调
- 用 <blockquote> 引用一句话，引用内容用 <p> 包起来
- 用 <br> 写一行地址（每行都不能合并），用 <hr> 分隔结尾`,
    requirements: [
      {
        type: 'structure',
        id: 'h1',
        description: '有且只有一个 <h1> 主标题',
        selector: 'h1',
        count: 1,
      },
      {
        type: 'structure',
        id: 'h2',
        description: '至少两个 <h2> 小节标题',
        selector: 'h2',
        minCount: 2,
      },
      {
        type: 'structure',
        id: 'paragraph',
        description: '至少两个 <p> 段落',
        selector: 'p',
        minCount: 2,
      },
      {
        type: 'structure',
        id: 'strong',
        description: '至少用一次 <strong> 强调重要内容',
        selector: 'strong',
        minCount: 1,
      },
      {
        type: 'structure',
        id: 'em',
        description: '至少用一次 <em> 表示语气强调',
        selector: 'em',
        minCount: 1,
      },
      {
        type: 'structure',
        id: 'blockquote',
        description: '用 <blockquote> 引用一句话',
        selector: 'blockquote',
        minCount: 1,
      },
      {
        type: 'structure',
        id: 'blockquote-p',
        description: '引用内容用 <p> 包起来',
        selector: 'blockquote p',
        minCount: 1,
      },
      {
        type: 'structure',
        id: 'br',
        description: '用 <br> 写换行（如地址）',
        selector: 'br',
        minCount: 1,
      },
      {
        type: 'structure',
        id: 'hr',
        description: '用 <hr> 分隔结尾',
        selector: 'hr',
        minCount: 1,
      },
      {
        type: 'interaction',
        id: 'text-not-empty',
        description: '<strong> 和 <em> 里都包含了文字',
        script: `
          const strongs = document.querySelectorAll('strong');
          const ems = document.querySelectorAll('em');
          const hasText = (els) => Array.from(els).some(
            (el) => el.textContent && el.textContent.trim().length > 0
          );
          return hasText(strongs) && hasText(ems);
        `,
      },
    ],
    starterCode: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <title>关于我</title>
</head>
<body>
  <!-- 在这里用本节学的标签写一篇介绍自己的短文：
       一个 <h1> 主标题、至少两个 <h2> 小节、若干 <p> 段落，
       用 <strong> 和 <em> 强调重点，用 <blockquote> 引用一句话（里面用 <p> 包裹），
       用 <br> 写一行地址，最后用 <hr> 分隔结尾。 -->

</body>
</html>`,
    hint: '标签只管「是什么」，别纠结长什么样——字号、颜色是后面 CSS 的事。忘了标签怎么写就回词典区翻一眼；标题按 h1 → h2 的层级走，不要跳级。',
    acceptance: 0,
    totalSubmissions: 0,
  },
  {
    id: 'P2001',
    title: '个人主页',
    difficulty: 'beginner',
    tags: ['HTML', 'CSS', '布局'],
    description: `实现一个简单的个人主页，包含导航栏和首屏展示区。

在 <nav> 中放一组导航链接，使用 <ul>/<li> 排列；在页面主体放一个 class 为 "hero" 的首屏区块，包含大标题和一个按钮。

不要引用外部 CDN 资源（判题时不联网），全部样式写在 <style> 标签里。`,
requirements: [
  { type: 'structure', id: 'nav', description: '包含一个 <nav> 导航栏', selector: 'nav' },
  { type: 'structure', id: 'nav-items', description: '导航中至少有 4 个 <li> 链接项', selector: 'nav ul li', minCount: 4 },
  { type: 'structure', id: 'hero', description: '有 class 为 "hero" 的首屏区块', selector: '.hero' },
  { type: 'structure', id: 'hero-title', description: '.hero 中有 <h1> 大标题', selector: '.hero h1' },
  { type: 'structure', id: 'hero-cta', description: '.hero 中有一个按钮或链接', selector: '.hero button, .hero a' },
  { type: 'style', id: 'hero-center', description: '.hero 内容居中（text-align: center）', selector: '.hero', property: 'text-align', expected: 'center' },
  {
    type: 'style',
    id: 'cta-transition',
    description: '按钮声明了 transition 过渡',
    selector: '.hero button, .hero a',
    property: 'transition',
    expected: /\d*\.\d+m?s|\d*[1-9]\d*m?s/,
  },
],
    starterCode: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <style>
    body { margin: 0; font-family: system-ui, sans-serif; }
    /* 在这里补充样式 */
  </style>
</head>
<body>
  <!-- 在这里编写导航栏和 Hero 区块 -->

</body>
</html>`,
    hint: '.hero 上设 text-align: center 能让子元素水平居中；给按钮写一个 :hover 规则并用 transition 声明过渡属性。',
    acceptance: 0,
    totalSubmissions: 0,
  },
  {
    id: 'P2002',
    title: '交互待办清单',
    difficulty: 'easy',
    tags: ['JavaScript', '交互', '表单'],
    description: `实现一个待办清单，可以输入文字并通过表单提交把新任务加到列表中。

要求：
- 表单 <form> 内包含文本输入框（有 placeholder）和提交按钮
- 页面中有一个 <ul> 列表，提交后新任务作为 <li> 出现在列表中
- 数据不需要持久化，刷新即清空

不要使用外部库，纯原生 JavaScript 即可。`,
    requirements: [
      { type: 'structure', id: 'form', description: '有一个 <form> 表单', selector: 'form' },
      {
        type: 'structure',
        id: 'input',
        description: '表单内有文本输入框',
        selector: 'form input[type="text"], form input:not([type])',
      },
      {
        type: 'structure',
        id: 'submit',
        description: '表单内有提交按钮',
        selector: 'form button, form input[type="submit"]',
      },
      { type: 'structure', id: 'list', description: '有一个 <ul> 任务列表', selector: 'ul' },
      {
        type: 'interaction',
        id: 'placeholder',
        description: '输入框有 placeholder 提示文案',
        script: `
const input = document.querySelector('form input[type="text"], form input:not([type])');
return !!(input && input.placeholder && input.placeholder.trim().length > 0);
`,
      },
      {
        type: 'interaction',
        id: 'add-todo',
        description: '提交表单后新任务出现在 <ul> 中',
        script: `
const form = document.querySelector('form');
const input = form && form.querySelector('input[type="text"], input:not([type])');
const btn = form && form.querySelector('button, input[type="submit"]');
const list = document.querySelector('ul');
if (!form || !input || !btn || !list) return false;

const before = list.children.length;
input.value = '判题测试任务';
input.dispatchEvent(new Event('input', { bubbles: true }));
input.dispatchEvent(new Event('change', { bubbles: true }));

if (typeof btn.click === 'function') btn.click();
if (typeof form.requestSubmit === 'function') {
  try { form.requestSubmit(); } catch (e) {}
}

await new Promise((r) => setTimeout(r, 200));

const after = list.children.length;
return after > before && list.textContent.includes('判题测试任务');
`,
      },
    ],
    starterCode: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: system-ui, sans-serif; max-width: 480px; margin: 40px auto; padding: 0 20px; }
    form { display: flex; gap: 8px; margin-bottom: 16px; }
    input { flex: 1; padding: 8px 12px; border: 1px solid #ddd; border-radius: 6px; }
    button { padding: 8px 16px; border: none; background: #2563eb; color: #fff; border-radius: 6px; cursor: pointer; }
    ul { list-style: none; padding: 0; }
    li { padding: 10px 12px; border-bottom: 1px solid #eee; }
  </style>
</head>
<body>
  <h1>待办清单</h1>
  <!-- 在这里编写表单和列表，并在底部加 <script> 实现提交逻辑 -->

</body>
</html>`,
    hint: '给 form 监听 submit 事件，调用 event.preventDefault() 阻止默认跳转，再创建一个 li 追加到 ul。',
    acceptance: 0,
    totalSubmissions: 0,
  },
  {
    id: 'P2003',
    title: '悬停卡片',
    difficulty: 'medium',
    tags: ['CSS', '动画', '布局'],
    description: `实现一组横向排列的卡片，鼠标悬停时有明显的视觉反馈动画。

要求：
- 页面上至少 3 个 class 为 "card" 的元素
- 每个卡片内有标题（h1~h4 任意）
- 卡片有圆角、有内边距
- 卡片有 transition 过渡声明
- 卡片在 :hover 时通过 transform 或 box-shadow 产生视觉变化`,
    requirements: [
      {
        type: 'structure',
        id: 'cards',
        description: '至少有 3 个 .card 元素',
        selector: '.card',
        minCount: 3,
      },
      {
        type: 'structure',
        id: 'card-title',
        description: '每个卡片内都有标题（h1~h4）',
        selector: '.card h1, .card h2, .card h3, .card h4',
        minCount: 3,
      },
      {
        type: 'style',
        id: 'card-radius',
        description: '.card 有圆角',
        selector: '.card',
        property: 'border-radius',
        expected: /^(?!0(px)?$).+/,
      },
      {
        type: 'style',
        id: 'card-padding',
        description: '.card 有内边距',
        selector: '.card',
        property: 'padding-top',
        expected: /^(?!0(px)?$).+/,
      },
      {
        type: 'css-rule',
        id: 'card-transition',
        description: '.card 声明了 transition 过渡',
        selectorText: '.card',
        property: 'transition',
        expected: /.+/,
      },
      {
        type: 'css-rule',
        id: 'card-hover',
        description: '.card 在 :hover 时有 transform 变化',
        selectorText: '.card:hover',
        property: 'transform',
        expected: /.+/,
      },
    ],
    starterCode: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <style>
    body { margin: 0; padding: 40px; font-family: system-ui, sans-serif; background: #f7f8fa; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; }

    /* 在这里补充 .card 样式：圆角、内边距、transition、:hover 的 transform */

  </style>
</head>
<body>
  <div class="grid">
    <!-- 在这里添加至少 3 个卡片，每个卡片带标题 -->
  </div>
</body>
</html>`,
    hint: '典型的写法是 .card { transition: transform .25s ease; } 加 .card:hover { transform: translateY(-4px); }，配合 box-shadow 视觉更明显。',
    acceptance: 0,
    totalSubmissions: 0,
  },
];