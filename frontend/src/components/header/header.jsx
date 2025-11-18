import { useState, useEffect, useContext } from 'react';
import React from "react";
import Logo from "../logo/Logo";
import SearchIcon from "@mui/icons-material/Search";
import HomeIcon from "@mui/icons-material/Home";
import ChatIcon from "@mui/icons-material/Chat";
import AddBoxIcon from "@mui/icons-material/AddBox";
import { Avatar, Box } from "@mui/material";
import { Link } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";


import "./header.css";
import axios from "axios";
import ClickAwayListener from "@mui/material/ClickAwayListener"
const Header = ({ handleOpen }) => {
  const { user: currentUser } = useContext(AuthContext);
  const [users, setUsers] = useState("");
  const [search, setSearch] = useState("");
  const [userFilter, setUserFilter] = useState("");
   const [open, setOpen] = useState(false);

  const handleClick = () => {
    setOpen((prev) => !prev);
  };

  const handleClickAway = () => {
    setOpen(false);
  };

  useEffect(() => {
    const getUsersList = async () =>{
        const res = await axios.get("/users/list");
        setUsers(res.data);
    };
    getUsersList();
  }, [])
  const handleSearch = (e) =>{
    setSearch(e.target.value);
    setUserFilter(
        users.filter((user) => user.userName.includes(e.target.value))
    );
    
  }
  
  
  const PF = process.env.REACT_APP_PUBLIC_FOLDER;
  
  return (
    <div className="header-wrapper">
      <div className="container">
        <div className="header">
          <Logo />
          <ClickAwayListener onClickAway={handleClickAway}>
            
          <Box sx={{ position: "relative" }}>
            <div className="search">
              <SearchIcon className="search-icon" />
              <input type="text" placeholder="Search" onChange={handleSearch} onClick={handleClick} />
              {open ? <div className="search-result-wrapper">
                <div className="search-result">
                  <div>
                   {userFilter.length > 0 ? userFilter.slice(0,3).map((user) =>(
                    <Link to={"/profile/" + user.userName} className="search-result-link" key={user._id} onClick={() => setOpen(false)}>
                      <Avatar
                        src={user.profilePicture && PF + user.profilePicture}
                        sx={{ width: 28, height: 28  }}
                      />
                      <div style={{display: "flex", flexDirection:"column",lineHeight:"1",fontSize:"12px",}}>
                        <b>{user.userName}</b>
                        <span>{user.fullName}</span>
                      </div>
                    </Link>
                   )) : <div className="search-result-text"> 
                   {search.length > 0 ? "Aradığın Kullanıcı Bulunmadı..." : "Kullanıcı Ara..."}
                   </div>}
                  </div>
                </div>
              </div> : null}
            </div>
          </Box>
          </ClickAwayListener>

          <div className="header-links">
            <Link to="/">
              <HomeIcon className="icon" />
            </Link>
            <Link to="/messenger">
              <ChatIcon className="icon" />
            </Link>

            <AddBoxIcon
              className="icon"
              style={{ cursor: "pointer" }}
              onClick={handleOpen}
            />

            <Link to={`/profile/${currentUser.userName}`}>
              <Avatar
                alt="username"
                src={currentUser.profilePicture ? PF + currentUser.profilePicture : ""}
                sx={{ width: 28, height: 28 }}
              />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
