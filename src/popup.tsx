import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'

const Popup = () => {
  return (
    <div className="w-64 p-4 bg-white">
      <h1 className="text-lg font-bold mb-2">Settings</h1>
      <p className="text-sm text-gray-600">Customize your new tab experience.</p>
      {/* Add settings controls here */}
    </div>
  )
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Popup />
  </React.StrictMode>,
)
