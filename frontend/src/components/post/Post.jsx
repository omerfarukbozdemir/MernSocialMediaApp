import { useEffect, useState, useContext } from "react";
import React from "react";
import "./post.css";
import { Avatar, IconButton, Menu, MenuItem } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete"
import { Link } from "react-router-dom";
import FavoriteIcon from "@mui/icons-material/Favorite";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import TimeAgo from "react-timeago";
import turkishStrings from "react-timeago/lib/language-strings/tr";
import buildFormatter from "react-timeago/lib/formatters/buildFormatter";
import axios from "axios";
import { AuthContext } from "../../context/AuthContext.js";
import { toast } from "react-toastify";
const Post = ({ top, bottom, post }) => {
  const formatter = buildFormatter(turkishStrings);

  const [user, setUser] = useState([]);
  const [like, setLike] = useState(post.likes.length);
  const [isLiked, setIsLiked] = useState(false);
  const { user: currentUser } = useContext(AuthContext);
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const PF = process.env.REACT_APP_PUBLIC_FOLDER;
  useEffect(() => {
    const getUser = async () => {
      const res = await axios.get("/users?userId=" + post.userId);
      setUser(res.data);
    };
    getUser();
  }, [post.userId]);

  useEffect(() => {
    setIsLiked(post.likes.includes(currentUser._id));
  }, [currentUser._id, post.likes]);

  const likeHandler = async () => {
    try {
      await axios.put("/posts/" + post._id + "/like", {
        userId: currentUser._id,
      });
    } catch (error) {
      console.log(error);
    }
    setLike(isLiked ? like - 1 : like + 1);
    setIsLiked(!isLiked);
  };
  const deleteHandler = async () => {
    try {
      if (window.confirm("Sileceğinizden Emin Misiniz?")) {
        const res = await axios.delete("/posts/" + post._id, {
          data: {
            userId: currentUser._id,
          },
        });
        if (res.status === 200) {
          toast.success(res.data);
          window.location.reload();
        }
      }
    } catch (error) {
      console.log(error);
    }
  };
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <div className="post-wrapper">
      {top && (
        <div className="post-header">
          <div className="post-header-left">
            <Link to={"/profile/" + user.userName}>
              <Avatar
                src={user.profilePicture && PF + user.profilePicture}
                sx={{ width: 32, height: 32 }}
              />
            </Link>
            <Link to={"/profile/" + user.userName} className="profile-username">
              {user.userName}
            </Link>
          </div>
          <div className="post-header-right">
            <button onClick={handleClick}>
              <MoreHorizIcon />
            </button>
            <Menu anchorEl={anchorEl} open={open} onClose={handleClose}>
              <MenuItem onClick={handleClose}>
                <IconButton color="error" onClick={deleteHandler}>
                  <DeleteIcon fontSize="inherit" />
                </IconButton>
              </MenuItem>
            </Menu>
          </div>
        </div>
      )}
      <div className="post-image">
        <img src={post && PF + post.img} alt="Post Img" />
      </div>
      {bottom && (
        <div className="post-bottom">
          <div className="post-like">
            <button onClick={likeHandler}>
              <FavoriteIcon
                className={`post-like-icon ${isLiked && "active"}`}
              />
            </button>
          </div>
          <div className="post-like-count">
            <span>
              {like}
              {like > 1 ? " likes" : " like"}{" "}
            </span>
          </div>
          <div className="post-content">
            <Link to={"/profile/" + user.userName} className="profile-username">
              {user.userName}
            </Link>
            <span className="post-text">{post.desc}</span>
          </div>

          <div className="post-time">
            <TimeAgo date={post.createdAt} formatter={formatter} />{" "}
          </div>
        </div>
      )}
    </div>
  );
};

export default Post;
