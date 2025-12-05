

import Fun from "./component/reducer"
import { BrowserRouter, Route, Routes } from "react-router-dom"
import Score from "./component/score"
import Home from "./Home"
function App() {


  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/fun" element={<Fun/>}/>
      <Route path="/score" element={<Score/>}/>
    </Routes>
    </BrowserRouter>
   
    
     
    </>
  )
}

export default App
