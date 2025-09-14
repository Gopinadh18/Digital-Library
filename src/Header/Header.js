import './Header.css';
import { MdOutlineLocalLibrary } from "react-icons/md";
import { CiLight } from "react-icons/ci";
import { MdDarkMode } from "react-icons/md";
import { useNavigate } from 'react-router-dom';



function Header({isDarkMode,setIsDarkMode}) {
    const navigate = useNavigate();
    const onHandleClick = () => {
    navigate('/Home');
    }
    const onHandleToCart = () => {
        navigate('/Cart');
    }
    const onHandleLogout = () => {
        navigate('/', { replace: true });
    } 
    const onHandleTheme = () => {
  setIsDarkMode(prev => !prev);
};
  
    return(
    <nav className="header">
     <MdOutlineLocalLibrary className='icon' onClick={onHandleClick}/>
     <div className='home-card-button-container'>
     <button className = "home-button" onClick={onHandleClick}>home</button>
     <button className="cart-button" onClick={onHandleToCart}>Cart</button>
     </div>
      <div className='theme-logout-container'>
      {isDarkMode ? (
 <button className = "light-icon" onClick={onHandleTheme}><CiLight className = "icon"/></button> 
) : (
 <button className="dark-icon" onClick={onHandleTheme}><MdDarkMode  className = "icon"/></button> 
)}
      <button className="log-out-button" onClick={onHandleLogout}>Logout</button>
      </div>
    </nav>
    )
}

export default Header;