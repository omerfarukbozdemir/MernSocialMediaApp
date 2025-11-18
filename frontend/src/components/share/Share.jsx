import { useState, useContext, useRef } from "react";

import React from "react";
import "./share.css";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";
import Button from "@mui/material/Button";
import { Avatar } from "@mui/material";
import AddPhotoAlternateOutlinedIcon from "@mui/icons-material/AddPhotoAlternateOutlined";
import VideoLibraryOutlinedIcon from "@mui/icons-material/VideoLibraryOutlined";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import ShortTextOutlinedIcon from "@mui/icons-material/ShortTextOutlined";
import CancelOutlinedIcon from "@mui/icons-material/CancelOutlined";
import { AuthContext } from "../../context/AuthContext.js";
import {toast} from "react-toastify";
import axios from "axios";

const Share = ({ open, handleClose }) => {
  const [file, setFile] = useState(null);
  const { user } = useContext(AuthContext);
   const PF = process.env.REACT_APP_PUBLIC_FOLDER;
  const desc = useRef();

  const submitHandler = async (e) => {
    e.preventDefault();
    const newPost = {
      userId: user._id,
      desc: desc.current.value,
    };
    if (file) {
      const data = new FormData();
      const fileName = Date.now() + file.name;
      data.append("name", fileName);
      data.append("file", file);
      newPost.img = fileName;
      try {
        await axios.post("/upload", data);
      } catch (error) {
        console.log(error);
      }
    }
    try {
      const res = await axios.post("/posts/" , newPost)
      if(res.status === 200){
        toast.success(res.data);
        window.location.reload();
      }
    } catch (error) {
      console.log(error);
      
    }
  };

  return (
    <>
      <Modal open={open} onClose={handleClose} className="modal">
        <Box className="modal-box">
          <div className="modal-head">
            <Typography variant="span">Yeni Gönderi Oluştur</Typography>
          </div>
          <form className="modal-body" onSubmit={submitHandler}>
            <div className="modal-body-top">
              <Avatar
                alt="Test"
                src={user &&  PF + user.profilePicture }
                sx={{ width: 46, height: 46 }}
              />
              <input
                className="modal-text-input"
                type="text"
                placeholder="Post Yaz.."
                ref={desc}
              />
              <Button type="submit" variant="contained" height="10px">
                Paylaş
              </Button>
            </div>
            <div className="modal-buttons">
              <label htmlFor="inputFile" style={{ cursor: "pointer" }}>
                <button type="button" style={{ pointerEvents: "none" }}>
                  <AddPhotoAlternateOutlinedIcon />
                  <b>Fotoğraf</b>
                </button>
              </label>
              <input
                type="file"
                id="inputFile"
                onChange={(e) => setFile(e.target.files[0])}
                style={{ display: "none" }}
              />
              <button>
                <VideoLibraryOutlinedIcon />
                <b>Video</b>
              </button>
              <button>
                <CalendarMonthOutlinedIcon />
                <b>Etkinlik</b>
              </button>
              <button>
                <ShortTextOutlinedIcon />
                <b>Yazı Yaz</b>
              </button>
            </div>
            {file && (
              <div className="share-img-wrapper">
                <img
                  className="share-img"
                  src={URL.createObjectURL(file)}
                  alt=""
                />
                <CancelOutlinedIcon className="cancel-icon" color="error" onClick={() => setFile(null)} />
              </div>
            )}
          </form>
        </Box>
      </Modal>
    </>
  );
};

export default Share;
