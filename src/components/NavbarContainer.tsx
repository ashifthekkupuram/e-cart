import { Outlet } from "react-router-dom"

import Navbar from "./Navbar"

const NavbarContainer = () => {
  return (
    <div className="h-screen w-full p-0 m-0">
      <Navbar />
      <Outlet />
    </div>
  )
}

export default NavbarContainer
