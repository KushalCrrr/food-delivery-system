import React from 'react'
import { menu_list } from '../../assets/assets'
import './ExploreMenu.css'

const ExploreMenu = ({category, setCategory}) => {

  return (
    <div className='explore-menu flex flex-col gap-5' id='explore-menu'>
        <h1 >Explore Our Menu</h1>
        <p className='explore-menu-text '>Explore a wide variety of freshly prepared dishes made with love and the finest ingredients. Whether you crave spicy street food, wholesome meals, or sweet treats — we’ve got something to satisfy every craving.</p>
    <div className="explore-menu-list">
        {menu_list.map((item, index)=>{
            return (
                <div onClick={()=>setCategory(prev=>prev===item.menu_name?"All":item.menu_name)} key={index} className="explore-menu-list-item">
                    <img className={`w-[7.5vw] min-w-20 cursor-pointer rounded-[50%] transition duration-200 ${category === item.menu_name ? "active" : ""}`} src={item.menu_image} alt="" />
                    <p>{item.menu_name}</p>
                </div>
            )
        })}
    </div>
    <hr />
    </div>
  )
}

export default ExploreMenu