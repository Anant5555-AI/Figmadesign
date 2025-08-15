// Server Component for fetching products
async function getProducts() {
  try {
    const res = await fetch("https://dummyjson.com/products", { cache: 'no-store' });
    if (!res.ok) {
      throw new Error('Failed to fetch products');
    }
    const data = await res.json();
    return data.products;
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
}

export { getProducts };