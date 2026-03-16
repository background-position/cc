import { useState, useEffect } from 'react'
import { QuickLinkItem } from '@/lib/types'

export const useQuickLinksPagination = (
  items: QuickLinkItem[],
  itemsPerPage: number,
  dependency: any[] = []
) => {
  const [currentPage, setCurrentPage] = useState(0)
  const [direction, setDirection] = useState<'next' | 'prev' | null>(null)

  // Reset pagination when dependencies change (e.g. folder navigation)
  useEffect(() => {
    setCurrentPage(0)
    setDirection(null)
  }, dependency)

  const totalPages = Math.ceil(items.length / itemsPerPage)
  
  const paginatedItems = items.slice(
    currentPage * itemsPerPage,
    (currentPage + 1) * itemsPerPage
  )

  const handleNextPage = () => {
    if (currentPage < totalPages - 1) {
      setDirection('next')
      setCurrentPage((prev) => prev + 1)
    }
  }

  const handlePrevPage = () => {
    if (currentPage > 0) {
      setDirection('prev')
      setCurrentPage((prev) => prev - 1)
    }
  }

  const handlePageChange = (page: number) => {
    if (page > currentPage) {
      setDirection('next')
    } else if (page < currentPage) {
      setDirection('prev')
    }
    setCurrentPage(page)
  }

  return {
    currentPage,
    setCurrentPage: handlePageChange,
    totalPages,
    paginatedItems,
    handleNextPage,
    handlePrevPage,
    direction
  }
}
