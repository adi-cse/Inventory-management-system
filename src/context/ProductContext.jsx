import { createContext, useContext, useState, useCallback, useMemo } from 'react'
import { getProducts, saveProducts } from '../utils/storage'
import { LOW_STOCK_THRESHOLD } from '../utils/constants'

const ProductContext = createContext(null)

const generateId = () => `prod_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`

const getInitialProducts = () => {
  const stored = getProducts()
  if (stored.length > 0) return stored
  const today = new Date().toISOString().split('T')[0]
  const samples = [
    { name: 'Laptop Pro 15', category: 'Electronics', price: 1299, quantity: 12, supplier: 'TechCorp', dateAdded: today },
    { name: 'Wireless Mouse', category: 'Electronics', price: 29.99, quantity: 50, supplier: 'TechCorp', dateAdded: today },
    { name: 'Office Chair', category: 'Office Supplies', price: 199, quantity: 3, supplier: 'Furniture Plus', dateAdded: today },
    { name: 'Notebook Pack', category: 'Office Supplies', price: 12.99, quantity: 200, supplier: 'Stationery Co', dateAdded: today },
    { name: 'Running Shoes', category: 'Sports', price: 89.99, quantity: 25, supplier: 'SportDirect', dateAdded: today },
  ].map((p) => ({ ...p, id: generateId() }))
  saveProducts(samples)
  return samples
}

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState(getInitialProducts)

  const persistProducts = useCallback((newProducts) => {
    setProducts(newProducts)
    saveProducts(newProducts)
  }, [])

  const addProduct = useCallback(
    (productData) => {
      const newProduct = {
        id: generateId(),
        ...productData,
        price: Number(productData.price),
        quantity: Number(productData.quantity),
        dateAdded: productData.dateAdded || new Date().toISOString().split('T')[0],
      }
      const updated = [newProduct, ...products]
      persistProducts(updated)
      return newProduct
    },
    [products, persistProducts]
  )

  const updateProduct = useCallback(
    (id, updates) => {
      const updated = products.map((p) =>
        p.id === id
          ? {
              ...p,
              ...updates,
              price: Number(updates.price ?? p.price),
              quantity: Number(updates.quantity ?? p.quantity),
            }
          : p
      )
      persistProducts(updated)
      return updated.find((p) => p.id === id)
    },
    [products, persistProducts]
  )

  const deleteProduct = useCallback(
    (id) => {
      const updated = products.filter((p) => p.id !== id)
      persistProducts(updated)
    },
    [products, persistProducts]
  )

  const getProductById = useCallback(
    (id) => products.find((p) => p.id === id),
    [products]
  )

  const stats = useMemo(() => {
    const totalProducts = products.length
    const totalStock = products.reduce((sum, p) => sum + Number(p.quantity || 0), 0)
    const lowStockCount = products.filter((p) => Number(p.quantity || 0) < LOW_STOCK_THRESHOLD).length

    const categoryData = products.reduce((acc, p) => {
      const cat = p.category || 'Other'
      acc[cat] = (acc[cat] || 0) + Number(p.quantity || 0)
      return acc
    }, {})

    return {
      totalProducts,
      totalStock,
      lowStockCount,
      categoryData: Object.entries(categoryData).map(([name, value]) => ({ name, value })),
    }
  }, [products])

  const value = useMemo(
    () => ({
      products,
      addProduct,
      updateProduct,
      deleteProduct,
      getProductById,
      stats,
    }),
    [products, addProduct, updateProduct, deleteProduct, getProductById, stats]
  )

  return <ProductContext.Provider value={value}>{children}</ProductContext.Provider>
}

export const useProducts = () => {
  const context = useContext(ProductContext)
  if (!context) {
    throw new Error('useProducts must be used within a ProductProvider')
  }
  return context
}
