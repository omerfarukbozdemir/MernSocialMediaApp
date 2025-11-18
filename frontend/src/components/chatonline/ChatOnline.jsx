import { useState, useEffect } from 'react';
import React from 'react'
import "./chatonline.css"
import { Avatar } from "@mui/material";
import axios from "axios";

const ChatOnline = ({onlineUsers, currentId, setCurrentChat}) => {
    const [friends, setFriends] = useState([]);
    const [onlineFriends, setOnlineFriends] = useState([]);

    const PF = process.env.REACT_APP_PUBLIC_FOLDER;
    useEffect(() => {
      const getFriends = async() =>{
        const res = await axios.get("/users/friends/" + currentId)
        setFriends(res.data);
      }
      getFriends();
      
    }, [currentId])

    useEffect(() => {
      setOnlineFriends(friends.filter((f) => onlineUsers.includes(f._id)))
      
    }, [friends,onlineUsers])
    
  return (
    <div className="chat-online">
        
        {onlineFriends.map((o) =>(
          <div className="chat-online-friends" key={o._id}>
            <div className="chat-online-img-container">
                 <Avatar
              src={o.profilePicture && PF + o.profilePicture}
              sx={{ width: 40, height: 40 }}
            />
            <span className="chat-online-badge">

            </span>
            </div>
            <div className="chat-online-name">{o.userName}</div>
        </div>
        ))}
    </div>
  )
}

export default ChatOnline