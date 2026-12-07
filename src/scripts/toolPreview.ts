/**
 * Plays a tool preview (`ToolPreview.astro`): the web port of the app's `ToolPreview.cs`, with its scenes, timings and
 * motion helpers. The stage is laid out at 600 × 280 and scaled to fit; positions are read in those units. A scene plays,
 * then the next one starts; `select` jumps to a scene. It runs only while in view, and with reduced motion each scene
 * shows one still moment instead.
 */

export interface PreviewScene {
  key: string;
}

type Point = { x: number; y: number };
type Rect = { x: number; y: number; width: number; height: number };

const Width = 600;
const Height = 280;
// Each scene's length in seconds, as the app's.
const Lengths: Record<string, number> = { F1: 8, F2: 4.5, F3: 5.4, F4: 7 };
// The moment each scene shows when motion is reduced.
const Stills: Record<string, number> = { F1: 3.9, F2: 2.05, F3: 3.0, F4: 2.6 };
// The pointer arrow's viewBox and the leading point of its tip, in SVG units.
const ArrowBox = { width: 94.85, height: 122.88 };
const ArrowTip = { x: 0.48, y: 0.28 };

const pt = (x: number, y: number): Point => ({ x, y });
const add = (a: Point, b: Point): Point => pt(a.x + b.x, a.y + b.y);
const sub = (a: Point, b: Point): Point => pt(a.x - b.x, a.y - b.y);
const topLeft = (r: Rect) => pt(r.x, r.y);
const bottomRight = (r: Rect) => pt(r.x + r.width, r.y + r.height);
const inflate = (r: Rect, x: number, y = x): Rect => ({ x: r.x - x, y: r.y - y, width: r.width + 2 * x, height: r.height + 2 * y });

// Progress eases into and out of the interval so the pointer can pause at an action.
const step = (t: number, from: number, to: number, eased = true) => {
  const amount = Math.min(1, Math.max(0, (t - from) / (to - from)));
  return eased ? amount * amount * (3 - 2 * amount) : amount;
};

// The bend is the fraction of the travel distance that the path bows to one side at its midpoint.
const glide = (from: Point, to: Point, amount: number, bend: number): Point => {
  const travel = sub(to, from);
  const bow = 4 * bend * amount * (1 - amount);
  return pt(from.x + travel.x * amount - travel.y * bow, from.y + travel.y * amount + travel.x * bow);
};

// The drag leads horizontally and follows through vertically; its moving corner is also the pointer's tip.
const dragFromCorner = (target: Rect, amount: number): Rect => ({
  x: target.x,
  y: target.y,
  width: target.width * amount,
  height: target.height * (amount - 0.52 * amount * (1 - amount))
});

