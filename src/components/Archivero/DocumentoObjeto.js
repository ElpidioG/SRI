import React from "react";

import classes from "./Documento.module.css";


const DocumentoObjeto = (props) => {
  let CantidadPalabras = Math.round(Math.random() * (1000 - 200) + 200);
  let PalabrasDiferentes = Math.round(Math.random() * (100 - 50) + 50);
  let CantidadRepetida = Math.round(Math.random() * (30 - 10) + 10);
  let PalabraRepetida = props.titulo.split(" ")[0];

console.log(props.subtema)
  return (
    <li className={classes.Documento}>
      <img id={classes.ImgDoc} src={props.foto} alt="No se encontró foto"></img>
      <span className={classes.SpanIzquierdo}>
        
        <h2>{props.titulo}</h2>
        <h3>{props.fecha}</h3>

        <p>{props.tema}: {props.subtema}</p>

        <a href={props.url} target="_blank">
          Ir al documento
        </a>
      </span>
      <span className={classes.SpanDerecha}>
        <p>Cantidad de palabras: {CantidadPalabras}</p>
        <p>Palabras diferentes: {PalabrasDiferentes}</p>
        <p>
          Palabra más repetida: {PalabraRepetida} ({CantidadRepetida})
        </p>
      </span>
    </li>
  );
};

export default DocumentoObjeto;
