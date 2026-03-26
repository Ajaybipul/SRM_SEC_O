import { Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import Navbar from "./components/Navbar";
import Product from "./components/Product";

import Time from "./components/Time";
import ProductCards from "./components/Products";
import RegisterPage from "./pages/RegisterPage";
import LoginPage from "./pages/LoginPage";
import ThreeScene from "./components/ThreeScene";
import Child from "./components/Child";
import { UserContext } from "./Utils/UserContext";
export default function App() {
     const user = "John Doe";
  return (
 
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/products/:id" element={<Product />} />
        <Route path="/time" element={<Time />} />
        <Route path="/three" element={<ThreeScene/>}/>
       <Route path ="/products" element={<ProductCards />} />
            <Route path ="/child" element={  <UserContext.Provider value={user}>
      <Child />
    </UserContext.Provider>} />
      </Routes>
    </>
  );
}
