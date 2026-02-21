import { useMemo } from 'react'

export const useFilteredProducts = (products, { search, category, sortBy, sortOrder }) => {
  return useMemo(() => {
    let filtered = [...products]

    if (search?.trim()) {
      const s = search.toLowerCase().trim()
      filtered = filtered.filter(
        (p) =>
          p.name?.toLowerCase().includes(s) ||
          p.category?.toLowerCase().includes(s) ||
          p.supplier?.toLowerCase().includes(s)
      )
    }

    if (category?.trim()) {
      filtered = filtered.filter((p) => (p.category || '').toLowerCase() === category.toLowerCase())
    }

    if (sortBy) {
      filtered.sort((a, b) => {
        let aVal = a[sortBy]
        let bVal = b[sortBy]
        if (sortBy === 'price' || sortBy === 'quantity') {
          aVal = Number(aVal) || 0
          bVal = Number(bVal) || 0
        }
        if (typeof aVal === 'string') aVal = aVal.toLowerCase()
        if (typeof bVal === 'string') bVal = bVal.toLowerCase()
        if (aVal < bVal) return sortOrder === 'asc' ? -1 : 1
        if (aVal > bVal) return sortOrder === 'asc' ? 1 : -1
        return 0
      })
    }

    return filtered
  }, [products, search, category, sortBy, sortOrder])
}
