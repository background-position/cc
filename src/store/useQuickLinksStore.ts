import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { QuickLinkItem } from '@/lib/types'
import { DEFAULT_LINKS } from '@/lib/constants'

interface QuickLinksState {
  items: QuickLinkItem[]
  setItems: (items: QuickLinkItem[]) => void
  addItem: (item: QuickLinkItem) => void
  removeItem: (id: string) => void
  importItems: (items: QuickLinkItem[]) => void
}

export const useQuickLinksStore = create<QuickLinksState>()(
  persist(
    (set) => ({
      items: DEFAULT_LINKS,
      setItems: (items) => set({ items }),
      addItem: (item) => set((state) => ({ items: [...state.items, item] })),
      removeItem: (id) =>
        set((state) => ({
          items: state.items.filter((item) => item.id !== id)
        })),
      importItems: (items) => set({ items })
    }),
    {
      name: 'quick-links-storage', // name of the item in the storage (must be unique)
      partialize: (state) => ({ items: state.items }) // only persist items
    }
  )
)
