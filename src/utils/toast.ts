export function showToast({ message }: { message: string }) {
  const toast = document.createElement('div')
  toast.className =
    'border-border/60 bg-muted text-foreground shadow-lifted pointer-events-none fixed bottom-8 start-1/2 z-40 flex max-w-[calc(100vw-2rem)] -translate-x-1/2 transform items-center gap-2 rounded-2xl border px-4 py-2 whitespace-nowrap'
  toast.innerHTML = `<svg class='size-6'><use href='/icons/ui.svg#mingcute-information-line' /></svg> <span></span>`
  toast.querySelector('span')!.textContent = message
  document.body.appendChild(toast)
  setTimeout(() => toast.remove(), 3000)
}
