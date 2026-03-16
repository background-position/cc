import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { LinkItem } from '@/lib/types'

interface TopSitesState {
  topSites: LinkItem[]
  setTopSites: (sites: LinkItem[]) => void
  addTopSite: (site: LinkItem) => void
  removeTopSite: (id: string) => void
}

export const useTopSitesStore = create<TopSitesState>()(
  persist(
    (set) => ({
      topSites: [],
      setTopSites: (sites) => set({ topSites: sites.slice(0, 10) }),
      addTopSite: (site) =>
        set((state) => {
          if (state.topSites.length >= 10) return state
          return { topSites: [...state.topSites, site] }
        }),
      removeTopSite: (id) =>
        set((state) => ({
          topSites: state.topSites.filter((site) => site.id !== id)
        }))
    }),
    {
      name: 'top-sites-storage',
      partialize: (state) => ({ topSites: state.topSites })
    }
  )
)
