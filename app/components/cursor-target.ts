export const cursorActionTargets = 'a[href], button, [role="button"], [role="link"], [role="menuitem"], [role="tab"]';
export const nativeControlTargets = 'input, textarea, select, [contenteditable], [disabled], [aria-disabled="true"]';

export function isOverSelectableText(target: Element, x: number, y: number, range: Range) {
  for (const node of target.childNodes) {
    if (node.nodeType !== Node.TEXT_NODE || !node.textContent?.trim()) continue;
    range.selectNodeContents(node);
    for (const rect of range.getClientRects()) {
      if (x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom) {
        return getComputedStyle(target).userSelect !== "none";
      }
    }
  }
  return false;
}
