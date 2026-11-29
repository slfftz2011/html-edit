import type { ExampleItem } from '../types';

export const INITIAL_CODE = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <title>Hello HTML</title>
  <style>
    body { font-family: system-ui, sans-serif; padding: 48px; background: #f7f8fa; color: #1f2937; }
    h1 { color: #2563eb; margin: 0 0 12px; }
    p { color: #6b7280; line-height: 1.7; }
    code { background: #e5e7eb; padding: 2px 6px; border-radius: 4px; font-size: 13px; }
  </style>
</head>
<body>
  <h1>Hello HTML</h1>
  <p>在左侧编辑代码，点击 <code>运行</code> 或按 <code>Ctrl / Cmd + Enter</code> 预览。</p>
  <p>顶部可切换到「示例」查看完整 demo，或切换主题。</p>
</body>
</html>`;

export const EXAMPLES: ExampleItem[] = [
  {
    id: 'landing',
    title: '个人主页',
    desc: '导航栏 + Hero + 特性卡片 + 页脚的完整落地页，含响应式网格。',
    code: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<style>
  * { box-sizing: border-box; }
  body { margin: 0; font-family: system-ui, sans-serif; color: #1f2937; }
  nav { display: flex; justify-content: space-between; align-items: center; padding: 16px 32px; border-bottom: 1px solid #e5e7eb; }
  nav strong { color: #2563eb; font-size: 17px; }
  nav ul { display: flex; gap: 22px; list-style: none; margin: 0; padding: 0; }
  nav a { color: #6b7280; text-decoration: none; font-size: 14px; transition: color .2s; }
  nav a:hover { color: #2563eb; }
  .hero { padding: 88px 32px; text-align: center; background: linear-gradient(135deg, #eff6ff, #f5f3ff); }
  .hero h1 { font-size: 42px; margin: 0 0 14px; letter-spacing: -0.02em; }
  .hero p { color: #6b7280; font-size: 17px; margin: 0 0 30px; }
  .hero button { padding: 13px 30px; border: none; border-radius: 9px; background: #2563eb; color: #fff; font-size: 15px; cursor: pointer; transition: background .2s, transform .15s; }
  .hero button:hover { background: #1d4ed8; transform: translateY(-1px); }
  .features { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 20px; padding: 56px 32px; max-width: 1000px; margin: 0 auto; }
  .card { padding: 26px; border: 1px solid #e5e7eb; border-radius: 14px; background: #fff; transition: transform .25s, box-shadow .25s; }
  .card:hover { transform: translateY(-3px); box-shadow: 0 12px 28px rgba(15,23,42,.08); }
  .card .icon { font-size: 30px; }
  .card h3 { margin: 14px 0 8px; font-size: 17px; }
  .card p { margin: 0; color: #6b7280; font-size: 14px; line-height: 1.65; }
  footer { padding: 26px 32px; text-align: center; color: #9ca3af; font-size: 13px; border-top: 1px solid #e5e7eb; }
</style>
</head>
<body>
  <nav>
    <strong>MyBrand</strong>
    <ul><li><a href="#">首页</a></li><li><a href="#">产品</a></li><li><a href="#">关于</a></li><li><a href="#">联系</a></li></ul>
  </nav>
  <section class="hero">
    <h1>构建更好的 Web 体验</h1>
    <p>简洁、快速、可访问的现代前端方案。</p>
    <button>开始使用</button>
  </section>
  <section class="features">
    <div class="card"><div class="icon">⚡</div><h3>极速性能</h3><p>按需加载与懒初始化，让首屏更快呈现。</p></div>
    <div class="card"><div class="icon">🎨</div><h3>灵活主题</h3><p>基于 CSS 变量，切换配色只需几行代码。</p></div>
    <div class="card"><div class="icon">📱</div><h3>响应式</h3><p>从手机到桌面，始终维持优雅布局。</p></div>
  </section>
  <footer>© 2026 MyBrand. All rights reserved.</footer>
</body>
</html>`,
  },
  {
    id: 'animation',
    title: 'CSS 动画卡片',
    desc: '渐变背景、hover 上浮缩放、径向高光与呼吸灯关键帧动画。',
    code: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<style>
  * { box-sizing: border-box; }
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #0f172a; font-family: system-ui, sans-serif; }
  .grid { display: flex; gap: 24px; flex-wrap: wrap; justify-content: center; padding: 32px; }
  .card { width: 200px; height: 260px; border-radius: 16px; position: relative; overflow: hidden; background: linear-gradient(135deg, #6366f1, #a855f7); color: #fff; padding: 24px; display: flex; flex-direction: column; justify-content: flex-end; cursor: pointer; transition: transform .35s cubic-bezier(.4,0,.2,1), box-shadow .35s; }
  .card:nth-child(2) { background: linear-gradient(135deg, #06b6d4, #3b82f6); }
  .card:nth-child(3) { background: linear-gradient(135deg, #f59e0b, #ef4444); }
  .card:hover { transform: translateY(-10px) scale(1.03); box-shadow: 0 22px 44px rgba(0,0,0,.45); }
  .card::before { content: ''; position: absolute; inset: 0; background: radial-gradient(circle at 30% 20%, rgba(255,255,255,.35), transparent 55%); opacity: 0; transition: opacity .35s; }
  .card:hover::before { opacity: 1; }
  .card h2 { margin: 0 0 6px; font-size: 20px; position: relative; }
  .card p { margin: 0; font-size: 13px; opacity: .85; position: relative; }
  .pulse { width: 10px; height: 10px; border-radius: 50%; background: #22c55e; position: absolute; top: 20px; right: 20px; animation: pulse 1.6s infinite; }
  @keyframes pulse { 0%,100% { box-shadow: 0 0 0 0 rgba(34,197,94,.6); } 50% { box-shadow: 0 0 0 10px rgba(34,197,94,0); } }
</style>
</head>
<body>
  <div class="grid">
    <div class="card"><div class="pulse"></div><h2>Hover 动效</h2><p>上浮、缩放与阴影过渡</p></div>
    <div class="card"><h2>渐变背景</h2><p>linear-gradient 营造层次</p></div>
    <div class="card"><h2>关键帧</h2><p>@keyframes 实现呼吸灯</p></div>
  </div>
</body>
</html>`,
  },
  {
    id: 'todo',
    title: '交互待办清单',
    desc: '表单提交、增删改、复选框切换，数据持久化到 localStorage。',
    code: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<style>
  * { box-sizing: border-box; }
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #f1f5f9; font-family: system-ui, sans-serif; padding: 24px; }
  .app { width: 100%; max-width: 440px; background: #fff; border-radius: 16px; box-shadow: 0 12px 32px rgba(15,23,42,.12); overflow: hidden; }
  header { padding: 24px; background: linear-gradient(135deg, #2563eb, #7c3aed); color: #fff; }
  header h1 { margin: 0 0 4px; font-size: 20px; }
  header p { margin: 0; font-size: 13px; opacity: .85; }
  form { display: flex; gap: 8px; padding: 16px; border-bottom: 1px solid #e5e7eb; }
  input { flex: 1; padding: 10px 14px; border: 1px solid #e5e7eb; border-radius: 8px; font: inherit; outline: none; transition: border-color .2s, box-shadow .2s; }
  input:focus { border-color: #2563eb; box-shadow: 0 0 0 3px #dbeafe; }
  form button { padding: 10px 18px; border: none; border-radius: 8px; background: #2563eb; color: #fff; font: inherit; cursor: pointer; transition: background .2s; }
  form button:hover { background: #1d4ed8; }
  ul { list-style: none; margin: 0; padding: 8px 16px 16px; }
  li { display: flex; align-items: center; gap: 10px; padding: 12px 8px; border-bottom: 1px solid #f1f5f9; }
  li:last-child { border-bottom: none; }
  li.done span { text-decoration: line-through; color: #9ca3af; }
  li input[type=checkbox] { width: 18px; height: 18px; accent-color: #2563eb; cursor: pointer; }
  li span { flex: 1; font-size: 15px; }
  li .del { background: none; border: none; color: #ef4444; padding: 4px 8px; border-radius: 6px; cursor: pointer; transition: background .2s; }
  li .del:hover { background: #fef2f2; }
  .empty { padding: 24px; text-align: center; color: #9ca3af; font-size: 14px; }
</style>
</head>
<body>
  <div class="app">
    <header><h1>待办清单</h1><p>点击复选框完成，数据保存在浏览器中</p></header>
    <form id="f"><input id="i" placeholder="添加一项任务..." autocomplete="off" /><button>添加</button></form>
    <ul id="list"></ul>
  </div>
  <script>
    const KEY = 'todo-demo';
    const list = document.getElementById('list');
    const input = document.getElementById('i');
    const form = document.getElementById('f');
    let todos = JSON.parse(localStorage.getItem(KEY) || '[]');
    const save = () => localStorage.setItem(KEY, JSON.stringify(todos));
    function render() {
      list.innerHTML = '';
      if (!todos.length) { list.innerHTML = '<li class="empty">暂无任务，添加一条吧</li>'; return; }
      todos.forEach((t, idx) => {
        const li = document.createElement('li');
        if (t.done) li.classList.add('done');
        const cb = document.createElement('input');
        cb.type = 'checkbox'; cb.checked = t.done;
        cb.addEventListener('change', () => { todos[idx].done = cb.checked; save(); render(); });
        const span = document.createElement('span');
        span.textContent = t.text;
        const del = document.createElement('button');
        del.className = 'del'; del.textContent = '✕';
        del.addEventListener('click', () => { todos.splice(idx, 1); save(); render(); });
        li.append(cb, span, del);
        list.appendChild(li);
      });
    }
    form.addEventListener('submit', e => {
      e.preventDefault();
      const text = input.value.trim();
      if (!text) return;
      todos.push({ text, done: false });
      input.value = ''; save(); render();
    });
    render();
  </script>
</body>
</html>`,
  },
  {
    id: 'gallery',
    title: '响应式画廊',
    desc: 'Grid auto-fill 自适应列数，悬停上浮与标签滑入动效。',
    code: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<style>
  * { box-sizing: border-box; }
  body { margin: 0; padding: 32px; background: #0b1120; font-family: system-ui, sans-serif; color: #e2e8f0; }
  h1 { text-align: center; font-size: 24px; margin: 0 0 8px; }
  p.sub { text-align: center; color: #94a3b8; font-size: 14px; margin: 0 0 32px; }
  .gallery { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 14px; max-width: 1000px; margin: 0 auto; }
  .tile { position: relative; aspect-ratio: 1; border-radius: 12px; overflow: hidden; cursor: pointer; transition: transform .3s, box-shadow .3s; }
  .tile:hover { transform: translateY(-4px) scale(1.02); box-shadow: 0 14px 30px rgba(0,0,0,.55); }
  .tile::after { content: attr(data-label); position: absolute; inset: auto 0 0 0; padding: 10px 12px; font-size: 13px; color: #fff; background: linear-gradient(transparent, rgba(0,0,0,.65)); transform: translateY(100%); transition: transform .3s; }
  .tile:hover::after { transform: translateY(0); }
  .g1 { background: linear-gradient(135deg, #f97316, #ec4899); }
  .g2 { background: linear-gradient(135deg, #06b6d4, #3b82f6); }
  .g3 { background: linear-gradient(135deg, #22c55e, #84cc16); }
  .g4 { background: linear-gradient(135deg, #a855f7, #6366f1); }
  .g5 { background: linear-gradient(135deg, #eab308, #f97316); }
  .g6 { background: linear-gradient(135deg, #ef4444, #b91c1c); }
</style>
</head>
<body>
  <h1>响应式画廊</h1>
  <p class="sub">Grid 自动填充，悬停查看标签</p>
  <div class="gallery">
    <div class="tile g1" data-label="日落"></div><div class="tile g2" data-label="海洋"></div><div class="tile g3" data-label="森林"></div>
    <div class="tile g4" data-label="暮光"></div><div class="tile g5" data-label="沙漠"></div><div class="tile g6" data-label="火山"></div>
  </div>
</body>
</html>`,
  },
  {
    id: 'login',
    title: '玻璃拟态登录',
    desc: 'backdrop-filter 毛玻璃、渐变背景、输入聚焦光晕与悬浮按钮。',
    code: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<style>
  * { box-sizing: border-box; }
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; font-family: system-ui, sans-serif; background: radial-gradient(circle at 20% 20%, #4338ca, #1e1b4b 70%); padding: 24px; }
  .card { width: 100%; max-width: 380px; padding: 32px; border-radius: 20px; background: rgba(255,255,255,.12); backdrop-filter: blur(16px); border: 1px solid rgba(255,255,255,.2); box-shadow: 0 24px 60px rgba(0,0,0,.4); color: #f8fafc; }
  h1 { margin: 0 0 6px; font-size: 22px; }
  .sub { margin: 0 0 24px; font-size: 13px; color: #c7d2fe; }
  label { display: block; font-size: 13px; margin-bottom: 6px; color: #e0e7ff; }
  .field { margin-bottom: 16px; }
  input[type=email], input[type=password] { width: 100%; padding: 11px 14px; border-radius: 10px; border: 1px solid rgba(255,255,255,.25); background: rgba(255,255,255,.08); color: #fff; font: inherit; outline: none; transition: border-color .2s, box-shadow .2s; }
  input::placeholder { color: rgba(255,255,255,.45); }
  input:focus { border-color: #818cf8; box-shadow: 0 0 0 3px rgba(129,140,248,.35); }
  button { width: 100%; padding: 12px; border: none; border-radius: 10px; background: linear-gradient(135deg, #6366f1, #8b5cf6); color: #fff; font: inherit; font-weight: 600; cursor: pointer; transition: transform .15s, box-shadow .2s; }
  button:hover { transform: translateY(-1px); box-shadow: 0 8px 20px rgba(99,102,241,.5); }
  .row { display: flex; justify-content: space-between; align-items: center; font-size: 12px; color: #c7d2fe; margin-bottom: 20px; }
  .row label { display: inline-flex; align-items: center; gap: 6px; margin: 0; }
  .row a { color: #a5b4fc; text-decoration: none; }
  .row a:hover { text-decoration: underline; }
</style>
</head>
<body>
  <form class="card" onsubmit="event.preventDefault(); alert('登录演示：' + this.email.value)">
    <h1>欢迎回来</h1>
    <p class="sub">登录以继续使用你的账户</p>
    <div class="field"><label>邮箱</label><input name="email" type="email" placeholder="you@example.com" required /></div>
    <div class="field"><label>密码</label><input type="password" placeholder="••••••••" required /></div>
    <div class="row"><label><input type="checkbox" /> 记住我</label><a href="#">忘记密码？</a></div>
    <button>登录</button>
  </form>
</body>
</html>`,
  },
  {
    id: 'canvas',
    title: 'Canvas 粒子',
    desc: 'requestAnimationFrame 动画循环、鼠标引力与边界反弹。',
    code: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<style>
  * { box-sizing: border-box; }
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #020617; font-family: system-ui, sans-serif; color: #e2e8f0; }
  .wrap { text-align: center; }
  h1 { font-size: 20px; margin: 0 0 12px; }
  canvas { border-radius: 16px; background: #0f172a; box-shadow: 0 20px 50px rgba(0,0,0,.6); display: block; }
  p { color: #94a3b8; font-size: 13px; margin: 12px 0 0; }
</style>
</head>
<body>
  <div class="wrap">
    <h1>Canvas 粒子动画</h1>
    <canvas id="c" width="480" height="320"></canvas>
    <p>移动鼠标查看粒子跟随效果</p>
  </div>
  <script>
    const c = document.getElementById('c');
    const ctx = c.getContext('2d');
    const W = c.width, H = c.height;
    const mouse = { x: W/2, y: H/2 };
    c.addEventListener('mousemove', e => {
      const r = c.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    });
    const particles = Array.from({ length: 80 }, () => ({
      x: Math.random()*W, y: Math.random()*H,
      vx: (Math.random()-.5)*.6, vy: (Math.random()-.5)*.6,
      r: Math.random()*2+1,
    }));
    function frame() {
      ctx.fillStyle = 'rgba(15,23,42,.35)';
      ctx.fillRect(0, 0, W, H);
      particles.forEach(p => {
        const dx = mouse.x - p.x, dy = mouse.y - p.y;
        const d = Math.hypot(dx, dy);
        if (d < 120) { p.vx += dx/d*.04; p.vy += dy/d*.04; }
        p.vx *= .98; p.vy *= .98;
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = '#818cf8';
        ctx.fill();
      });
      requestAnimationFrame(frame);
    }
    frame();
  </script>
</body>
</html>`,
  },
];