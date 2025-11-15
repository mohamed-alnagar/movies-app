import { useState } from 'react'

import './App.css'
import Header from './Header/Header'
import About from './About/About'
import Hero from './Hero/Hero'
import Media from './Media/Media'
import mediaList from "./data/movies.json";
import Footer from './Footer/Footer'
function App() {
  const [filter,setFilter]= useState("all");
  const filtered=filter==="all"?mediaList:mediaList.filter((item)=>item.type===filter);

  return (
    <>
    <Header onFilter={setFilter} />
    <Hero />
    <About />
    <Media items={filtered} />
    <Footer />
    </>
  )
}

export default App
