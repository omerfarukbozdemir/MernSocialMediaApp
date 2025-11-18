import React from 'react'
import {Link} from "react-router-dom"
import "./logo.css"

const Logo = () => {
  return (
    <Link to="/" className="logo-img" style={{display: "flex"}}>
        <img src="https://omerfarukbozdemir.netlify.app/img/logoson.png" alt="logo" />
    </Link>
  )
}

export default Logo