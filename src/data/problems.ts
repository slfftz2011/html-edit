import type { Problem } from '../api/types';

export const MOCK_PROBLEMS: Problem[] = [
  {
    id: 'P1001',
    title: 'A+B Problem',
    difficulty: 'beginner',
    tags: ['入门', '数学'],
    description: '输入两个整数 a 和 b，输出它们的和。\n\n这是一道经典的入门题，用于验证评测系统是否正常工作。',
    inputFormat: '一行两个整数 a 和 b，以空格分隔。',
    outputFormat: '一行一个整数，表示 a + b 的结果。',
    samples: [
      { input: '1 2', output: '3', explanation: '1 + 2 = 3' },
      { input: '-5 8', output: '3' },
    ],
    hint: '数据范围：|a|, |b| ≤ 10^9。请使用 64 位整数（C++ 中为 long long）。',
    timeLimitMs: 1000,
    memoryLimitMb: 128,
    acceptance: 0.85,
    totalSubmissions: 12345,
    templates: {
      cpp: `#include <iostream>
using namespace std;

int main() {
    long long a, b;
    cin >> a >> b;
    cout << a + b << endl;
    return 0;
}
`,
      python: `a, b = map(int, input().split())
print(a + b)
`,
      javascript: `const data = require('fs').readFileSync(0, 'utf8').trim().split(/\\s+/);
const [a, b] = data.map(BigInt);
console.log((a + b).toString());
`,
    },
  },
  {
    id: 'P1002',
    title: '斐波那契数列',
    difficulty: 'easy',
    tags: ['递推', '动态规划'],
    description: '斐波那契数列定义为：F(1) = 1, F(2) = 1, F(n) = F(n-1) + F(n-2) (n ≥ 3)。\n\n给定 n，求 F(n) 的值。',
    inputFormat: '一行一个整数 n（1 ≤ n ≤ 90）。',
    outputFormat: '一行一个整数，表示 F(n)。',
    samples: [
      { input: '10', output: '55', explanation: 'F(10) = 55' },
      { input: '1', output: '1' },
    ],
    hint: 'n 最大为 90，结果会超出 32 位整数范围，C++ 请使用 long long。',
    timeLimitMs: 1000,
    memoryLimitMb: 128,
    acceptance: 0.62,
    totalSubmissions: 8765,
    templates: {
      cpp: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    // TODO: 计算 F(n)
    return 0;
}
`,
      python: `n = int(input())
# TODO: 计算 F(n)
`,
    },
  },
  {
    id: 'P1003',
    title: '最大子段和',
    difficulty: 'medium',
    tags: ['动态规划', '贪心'],
    description: '给定一个长度为 n 的整数序列 a_1, a_2, ..., a_n，求其连续子段的最大和。\n\n若所有数均为负数，答案取 0。',
    inputFormat: '第一行一个整数 n（1 ≤ n ≤ 100000）。\n第二行 n 个整数。',
    outputFormat: '一行一个整数，表示最大子段和。',
    samples: [
      { input: '5\n1 -2 3 4 -1', output: '7', explanation: '子段 [3, 4] 的和最大，为 7。' },
    ],
    hint: '经典 Kadane 算法，时间复杂度 O(n)。',
    timeLimitMs: 1000,
    memoryLimitMb: 128,
    acceptance: 0.41,
    totalSubmissions: 5432,
    templates: {
      cpp: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    // TODO: Kadane 算法
    return 0;
}
`,
    },
  },
];