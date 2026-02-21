export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(email)
}

export const validateProduct = (product) => {
  const errors = {}

  if (!product.name?.trim()) {
    errors.name = 'Product name is required'
  }

  if (!product.category?.trim()) {
    errors.category = 'Category is required'
  }

  if (product.price === undefined || product.price === '' || isNaN(Number(product.price))) {
    errors.price = 'Valid price is required'
  } else if (Number(product.price) < 0) {
    errors.price = 'Price must be non-negative'
  }

  if (product.quantity === undefined || product.quantity === '' || isNaN(Number(product.quantity))) {
    errors.quantity = 'Valid quantity is required'
  } else if (Number(product.quantity) < 0) {
    errors.quantity = 'Quantity must be non-negative'
  }

  if (!product.supplier?.trim()) {
    errors.supplier = 'Supplier is required'
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  }
}
