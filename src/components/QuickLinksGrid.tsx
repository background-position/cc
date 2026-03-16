import React from 'react'
import { SortableContext, rectSortingStrategy } from '@dnd-kit/sortable'
import { SortableItem } from './SortableItem'
import { PaginationControls } from './PaginationControls'
import { QuickLinkItem } from '@/lib/types'

interface QuickLinksGridProps {
  paginatedItems: QuickLinkItem[]
  rows: number
  currentPage: number
  totalPages: number
  onNext: () => void
  onPrev: () => void
  onPageChange: (page: number) => void
  onEnterFolder: (id: string) => void
  onDelete: (e: React.MouseEvent, id: string) => void
  t: (key: string) => string
  direction: 'next' | 'prev' | null
}

export const QuickLinksGrid: React.FC<QuickLinksGridProps> = ({
  paginatedItems,
  rows,
  currentPage,
  totalPages,
  onNext,
  onPrev,
  onPageChange,
  onEnterFolder,
  onDelete,
  t,
  direction
}) => {
  const animationClass = direction === 'next' 
    ? 'animate-slide-in-right' 
    : direction === 'prev' 
      ? 'animate-slide-in-left' 
      : 'animate-in fade-in zoom-in duration-300' // Default enter animation

  return (
    <SortableContext
      items={paginatedItems.map((item) => item.id)}
      strategy={rectSortingStrategy}
    >
      <div className="relative">
        <div
          key={currentPage} // Trigger animation on page change
          className={`grid grid-cols-5 gap-4 justify-items-center content-start ${animationClass}`}
          style={{ minHeight: `${rows * 100}px` }}
        >
          {paginatedItems.map((item) => (
            <SortableItem
              key={item.id}
              item={item}
              onEnterFolder={onEnterFolder}
              onDelete={onDelete}
              t={t}
            />
          ))}
        </div>
        
        <PaginationControls
          currentPage={currentPage}
          totalPages={totalPages}
          onNext={onNext}
          onPrev={onPrev}
          onPageChange={onPageChange}
        />
      </div>
    </SortableContext>
  )
}
