import { useState, useCallback } from 'react'
import { Plus, Search } from 'lucide-react'
import { useProducts } from '../context/ProductContext'
import { useFilteredProducts } from '../hooks/useFilteredProducts'
import { usePagination } from '../hooks/usePagination'
import { PRODUCT_CATEGORIES } from '../utils/constants'
import ProductForm from '../components/ProductForm'
import ProductTable from '../components/ProductTable'
import Pagination from '../components/Pagination'
import toast from 'react-hot-toast'

const Products = () => {
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('')
  const [sortBy, setSortBy] = useState('')
  const [sortOrder, setSortOrder] = useState('asc')
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)

  const { products, addProduct, updateProduct, deleteProduct } = useProducts()

  const filteredProducts = useFilteredProducts(products, {
    search,
    category: categoryFilter,
    sortBy,
    sortOrder,
  })

  const { currentPage, totalPages, paginatedItems, goToPage, resetPage } = usePagination(
    filteredProducts,
    10
  )

  const handleSort = useCallback(
    (field) => {
      setSortBy((prev) => {
        if (prev === field) {
          setSortOrder((o) => (o === 'asc' ? 'desc' : 'asc'))
        } else {
          setSortOrder('asc')
        }
        return field
      })
      resetPage()
    },
    [resetPage]
  )

  const handleAdd = () => {
    setEditingProduct(null)
    setIsFormOpen(true)
  }

  const handleEdit = (product) => {
    setEditingProduct(product)
    setIsFormOpen(true)
  }

  const handleSave = (formData) => {
    if (editingProduct) {
      updateProduct(editingProduct.id, formData)
      toast.success('Product updated successfully')
    } else {
      addProduct(formData)
      toast.success('Product added successfully')
    }
    setIsFormOpen(false)
    setEditingProduct(null)
  }

  const handleDelete = (product) => {
    if (window.confirm(`Are you sure you want to delete "${product.name}"?`)) {
      deleteProduct(product.id)
      toast.success('Product deleted successfully')
    } else {
      toast.error('Deletion cancelled')
    }
  }

  const handleCloseForm = () => {
    setIsFormOpen(false)
    setEditingProduct(null)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Products</h1>
          <p className="mt-1 text-gray-500 dark:text-gray-400">
            Manage your inventory products
          </p>
        </div>
        <button
          onClick={handleAdd}
          className="inline-flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg transition-colors"
        >
          <Plus className="h-5 w-5" />
          Add Product
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search by name, category, or supplier..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value)
              resetPage()
            }}
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>
        <select
          value={categoryFilter}
          onChange={(e) => {
            setCategoryFilter(e.target.value)
            resetPage()
          }}
          className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500"
        >
          <option value="">All Categories</option>
          {PRODUCT_CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
        <ProductTable
          products={paginatedItems}
          onEdit={handleEdit}
          onDelete={handleDelete}
          sortBy={sortBy}
          sortOrder={sortOrder}
          onSort={handleSort}
          emptyMessage="No products match your filters. Try adjusting search or category."
        />
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={goToPage}
        />
      </div>

      {isFormOpen && (
        <ProductForm
          product={editingProduct}
          onSave={handleSave}
          onClose={handleCloseForm}
        />
      )}
    </div>
  )
}

export default Products
