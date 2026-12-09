import type { Ref } from 'vue'

export interface ListKeyboardNavApi {
  onKeydown: (event: KeyboardEvent) => void
}

export function useListKeyboardNav(
  container: Readonly<Ref<HTMLElement | null>>,
  itemSelector: string
): ListKeyboardNavApi {
  function onKeydown(event: KeyboardEvent): void {
    const root = container.value
    if (!root) return

    const items = Array.from(root.querySelectorAll<HTMLElement>(itemSelector))
    if (items.length === 0) return

    const lastIndex = items.length - 1
    const current = items.findIndex(item => item.contains(document.activeElement))

    let next: number
    switch (event.key) {
      case 'ArrowDown':
        next = current === -1 ? 0 : Math.min(current + 1, lastIndex)
        break
      case 'ArrowUp':
        next = current === -1 ? 0 : Math.max(current - 1, 0)
        break
      case 'Home':
        next = 0
        break
      case 'End':
        next = lastIndex
        break
      default:
        return
    }

    event.preventDefault()
    items[next]?.focus()
  }

  return { onKeydown }
}