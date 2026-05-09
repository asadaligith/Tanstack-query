
import './App.css'
import axios from 'axios'
import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'

// Async function to fetch products with proper error handling
const fetchAllProducts = async () => {
  try {
    const response = await axios.get('https://api-create-nine.vercel.app/products', {
      timeout: 10000, // 10 second timeout
    })
    
    if (!response.data || !response.data.products) {
      throw new Error('Invalid data format received')
    }
    
    return response.data
  } catch (err) {
    throw new Error(err.response?.data?.message || err.message || 'Failed to fetch products')
  }
}

// Product Card Component
function ProductCard({ product }) {
  return (
    <div className="product-card">
      <img src={product.thumbnail} alt={product.title} />
      <h3>{product.title}</h3>
      <p className="description">{product.description}</p>
      <p className="price">${product.price}</p>
      <p className="rating">⭐ {product.rating}</p>
      <button className="add-btn">Add to Cart</button>
    </div>
  )
}

// Render products without map - using forEach alternative
function renderProductsWithoutMap(products) {
  const productElements = []
  
  let i = 0
  while (i < products.length) {
    const product = products[i]
    productElements.push(
      <ProductCard key={product.id} product={product} />
    )
    i++
  }
  
  return productElements
}

function App() {
  const [cartCount, setCartCount] = useState(0)

  // Configure useQuery with proper state management
  const { 
    data, 
    isLoading, 
    isError, 
    error,
    refetch,
    isFetching,
    isPending
  } = useQuery({
    queryKey: ['products'],
    queryFn: fetchAllProducts,
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes (formerly cacheTime)
    retry: 3, // Retry 3 times on failure
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
  })

  // Handle loading states
  const showLoadingUI = isPending || (isLoading && !data)
  const showErrorUI = isError && !isLoading
  const showDataUI = data && !isError

  return (
    <div className="app-container">
      <div className="header">
        <h1>📦 Products Store</h1>
        <div className="cart-info">
          🛒 Cart Items: <span>{cartCount}</span>
        </div>
      </div>

      {/* Loading State */}
      {showLoadingUI && (
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading products...</p>
        </div>
      )}

      {/* Fetching Indicator */}
      {isFetching && !isPending && (
        <div className="refetching">Updating products...</div>
      )}

      {/* Error State */}
      {showErrorUI && (
        <div className="error">
          <h2>❌ Error Loading Products</h2>
          <p>{error?.message || 'Something went wrong. Please try again.'}</p>
          <button onClick={() => refetch()} className="retry-btn">
            🔄 Retry
          </button>
        </div>
      )}

      {/* Products Grid */}
      {showDataUI && data.products && data.products.length > 0 ? (
        <>
          <div className="products-info">
            Total Products: <strong>{data.products.length}</strong>
          </div>
          <div className="products-grid">
            {renderProductsWithoutMap(data.products)}
          </div>
        </>
      ) : (
        showDataUI && (
          <div className="no-products">
            <p>No products available</p>
          </div>
        )
      )}
    </div>
  )
}

export default App
