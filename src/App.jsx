import { BrowserRouter, Route, Routes } from "react-router-dom"
import Products from "./components/Products"
import ProductDetails from "./components/ProductDetails"
import Home from "./components/Home"
function App() {

  return (
    <>
    <Home/>
      <BrowserRouter>
      <Routes>
         <Route path="/" element={<Products/>}/>
         <Route path="/mapproduct/:id" element={<ProductDetails/>}/>
      </Routes>
      </BrowserRouter>
    </>
  )
}
export default App