export function startToolPreview(root: HTMLElement, scenes: PreviewScene[], onScene: (index: number) => void) {
  const p = Object.fromEntries(
    [...root.querySelectorAll<HTMLElement>("[data-part]")].map((element) => [element.dataset.part!, element])
  ) as Record<string, HTMLElement>;
  const stage = p.stage;
  const dimPath = p.dim.querySelector("path")!;
  const sceneParts = ["dim", "snapDim", "snap", "region", "handles", "mark", "sizeTag", "pin", "pinTools", "toolbar", "copiedFrame", "copiedTag", "lookupPanel", "manager", "pasteLine"].map((name) => p[name]);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  let scale = 1;
  let index = 0;
  let elapsed = 0;
  let last = 0;
  let inView = false;
  let frame = 0;
  let drawn = -1;

  // A part's box in stage units.
  const box = (element: Element): Rect => {
    const outer = stage.getBoundingClientRect();
    const inner = element.getBoundingClientRect();
    return { x: (inner.left - outer.left) / scale, y: (inner.top - outer.top) / scale, width: inner.width / scale, height: inner.height / scale };
  };
  const size = (element: HTMLElement) => ({ width: element.offsetWidth, height: element.offsetHeight });
  const opacity = (element: HTMLElement, value: number) => (element.style.opacity = String(value));
  const move = (element: HTMLElement, at: Point) => (element.style.transform = `translate(${at.x}px, ${at.y}px)`);
  const place = (element: HTMLElement, at: Rect) => {
    element.style.transform = `translate(${at.x}px, ${at.y}px)`;
    element.style.width = `${Math.max(0, at.width)}px`;
    element.style.height = `${Math.max(0, at.height)}px`;
  };
  // Cards and bars lift into place as their opacity comes up.
  const rise = (element: HTMLElement, at: Point, progress: number, visible: number) => {
    opacity(element, progress * visible);
    move(element, add(at, pt(0, Math.min(element.offsetHeight * 0.25, 6) * (1 - progress))));
  };
  const inset = (at: Point, part: { width: number; height: number }) =>
    pt(Math.min(Math.max(at.x, 4), Math.max(4, Width - part.width - 4)), Math.min(Math.max(at.y, 4), Math.max(4, Height - part.height - 4)));
  const center = (element: HTMLElement) => {
    const r = box(element);
    return pt(r.x + r.width / 2, r.y + r.height / 2);
  };
  const rest = pt(Width * 0.82, Height * 0.86);

  const fit = () => {
    scale = root.clientWidth / Width;
    stage.style.transform = `scale(${scale})`;
  };

  const showDim = (hole: Rect, value: number) => {
    opacity(p.dim, value);
    if (value > 0) dimPath.setAttribute("d", `M0 0H${Width}V${Height}H0Z M${hole.x} ${hole.y}h${hole.width}v${hole.height}h${-hole.width}Z`);
  };
  const showRegion = (region: Rect, value: number) => {
    opacity(p.region, value);
    opacity(p.sizeTag, value);
    if (value <= 0) return;
    place(p.region, region);
    p.sizeText.textContent = `${Math.round(region.width * 2)} × ${Math.round(region.height * 2)}`;
    move(p.sizeTag, pt(region.x, Math.max(0, region.y - p.sizeTag.offsetHeight - 3)));
  };
  const showHandles = (region: Rect, value: number) => {
    opacity(p.handles, value);
    if (value <= 0) return;
    const corners = [topLeft(region), pt(region.x + region.width, region.y), pt(region.x, region.y + region.height), bottomRight(region)];
    [...p.handles.children].forEach((dot, i) => move(dot as HTMLElement, sub(corners[i], pt(2.5, 2.5))));
  };
  // The ring stays where the press began as the pointer moves away.
  const showPress = (t: number, presses: [number, Point][]) => {
    for (const [start, at] of presses) {
      if (t >= start && t < start + 0.28) {
        const spread = step(t, start, start + 0.28);
        p.pressRing.style.transform = `translate(${at.x - 9}px, ${at.y - 9}px) scale(${0.38 + 0.76 * spread})`;
        opacity(p.pressRing, 0.7 * (1 - spread));
        return;
      }
    }
    opacity(p.pressRing, 0);
  };

  interface Stage { window: Rect; line: Rect; word: Rect; shown: number }

  // F1: the pointer sweeps over the snapped window and drags a region around the sentence. It marks the word, pins the
  // capture and drags the picture aside, where the pin's tools appear.
  const screenshot = (t: number, s: Stage): [Point, number] => {
    const key = 0.17, dragStart = 1.38, dragEnd = 2.18, rectangleClick = 2.96, markStart = 3.54, markEnd = 4.17, pinClick = 4.8, grab = 5.55, drop = 6.46;
    const line = s.line;
    const pinned = step(t, pinClick, pinClick + 0.19);
    const dim = step(t, key, 0.49) * (1 - pinned) * s.shown;
    const region = dragFromCorner(line, step(t, dragStart, dragEnd));
    let pointer = t < dragStart ? glide(rest, topLeft(line), step(t, 0.3, 1.25), 0.16) : bottomRight(region);
    const snapped = step(t, 0.47, 0.72) * (1 - step(t, 1.07, dragStart));
    opacity(p.snap, snapped * s.shown);
    opacity(p.snapDim, snapped > 0 ? (1 - snapped) * dim : 0);
    if (snapped > 0) {
      place(p.snap, s.window);
      place(p.snapDim, s.window);
    }
    showDim(snapped > 0 ? s.window : region, dim);
    showRegion(region, step(t, dragStart, dragStart + 0.12) * dim);
    showHandles(region, step(t, dragEnd - 0.05, dragEnd + 0.14) * dim);

    // The bar starts to rise as the region settles, and fades when the pointer clicks Pin.
    const bar = size(p.toolbar);
    const barAt = inset(pt(line.x + line.width - bar.width, line.y + line.height + 4), bar);
    rise(p.toolbar, barAt, step(t, dragEnd - 0.04, 2.47), (1 - pinned) * s.shown);
    const toolCenter = (tool: HTMLElement) => add(barAt, pt(tool.offsetLeft + tool.offsetWidth / 2, tool.offsetTop + tool.offsetHeight / 2));
    const rectangleTool = toolCenter(p.rectangleTool.parentElement as HTMLElement);
    const pinTool = toolCenter(p.pinTool);
    pointer = glide(pointer, rectangleTool, step(t, 2.27, 2.84), 0.19);
    opacity(p.rectangleChosen, step(t, rectangleClick, rectangleClick + 0.12));
    const word = inflate(s.word, 3, 1);
    const mark = dragFromCorner(word, step(t, markStart, markEnd));
    pointer = t < markStart ? glide(pointer, topLeft(word), step(t, 3.08, 3.42), 0.17) : bottomRight(mark);
    opacity(p.mark, step(t, markStart, markStart + 0.1) * (1 - pinned) * s.shown);
    place(p.mark, mark);

    pointer = glide(pointer, pinTool, step(t, 4.24, 4.68), -0.15);
    const grip = pt(line.width * 0.68, line.height * 0.55);
    const tools = size(p.pinTools);
    const destination = inset(pt(line.x + Width * 0.43, Height * 0.64), { width: line.width, height: line.height + 6 + tools.height });
    const grabAt = add(topLeft(line), grip);
    const dragTip = glide(grabAt, add(destination, grip), step(t, grab, drop), -0.11);
    const pinAt = sub(dragTip, grip);
    opacity(p.pin, pinned * s.shown);
    if (pinned > 0) {
      place(p.pin, { ...pinAt, width: line.width, height: line.height });
      place(p.pinMark, { x: word.x - line.x, y: word.y - line.y, width: word.width, height: word.height });
    }
    rise(p.pinTools, pt(pinAt.x + line.width - tools.width, pinAt.y + line.height + 6), step(t, drop, drop + 0.25), s.shown);
    pointer = t < grab ? glide(pointer, grabAt, step(t, 4.97, 5.43), -0.18) : dragTip;
    showPress(t, [[dragStart, topLeft(line)], [rectangleClick, rectangleTool], [markStart, topLeft(word)], [pinClick, pinTool], [grab, grabAt]]);
    return [pointer, key];
  };

  // F2: the drag releases into a brief confirmation on the region and a tag beside the pointer.
  const screenText = (t: number, s: Stage): [Point, number] => {
    const key = 0.17, dragStart = 1.05, release = 1.88;
    const line = s.line;
    const dim = step(t, key, 0.47) * (1 - step(t, release, release + 0.24));
    const region = dragFromCorner(line, step(t, dragStart, release));
    const pointer = t < dragStart ? glide(rest, topLeft(line), step(t, 0.25, 0.93), 0.13) : bottomRight(region);
    showDim(region, dim * s.shown);
    showRegion(region, step(t, dragStart, dragStart + 0.12) * dim);
    opacity(p.copiedFrame, step(t, release, release + 0.13) * (1 - step(t, 2.42, 2.8)));
    place(p.copiedFrame, line);
    const tagAt = inset(add(bottomRight(line), pt(18, 4)), size(p.copiedTag));
    rise(p.copiedTag, tagAt, step(t, release + 0.06, release + 0.33), s.shown);
    showPress(t, [[dragStart, topLeft(line)]]);
    return [pointer, key];
  };

  // F3: the selection grows under the pointer. The lookup rises, the pointer pauses over the meaning, then pins the panel.
  const selection = (t: number, s: Stage): [Point, number] => {
    const dragStart = 1.02, dragEnd = 1.62, key = 1.78, pinClick = 3.55;
    const word = s.word;
    const selectionStart = pt(word.x, word.y + word.height * 0.84);
    const selectionEnd = add(selectionStart, pt(word.width, 0));
    const selected = step(t, dragStart, dragEnd);
    let pointer = t < dragStart ? glide(rest, selectionStart, step(t, 0.12, 0.9), 0.13) : glide(selectionStart, selectionEnd, selected, -0.04);
    p.highlight.style.transform = `scaleX(${selected})`;
    opacity(p.highlight, s.shown);
    const panel = size(p.lookupPanel);
    const panelAt = inset(add(bottomRight(word), pt(-12, 6)), panel);
    rise(p.lookupPanel, panelAt, step(t, key + 0.06, 2.14), s.shown);
    const inPanel = (element: HTMLElement) => {
      let x = element.offsetWidth / 2, y = element.offsetHeight / 2;
      for (let at: HTMLElement | null = element; at && at !== p.lookupPanel; at = at.offsetParent as HTMLElement | null) {
        x += at.offsetLeft;
        y += at.offsetTop;
      }
      return add(panelAt, pt(x, y));
    };
    pointer = glide(pointer, inPanel(p.panelMeaning), step(t, 2.07, 2.72), 0.19);
    const pinAt = inPanel(p.panelPin);
    pointer = glide(pointer, pinAt, step(t, 2.94, 3.43), 0.16);
    const pinnedNow = step(t, pinClick, pinClick + 0.13);
    opacity(p.panelPinned, pinnedNow);
    opacity(p.panelPin, 1 - pinnedNow);
    pointer = glide(pointer, rest, step(t, 3.78, 4.44), -0.11);
    showPress(t, [[dragStart, selectionStart], [pinClick, pinAt]]);
    return [pointer, key];
  };

  // F4: the search keeps the matching rows as the word glides up. The pointer moves over the results and clicks the
  // word, which is pasted at the app's caret as the manager closes.
  const clipboard = (t: number, s: Stage): [Point, number] => {
    const key = 0.66, firstLetter = 1.42, letterGap = 0.25, choose = 3.42;
    const anchor = pt(Width * 0.55, Height * 0.2);
    let pointer = glide(rest, anchor, step(t, 0.1, 0.55), -0.14);
    const card = size(p.manager);
    const cardAt = inset(sub(anchor, pt(12, 8)), card);
    const closing = step(t, choose, choose + 0.28);
    rise(p.manager, cardAt, step(t, key, 0.97), 1 - closing);
    pointer = glide(pointer, add(cardAt, pt(card.width * 0.85, card.height * 0.29)), step(t, 0.83, 1.36), -0.12);
    const word = p.word.textContent ?? "";
    const letters = Math.min(Math.max(0, 1 + Math.floor((t - firstLetter) / letterGap)), Math.min(3, [...word].length));
    p.searchText.textContent = [...word].slice(0, letters).join("");
    p.searchHint.style.display = letters === 0 ? "" : "none";
    opacity(p.searchCaret, t > 1.04 && t < 2.9 && (t * 2) % 1 < 0.6 ? 1 : 0);

    // Three entries show; the word waits below them until the search lifts it.
    const row = p.sentenceRow.offsetHeight + 4;
    const filtered = step(t, firstLetter + letterGap, 2.08);
    const lift = step(t, 1.86, 2.49);
    const rows: [HTMLElement, number, number][] = [
      [p.sentenceRow, 0, 1],
      [p.pictureRow, row, 1 - filtered],
      [p.fileRow, 2 * row, 1 - filtered],
      [p.wordRow, (3 - 2 * lift) * row, 1]
    ];
    for (const [entry, y, value] of rows) {
      entry.style.transform = `translateY(${y}px)`;
      opacity(entry, value);
    }
    const rowsAt = add(cardAt, pt(p.rows.offsetLeft, p.rows.offsetTop));
    const chosen = add(rowsAt, pt(p.rows.offsetWidth * 0.25, row * 1.5));
    pointer = glide(pointer, chosen, step(t, 2.37, 3.3), -0.14);
    const hoverY = pointer.y - rowsAt.y;
    p.rowHover.style.transform = `translateY(${Math.min(Math.max(hoverY - p.sentenceRow.offsetHeight / 2, 0), row)}px)`;
    opacity(p.rowHover, step(t, 2.37, 2.58) * step(hoverY, 0, row / 2));
    opacity(p.pasteLine, step(t, choose + 0.06, choose + 0.27) * s.shown);
    opacity(p.pasteCaret, (t * 2) % 1 < 0.6 ? 1 : 0);
    showPress(t, [[choose, chosen]]);
    return [pointer, key];
  };

  const scenesByKey: Record<string, (t: number, s: Stage) => [Point, number]> = { F1: screenshot, F2: screenText, F3: selection, F4: clipboard };

  // One moment of the current scene, t seconds into it.
  const draw = (t: number) => {
    const scene = scenes[index];
    const length = Lengths[scene.key];
    if (drawn !== index) {
      for (const element of sceneParts) opacity(element, 0);
      p.highlight.style.transform = "scaleX(0)";
      drawn = index;
    }
    const s: Stage = {
      window: box(p.window),
      line: inflate(box(p.line), 4),
      word: box(p.word),
      shown: 1 - step(t, length - 0.75, length - 0.2)
    };
    let [pointer, press] = scenesByKey[scene.key](t, s);
    // The pointer goes back to rest over the scene's end, so the next scene starts from there.
    pointer = glide(pointer, rest, step(t, length - 0.75, length), 0.09);
    const iconSize = p.pointer.offsetHeight;
    const arrowScale = iconSize / ArrowBox.height;
    const tip = pt((iconSize - ArrowBox.width * arrowScale) / 2 + ArrowTip.x * arrowScale, ArrowTip.y * arrowScale);
    move(p.pointer, sub(pointer, tip));
    // The key's cap shows as the scene's key is pressed: a little smaller, then back.
    p.keyText.textContent = scene.key;
    opacity(p.keyCap, step(t, press, press + 0.1) * s.shown);
    p.keyCap.style.transform = `scale(${1 - 0.12 * Math.sin(Math.PI * step(t, press, press + 0.25, false))})`;
  };

  const tick = (now: number) => {
    frame = 0;
    if (!inView) return;
    elapsed += Math.min(0.1, (now - last) / 1000);
    last = now;
    const length = Lengths[scenes[index].key];
    if (elapsed >= length) {
      elapsed -= length;
      index = (index + 1) % scenes.length;
      onScene(index);
    }
    draw(elapsed);
    frame = requestAnimationFrame(tick);
  };

  const play = () => {
    if (reduced) {
      draw(Stills[scenes[index].key]);
      return;
    }
    if (inView && !frame) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  };

  fit();
  new ResizeObserver(() => {
    fit();
    if (reduced) draw(Stills[scenes[index].key]);
  }).observe(root);
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    play();
  }).observe(root);
  onScene(index);
  document.fonts.ready.then(play);

  return {
    /** Starts the scene at `next` from its beginning. */
    select(next: number) {
      index = next;
      elapsed = 0;
      drawn = -1;
      onScene(index);
      play();
      if (reduced || !inView) draw(reduced ? Stills[scenes[index].key] : 0);
    }
  };
}
