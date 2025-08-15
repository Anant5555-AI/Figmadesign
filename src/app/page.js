import Navbar from "@/components/Navbar";
import ProductPage from "@/components/ProductPage";
import Footer from "@/components/Footer";
import { getProducts } from "./products";

// This is a Server Component that fetches data
//  on the server
export default async function Home() {
  // Fetch products on the server
  const products = await getProducts();
  
  return (
    <>
      <Navbar/>
      <ProductPage initialProducts={products}/>
      <Footer/>
    </>
  );
}
