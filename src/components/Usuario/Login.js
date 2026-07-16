import React, { useState, useRef } from "react";
import classes from "../UI/Forms.module.css";
import { Link } from "react-router-dom";
import Principal from "../Base/Principal";
import { USUARIOS_MOCK } from "../../data/mockData";

const Login = (props) => {
  const emailRef = useRef("");
  const contraseñaRef = useRef("");

  const [Usuarios] = useState(USUARIOS_MOCK);

  const checkUser = (event) => {
    event.preventDefault();

    const inputmail = emailRef.current.value;
    const inputpassw = contraseñaRef.current.value;
    const usuario = Usuarios.find((Usuario) =>
      Usuario.email.toLowerCase() === inputmail.toLowerCase()
    );

    if (usuario && inputpassw === usuario.contraseña) {
      props.isLoggedIn();
      alert("Usuario encontrado");

    } else {
      alert("Usuario no encontrado");
      emailRef.current.value = "";
      contraseñaRef.current.value = "";
    }
  };

  return (
    <div id="DivLogin" className={classes.contenedor}>
      <h3>Bienvenido de vuelta!</h3>
      <p style={{ fontSize: "0.9vw", opacity: 0.8 }}>
        Demo: demo@sri.com / demo123
      </p>

      <form id="FormLogin" className={classes.Formulario} onSubmit={checkUser}>
        <span className={classes.control}>
          <label for="email">Email:</label>
          <input
            className="TextBox"
            type="email"
            id="email"
            name="email"
            required
            ref={emailRef}
          />
        </span>

        <span className={classes.control}>
          <label for="password">Contraseña:</label>
          <input
            className="TextBox"
            type="password"
            id="password"
            name="password"
            required
            ref={contraseñaRef}
          />
        </span>

        <span className={classes.control}>

            <button id="BtnLogin"  type="submit">
              Iniciar sesión
            </button>
    
        </span>
      </form>
    </div>
  );
};

export default Login;
