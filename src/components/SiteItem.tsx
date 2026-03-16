import React from 'react'
import { Folder, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { DraggableAttributes } from '@dnd-kit/core'
import type { SyntheticListenerMap } from '@dnd-kit/core/dist/hooks/utilities'
export interface SiteItemProps {
  // Data
  id?: string
  title: string
  url?: string
  icon?: string
  type?: 'link' | 'folder'

  // Interaction
  onClick?: (e: React.MouseEvent) => void
  onDelete?: (e: React.MouseEvent) => void

  // State
  isDragging?: boolean

  // DnD
  dndRef?: (node: HTMLElement | null) => void
  dndStyle?: React.CSSProperties
  dndAttributes?: DraggableAttributes
  dndListeners?: SyntheticListenerMap

  // Styling
  className?: string
  wrapperClassName?: string
}

export const SiteItem: React.FC<SiteItemProps> = ({
  title,
  url,
  icon,
  type = 'link',
  onClick,
  onDelete,
  isDragging,
  dndRef,
  dndStyle,
  dndAttributes,
  dndListeners,
  className,
  wrapperClassName
}) => {
  const isFolder = type === 'folder'

  // Image error handler for favicons
  const handleImageError = (
    e: React.SyntheticEvent<HTMLImageElement, Event>
  ) => {
    const target = e.target as HTMLImageElement
    if (!target.src.includes('google.com/s2/favicons') && url) {
      try {
        const urlObj = new URL(url)
        target.src = `https://www.google.com/s2/favicons?domain=${urlObj.hostname}&sz=64`
      } catch {
        // Ignore error
      }
    }
  }

  // Determine wrapper element and props
  const Wrapper = isFolder ? 'div' : 'a'
  const wrapperProps = isFolder
    ? { onClick }
    : { href: url, onClick, target: '_self' }

  // Dragging style override
  const draggingStyle = isDragging ? { opacity: 0.5 } : {}

  return (
    <div
      ref={dndRef}
      style={{ ...dndStyle, ...draggingStyle }}
      {...dndAttributes}
      {...dndListeners}
      className={cn('relative group', wrapperClassName)}
    >
      <Wrapper
        {...wrapperProps}
        className={cn(
          'flex flex-col items-center justify-center p-3 rounded-lg hover:bg-white/10 dark:hover:bg-white/5 transition-all duration-200 relative touch-none hover:scale-110 cursor-pointer',
          isDragging && 'cursor-grabbing',
          className
        )}
      >
        <div
          className={cn(
            'w-12 h-12 flex items-center justify-center mb-2 transition-transform group-hover:scale-105 shadow-md',
            isFolder
              ? 'bg-white/20 dark:bg-white/10 backdrop-blur-sm rounded-xl border border-white/30 dark:border-white/10'
              : 'bg-white/90 dark:bg-white/80 rounded-full'
          )}
        >
          {isFolder ? (
            <Folder className="w-6 h-6 text-yellow-300 fill-yellow-300/50" />
          ) : (
            <img
              src={icon}
              alt={title}
              className="w-6 h-6 pointer-events-none"
              onError={handleImageError}
            />
          )}
        </div>
        <span className="text-xs text-white dark:text-gray-200 font-medium drop-shadow-md text-center line-clamp-1 w-full px-1">
          {title}
        </span>
      </Wrapper>

      {onDelete && (
        <button
          onClick={(e) => {
            e.preventDefault()
            e.stopPropagation()
            onDelete(e)
          }}
          className="absolute -top-1 -right-1 p-1 rounded-full bg-red-500/80 text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600 z-10"
          title="Delete"
        >
          <X size={12} />
        </button>
      )}
    </div>
  )
}
