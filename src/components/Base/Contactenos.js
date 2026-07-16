import React from "react";
import './Contactenos.css'
import Modal from "../UI/Modal";
import { useRef } from "react";
const Contactenos = (props) => {
  const nombreRef = useRef('');
  const emailRef = useRef('');
  const mensajeRef = useRef('');  

  function EnviarForms(event) {
    event.preventDefault();

    // could add validation here...

    const feedback = {
      nombre: nombreRef.current.value,
      email: emailRef.current.value,
      mensaje: mensajeRef.current.value
    };
    props.onEnviar(feedback);
 

    alert("Enviado con Exito");
    nombreRef.current.value="";
    emailRef.current.value="";
    mensajeRef.current.value="";

  }


  return (
    <Modal onClose={props.onClose}>
      <h3>Contáctenos</h3>
      <div id="DivContact">
      <form  id="FormContacto" onSubmit={EnviarForms}>
        <span>
        <label for="nombre">Nombre:</label>
        <input className="TextBox" type="text" id="nombre" name="nombre" required  ref={nombreRef} />
        </span>

        <span>
        <label for="email">Email:</label>
        <input className="TextBox"  type="email" id="email" name="email" required   ref={emailRef} />
        </span>

        <span>
        <label for="mensaje">Mensaje:</label>
        <textarea className="TextBox"  id="mensaje" name="mensaje" rows="4" required  ref={mensajeRef} ></textarea>
        </span>
        <span>
        <button id="BtnContacto" type="submit">Enviar</button>
        </span>
      </form>
      </div>
      <img id="ImgContact" src="https://img.freepik.com/premium-photo/words-with-contact-us-business-concept-idea_352439-357.jpg"></img>
    </Modal>
  );
};
export default Contactenos;
