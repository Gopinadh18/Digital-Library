import './LoginPage.css';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function LoginPage() {
  const [nameError, setNameError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const onHandleSubmit = (event) => {
    event.preventDefault();
    let isValid = true;

    if (username.trim() === '') {
      setNameError('*Please enter your name');
      isValid = false;
    }

    if (password.trim() === '') {
      setPasswordError('*Please enter your password');
      isValid = false;
    } else if (password.length < 8) {
      setPasswordError('*Password should be 8 characters long');
      isValid = false;
    }

    if (isValid) {
      navigate('/Home');
    }
  };

  const onChangeUserName = (event) => {
    setUsername(event.target.value);
    if (event.target.value === '') {
      setNameError('*Please enter your name');
    } else {
      setNameError('');
    }
  };

  const onChangePassword = (event) => {
    setPassword(event.target.value);
    if (event.target.value === '') {
      setPasswordError('*Please enter your password');
    } else if (event.target.value.length < 8) {
      setPasswordError('*Password should be 8 characters long');
    } else {
      setPasswordError('');
    }
  };

  return (
    <div className="Login-container">
      <div className="left-container">
        <img
          src="https://clipground.com/images/logo-library-6.png"
          alt="library logo"
          className="logo-image"
        />
        <h1 className="heading">Digital Library</h1>
      </div>
      <div className="right-container">
        <div className="Card">
          <form onSubmit={onHandleSubmit}>
            <img
              src="https://i.ytimg.com/vi/ktChY9UItso/maxresdefault.jpg"
              alt="image-logo"
              className="image-logo"
            />
            <h2 className="login-heading">Please Login</h2>
            <div className="input-container">
              <label htmlFor="name" className="label">UserName</label>
              <input
                type="text"
                placeholder="Enter Your Name"
                id="name"
                className="input"
                onChange={onChangeUserName}
              />
              {nameError && <p className="error-message">{nameError}</p>}
            </div>
            <div className="input-container">
              <label htmlFor="password" className="label">Password</label>
              <input
                type="password"
                placeholder="Enter your Password"
                id="password"
                className="input"
                onChange={onChangePassword}
              />
              {passwordError && <p className="error-message">{passwordError}</p>}
            </div>
            <button type="submit" className="login-button">Login</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;