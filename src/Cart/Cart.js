import './Cart.css';
import Header from '../Header/Header';
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';


function Cart({isDarkMode, setIsDarkMode}) {
  const { cartBooks, setCartBooks } = useContext(CartContext);
  console.log(cartBooks);
  const onHandleReturn = (id) => {
    const updatedCart = cartBooks.filter(book => book.id !== id);
    setCartBooks(updatedCart);
    alert("Book returned successfully!");
  }
  return (
    <div className={isDarkMode?"home-container":"home-darck-container"}>
      <div className="header-container">
        <Header isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
      </div>

      <div className="home-content">
        <h1 className = "borrowed-heading">Your Borrowed Books</h1>

        {cartBooks.length === 0 ? (
          <div>
            <p className={isDarkMode?"no-books-message":"no-books-message-light"}><strong>No Books Borrowed Yet...</strong></p>
            <img
              src="https://img.freepik.com/premium-psd/empty-cart-shopping-commerce-3d-illustration_66255-2017.jpg"
              alt="No Books Found"
              className="no-books"
            />
          </div>
        ) : (
          <div className="books-list">
            {cartBooks.map(book => (
              <div className="book-card" key={book.id}>
                <img src={book.imageUrl} alt={book.title} className="book-image" />
                <h2 className="book-title">{book.title}</h2>
                <p className="book-author"><strong>{book.author}</strong></p>
                <p className="book-description">{book.description}</p>
                <button type ="button" className="return-button" onClick = {() =>{onHandleReturn(book.id)}}>Return</button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Cart;
