import { useState } from 'react';
import { CartContext } from './context/CartContext';
import Home from './Home/Home';
import Cart from './Cart/Cart';
import LoginPage from './LoginPage/LoginPage';
import Header from './Header/Header';
import NotFound from './NotFound/NotFound';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';

function AppWrapper({ isDarkMode, setIsDarkMode }) {
  const location = useLocation();

  const showHeaderPaths = ['/home', '/cart'];
  const shouldShowHeader = showHeaderPaths.includes(location.pathname);

  return (
    <>
      {shouldShowHeader && (
        <Header isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
      )}
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/home" element={<Home isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />} />
        <Route path="/cart" element={<Cart isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

function App() {
  const [cartBooks, setCartBooks] = useState([]);
  const [isDarkMode, setIsDarkMode] = useState(false);

  return (
    <CartContext.Provider value={{ cartBooks, setCartBooks }}>
      <BrowserRouter>
        <AppWrapper isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
      </BrowserRouter>
    </CartContext.Provider>
  );
}

export default App;

