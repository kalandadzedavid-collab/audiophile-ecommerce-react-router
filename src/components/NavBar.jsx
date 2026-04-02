import { Link } from "react-router-dom"

const NavBar = () => {
  return (
    <nav>
        <ul className="flex gap-8.75 text-white
text-xs
font-bold
uppercase
leading-6
tracking-widest">
            <li className="hover:text-[#D87D4A] cursor-pointer"><Link to="/">HOME</Link></li>
            <li className="hover:text-[#D87D4A] cursor-pointer"><Link to="/headphones">HEADPHONES</Link></li>
            <li className="hover:text-[#D87D4A] cursor-pointer"><Link to="/speakers">SPEAKERS</Link></li>
            <li className="hover:text-[#D87D4A] cursor-pointer"><Link to="/earphones">EARPHONES</Link></li>
        </ul>
    </nav>
  )
}

export default NavBar
