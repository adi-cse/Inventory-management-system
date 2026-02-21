import { useMemo } from 'react'
import { Pencil, Trash2, ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react'
import { LOW_STOCK_THRESHOLD } from '../utils/constants'

const ProductTable = ({
  products,
  onEdit,
  onDelete,
  sortBy,
  sortOrder,
  onSort,
  emptyMessage = 'No products found',
}) => {
  const SortIcon = useMemo(() => {
    if (!sortBy) return ArrowUpDown
    return sortOrder === 'asc' ? ArrowUp : ArrowDown
  }, [sortBy, sortOrder])

  const handleSort = (field) => {
    onSort?.(field)
  }

  if (!products.length) {
    return (
      <div className="text-center py-12 text-gray-500 dark:text-gray-400">{emptyMessage}</div>
    )
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700">
      <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
        <thead className="bg-gray-50 dark:bg-gray-800">
          <tr>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
              Name
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
              Category
            </th>
            <th
              className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider cursor-pointer hover:text-gray-700 dark:hover:text-gray-200"
              onClick={() => handleSort('price')}
            >
              <span className="inline-flex items-center gap-1">
                Price
                <SortIcon className={`h-4 w-4 ${sortBy === 'price' ? 'opacity-100' : 'opacity-50'}`} />
              </span>
            </th>
            <th
              className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider cursor-pointer hover:text-gray-700 dark:hover:text-gray-200"
              onClick={() => handleSort('quantity')}
            >
              <span className="inline-flex items-center gap-1">
                Quantity
                <SortIcon className={`h-4 w-4 ${sortBy === 'quantity' ? 'opacity-100' : 'opacity-50'}`} />
              </span>
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
              Supplier
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
              Date Added
            </th>
            <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
          {products.map((product) => {
            const isLowStock = Number(product.quantity || 0) < LOW_STOCK_THRESHOLD
            return (
              <tr
                key={product.id}
                className={`hover:bg-gray-50 dark:hover:bg-gray-700/50 ${
                  isLowStock ? 'bg-amber-50/50 dark:bg-amber-900/10' : ''
                }`}
              >
                <td className="px-4 py-3">
                  <span className="font-medium text-gray-900 dark:text-white">{product.name}</span>
                  {isLowStock && (
                    <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400">
                      Low Stock
                    </span>
                  )}
                </td>
                <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">
                  {product.category}
                </td>
                <td className="px-4 py-3 text-sm text-gray-900 dark:text-white">
                  ${Number(product.price).toFixed(2)}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`text-sm font-medium ${
                      isLowStock ? 'text-amber-600 dark:text-amber-400' : 'text-gray-900 dark:text-white'
                    }`}
                  >
                    {product.quantity}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">
                  {product.supplier}
                </td>
                <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">
                  {product.dateAdded}
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => onEdit(product)}
                      className="p-2 rounded-lg text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20"
                      aria-label="Edit"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => onDelete(product)}
                      className="p-2 rounded-lg text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
                      aria-label="Delete"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

export default ProductTable
