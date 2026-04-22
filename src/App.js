import { useState } from 'react';
import './App.css';
import UpperTextFunction from './body';
import Navbar from './Navbar';

function App() {

const [mode, setMode] = useState('light');

 const toggleMode = () =>{

  if(mode === 'light'){
    setMode('dark')
    document.body.style.backgroundColor = 'black';
  }

  else {
    setMode('light');
    document.body.style.backgroundColor = 'white';
  }
 }




  return (
    
   
      <>
      <Navbar title = "Wordyco" mode={mode} toggleMode = {toggleMode} />
      <UpperTextFunction/>
      </>
    
  
  );
}

export default App;
