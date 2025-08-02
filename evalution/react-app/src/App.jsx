import React from "react";
import { ThemeProvider } from "./assets/ThemeContext";
import {BrowserRouter as Router,Routes,Route} from 'react-router-dom';

function App(){
  return(
    <ThemeProvider>
      <Router>
        <Route path = '/' element = {<Home/>}/>
        <Route path = '/recipe/:id' element = {RecipeDetial}/>
      </Router>
    </ThemeProvider>
  )
}
export default App;