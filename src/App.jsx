import { Routes , Route } from "react-router-dom"
import Home from "./pages/Home"
import Navbar from "./components/Navbar"
import Users from "./pages/Users"
import Contact from "./pages/Contact"

function App() {
  return (
    <>
     <Navbar/>
    <Routes>
        <Route path="/" element={<Home/>}  />
        <Route path="/user" element={<Users/>}  />
        <Route path="/contact" element={<Contact/>}  />
    </Routes>

    </>
  )
}

export default App
