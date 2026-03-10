import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Main from "./pages/mainPage";
import SearchResult from "./pages/searchResultPage";
import Test from "./pages/testPage";
import Catalog from "./pages/catalogPage";
import Category from "./pages/categoryPage"
import Product from "./pages/productPage";
import Orders from "./pages/ordersPage";
import Favorites from "./pages/favoritesPage";
import ShoppingCart from "./pages/shCartPage";
import Delivery from "./pages/deliveryPage";
import AboutCompany from "./pages/aboutCompanyPage";
import Contacts from "./pages/contactsPage";
import Vacancies from "./pages/vacanciesPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Main />}/>
        <Route path="/search" element={<SearchResult />}/>
        <Route path="/test" element={<Test />}/>
        <Route path="/catalog" element={<Catalog />}/>
        <Route path="/category" element={<Category />}/>
        <Route path="/product" element={<Product />}/>
        <Route path="/orders" element={<Orders />}/>
        <Route path="/favorites" element={<Favorites />}/>
        <Route path="/shoppingcart" element={<ShoppingCart />}/>
        <Route path="/delivery" element={<Delivery />}/>
        <Route path="/aboutcompany" element={<AboutCompany />}/>
        <Route path="/vacancies" element={<Vacancies />}/>
        <Route path="/contacts" element={<Contacts />}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
