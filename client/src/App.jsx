import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import {BrowserRouter as Router,Link,Routes,Route} from "react-router-dom";
import './App.css'
import Context from './Components/Context';
import Login from './pages/Login';
import Registration from './pages/Registration';
import Profile from './pages/Profile';
import Navbar from './Components/Navbar';
import Home from './pages/Home';

function App() {

  return (
    <Context>
    <Router>
      <Routes>
        <Route path='/' element={<Home/>} ></Route>
        <Route path='/login' element={<Login></Login>} />
        <Route path='/register' element={<Registration></Registration>} />
        <Route path='/profile' element={<Profile></Profile>} />
      </Routes>
    </Router>
    </Context>
  )
}

export default App
