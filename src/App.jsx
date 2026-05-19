import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Header from './Components/Header'
import Products from './Components/Products'
import ScrollToTopExample from './Components/ScrollToTopExample'
import FileUpload from './Components/FileUpload'
function App() {
  return (
   <>
    {/* <Header/>
    <Products/> */}
    <ScrollToTopExample />
    {/* {<FileUpload/>} */}
   </>
  )
}

export default App
