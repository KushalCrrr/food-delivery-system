import React, { useContext, useState } from 'react'
import { assets } from '../../assets/assets'
import './Navbar.css'
import { Link } from 'react-router-dom';
import { StoreContext } from '../../Context/StoreContext';

const Navbar = ({setShowLogin}) => {

  const [menu, setMenu] = useState("menu");

  const{getTotalCartAmount} = useContext(StoreContext);

  return (
    <div className='navbar py-5 px-0 flex justify-between items-center'>
      <Link to='/'><img src={assets.logo} className='' alt="" /></Link>
      <ul className="navbar-menu flex list-none gap-5 text-gray-600 text-lg">
        <Link to='/' onClick={()=>setMenu("home")} className={menu==="home"?"active":""}>home</Link>
        <a href='#explore-menu' onClick={()=>setMenu("menu")} className={menu==="menu"?"active":""}>menu</a>
        <a href='#app-download' onClick={()=>setMenu("mobile-app")} className={menu==="mobile-app"?"active":""}>mobile-app</a>
        <a href='#footer' onClick={()=>setMenu("contact-us")} className={menu==="contact-us"?"active":""}>contact us</a>
      </ul>
      <div className="navbar-right flex items-center gap-10">
        <img src={assets.search_icon} alt="" />
        <div className="navbar-search-icon relative">
         <Link to='/cart'> <img src={assets.basket_icon} alt="" /></Link>
          <div
  className= {getTotalCartAmount() === 0 ? "" : "dot"}
></div>
        </div>
        <button onClick={()=>{setShowLogin(true)}} className="bg-transparent text-base transition duration-300 text-gray-600 border border-red-500 py-2.5 px-7.5 rounded-4xl cursor-pointer hover:bg-red-50">
          sign in </button>
      </div>
    </div>
  )
}

export default Navbar