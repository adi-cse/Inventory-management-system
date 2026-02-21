import { useMemo, useState, useCallback, useEffect } from 'react'

export const usePagination = (items, itemsPerPage = 10) => {
  const [currentPage, setCurrentPage] = useState(1)

  const totalPages = Math.ceil(items.length / itemsPerPage) || 1

  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(totalPages)
    }
  }, [currentPage, totalPages])
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const paginatedItems = useMemo(() => items.slice(startIndex, endIndex), [items, startIndex, endIndex])

  const goToPage = useCallback(
    (page) => {
      const pageNum = Math.max(1, Math.min(page, totalPages))
      setCurrentPage(pageNum)
    },
    [totalPages]
  )

  const resetPage = useCallback(() => setCurrentPage(1), [])

  return {
    currentPage,
    totalPages,
    paginatedItems,
    goToPage,
    resetPage,
    hasNextPage: currentPage < totalPages,
    hasPrevPage: currentPage > 1,
  }
}
