import Header from "./Components/Header"
import Clock from "./Components/Clock"
import Student from "./Components/Student"
import { BrowserRouter, Routes,Route,Link } from "react-router"
import About from "./Components/About"
import Contact from "./Components/Contact"
import { useState, useEffect } from "react";
function App() {
  const[count , setCount] = useState(0);
function increase(){
  setCount(count+1);
  console.log(count)

}
 useEffect(()=>{
  console.log("Count value changed :", count);
 })

  return (
    <>
      {/* <h1>My first react App</h1>
      <Header/>
      <Clock></Clock>
      <Student name= "sakthi" course ="Reactjs"/>
       <Student  name= "gowtham " course ="Reactjs"/>
         */}
         <h1>{count}</h1>
         <button onClick={increase}>increase</button>

         <BrowserRouter>
         <nav>
          <Link to="/">About</Link>
           <Link to="/contact">contact</Link>
         </nav>

         <Routes>
          <Route path="/" element={<About/>}/>
          <Route path="/contact" element={<Contact/>}/>

         </Routes>
         </BrowserRouter>
      
    </>
  )
}

export default App
