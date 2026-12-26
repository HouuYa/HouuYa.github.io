// 책 웹판(src/content/book)의 표 칸마다 열 이름을 data-label로 붙이는 rehype 플러그인.
// 좁은 화면에서 표를 옆으로 밀지 않고 "열 이름: 값" 묶음으로 쌓기 위해 쓴다.
// 자동으로 붙는 영문 제목 "Footnotes"도 "각주"로 바꾼다.
// 값이 없는 칸("—"이나 빈칸)에는 is-empty를 붙여 좁은 화면에서 숨긴다.
const text = node => (node.type === 'text' ? node.value : (node.children ?? []).map(text).join(''));
const els = (node, name) => (node.children ?? []).filter(c => c.tagName === name);

function labelTable(table) {
  const head = els(table, 'thead').flatMap(h => els(h, 'tr')).flatMap(r => els(r, 'th')).map(text);
  for (const row of els(table, 'tbody').flatMap(b => els(b, 'tr'))) {
    els(row, 'td').forEach((cell, i) => {
      cell.properties ??= {};
      if (head[i]) cell.properties['data-label'] = head[i];
      if (['', '—'].includes(text(cell).trim())) cell.properties.className = ['is-empty'];
    });
  }
}

function walk(node) {
  if (node.tagName === 'table') labelTable(node);
  else if (node.properties?.id === 'footnote-label') node.children = [{ type: 'text', value: '각주' }];
  else (node.children ?? []).forEach(walk);
}

export default function rehypeBook() {
  return (tree, file) => {
    if ((file.path ?? '').replace(/\\/g, '/').includes('/content/book/')) walk(tree);
  };
}
