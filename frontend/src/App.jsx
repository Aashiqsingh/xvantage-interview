import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
// import './App.css'
import { AddContact } from './component/AddContact'
import { Route, Routes } from 'react-router-dom'
import { Navbar } from './component/Navbar'
import { GetContact } from './component/GetContact'

function App() {
  const [count, setCount] = useState(0)

 return(
  // <AddContact/>

  <>
    <Navbar/>
    <Routes>
      <Route path='/' element={<GetContact/>}/>
      <Route path='/addcontact' element={<AddContact/>}></Route>
    </Routes>
  </>

 )
}

export default App
