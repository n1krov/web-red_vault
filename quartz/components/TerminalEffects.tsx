// @ts-ignore
import script from "./scripts/terminalEffects.inline"
import { QuartzComponent, QuartzComponentConstructor } from "./types"

const TerminalEffects: QuartzComponent = () => {
  return null
}

TerminalEffects.beforeDOMLoaded = `
try {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduced && !sessionStorage.getItem("rv_boot_done")) {
    document.documentElement.dataset.rvBoot = "pending";
  }
} catch {}
`
TerminalEffects.afterDOMLoaded = script

export default (() => TerminalEffects) satisfies QuartzComponentConstructor
