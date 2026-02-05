import React, { useState } from 'react'
import './Home.css'
import Header from '../../componants/Navbar/Header/Header'
import ExploreMenu from '../../componants/ExploreMenu/ExploreMenu'
import FoodDisplay from '../../componants/FoodDisplay/FoodDisplay'
import AppDownload from '../../componants/AppDownloads/AppDownload'

const Home = () => {
    const [category,setCategory]=useState("All")
  return (
    <div>
        <Header/>
        <ExploreMenu category={category} setCategory={setCategory}/>
        <FoodDisplay category={category}/>
        <AppDownload/>
      
    </div>
  )
}

export default Home
