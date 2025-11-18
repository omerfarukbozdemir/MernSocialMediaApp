import { useRef, useState, useEffect, useContext } from "react";
import React from "react";
import "./messenger.css";
import { Conversation } from "../../components/conversation/Conversation";
import Message from "../../components/message/Message";
import { Button } from "@mui/material";
import { io } from "socket.io-client";
import ChatOnline from "../../components/chatonline/ChatOnline";
import axios from "axios";
import { AuthContext } from "../../context/AuthContext.js";

const Messenger = () => {
  const socket = useRef(io("https://ofb-socialmedia-app-082aaefd3e22.herokuapp.com/"));
  const [conversations, setConversations] = useState([]);
  const [currentChat, setCurrentChat] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [arrivalMessage, setArrivalMessage] = useState(null);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const scrollRef = useRef()

  const { user } = useContext(AuthContext);

  useEffect(() => {
    const getConversations = async () => {
      try {
        const res = await axios.get("/conversations/" + user._id);
        setConversations(res.data);
      } catch (error) {
        console.log(error);
      }
    };
    getConversations();
  }, [user._id]);
  useEffect(() => {
    socket.current.emit("addUser", user._id);
    socket.current.on("getUsers",(users) =>{
      setOnlineUsers(user.followings.filter((f) => users.some((u) =>u.userId === f)))
    })
  }, [user])
  
    useEffect(() => {
    const getMessages= async () => {
      try {
        const res = await axios.get("/message/" + currentChat?._id);
        setMessages(res.data);
      } catch (error) {
        console.log(error);
      }
    };
    getMessages();
  }, [currentChat]);

  useEffect(() => {
    socket.current = io("https://ofb-socialmedia-app-082aaefd3e22.herokuapp.com/");
    socket.current.on("getMessage", (data) => {
      setArrivalMessage({
        sender: data.senderId,
        text: data.text,
        createdAt: Date.now(),
      });
    });
  }, []);
  useEffect(() => {
    arrivalMessage &&
      currentChat?.members.includes(arrivalMessage.sender) &&
      setMessages((prev) => [...prev, arrivalMessage]);
  }, [arrivalMessage, currentChat]);



  const handleSubmit = async (e) => {
    e.preventDefault();
    const message = {
      sender: user._id,
      text: newMessage,
      conversationId: currentChat?._id,
    };
    const receiverId = currentChat.members.find(
      (member) => member !== user._id
    );
    socket.current.emit("sendMessage", {
      senderId: user._id,
      receiverId,
      text: newMessage,
    });
    try {
      const res = await axios.post("/message", message);
      setMessages([...messages, res.data]);
      setNewMessage("");
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
   scrollRef.current?.scrollIntoView({behavior : "smooth"});
  }, [messages])
  

  return (
    <div className="messenger">
      <div className="chat-menu">
        <div className="chat-menu-wrapper">
          <input
            type="text"
            className="chat-menu-input"
            placeholder="Arkadaş Ara..."
          />
          {conversations.map((c) => (
            <div onClick={() => setCurrentChat(c)} key={c._id}>
              <Conversation conversation={c} currentUser={user} />
            </div>
          ))}
        </div>
      </div>
      <form className="chat-box" onSubmit={handleSubmit}>
        <div className="chat-box-wrapper">
          {currentChat ? (
            <>
              <div className="chat-box-top">
                {messages.map((m,index) =>(
                  <div ref={scrollRef} key={index}>
                  <Message message={m} own={m.sender === user._id} user={user} currentChat={currentChat} />
                </div>
                ))}
              </div>
              <div className="chat-box-bottom">
                <textarea
                  className="chat-message-input"
                  placeholder="Mesaj yaz..."
                  onChange={(e) => setNewMessage(e.target.value)}
                  value={newMessage}
                ></textarea>
                <Button
                  color="success"
                  variant="contained"
                  className="chat-submit-button"
                  type="submit"
                  onClick={handleSubmit}
                >
                  Gönder
                </Button>
              </div>
            </>
          ) : (
            <h1>Sohbete Başla...</h1>
          )}
        </div>
      </form>
      <div className="chat-online">
        <div className="chat-online-wrapper">
          <h4>Online Kullanıcılar</h4>
          <ChatOnline onlineUsers={onlineUsers} currentId={user._id} setCurrentChat={setCurrentChat} />
        </div>
      </div>
    </div>
  );
};

export default Messenger;
