import React, { useState } from 'react';
import "./style.css";
import { useDispatch } from "react-redux";
import { signin, signup } from '../../actions/auth';
import { useNavigate } from 'react-router-dom';
import Input from './Input';
const initialState = { firstName: '', lastName: '', email: '', password: '', confirmPassword: '' };


const Auth = () => {
  
  const [formData, setFormData] = useState(initialState);
  const history = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [isSignup, setIsSignup] = useState(false);
  const dispatch = useDispatch();

  const handleShowPassword = () => { 
    setShowPassword(!showPassword);
  };
 
  const handleSubmit = (e) => {
    e.preventDefault();

    if (isSignup) {
      dispatch(signup(formData, history));
    } else {
      dispatch(signin(formData, history));
    }
  };
  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const switchMode = () => {
    setIsSignup((prevIsSignup) => !prevIsSignup);
    setShowPassword(false);
  };

  return (
    <div className="container">
      <div className="paper">
        <div className="avatar">
          <i className="lock-icon">🔒</i>
        </div>
        <h1>{isSignup ? "Sign up" : "Sign in"}</h1>
        <form className="form" onSubmit={handleSubmit}>
          <div className="grid-container">
            {isSignup && (
              <div className="nameinput">
                <div className="input-half">
                  <label>First Name</label>
                  <input name="firstName" autoFocus onChange={handleChange} />
                </div>
                <div className="input-half">
                  <label>Last Name</label>
                  <input name="lastName" onChange={handleChange} />
                </div>
              </div>
            )}
            <div className="input-full">
              <label>Email Address</label>
              <input name="email" type="email" onChange={handleChange} />
            </div>
            <div className="password-container">
              <label>Password</label>
              <div className="input-wrapper">
                <input
                  name="password"
                  type={showPassword ? "text" : "password"}
                  onChange={handleChange}
                />
                <button
                  type="button"
                  className="show-password-btn"
                  onClick={handleShowPassword}
                >
                  {showPassword ? "👁️" : "🙈"}
                </button>
              </div>
            </div>

            {isSignup && (
              <div className="input-full">
                <label>Repeat Password</label>
                <input
                  name="confirmPassword"
                  type="password"
                  onChange={handleChange}
                />
              </div>
            )}
          </div>
          <button type="submit" className="submit-button">
            {isSignup ? "Sign Up" : "Sign In"}
          </button>
          <button type="button" onClick={switchMode}>
            {isSignup
              ? "Already have an account? Sign in"
              : "Don't have an account? Sign Up"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Auth;
