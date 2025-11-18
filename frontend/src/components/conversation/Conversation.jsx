import { useState, useEffect } from 'react';
import React from 'react'
import "./conversation.css"
import { Avatar } from "@mui/material";
import axios from "axios";
export const Conversation = ({conversation, currentUser}) => {
  const[user, setUser] = useState([]);
  const PF = process.env.REACT_APP_PUBLIC_FOLDER;

  useEffect(() => {
   const friendId = conversation.members.find((m) =>m !== currentUser._id)

   const getUser = async() =>{
    try {
      const res = await axios.get("/users?userId="+ friendId)
      setUser(res.data);
    } catch (error) {
      console.log(error);
      
    }
   }
   getUser();
  }, [conversation,currentUser])
  
  return (
    <div className="conversation">
        <Avatar className="conversation-img" src={user?.profilePicture && PF + user.profilePicture} sx={{}}/>
        <div className="conversation-name">
            {user.userName}
        </div>
    </div>
  )
}
