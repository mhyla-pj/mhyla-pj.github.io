/* Kontrole plików i logiki synchronizacji; nie zastępują testów przeglądarki. */
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import vm from 'node:vm';
import { createHash } from 'node:crypto';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = file => readFile(path.join(root, file), 'utf8');
const html = await read('index.html');
const script = await read('src/main.js');
const css = await read('src/theme.css');
const arianeCss = await read('src/ariane.css');
const marsCss = await read('src/mars.css');
const knightCss = await read('src/knight.css');
const equifaxCss = await read('src/equifax.css');
const maerskCss = await read('src/maersk.css');
const sections = Array.from(html.matchAll(/<section\b[^>]*id="([^"]+)"[^>]*>([\s\S]*?)<\/section>/g));
assert.equal(sections.length, 36);
assert.equal(new Set(sections.map(section => section[1])).size, 36);
assert(!/<aside\b|<button\b|<a\b|<dialog\b|<iframe\b/.test(html));
assert(!/\bfetch\s*\(|XMLHttpRequest|setTimeout/.test(script));
assert.equal((html.match(/class="application-window"/g) || []).length, 2);
assert.equal((html.match(/class="loading-indicator"/g) || []).length, 2);
assert(html.includes('Michał Hyla · PJATK Gdańsk'));
const expectedCaptions = ['Wczoraj.', 'Na moich danych.', 'Dla jednego użytkownika.', 'Na poprzedniej rakiecie.'];
for (const caption of expectedCaptions) assert.equal(html.split(caption).length - 1, 1);

const fragmentCounts = sections.map(section => Array.from(section[2].matchAll(/class="fragment[^\"]*" data-fragment-index="(\d+)"/g)).map(match => Number(match[1])));
assert.equal(JSON.stringify(fragmentCounts), JSON.stringify([[0], [0, 1], [0, 1, 2, 3, 4], [0, 1], [0, 1, 2], [0, 1, 2, 3], [0, 1, 2, 3], [0, 1, 2, 3, 4], [0, 1, 2], [0, 1, 2, 3, 4, 5, 6], [0, 1, 2], [0, 1, 2], [0, 1, 2, 3, 4], [0, 1, 2, 3], [0, 1], [0, 1], [0, 1, 2], [0, 1, 2, 3], [0, 1, 2, 3, 4], [0, 1, 2, 3, 4, 5, 6, 7], [0, 1, 2, 3], [0], [0, 1], [0, 1, 2, 3], [0, 1], [0, 1, 2], [0, 1], [0, 1], [0, 1, 2, 3], [0], [0, 1, 2], [0, 1, 2], [0], [0, 1, 2], [0, 1], [0]]));
assert.equal(fragmentCounts.reduce((sum, fragments) => sum + fragments.length + 1, 0), 149);

const preservedIntro = ["a5bc3e8f342190c7c4db1a3652fcaf40440fae920ce4bb2686f112dff06e693c", "15b25e9cd721cb1abb0e129511ed4c18315ef5a66be3c02953d766904540b14a", "6e14c4518fcae83e0671e6fc7bba524b855db302048f066a8602c942bca0579a", "1e80c5686dbd9c641b1ab81102d4bf5ffeba102c4fb2a36c68929bb328e8afb0"];
for (let index = 0; index < 4; index++) {
  assert.equal(createHash('sha256').update(sections[index][0]).digest('hex'), preservedIntro[index], 'Zmieniono wcześniejszy wstęp');
}
assert(arianeCss.includes('.ariane-part:not(.present) *'));
assert(arianeCss.includes('@media (prefers-reduced-motion: reduce)'));

const assets = [...html.matchAll(/(?:src|href)="([^"#][^"]*)"/g)].map(match => match[1]);
for (const match of (css + arianeCss + marsCss + knightCss + equifaxCss + maerskCss).matchAll(/url\(['"]?([^)'"\s]+)['"]?\)/g)) {
  if (!match[1].startsWith('data:')) assets.push(path.posix.normalize(`src/${match[1]}`));
}
for (const asset of assets) {
  assert(!/^(?:https?:|\/)/.test(asset), `Zasób zewnętrzny lub ścieżka absolutna: ${asset}`);
  await access(path.join(root, asset));
  for (const base of ['file:///pokaz/index.html', 'https://example.test/wyklad/index.html']) {
    assert(new URL(asset, base).pathname.startsWith(base.startsWith('file:') ? '/pokaz/' : '/wyklad/'));
  }
}
for (const asset of ['assets/binary-pattern.svg', 'assets/icons/microsoft-outlook.svg', 'assets/icons/microsoft-teams.svg', 'assets/ariane-5.svg', 'assets/ariane-4.svg', 'assets/mars-teaser.svg']) {
  const svg = await read(asset);
  assert(svg.includes('<svg'));
  for (const reference of svg.matchAll(/(?:href|src)=["']([^"']+)["']/g)) {
    assert(reference[1].startsWith('#') || reference[1].startsWith('data:'), `Zewnętrzny zasób SVG: ${asset}`);
  }
}
await access(path.join(root, 'assets/icons/LICENSE-logos-CC0.txt'));
await access(path.join(root, 'assets/icons/LICENSE-dashboard-icons.txt'));
console.log('OK: 36 slajdów, 149 stanów, nienaruszony wstęp, lokalne zasoby i względne ścieżki, bez notatek i elementów obsługi.');

for (const face of [
  { file: 'manrope-variable.ttf', css: 'manrope.css', license: 'OFL-Manrope.txt' },
  { file: 'jetbrains-mono-variable.ttf', css: 'jetbrains-mono.css', license: 'OFL-JetBrainsMono.txt' },
]) {
  const font = await readFile(path.join(root, `assets/fonts/${face.file}`));
  const fontStyle = await read(`assets/fonts/${face.css}`);
  const encoded = fontStyle.match(/data:font\/ttf;base64,([A-Za-z0-9+/=]+)/)[1];
  assert(font.equals(Buffer.from(encoded, 'base64')));
  const fontTables = new Map();
  for (let index = 0; index < font.readUInt16BE(4); index++) {
    const position = 12 + index * 16;
    fontTables.set(font.toString('ascii', position, position + 4), font.readUInt32BE(position + 8));
  }
  const cmap = fontTables.get('cmap');
  const maps = [];
  for (let index = 0; index < font.readUInt16BE(cmap + 2); index++) {
    const position = cmap + 4 + index * 8;
    if ([0, 3].includes(font.readUInt16BE(position))) maps.push(cmap + font.readUInt32BE(position + 4));
  }
  function hasGlyph(code) {
    return maps.some(table => {
      const format = font.readUInt16BE(table);
      if (format === 12) {
        for (let index = 0; index < font.readUInt32BE(table + 12); index++) {
          const group = table + 16 + index * 12;
          if (code >= font.readUInt32BE(group) && code <= font.readUInt32BE(group + 4)) return true;
        }
      }
      if (format === 4) {
        const count = font.readUInt16BE(table + 6) / 2;
        for (let index = 0; index < count; index++) {
          const start = font.readUInt16BE(table + 16 + count * 2 + index * 2);
          const end = font.readUInt16BE(table + 14 + index * 2);
          if (code < start || code > end) continue;
          const delta = font.readInt16BE(table + 16 + count * 4 + index * 2);
          const address = table + 16 + count * 6 + index * 2;
          const offset = font.readUInt16BE(address);
          if (!offset) return ((code + delta) & 65535) !== 0;
          return font.readUInt16BE(address + offset + (code - start) * 2) !== 0;
        }
      }
      return false;
    });
  }
  for (const character of 'ąćęłńóśźżĄĆĘŁŃÓŚŹŻ…—·') assert(hasGlyph(character.codePointAt(0)), `Brak glifu ${character}`);
  assert((await read(`assets/fonts/${face.license}`)).includes('SIL OPEN FONT LICENSE'));
}
console.log('OK: polskie znaki, licencje i osadzone fonty Manrope / JetBrains Mono.');

function classList(initial = []) {
  const values = new Set(initial);
  return {
    add: (...names) => names.forEach(name => values.add(name)),
    remove: (...names) => names.forEach(name => values.delete(name)),
    contains: name => values.has(name),
    toggle(name, state) { state ? values.add(name) : values.delete(name); },
  };
}

for (const [width, height, expectedHeight] of [[1920,1080,810], [1024,768,1080], [1600,1000,810], [1280,1024,1080]]) {
  const media = {};
  const events = {};
  const windowEvents = {};
  const rootClasses = classList();
  const slides = fragmentCounts.map((indices, index) => {
    const fragments = indices.map(index => ({ dataset: { fragmentIndex: String(index) }, classList: classList() }));
    return { dataset: { step: '0', ...(index >= 4 ? { motionScene: 'true' } : {}) }, classList: classList(index === 0 ? ['present'] : []), fragments, querySelectorAll: () => fragments.filter(fragment => fragment.classList.contains('visible')) };
  });
  let options;
  let initialized = 0;
  const error = { hidden: true };
  const document = {
    documentElement: { classList: rootClasses },
    querySelectorAll: () => slides,
    getElementById: id => id === 'app-error' ? error : {},
    fonts: { ready: Promise.resolve() },
  };
  class Reveal {
    constructor(element, configuration) { options = configuration; }
    on(name, handler) { events[name] = handler; }
    configure(configuration) { Object.assign(options, configuration); }
    initialize() { initialized++; events.ready(); return Promise.resolve(); }
    layout() {}
  }
  const window = {
    Reveal,
    addEventListener(name, handler) { windowEvents[name] = handler; },
    matchMedia(query) {
      return media[query] = {
        matches: query.includes('aspect-ratio') ? width / height <= 1.5 : false,
        addEventListener(name, handler) { this.handler = handler; },
      };
    },
  };
  vm.runInNewContext(script, { document, window, Reveal });
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(initialized, 1);
  assert.equal(options.height, expectedHeight);
  assert.equal(options.autoSlide, 0);
  for (const key of ['overview', 'controls', 'help', 'progress', 'showNotes']) assert.equal(options[key], false);

  const setStep = (slide, step, event) => {
    slide.fragments.forEach((fragment, index) => {
      fragment.classList.toggle('visible', index < step);
      fragment.classList.toggle('current-fragment', index === step - 1);
    });
    events[event]({ type: event });
    assert.equal(slide.dataset.step, String(step));
    assert.equal(slide.fragments.filter(fragment => fragment.classList.contains('current-fragment')).length, step ? 1 : 0);
  };
  const enter = index => {
    slides.forEach((slide, position) => slide.classList.toggle('present', position === index));
    events.slidechanged({ type: 'slidechanged' });
    for (const [position, slide] of slides.entries()) {
      if (position >= 4) {
        assert.equal(slide.dataset.active, String(position === index));
        assert.equal(slide.dataset.motionStep, '', 'Ponowne wejście nie odtwarza sekwencji');
      }
    }
  };
  for (const [index, slide] of slides.entries()) {
    enter(index);
    for (let step = 1; step <= slide.fragments.length; step++) {
      setStep(slide, step, 'fragmentshown');
      if (index >= 4) assert.equal(slide.dataset.motionStep, String(step));
    }
  }
  for (let index = slides.length - 1; index >= 0; index--) {
    const slide = slides[index];
    enter(index);
    for (let step = slide.fragments.length; step >= 0; step--) {
      setStep(slide, step, 'fragmenthidden');
      if (index >= 4) assert.equal(slide.dataset.motionStep, '');
    }
  }
  assert(slides.every(slide => slide.dataset.step === '0'));
  enter(4);
  setStep(slides[4], 1, 'fragmentshown');
  assert.equal(slides[4].dataset.motionStep, '1');
  enter(5);
  assert.equal(slides[4].dataset.motionStep, '', 'Wyjście resetuje animację startu');
  enter(4);
  assert.equal(slides[4].dataset.step, '1');
  assert.equal(slides[4].dataset.motionStep, '', 'Powrót pokazuje ustalony stan bez ponownego startu');
  setStep(slides[4], 0, 'fragmenthidden');
  setStep(slides[4], 1, 'fragmentshown');
  assert.equal(slides[4].dataset.motionStep, '1', 'Nowy krok może ponownie uruchomić start');
  const format = media['(max-aspect-ratio: 3/2)'];
  format.matches = !format.matches;
  format.handler();
  assert.equal(options.height, expectedHeight === 810 ? 1080 : 810);
  assert.equal(initialized, 1);
  media['(prefers-reduced-motion: reduce)'].handler({ matches: true });
  assert.equal(options.transition, 'none');
  windowEvents.beforeprint();
  assert(rootClasses.contains('print-direct'));
  windowEvents.afterprint();
  assert(!rootClasses.contains('print-direct') && !rootClasses.contains('print-pdf'));
  rootClasses.add('print-pdf');
  windowEvents.beforeprint();
  windowEvents.afterprint();
  assert(rootClasses.contains('print-pdf'));
  assert.equal(error.hidden, true);
}
console.log('OK: 149 stanów w przód i wstecz, reset wyzwalaczy po wyjściu, przewidywalny powrót, proporcje, ograniczony ruch i cykl drukowania w modelu DOM.');
console.log('To nie jest test renderowania, klawiatury ani PDF w przeglądarce.');
