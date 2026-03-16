import React, { useState } from 'react'
import { Search } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import { useSettingsStore } from '@/store/useSettingsStore'

const SearchBar: React.FC = () => {
  const { t } = useTranslation()
  const [query, setQuery] = useState('')
  const { searchEngine, setSearchEngine } = useSettingsStore()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      const url =
        searchEngine === 'google'
          ? `https://www.google.com/search?q=${encodeURIComponent(query)}`
          : `https://www.baidu.com/s?wd=${encodeURIComponent(query)}`
      window.location.href = url
    }
  }

  return (
    <form onSubmit={handleSearch} className="w-full max-w-2xl mx-auto mb-8">
      <div className="relative group flex items-center">
        {/* Search Engine Icon Switcher */} {/* 搜索引擎图标切换器 */}
        <div className="mr-4">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                className="focus:outline-none hover:scale-105 transition-transform rounded-full"
              >
                <img
                  src={
                    searchEngine === 'google'
                      ? 'https://www.google.com/s2/favicons?domain=www.google.com&sz=64'
                      : 'https://www.google.com/s2/favicons?domain=www.baidu.com&sz=64'
                  }
                  alt={searchEngine === 'google' ? 'Google' : 'Baidu'}
                  className="w-8 h-8 drop-shadow-md"
                />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="start"
              className="w-32 bg-white/90 backdrop-blur-sm border-white/20"
            >
              <DropdownMenuItem
                onClick={() => setSearchEngine('google')}
                className="cursor-pointer"
              >
                <img
                  src="https://www.google.com/s2/favicons?domain=www.google.com&sz=32"
                  alt="Google"
                  className="w-4 h-4 mr-2"
                />
                Google
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => setSearchEngine('baidu')}
                className="cursor-pointer"
              >
                <img
                  src="https://www.google.com/s2/favicons?domain=www.baidu.com&sz=32"
                  alt="Baidu"
                  className="w-4 h-4 mr-2"
                />
                Baidu
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <div className="relative flex-1">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
          </div>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="block w-full pl-11 pr-4 py-3 bg-white/90 backdrop-blur-sm border border-gray-200 rounded-full text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white shadow-lg transition-all"
            placeholder={
              searchEngine === 'google'
                ? t('search.placeholder')
                : '百度一下，你就知道'
            }
          />
        </div>
      </div>
    </form>
  )
}

export default SearchBar
