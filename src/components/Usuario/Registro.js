import React from "react";
import classes from '../UI/Forms.module.css'

import Modal from "../UI/Modal";
import { useRef } from "react";
const Registro = (props) => {
  const nombreRef = useRef('');
  const apellidoRef = useRef('');
  const fechanacimientoRef = useRef('');
  const emailRef = useRef('');
  const contraseñaRef = useRef('');  
  const confirmarRef = useRef('');  

  function EnviarForms(event) {
    event.preventDefault();

    // could add validation here...

    if(confirmarRef.current.value === contraseñaRef.current.value){
        const usuarios = {
            nombre: nombreRef.current.value,
            apellido: apellidoRef.current.value,
            fechanacimiento: fechanacimientoRef.current.value,
            email: emailRef.current.value,
            contraseña: contraseñaRef.current.value
          };
          props.onEnviar(usuarios);
       
      
          alert("Usuario creado con éxito");
          nombreRef.current.value="";
          apellidoRef.current.value="";
          fechanacimientoRef.current.value="";
          emailRef.current.value="";
          contraseñaRef.current.value="";
          confirmarRef.current.value="";
      
    }else{
        alert("Las contraseñas no coinciden");
          contraseñaRef.current.value="";
          confirmarRef.current.value="";
    }

   
  }


  return (
    <Modal onClose={props.onClose}>
       <h3 className={classes.headerRegistro}>Registro de usuarios</h3>
      <div  className={classes.contenedorRegistro} >

      <form className={classes.FormularioRegistro} onSubmit={EnviarForms}>
        <span  className={classes.control}>
        <label for="nombre">Nombre:</label>
        <input className="TextBox" type="text" id="nombre" name="nombre" required  ref={nombreRef} placeholder="Nombre" />
        <label for="apellido">Apellido:</label>
        <input className="TextBox" type="text" id="apellido" name="apellido" required  ref={apellidoRef} placeholder="Apellido" />
        </span>
        <span  className={classes.control}>
        <label for="fechanacimiento">Fecha de Nacimiento:</label>
        <input type="date" id="fechanacimiento" name="fechanacimiento" required   ref={fechanacimientoRef} />
        </span>
        <span  className={classes.control}>
        <label for="email">Email:</label>
        <input className="TextBox"  type="email" id="email" name="email" required   ref={emailRef} />
        </span>

        <span  className={classes.control}>
        <label for="contraseña">Contraseña:</label>
        <input className="TextBox"  id="contraseña" name="contraseña" type='password' required  ref={contraseñaRef} ></input>
        <label for="confirmar">Confirmar contraseña:</label>
        <input className="TextBox"  id="confirmar" name="confirmar" type='password' required  ref={confirmarRef} ></input>
    
        </span>
        <span  className={classes.control}>
        <button id="BtnContacto" type="submit">Enviar</button>
        </span>
      </form>
      </div>
      
    </Modal>
  );
};
export default Registro;
