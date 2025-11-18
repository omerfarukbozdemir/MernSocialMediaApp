import { useState, useContext } from 'react';
import React from 'react'
import "../register/register.css"
import {TextField,CircularProgress} from '@mui/material';
import Button from '@mui/material/Button';
import {AuthContext} from "../../context/AuthContext.js"
import {loginCall} from "../../apiCalls.js"
import {Link,useNavigate} from "react-router-dom";
const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const {isFetching, dispatch} = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) =>{
    e.preventDefault();
    loginCall({email,password},dispatch);
    navigate("/")

  }

  return (
    <div className="auth-page">
        <h1>Sosyal Medya Uygulamasına Hoşgeldiniz!</h1>
        <form className="form" onSubmit={handleSubmit}>
            <h2>Giriş Yap</h2>
            <div className="form-input">
                <TextField required type="email"  label="Email" variant="outlined" onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div className="form-input">
                <TextField required type="password"  label="Şifre" variant="outlined" onChange={(e) => setPassword(e.target.value)} />
            </div>
            <Link to="/register"  className="back-login">
            Kayıt Sayfasına Git</Link>
            <Button type="submit" variant="contained" color="success">{isFetching ? <CircularProgress style={{width: "25px", height:"25px"}} color="inherit" /> : "Giriş Yap"}</Button>
        </form>
    </div>
  )
}

export default Login