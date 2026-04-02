import { Routes, Route, Link } from "react-router-dom"
import Home from "./pages/Home"
import Headphones from "./pages/Headphones"
import Speakers from "./pages/Speakers"
import Earphones from "./pages/Earphones"
import NavBar from "./components/NavBar"


const App = () => {
  return (
    <>
    <header className="border border-b-white/20 px-41.25 py-8.75 bg-black w-full flex justify-between items-center">
      <Link to="/"><img src="logo.svg" alt="" /></Link>
      <NavBar />
      <img src="cart.svg" alt="" />
      
    </header>


    <main>
     <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/headphones" element={<Headphones />} />
      <Route path="/speakers" element={<Speakers />} />
      <Route path="/earphones" element={<Earphones />} />
    </Routes>
    </main>
   
    </>
  )
}

export default App
