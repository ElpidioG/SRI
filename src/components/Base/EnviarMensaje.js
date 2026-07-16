import React from "react";
import Contactenos from "./Contactenos";

const EnviarMensaje = (props) => {
  function enviarFeedbackABD(Feedback) {
    console.log("Feedback (simulado, no se persiste):", Feedback);
  }

  return (
    <div>
      <Contactenos onClose={props.onClose} onEnviar={enviarFeedbackABD} />
    </div>
  );
};

export default EnviarMensaje;
