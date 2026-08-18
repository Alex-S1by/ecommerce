import React from 'react'
import "./Navbar.css"
import {Link} from "react-router-dom"
import { useSelector,useDispatch} from 'react-redux'
import {logout} from "../../actions/useractions"
import  { useRef } from "react";
const Navbar = () => {
    const userLogin =useSelector(state=>state.userLogin)
    const {userInfo}=userLogin

    const dispatch=useDispatch()

    const cart = useSelector((state) => state.cart);
    const { cartItems = [] } = cart || {};
    const lencart = Array.isArray(cartItems) ? cartItems.length : 0;

    const logoutHandler = () => {
        dispatch(logout());
    };

    const menuRef = useRef();
    const crossRef = useRef();
    
    const openMenu = () => {
        if (menuRef.current) menuRef.current.style.left = "50%";
    };
    const closeMenu = () => {
        if (menuRef.current) menuRef.current.style.left = "100%";
    };
    const cross = () => {
        if (crossRef.current) crossRef.current.style.transform = "rotate(180deg)";
    };

  return (
   <div className="maincontainer">
        <div className="logo">
            <Link to="/" style={{ textDecoration: "none", color: "inherit" }}>
              <h2>TEESKO</h2>
              <h1>DUDE<i className="fa-solid fa-tag"></i></h1>
            </Link>
        </div>
        <ul ref={menuRef}>
             <i id="crossdue" ref={crossRef} onClick={() => { closeMenu(); cross(); }} style={{ fontSize: "25px" }} className="fa-solid fa-x"></i>
            <div className="cartmad"> 
            <Link className="micon" style={{textDecoration:"none"}} to="/cart">
            <i className="fa-solid fa-bag-shopping"></i>
            </Link>
          
            <p className='count'>{userInfo ? lencart : "0"}</p>
            </div>
            <li onClick={closeMenu}><div className="icon"><Link className="micon" style={{textDecoration:"none"}} to="/"><i className="fa-solid fa-house"></i>Home</Link></div></li>
            <li onClick={closeMenu}><div className="icon"><Link className="micon" style={{textDecoration:"none"}} to="/products"><i className="fa-solid fa-shirt"></i>Products</Link></div></li>
            {userInfo && <li onClick={closeMenu}><div className="icon"><Link className="micon" style={{textDecoration:"none"}} to="/myorders"><i className="fa-solid fa-list"></i>Myorders</Link></div></li>}
            <li onClick={closeMenu}><div className="icon"><a className="micon" style={{textDecoration:"none"}} href="#aboutus"><i className="fa-solid fa-address-card"></i>About us</a></div></li>
            <li onClick={closeMenu}><div className="icon"><Link className="micon" style={{textDecoration:"none"}} to="/contact"><i className="fa-solid fa-phone"></i>Contact</Link></div></li>
            {userInfo && <li onClick={closeMenu}><div className="icon"><Link className="micon" style={{textDecoration:"none"}} to="/cart"><i className="fa-solid fa-cart-shopping"></i>Mycart</Link></div></li>}
            
            <div className="buttondata">
            {userInfo ?
            (<>
            <button className="buttt" type="button" style={{display:"flex",flexDirection:"row",width:"auto",padding:"10px",alignItems:"center",fontSize:"20px"}}>
              <i className="fa-solid fa-user"></i>
              <span className='username' style={{fontSize:"15px", marginLeft: "5px"}}>{userInfo.name || userInfo.username}</span>
            </button>
            <button
              className="buttt"
              onClick={() => {
                logoutHandler();
                closeMenu();
              }}
              type="button"
            >
              <i className="fa-solid fa-right-from-bracket"></i>Logout
            </button>
            </>
            ):(  
            <>
            <button onClick={closeMenu} type="button"><Link className='normall' style={{textDecoration:"none"}} to="/login">Login</Link></button>
            <button onClick={closeMenu} type="button"><Link className='normall' style={{textDecoration:"none"}} to="/signup">Signup</Link></button>
            </>
            )
            }
        </div>
        </ul>
        <div className="authen">
            {userInfo ?
            (<>
            <button type="button" style={{display:"flex",flexDirection:"row",width:"auto",padding:"10px",alignItems:"center"}}>
              <i className="fa-solid fa-user"></i>
              <span className='username' style={{marginLeft: "5px"}}>{userInfo.name || userInfo.username}</span>
            </button>
            <button onClick={logoutHandler} type="button"><i className="fa-solid fa-right-from-bracket"></i>Logout</button>
            </>
            ):(  
            <>
            <button type="button"><Link className='normall' style={{textDecoration:"none"}} to="/login">Login</Link></button>
            <button type="button"><Link className='normall' style={{textDecoration:"none"}} to="/signup">Signup</Link></button>
            </>
            )
            }
        </div>
        <div className="cart">
        <Link className="micon" style={{textDecoration:"none"}} to="/cart">
        <i className="fa-solid fa-bag-shopping"></i>
        </Link>
        <p className='count'>{userInfo ? lencart : "0"}</p>
        </div>
        <i onClick={openMenu} id="menubar" className="fa-solid fa-bars"></i>
   </div>
  )
}

export default Navbar