import { useState } from 'react';
import {Link, useNavigate} from "react-router-dom";
import React from 'react'
import "./register.css"
import axios from "axios";
import {TextField} from '@mui/material';
import Button from '@mui/material/Button';
import {toast} from "react-toastify";


const Register = () => {
  const [fullName, setFullName] = useState("");
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordAgain, setPasswordAgain] = useState("");
  const [profilePicture, setProfilePicture] = useState(null);
  const [bio, setBio] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e)=>{
    e.preventDefault();
    if(password !==passwordAgain){
        alert("Şifreler Uyuşmuyor!!");
    }else{
        const user={
            fullName,
            userName,
            email,
            password,
            bio,
        }
        if(profilePicture){
            const data = new FormData();
            const fileName = Date.now() + profilePicture.name;
            data.append("name", fileName);
            data.append("file", profilePicture);
            user.profilePicture = fileName;
            try {
                await axios.post("/upload", data);
            } catch (error) {
                console.log(error);
            }

        }
        try {
            const res = await axios.post("/auth/register", user);
            if(res.status === 200){
                toast.success("Kayıt Başarılı Oldu");
                navigate("/login")
            }
        } catch (error) {
            console.error("Registration failed:", error.response?.data || error.message);
            console.log(error);
            
        }
    }
  }


  
  return (
    <div className="auth-page">
        <h1>Sosyal Medya Uygulamasına Hoşgeldiniz!</h1>
        <form className="form" onSubmit={handleSubmit}>
            <h2>Kayıt Ol</h2>
            <div className="form-input">
                <TextField required type="text"  label="İsim" variant="outlined" onChange={(e) => setFullName(e.target.value)} />
            </div>
            <div className="form-input">
                <TextField required type="text"  label="Kullanıcı Adı" variant="outlined" onChange={(e) => setUserName(e.target.value)} />
            </div>
            <div className="form-input">
                <TextField required type="email"  label="Email" variant="outlined" onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div className="form-input">
                <TextField required type="password"  label="Şifre" variant="outlined" onChange={(e) => setPassword(e.target.value)} />
            </div>
            <div className="form-input">
                <TextField required type="password"  label="Şifre Tekrar" variant="outlined" onChange={(e) => setPasswordAgain(e.target.value)} />
            </div>
            <div className="form-input">
                <TextField required type="file"  variant="outlined" onChange={(e) => setProfilePicture(e.target.files[0])} />
            </div>
            <div className="form-input">
                <TextField required type="text"  label="Bio" variant="outlined" onChange={(e) => setBio(e.target.value)} />
            </div>
            <Link to="/login" className="back-login">
            Giriş Sayfasına Dön</Link>
            <Button type="submit" variant="contained" color="success">Kayıt Ol</Button>
        </form>
    </div>
  )
}

export default Register