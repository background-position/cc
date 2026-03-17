import React, { useState, useEffect, memo } from 'react'
const NewTab: React.FC = memo(() => {
  const [time, setTime] = useState(new Date())
  useEffect(() => {
    // Timer for clock // 时钟计时器
    const timer = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])
  return (
    <div className="text-center mb-12">
      <h1 className="text-8xl font-light text-white mb-4 drop-shadow-lg tracking-tight tabular-nums">
        {time.toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit'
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
  )
})

export default NewTab
