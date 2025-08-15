"use client"; 
import styles from "../styles/Main.module.css";
import { useState } from "react";
import Image from "next/image";

export default function ProductPage({ initialProducts = [] }) {
  // Set sidebar closed by default
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [openCategory, setOpenCategory] = useState(null);
  // Use server-fetched products instead of client-side fetching
  const [products] = useState(initialProducts);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
  const toggleCategory = (category) =>
    setOpenCategory(openCategory === category ? null : category);

  const [sortOrder, setSortOrder] = useState('high-to-low');
  
  // Client-side sorting of server-fetched data
  const sortedProducts = [...products].sort((a, b) => 
    sortOrder === 'high-to-low' ? b.price - a.price : a.price - b.price);

  return (
    <div className={`${styles['product-page']} ${sidebarOpen ? styles['sidebar-open'] : ''}`}>
      <div className={styles['maintitle-bar']}>
        <button className={styles['sidebar-toggle']} onClick={toggleSidebar}>
          ☰ Filters
        </button>
        <h1>Discover Our Products</h1>
        <select 
          value={sortOrder} 
          onChange={(e) => setSortOrder(e.target.value)}
          className={styles.select}>

      <option value="high-to-low">High to Low</option>
        <option value="low-to-high">Low to High</option>
        </select>
      </div>

      <div className={styles.container}>
        {/* Overlay that appears when sidebar is open */}
        <div 
          className={`${styles.overlay} ${sidebarOpen ? styles['overlay-visible'] : ''}`}
          onClick={toggleSidebar}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Escape' && toggleSidebar()}
          aria-label="Close sidebar"
        />
        
        {/* Sidebar work idhar*/}
        <aside className={`${styles.sidebar} ${sidebarOpen ? styles.open : ''}`}>
          <button 
            className={styles['close-btn']} 
            onClick={toggleSidebar}
            aria-label="Close sidebar"
          >
            ✕
          </button>

          <h3 className={styles['filter-title']}>IDEAL FOR</h3>
          <button className={styles['filter-button']} onClick={() => toggleCategory("Men")}>Men</button>
          {openCategory === "Men" && (
            <div className={styles['category-content']}>Shirts, Pants, Jackets</div>
          )}

          <h3 className={styles['filter-title']}>OCCASION</h3>
          <button className={styles['filter-button']} onClick={() => toggleCategory("Casual")}>Casual</button>
          {openCategory === "Casual" && (
            <div className={styles['category-content']}>T-Shirts, Jeans</div>
          )}

          <h3 className={styles['filter-title']}>FABRIC</h3>
          <button className={styles['filter-button']} onClick={() => toggleCategory("Cotton")}>Cotton</button>
          {openCategory === "Cotton" && (
            <div className={styles['category-content']}>Soft, breathable fabric</div>
          )}

          <h3 className={styles['filter-title']}>PATTERN</h3>
          <button className={styles['filter-button']} onClick={() => toggleCategory("Striped")}>Striped</button>
          {openCategory === "Striped" && (
            <div className={styles['category-content']}>Bold & subtle stripes</div>
          )}
        </aside>

        {/* Products jb csr use krra tha */}
        <section className={styles.products} id="products-container">
          {sortedProducts.length === 0 ? (
            <p>Loading products...</p>
          ) : (
            sortedProducts.map((product) => (
              <div key={product.id} className={styles['product-card']}>
                <div className={styles['image-container']}>
                  <Image
                    src={product.thumbnail || product.images?.[0] || '/next.svg'}
                    alt={product.title}
                    width={200}
                    height={200}
                    className={styles['product-image']}
                    priority
                  />
                </div>
                <h4 className={styles['product-title']}>{product.title}</h4>
                <h6>Sign in to see product pricing ❤️</h6>
                <p className={styles['product-price']}>${product.price}</p>
              </div>
            ))
          )}
        </section>
      </div>
      <style jsx global>{`
        body {
          margin: 0;
          padding: 0;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI',
          Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue',
           sans-serif;
        }
        * {
          box-sizing: border-box;
        }
      `}</style>
</div>
);
}
