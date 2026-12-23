// Coordinate helpers for a landscape stage mounted in a portrait viewport.

export function isStageRotated(root = typeof document !== 'undefined' ? document.documentElement : undefined) {
  return Boolean(root?.hasAttribute?.('data-landscape'));
}

export function stageRoot(doc = typeof document !== 'undefined' ? document : undefined) {
  return doc?.getElementById?.('stage') ?? doc?.body;
}

export function toStagePoint(clientX, clientY, rotated, viewportWidth) {
  if (rotated) return { x: clientY, y: viewportWidth - clientX };
  return { x: clientX, y: clientY };
}

export function toStageRect(rect, rotated, viewportWidth) {
  if (rotated) {
    return {
      left: rect.top,
      top: viewportWidth - (rect.right ?? (rect.left + rect.width)),
      width: rect.height,
      height: rect.width,
    };
  }
  return { left: rect.left, top: rect.top, width: rect.width, height: rect.height };
}
