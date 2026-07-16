import React from "react";
import "./App.css";
import Header from "./components/Base/Header";
import EnviarUsuario from "./components/Usuario/EnviarUsuario";
import Body from "./components/Base/Body";
import { useState } from "react";

import EnviarMensaje from "./components/Base/EnviarMensaje";
function App() {
  
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const isLoggedInHandler = () =>{
    setIsLoggedIn(true);
  
  }

  const [registerisVisible, setRegisterIsVisible] = useState(false);

  const [contactisVisible, setcontactIsVisible] = useState(false);

  const contactVisibilityHandler = () =>{
    setcontactIsVisible(true);
  }

    
  const hideContactVisibilityHandler = () =>{
    setcontactIsVisible(false);
  }
  const registerVisibilityHandler = () =>{
    setRegisterIsVisible(true);
  }

  const hideRegisterVisibilityHandler = () =>{
    setRegisterIsVisible(false);
  }

  
  return (
   <React.Fragment>
      <Header isLoggedIn={isLoggedIn} onShowContact ={contactVisibilityHandler}/>
      
      <Body isLoggedIn={isLoggedIn} onShowRegister ={registerVisibilityHandler}  onLogin ={isLoggedInHandler}/>
      {contactisVisible && <EnviarMensaje onClose ={hideContactVisibilityHandler}/>}
      {registerisVisible && <EnviarUsuario onClose ={hideRegisterVisibilityHandler}/>}
      </React.Fragment>

  );
}

export default App;
