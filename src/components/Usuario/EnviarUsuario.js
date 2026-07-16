import React from "react";
import Registro from "./Registro";

const EnviarUsuario = (props) => {
  function enviarUsuarioaBD(Feedback) {
    console.log("Usuario (simulado, no se persiste):", Feedback);
  }

  return (
    <div>
      <Registro onClose={props.onClose} onEnviar={enviarUsuarioaBD} />
    </div>
  );
};

export default EnviarUsuario;
