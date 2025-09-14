import './Home.css';
import Header from '../Header/Header';
import { useState, useContext } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { CartContext } from '../context/CartContext';


const booksList = [
  {
    id: uuidv4(),
    title: "General Knowledge Handbook",
    author: "Dr. R. Sharma",
    description: "A compact guide to all essential general knowledge topics.",
    imageUrl: "https://i.pinimg.com/originals/02/a3/9a/02a39a8fd13d2f7e3ae8e60ae86aeb6f.jpg"
  },
  {
    id: uuidv4(),
    title: "Primary General Knowledge",
    author: "Meena Agarwal",
    description: "Tailored for primary students to grasp general knowledge fundamentals.",
    imageUrl: "https://4.imimg.com/data4/XD/SF/MY-4676276/primary-general-knowledge-book-500x500.jpg"
  },
  {
    id: uuidv4(),
    title: "Vikas GK for Class 5",
    author: "Suresh Kumar",
    description: "A well-illustrated GK book for young learners in grade 5.",
    imageUrl: "https://5.imimg.com/data5/FE/JA/GLADMIN-22623766/vikas-general-knowledge-class-5-500x500.png"
  },
  {
    id: uuidv4(),
    title: "The Computer Science Book",
    author: "Code Academy",
    description: "Comprehensive guide covering the basics to advanced computer science.",
    imageUrl: "https://thecomputersciencebook.com/images/cover-new.png"
  },
  {
    id: uuidv4(),
    title: "Types of Books Explained",
    author: "Bright Learn Team",
    description: "Explains various types of books and their uses in a fun way.",
    imageUrl: "https://learnbright.org/wp-content/uploads/2021/10/Types_of_Books-600x776.jpg"
  },
  {
    id: uuidv4(),
    title: "Fun with Learning: All Subjects",
    author: "Scholars Hub",
    description: "Perfect companion for students to excel in multiple subjects.",
    imageUrl: "https://m.media-amazon.com/images/I/71L9dmsWQmL._SL1500_.jpg"
  },
  {
    id: uuidv4(),
    title: "Stanley's Colors",
    author: "Joe Eckstein",
    description: "A colorful book teaching children about different colors.",
    imageUrl: "https://www.joeeckstein.com/wp-content/uploads/2015/11/stanleys-colors.jpg"
  },
  {
    id: uuidv4(),
    title: "Advanced Science Concepts",
    author: "Dr. A. Iyer",
    description: "In-depth explanation of science topics for middle schoolers.",
    imageUrl: "https://arspublications.com/wp-content/uploads/2019/05/a-600x791.jpg"
  },
  {
    id: uuidv4(),
    title: "Learn Programming the Easy Way",
    author: "Hackr Team",
    description: "Start your programming journey with this step-by-step guide.",
    imageUrl: "https://cdn.hackr.io/uploads/posts/attachments/16431216080SuUqgLuUG.png"
  },
  {
    id: uuidv4(),
    title: "Computer Networks - Beginner Guide",
    author: "Ravi Prasad",
    description: "Introduction to networking concepts for new learners.",
    imageUrl: "https://arspublications.com/wp-content/uploads/2019/05/COMPUTER-NETWORKS-B-300x396.jpg"
  },
  {
    id: uuidv4(),
    title: "Mastering Python Programming",
    author: "James Knight",
    description: "Complete Python guide with practical examples and projects.",
    imageUrl: "https://m.media-amazon.com/images/I/81sYyPauSgL._SL1500_.jpg"
  },
  {
    id: uuidv4(),
    title: "Data Structures (Anna University)",
    author: "P. Sudharsan",
    description: "Detailed textbook on data structures for Anna University syllabus.",
    imageUrl: "https://www.madrasshoppe.com/133897-large_default/data-structures-for-anna-university-cse-it-course-pb-2020-p-sudharsan.jpg"
  },
  {
    id: uuidv4(),
    title: "Data Structures - Revised Edition",
    author: "P. Sudharsan",
    description: "Updated edition of data structures for IT & CSE students.",
    imageUrl: "https://www.madrasshoppe.com/133897-large_default/data-structures-for-anna-university-cse-it-course-pb-2020-p-sudharsan.jpg"
  },
  {
    id: uuidv4(),
    title: "Introduction to AI & ML",
    author: "Sneha Rajan",
    description: "Get started with AI and ML using this beginner-friendly book.",
    imageUrl: "https://m.media-amazon.com/images/I/61pA6MuYVJL._SL1100_.jpg"
  },
  {
    id: uuidv4(),
    title: "Operating Systems (AU - IV Sem)",
    author: "Kouser R",
    description: "Covers core Operating Systems concepts for IV Sem CSE/IT students.",
    imageUrl: "https://www.madrasshoppe.com/27991-large_default/operating-systems-for-au-be-btech-iv-sem-cse-it-kouser-r.jpg"
  }
];

function Home({isDarkMode, setIsDarkMode}) {
  console.log(isDarkMode);
    const [booksListState, setBooksListState] = useState(booksList);
    const { cartBooks, setCartBooks } = useContext(CartContext);
    const onHandleSearch = (event) => {
        const filteredBooks = booksList.filter(book =>(
            book.title.toLowerCase().includes(event.target.value.toLowerCase()) ||
            book.author.toLowerCase().includes(event.target.value.toLowerCase())
        ))
        setBooksListState(filteredBooks);
    }
    const onBorrowBooks = (id) => {
        setCartBooks(newBooks =>[...newBooks, booksListState.find(book => book.id === id)]);
        alert("Book added to cart successfully!");
    }
    console.log(cartBooks);
    return(
        <div className="home-container">
        <div className='header-container'>
        <Header isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
        </div>
            
        <div className={isDarkMode ? 'home-content dark-theme' : 'home-content light-theme'}>
            <h1 className={isDarkMode?'home-heading':'home-light-heading'}>Welcome to the Digital Library</h1>
            <input type="text" placeholder='Search for books..' className='input' onChange={onHandleSearch}/>
            <div className="books-list">
            {booksListState.length === 0 ? (
                <div>
                <p className={isDarkMode?"no-books-message":"no-books-light-message"}><strong>Books Not Found...</strong></p>
                <img src="https://clipart-library.com/img/1997880.gif" alt="No Books Found" className="no-books-image" />
                </div>
            ):(
          booksListState.map(each_book => (
            <div className="book-card" key={each_book.id}>
              <img src={each_book.imageUrl} alt={each_book.title} className="book-image" />
              <h2 className="book-title">{each_book.title}</h2>
              <p className="book-author"><strong>{each_book.author}</strong></p>
              <p className="book-description">{each_book.description}</p>
              <button className ="borrow-button" onClick = {()=>onBorrowBooks(each_book.id)}>Borrow</button>
            </div>
          ))
          )}
        </div>
        </div>
        </div>
    )

}

export default Home;