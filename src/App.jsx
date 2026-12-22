import { useState } from 'react'
import ProductCard from './components/ProductCard'
import './App.css'
import './components/ProductCard/index.css'

const products = [
  { id: 1, name: 'Wireless Headphones', category: 'Audio', price: 79.99, icon: '🎧' },
  { id: 2, name: 'Smart Watch', category: 'Wearables', price: 129.99, icon: '⌚' },
  { id: 3, name: 'Travel Backpack', category: 'Accessories', price: 49.99, icon: '🎒' },
  { id: 4, name: 'Desk Lamp', category: 'Home Office', price: 34.99, icon: '💡' },
  { id: 5, name: 'Mechanical Keyboard', category: 'Computers', price: 89.99, icon: '⌨️' },
]

function App() {
  const [searchText, setSearchText] = useState('')

  const filteredProducts = products.filter((product) => {
    const textToSearch = `${product.name} ${product.category}`.toLowerCase()
    return textToSearch.includes(searchText.toLowerCase())
  })

  return (
    <main className="app">
      <h1>Product List</h1>

      <label className="search-label" htmlFor="product-search">
        Search products
      </label>
      <input
        id="product-search"
        className="search-input"
        type="search"
        value={searchText}
        onChange={(event) => setSearchText(event.target.value)}
        placeholder="Search by name or category"
      />

      <p className="results-count">
        {filteredProducts.length} product{filteredProducts.length === 1 ? '' : 's'} found
      </p>

      {filteredProducts.length > 0 ? (
        <section className="product-grid" aria-live="polite">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </section>
      ) : (
        <p className="no-results">No products match your search.</p>
      )}
    </main>
  )
}

export default App
