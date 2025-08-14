import { useState,useEffect } from "react";
import {BrowserRouter,Routes,Route} from 'react-router-dom';
import axios from "axios";
import Header from "./components/Header";
import Home from './pages/Home';
import UserPage from "./pages/UserDetail";
import FollowingPage from "./pages/FollowingPage";
import { FollowContent } from "./context/FollowContext";
import { FollowProvider } from "./context/FollowContext";


export default function App(){
  return(
    <FollowProvider>
      <BrowserRouter>
      <Header/>
        <Routes>
          <Route path  = '/' element = {<Home/>}/>
          <Route path = '/users/:userId' element = {<UserPage/>}/>
          <Route path = '/following' element = {<FollowingPage/>}/>
        </Routes>
      </BrowserRouter>
    </FollowProvider>
  )
}