import React from "react";

import { Link } from "react-router-dom";

import "./Header.css";
import EnviarMensaje from "./EnviarMensaje";

const Header = (props) => {
  let login;
  if (props.isLoggedIn === true) {
    login = "";
  } else {
    login = "Login/";
  }

  return (
    <div id="divHeader">
      <h1 id="HeaderTitulo">Sistema de Recuperación de Información (SRI)</h1>

      <nav>
        <ul>
          <li>
            <Link to="">Inicio</Link>
          </li>
          {props.isLoggedIn ? (
            ""
          ) : (
            <li>
              <Link to={login}>Iniciar sesión</Link>
            </li>
          )}
          {props.isLoggedIn ? (
          <li>
          <Link to="/Subir/">Subir documentos</Link>
        </li>
          ) : (
          ''
          )}

          <li>
            <Link to="/Archivero/">Archivero</Link>
          </li>

          <button id="contact" onClick={props.onShowContact}>
            Contáctenos
          </button>
        </ul>
      </nav>
    </div>
  );
};

export default Header;
