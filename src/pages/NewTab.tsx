import React, { useState, useEffect } from 'react'
import Header from '@/components/Header'
import SearchBar from '@/components/SearchBar'
import QuickLinks from '@/components/QuickLinks'
import TopSites from '@/components/TopSites'
import Footer from '@/components/Footer'
import { useSettingsStore } from '@/store/useSettingsStore'

const NewTab: React.FC = () => {
  const [time, setTime] = useState(new Date())
  const { backgroundUrl } = useSettingsStore()

  // Use the stored background URL or fallback to default
  const bgUrl = backgroundUrl || '/bg.jpg'

  useEffect(() => {
    // Timer for clock // 时钟计时器
    const timer = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div
      className="min-h-screen w-full flex flex-col relative overflow-hidden transition-all duration-1000 ease-in-out"
      style={{
        backgroundImage: bgUrl ? `url(${bgUrl})` : undefined,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* Dark overlay for better text readability */}{' '}
      {/* 深色遮罩，以提高文本可读性 */}
      <div className="absolute inset-0 bg-black/30 pointer-events-none" />
      {/* Fallback gradient if no image */} {/* 如果没有图片，则使用渐变回退 */}
      {!bgUrl && (
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 -z-10" />
      )}
      <div className="relative z-10 flex flex-col min-h-screen w-full">
        <Header />

        <main className="flex-1 flex flex-col items-center p-8 w-full max-w-5xl mx-auto mt-8">
          <div className="text-center mb-12">
            <h1 className="text-8xl font-light text-white mb-4 drop-shadow-lg tracking-tight tabular-nums">
              {time.toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit'
              })}
            </h1>
            <p className="text-2xl text-white/90 font-light drop-shadow-md mb-2">
              {time.toLocaleDateString([], {
                weekday: 'long',
                month: 'long',
                day: 'numeric'
              })}
            </p>
          </div>

          <div className="w-full max-w-2xl space-y-8">
            <SearchBar />
            <TopSites />
            <QuickLinks />
          </div>
        </main>

        <Footer />
      </div>
    </div>
  )
}

export default NewTab
