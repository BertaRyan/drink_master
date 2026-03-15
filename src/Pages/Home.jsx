
import {Link, Outlet} from "react-router-dom"
import {useState} from "react"
import {useGlobalContext} from "../GlobalContext"
import { HiOutlineMenuAlt2 } from "react-icons/hi";
import { IoIosCloseCircleOutline } from "react-icons/io";


const Home = () => {
  const {drinkData} = useGlobalContext()
  const [navOpen, setNavOpen] = useState(false)

    // 
    //
  return (
    <>
    <div className="header">
        <div className="nav">
          <Link to="/">
          <div className="logo">
              <img src="/drink-logo.png" alt="Drink Logo" style={{ width: "100px" }} /><span className="cocktail-logo">Coctail Bar</span>
          </div>
          </Link>
      <div className="nav-links">
        <Link to="/">Home</Link>
            <Link to={`/cocktail/:drinkId`}>Cocktail</Link> 
          <Link to="/about">About</Link>
          <Link to="/newsletter">Newsletter</Link>
        </div> 
        <div className="mobile-nav">
            {!navOpen ? <HiOutlineMenuAlt2 className="mobile-ham" onClick={() => setNavOpen(!navOpen)} /> : < IoIosCloseCircleOutline className="mobile-ham" onClick={() => setNavOpen(!navOpen)} />}
            {<div className={navOpen ? "mobile-nav-links mobile-active" : "mobile-nav-links"}>
              <Link onClick={() => setNavOpen(!navOpen)} to="/">Home</Link>
              <Link onClick={() => setNavOpen(!navOpen)} to={`/cocktail/:drinkId`}>Cocktail</Link>
              <Link onClick={() => setNavOpen(!navOpen)} to="/about">About</Link>
              <Link onClick={() => setNavOpen(!navOpen)} to="/newsletter">Newsletter</Link>
              </div>}
        </div>
    </div>
    </div>
    <Outlet />
    
    </>
  )
}

export default Home