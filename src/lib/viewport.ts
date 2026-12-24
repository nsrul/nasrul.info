// Browser zoom changes devicePixelRatio. A sidebar changes outerWidth and
// leaves devicePixelRatio alone, so the nav stays inside the real window.
export function syncViewport() {
  const phone = 660
  const tablet = 900
  const innerW = window.innerWidth || 0
  const innerH = window.innerHeight || 0
  const outerW = window.outerWidth || 0
  const dpr = window.devicePixelRatio || 1
  const monitors = [1, 1.25, 1.5, 2, 2.5, 3]
  let zoom = 1
  let bestChrome = Infinity
  let bestDistance = Infinity
  for (let i = 0; i < monitors.length; i++) {
    const monitor = monitors[i]
    const guess = dpr / monitor
    if (guess < 0.2 || guess > 5) continue
    const chrome = outerW > 0 && innerW > 0 ? outerW - innerW * guess : 0
    if (outerW > 0 && innerW > 0 && (chrome < -30 || chrome > 800)) continue
    const distance = Math.abs(Math.log(guess))
    const chromeKey = outerW > 0 ? chrome : 0
    if (
      chromeKey < bestChrome - 1 ||
      (Math.abs(chromeKey - bestChrome) <= 1 && distance < bestDistance)
    ) {
      bestChrome = chromeKey
      bestDistance = distance
      zoom = guess
    }
  }
  const layoutW = innerW > 0 ? innerW * zoom : 0
  const mode =
    zoom >= 1.9
      ? 'phone'
      : layoutW <= phone
        ? 'phone'
        : layoutW <= tablet
          ? 'tablet'
          : 'desk'
  const counter = mode === 'desk' && Math.abs(zoom - 1) > 0.04
  const root = document.documentElement
  root.dataset.viewport = mode
  root.style.removeProperty('--layout-width')
  root.style.removeProperty('--layout-height')
  if (counter) {
    root.dataset.zoomed = 'true'
    root.style.setProperty('--zoom', String(Math.round(zoom * 1000) / 1000))
  } else {
    delete root.dataset.zoomed
    root.style.removeProperty('--zoom')
  }
}

export const viewportBoot = `!function(){var s=${syncViewport.toString()};s();addEventListener('resize',s);if(visualViewport)visualViewport.addEventListener('resize',s)}();`
