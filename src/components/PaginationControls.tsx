import React from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface PaginationControlsProps {
  currentPage: number
  totalPages: number
  onNext: () => void
  onPrev: () => void
  onPageChange: (page: number) => void
}

export const PaginationControls: React.FC<PaginationControlsProps> = ({
  currentPage,
  totalPages,
  onNext,
  onPrev,
  onPageChange
}) => {
  if (totalPages <= 1) return null

  return (
    <>
      <button
        onClick={onPrev}
        disabled={currentPage === 0}
        className={`absolute left-[-40px] top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all ${
          currentPage === 0 ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={onNext}
        disabled={currentPage === totalPages - 1}
        className={`absolute right-[-40px] top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all ${
          currentPage === totalPages - 1
            ? 'opacity-0 pointer-events-none'
            : 'opacity-100'
        }`}
      >
        <ChevronRight className="w-6 h-6" />
      </button>
      {/* Pagination Dots */}
      <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
        {Array.from({ length: totalPages }).map((_, index) => (
          <button
            key={index}
            onClick={() => onPageChange(index)}
            className={`w-2 h-2 rounded-full transition-all ${
              currentPage === index
                ? 'bg-white scale-125'
                : 'bg-white/40 hover:bg-white/60'
            }`}
            aria-label={`Go to page ${index + 1}`}
          />
        ))}
      </div>
    </>
  )
}
