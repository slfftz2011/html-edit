import type { CheckResult, JudgeResult, Requirement } from './types';

const IFRAME_TIMEOUT_MS = 5000;
const DEFAULT_INTERACTION_TIMEOUT_MS = 3000;

function waitForLoad(iframe: HTMLIFrameElement, timeoutMs: number): Promise<void> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('页面加载超时')), timeoutMs);
    iframe.addEventListener(
      'load',
      () => {
        clearTimeout(timer);
        setTimeout(resolve, 100);
      },
      { once: true },
    );
  });
}

function runStructure(
  doc: Document,
  req: Extract<Requirement, { type: 'structure' }>,
): CheckResult {
  const els = doc.querySelectorAll(req.selector);
  let passed: boolean;
  let expectText: string;

  if (req.count !== undefined) {
    passed = els.length === req.count;
    expectText = `恰好 ${req.count} 个`;
  } else {
    const min = req.minCount ?? 1;
    passed = els.length >= min;
    expectText = `至少 ${min} 个`;
  }

  return {
    id: req.id,
    description: req.description,
    passed,
    message: passed
      ? undefined
      : `选择器 "${req.selector}" 期望 ${expectText}，实际 ${els.length} 个`,
  };
}

function runStyle(
  doc: Document,
  win: Window,
  req: Extract<Requirement, { type: 'style' }>,
): CheckResult {
  const el = doc.querySelector(req.selector);
  if (!el) {
    return {
      id: req.id,
      description: req.description,
      passed: false,
      message: `未找到元素 "${req.selector}"`,
    };
  }

  const actual = win.getComputedStyle(el).getPropertyValue(req.property).trim();
  const passed =
    typeof req.expected === 'string'
      ? actual === req.expected
      : req.expected.test(actual);

  return {
    id: req.id,
    description: req.description,
    passed,
    message: passed
      ? undefined
      : `${req.property} 期望 ${String(req.expected)}，实际 "${actual}"`,
  };
}

// 读取声明值。transition 等 shorthand 在分开写时 getPropertyValue 返回空，需要拼 longhand
function getDeclaredValue(style: CSSStyleDeclaration, property: string): string {
  const direct = style.getPropertyValue(property).trim();
  if (direct) return direct;

  if (property === 'transition') {
    const prop = style.getPropertyValue('transition-property').trim();
    const dur = style.getPropertyValue('transition-duration').trim();
    const timing = style.getPropertyValue('transition-timing-function').trim();
    const delay = style.getPropertyValue('transition-delay').trim();
    const merged = [prop, dur, timing, delay].filter(Boolean).join(' ');
    return merged;
  }

  if (property === 'animation') {
    const name = style.getPropertyValue('animation-name').trim();
    const dur = style.getPropertyValue('animation-duration').trim();
    const merged = [name, dur].filter(Boolean).join(' ');
    return merged;
  }

  return '';
}

function runCssRule(
  doc: Document,
  req: Extract<Requirement, { type: 'css-rule' }>,
): CheckResult {
  let found = false;
  let detail = '';
  let sawSelector = false;

  for (const sheet of Array.from(doc.styleSheets)) {
    let rules: CSSRuleList;
    try {
      rules = sheet.cssRules;
    } catch {
      continue;
    }

    for (const rule of Array.from(rules)) {
      // 关键修复：不要用 rule instanceof CSSStyleRule，跨 realm 恒为 false
      const anyRule = rule as CSSRule & { selectorText?: string; style?: CSSStyleDeclaration };
      if (typeof anyRule.selectorText !== 'string' || !anyRule.style) continue;
      if (!anyRule.selectorText.includes(req.selectorText)) continue;

      sawSelector = true;
      const value = getDeclaredValue(anyRule.style, req.property);
      if (!value) {
        detail = `找到 "${anyRule.selectorText}"，但未声明 ${req.property}`;
        continue;
      }

      const match =
        typeof req.expected === 'string'
          ? value === req.expected
          : req.expected.test(value);

      if (match) {
        found = true;
        break;
      }
      detail = `找到 "${anyRule.selectorText}"，但 ${req.property} 为 "${value}"`;
    }
    if (found) break;
  }

  return {
    id: req.id,
    description: req.description,
    passed: found,
    message: found
      ? undefined
      : detail ||
        (sawSelector
          ? `选择器 "${req.selectorText}" 存在，但未找到声明 ${req.property} 的规则`
          : `未在样式表中找到包含 "${req.selectorText}" 的规则`),
  };
}

async function runInteraction(
  doc: Document,
  win: Window,
  req: Extract<Requirement, { type: 'interaction' }>,
): Promise<CheckResult> {
  const timeout = req.timeoutMs ?? DEFAULT_INTERACTION_TIMEOUT_MS;
  try {
    const fn = new Function(
      'document',
      'window',
      `return (async () => {\n${req.script}\n})();`,
    );
    const result = await Promise.race([
      Promise.resolve(fn(doc, win)),
      new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error('交互测试超时')), timeout),
      ),
    ]);
    const passed = Boolean(result);
    return {
      id: req.id,
      description: req.description,
      passed,
      message: passed ? undefined : '交互测试未通过',
    };
  } catch (e) {
    return {
      id: req.id,
      description: req.description,
      passed: false,
      message: e instanceof Error ? e.message : '交互测试执行失败',
    };
  }
}

async function checkOne(
  req: Requirement,
  doc: Document,
  win: Window,
): Promise<CheckResult> {
  switch (req.type) {
    case 'structure':
      return runStructure(doc, req);
    case 'style':
      return runStyle(doc, win, req);
    case 'css-rule':
      return runCssRule(doc, req);
    case 'interaction':
      return runInteraction(doc, win, req);
    default:
      return {
        id: 'unknown',
        description: '未知检查类型',
        passed: false,
        message: `未知类型: ${(req as Requirement).type}`,
      };
  }
}

export async function runJudge(
  html: string,
  requirements: Requirement[],
): Promise<JudgeResult> {
  const start = performance.now();
  const iframe = document.createElement('iframe');
  iframe.setAttribute('sandbox', 'allow-scripts allow-same-origin');
  iframe.style.cssText =
    'position:fixed;left:-99999px;top:0;width:1024px;height:768px;border:0;visibility:hidden;';
  iframe.srcdoc = html;
  document.body.appendChild(iframe);

  try {
    await waitForLoad(iframe, IFRAME_TIMEOUT_MS);
    const doc = iframe.contentDocument;
    const win = iframe.contentWindow;

    if (!doc || !win) {
      return {
        passed: false,
        score: 0,
        total: requirements.length,
        passedCount: 0,
        items: [
          {
            id: 'load',
            description: '页面加载',
            passed: false,
            message: '无法访问 iframe 内容',
          },
        ],
        durationMs: Math.round(performance.now() - start),
      };
    }

    const items: CheckResult[] = [];
    for (const req of requirements) {
      items.push(await checkOne(req, doc, win));
    }

    const passedCount = items.filter((i) => i.passed).length;
    const total = items.length;

    return {
      passed: passedCount === total,
      score: total === 0 ? 100 : Math.round((passedCount / total) * 100),
      total,
      passedCount,
      items,
      durationMs: Math.round(performance.now() - start),
    };
  } catch (e) {
    return {
      passed: false,
      score: 0,
      total: requirements.length,
      passedCount: 0,
      items: [
        {
          id: 'load',
          description: '页面加载',
          passed: false,
          message: e instanceof Error ? e.message : '判题执行失败',
        },
      ],
      durationMs: Math.round(performance.now() - start),
    };
  } finally {
    iframe.remove();
  }
}