const BOOT_STORAGE_KEY = "rv_boot_done"
const commands = [
  "nmap -sC -sV 10.10.10.1",
  "cat /etc/shadow",
  "cat /etc/passwd",
  "cat ~/.config/kotetsu",
  "nvim ~/.config/liskov",
  "ssh root@red_vault",
  "sudo rm -rf /*",
  "whoami",
]

let activeCleanup: (() => void) | null = null

document.addEventListener("nav", () => {
  if (activeCleanup) {
    activeCleanup()
    activeCleanup = null
  }

  const terminalBox = document.querySelector<HTMLElement>(".terminal-box[data-boot]")
  const typewriterEl = document.getElementById("typewriter")

  if (!terminalBox && !typewriterEl) {
    return
  }

  const timers = new Set<number>()
  const bootTimers = new Set<number>()
  const schedule = (fn: () => void, ms: number, isBootTimer = false): number => {
    const id = window.setTimeout(() => {
      timers.delete(id)
      bootTimers.delete(id)
      fn()
    }, ms)
    timers.add(id)
    if (isBootTimer) {
      bootTimers.add(id)
    }
    return id
  }

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  let typewriterStarted = false
  let onSkipClick: (() => void) | null = null

  const startTypewriter = (initialDelay: number) => {
    if (!typewriterEl || typewriterStarted) return
    typewriterStarted = true

    if (prefersReducedMotion) {
      typewriterEl.textContent = commands[0]
      return
    }

    let cmdIndex = 0
    let charIndex = 0
    let isDeleting = false
    typewriterEl.textContent = ""

    const type = () => {
      if (!document.body.contains(typewriterEl)) return

      const currentCmd = commands[cmdIndex]
      if (isDeleting) {
        typewriterEl.textContent = currentCmd.substring(0, charIndex - 1)
        charIndex--
      } else {
        typewriterEl.textContent = currentCmd.substring(0, charIndex + 1)
        charIndex++
      }

      let typeSpeed = isDeleting ? 30 : Math.random() * 50 + 50
      if (!isDeleting && charIndex === currentCmd.length) {
        typeSpeed = 3000
        isDeleting = true
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false
        cmdIndex = (cmdIndex + 1) % commands.length
        typeSpeed = 500
      }

      schedule(type, typeSpeed)
    }

    schedule(type, initialDelay)
  }

  let bootDone = false
  try {
    bootDone = sessionStorage.getItem(BOOT_STORAGE_KEY) === "1"
  } catch {
    bootDone = false
  }

  const lines = terminalBox
    ? Array.from(terminalBox.querySelectorAll<HTMLElement>(".boot-line"))
    : []

  const clearSkipListener = () => {
    if (terminalBox && onSkipClick) {
      terminalBox.removeEventListener("click", onSkipClick)
      onSkipClick = null
    }
  }

  const finishBoot = (startDelay: number) => {
    bootTimers.forEach((id) => {
      window.clearTimeout(id)
      timers.delete(id)
    })
    bootTimers.clear()
    clearSkipListener()
    delete document.documentElement.dataset.rvBoot
    terminalBox?.classList.remove("is-booting")
    lines.forEach((line) => line.classList.add("is-visible"))
    startTypewriter(startDelay)
  }

  if (!terminalBox || prefersReducedMotion || bootDone || lines.length === 0) {
    finishBoot(450)
  } else {
    try {
      sessionStorage.setItem(BOOT_STORAGE_KEY, "1")
    } catch {
      // ignore storage errors
    }

    terminalBox.classList.add("is-booting")
    delete document.documentElement.dataset.rvBoot

    lines.forEach((line, i) => {
      schedule(() => line.classList.add("is-visible"), 80 + i * 100, true)
    })

    schedule(() => finishBoot(250), 80 + lines.length * 100 + 140, true)

    onSkipClick = () => finishBoot(100)
    terminalBox.addEventListener("click", onSkipClick, { once: true })
  }

  const cleanup = () => {
    timers.forEach((id) => window.clearTimeout(id))
    timers.clear()
    bootTimers.clear()
    clearSkipListener()
    delete document.documentElement.dataset.rvBoot
    terminalBox?.classList.remove("is-booting")
    activeCleanup = null
  }

  activeCleanup = cleanup
  window.addCleanup(cleanup)
})
