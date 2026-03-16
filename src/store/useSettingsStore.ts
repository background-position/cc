import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type SearchEngine = 'google' | 'baidu'

interface SettingsState {
  userName: string
  userEmail: string
  backgroundUrl: string
  searchEngine: SearchEngine
  language: string
  setUserName: (name: string) => void
  setUserEmail: (email: string) => void
  setBackgroundUrl: (url: string) => void
  setSearchEngine: (engine: SearchEngine) => void
  setLanguage: (lang: string) => void
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      userName: '',
      userEmail: '',
      backgroundUrl: '',
      searchEngine: 'google',
      language: 'en',
      setUserName: (userName) => set({ userName }),
      setUserEmail: (userEmail) => set({ userEmail }),
      setBackgroundUrl: (backgroundUrl) => set({ backgroundUrl }),
      setSearchEngine: (searchEngine) => set({ searchEngine }),
      setLanguage: (language) => set({ language })
    }),
    {
      name: 'user-settings-storage'
    }
  )
)
