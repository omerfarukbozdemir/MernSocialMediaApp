import { useContext, useState, useEffect } from "react";
import React from "react";
import "./rightbox.css";
import { Avatar } from "@mui/material";
import { Button } from "@mui/material";
import { Link } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext.js";
import ArrowCircleRightOutlinedIcon from "@mui/icons-material/ArrowCircleRightOutlined";
import axios from "axios";

const RightBox = () => {
  const [friends, setFriends] = useState([]);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const getFriends = async () => {
      try {
        const res = await axios.get("/users/friends/" + user._id);
        setFriends(res.data);
      } catch (error) {
        console.log(error);
      }
    };
    getFriends();
  }, [user._id]);

  const PF = process.env.REACT_APP_PUBLIC_FOLDER;

  return (
    <div className="right-box">
      <div className="account">
        <Link to={"/profile/" + user.userName}>
          <Avatar
            src={user.profilePicture && PF + user.profilePicture}
            sx={{ width: 56, height: 56 }}
          />
        </Link>
        <div className="account-titles">
          <Link to={"/profile/" + user.userName}>{user.userName}</Link>
          <span>{user.fullName}</span>
        </div>
      </div>
      <span className="friends-title">Takip Ettiklerim</span>
      <ul className="friends-list">
        {friends && friends.map((friend) =>(
          <li className="friend-item" key={friend._id}>
          <div className="friend-item-left">
            <Link to={"/profile/" + friend.userName} >
              <Avatar
                src={friend.profilePicture && PF + friend.profilePicture}
                sx={{ width: 40, height: 40 }}
              />
            </Link>
            <div className="friend-username">
              <Link to={"/profile/" + friend.userName}>{friend.userName}</Link>
              <span>{friend.fullName}</span>
            </div>
          </div>
          <div className="friend-item-right">
            <Button
              component={Link}
              to={"/profile/" + friend.userName}
              variant="contained"
              endIcon={<ArrowCircleRightOutlinedIcon />}
              size="small"
            >
              Profile Git
            </Button>
          </div>
        </li>
        ))}
      </ul>
    </div>
  );
};

export default RightBox;
