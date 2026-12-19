// Keyboard support for the stacked sections. Only one section is on screen at a time, so
// without this, Tab can land on a control that is not showing yet, and an in-page link
// can scroll the page while focus stays behind in the navigation.
export function initFocus(runtime) {
  const M = window.MOTION;
  const SECTIONS = ['#contact', '#work', '#about', '#top'];

  const showing = (el) => {
    for (let node = el; node && node !== document.body; node = node.parentElement) {
      const style = getComputedStyle(node);
      if (style.visibility === 'hidden' || Number(style.opacity) < 0.5) return false;
    }
    const box = el.getBoundingClientRect();
    return box.bottom > 0 && box.top < innerHeight;
  };

  const goTo = (id) => {
    const where = M?.anchors[id];
    if (where) M.to(where());
  };

  // Only follow focus that came from the keyboard. A click already put the pointer there.
  let tabbing = false;
  runtime.listen(document, 'keydown', (event) => { if (event.key === 'Tab') tabbing = true; }, true);
  runtime.listen(document, 'pointerdown', () => { tabbing = false; }, true);

  runtime.listen(document, 'focusin', (event) => {
    const el = event.target;
    if (!tabbing || !(el instanceof Element) || el.closest('dialog, .nav, .sound')) return;
    const id = SECTIONS.find((section) => el.closest(section));
    if (!id) return;
    // Let the browser finish its own scroll-into-view before deciding.
    runtime.timeout(() => {
      if (document.activeElement === el && !showing(el)) goTo(id);
    }, 60);
  });

  // After an in-page link is used from the keyboard, carry focus to the section it opened.
  let pending = 0;
  runtime.listen(document, 'keydown', (event) => {
    if (event.key !== 'Enter' || event.metaKey || event.ctrlKey || event.shiftKey) return;
    const link = event.target.closest?.('[data-scroll]');
    const target = link && document.querySelector(link.getAttribute('data-scroll'));
    if (!target) return;
    if (!target.hasAttribute('tabindex')) target.tabIndex = -1;
    clearInterval(pending);
    const giveUp = performance.now() + 15000;
    let lastY = -1;
    pending = runtime.interval(() => {
      const settled = Math.abs(scrollY - lastY) < 1;
      lastY = scrollY;
      if ((settled && showing(target)) || performance.now() > giveUp) {
        clearInterval(pending);
        if (showing(target)) target.focus({ preventScroll: true });
      }
    }, 150);
  });
}
