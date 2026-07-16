import React, { useEffect, useRef, useState } from "react";

import classes from "../UI/Forms.module.css";
let valor;
function AddDocumento(props) {
  const tituloRef = useRef("");
  const temaRef = useRef("");
  const subtemaRef = useRef("");
  const fechaRef = useRef("");
  const fotoRef = useRef("");
  const urlRef = useRef("");
  const [changed, setChanged] = useState(false);

  function EnviarForm(event) {
    event.preventDefault();

    // could add validation here...

    const documento = {
      titulo: tituloRef.current.value,
      tema: temaRef.current.value,
      subtema: subtemaRef.current.value,
      fecha: fechaRef.current.value,
      foto: fotoRef.current.value,
      url: urlRef.current.value,
    };

    props.onAddDocumento(documento);

    alert("Enviado con Exito");
    tituloRef.current.value = "";
    temaRef.current.value = "";
    subtemaRef.current.value = "";
    fechaRef.current.value = "";
    fotoRef.current.value = "";
    urlRef.current.value = "";
  }

  const cambioValor = () => {
    if (changed === true) {
      setChanged(false);
    } else {
      setChanged(true);
    }
  };

  const [valorSelect, SetvalorSelect] = useState("");
  useEffect(() => {
    SetvalorSelect(temaRef.current.value);
  }, [changed]);

  return (
    <div className={classes.contenedor}>
      <h3>Subir nuevo documento a la base de datos</h3>
      <form onSubmit={EnviarForm} className={classes.Formulario}>
        <div className={classes.control}>
          <label htmlFor="titulo">Titulo</label>
          <input required type="text" id="titulo" ref={tituloRef} />
        </div>
        <div className={classes.control}>
          <label htmlFor="tema">Tema</label>
          <select required id="tema" ref={temaRef} onChange={cambioValor}>
            <option default></option>
            <option value="Tecnología">Tecnología</option>
            <option value="Ciencias Sociales">Ciencias Sociales</option>
            <option value="Social">Social</option>
            <option value="Artes">Artes</option>
            <option value="Deportes">Deportes</option>
            <option value="Economía">Economía</option>
          </select>
        </div>

        <div className={classes.control} >
          {valorSelect === "Tecnología" ? (
            <span>
              <label htmlFor="subtema">Subtema</label>
              <select required id="subtema" ref={subtemaRef}>
                <option default></option>
                <option value="Inteligencia Artificial">
                  Inteligencia Artificial
                </option>
                <option value="Sistemas">Sistemas</option>
                <option value="Data">Data</option>
                <option value="Multimedia">Multimedia</option>
                <option value="E-learning">E-learning</option>
              </select>
            </span>
          ) : valorSelect === "Ciencias Sociales" ? (
            <span>
              <label htmlFor="subtema">Subtema</label>
              <select required id="subtema" ref={subtemaRef}>
                <option default></option>
                <option value="Historia">Historia</option>
                <option value="Geografia">Geografia</option>
                <option value="Política">Política</option>
              </select>
            </span>
          ) : valorSelect === "Social" ? (
            <span>
              <label htmlFor="subtema">Subtema</label>
              <select required id="subtema" ref={subtemaRef}>
                <option default></option>
                <option value="Cultura">Cultura</option>
                <option value="Comunicación">Comunicación</option>
                <option value="Psicología">Psicología</option>
              </select>
            </span>
          ) : valorSelect === "Artes" ? (
            <span>
              <label htmlFor="subtema">Subtema</label>
              <select required id="subtema" ref={subtemaRef}>
                <option default></option>
                <option value="Música">Música</option>
                <option value="Teatro">Teatro</option>
                <option value="Cine">Cine</option>
                <option value="Danza">Danza</option>
              </select>
            </span>
          ) : valorSelect === "Deportes" ? (
            <span>
              <label htmlFor="subtema">Subtema</label>
              <select required id="subtema" ref={subtemaRef}>
                <option default></option>
                <option value="Fútbol">Fútbol</option>
                <option value="Basketball">Basketball</option>
                <option value="Baseball">Baseball</option>
                <option value="Tennis">Tennis</option>
              </select>
            </span>
          ) : valorSelect === "Economía" ? (
            <span>
              <label htmlFor="subtema">Subtema</label>
              <select required id="subtema" ref={subtemaRef}>
                <option default></option>
                <option value="Finanzas">Finanzas</option>
                <option value="Contabilidad">Contabilidad</option>
                <option value="Econometría">Econometría</option>
         
              </select>
            </span>
          ) : (
            ""
          )}
        </div>
        <div className={classes.control}>
          <label htmlFor="fecha">Fecha</label>
          <input required type="date" id="fecha" ref={fechaRef} />
        </div>
        <div className={classes.control}>
          <label htmlFor="url">Enlace de Imagen</label>
          <input required type="text" id="foto" ref={fotoRef} />
        </div>
        <div className={classes.control}>
          <label htmlFor="url">Enlace del documento</label>
          <input required type="text" id="url" ref={urlRef} />
        </div>

        <button className={classes.button}>Agregar documento</button>
      </form>
    </div>
  );
}

export default AddDocumento;
