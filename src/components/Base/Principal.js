import React from "react";
import "./Principal.css";
import { useEffect } from "react";
import { Link } from "react-router-dom";
const Principal = (props) => {
  document.getElementById("root").classList.remove("scroll");
console.log(props.isLoggedIn)

  useEffect(() => {
   
  }, [props.isLoggedIn]);

  return (
    <div className="contenedor">
      <div className="MainDiv">
        <span id="SpanMain">
          <h1>Bienvenido al Sistema de Recuperación de Información</h1>
          <p id="pPrincipal">
            Descubre el futuro de la búsqueda de información. Nuestro sistema
            innovador te ofrece resultados precisos y personalizados al
            instante. Simplifica tu vida y accede al conocimiento que necesitas
            en segundos. ¡Prueba ahora y experimenta una nueva forma de
            recuperar información!
          </p>
          {props.isLoggedIn ? (
            ''
          ) : (
            <span>           
            <Link to="/Login/">
              <button id="Btnlogin">Iniciar sesión</button>
            </Link>
            <a id="LinkRegistro" onClick={props.onShowR}>
              ¿Aún no tiene una cuenta? Regístrese!
            </a>
          </span>
          )}
        </span>
        <img
          id="imgMain"
          src="https://images.pexels.com/photos/8297445/pexels-photo-8297445.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
        ></img>
      </div>
    </div>
  );
};

export default Principal;
