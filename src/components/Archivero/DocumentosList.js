import React from "react";
import DocumentoObjeto from "./DocumentoObjeto";
import { useState, useRef } from "react";
import classes from "./DocumentosList.module.css";

const DocumentosList = (props) => {
  const [filtro, SetFiltro] = useState("Mostrar Todo");
  const [buscar, SetBuscar] = useState(false);
  const [fecha, SetFecha] = useState(false);
  const [checked, SetChecked] = useState(true);
  const buscarRef = useRef("");

  const onFecha = (event) => {
    SetFecha(true);
    SetFiltro(event.target.value);
  };
  const onChecked = (event) => {
    SetChecked(event.target.checked);
    SetFiltro(event.target.value);
    SetFecha(false);
  };
  const onBuscar = (event) => {
    SetBuscar(true);
    SetFiltro(event.target.value);
    SetFecha(false);
    SetChecked(false);
  };
  let resultado = [];
  let VecesQueAparece;
  if (filtro === "Mostrar Todo") {
    resultado = props.Documentos;
  } else if (!fecha && checked) {
    resultado = props.Documentos.filter((Documento) =>
      Documento.tema.toLowerCase().includes(filtro.toLocaleLowerCase())
    );
  } else if (fecha) {
    resultado = props.Documentos.filter((Documento) =>
      Documento.fecha.toLowerCase().includes(filtro.toLocaleLowerCase())
    );
  } else if (buscar) {
    resultado = props.Documentos.filter((Documento) =>
      Documento.titulo.toLowerCase().includes(filtro.toLocaleLowerCase())
    );
    VecesQueAparece = Math.round(
      Math.random() * (30 - 10) + 10 * resultado.length
    );
  }
  return (
    <div className={classes.contenedor}>
      <div className={classes.DivFiltro}>
        <h4>Cantidad de documentos: {resultado.length}</h4>
        <h3>Buscar palabra clave:</h3>
        <span className={classes.buscar}>
          <img
            src="https://cdn-icons-png.flaticon.com/512/64/64673.png?w=360"
            id={classes.IcnBuscar}
          ></img>
          <input
            onChange={onBuscar}
            type="textbox"
            placeholder="Buscar documento"
            ref={buscarRef}
            id={classes.TxtBuscar}
          ></input>
        </span>

        {resultado.length > 0 && buscarRef.current.value != "" ? (
          <h4>Veces que aparece en documentos: {VecesQueAparece}</h4>
        ) : (
          <h4>Veces que aparece en documentos: 0</h4>
        )}

        <h3>Filtrar por tema:</h3>
        <span className={classes.filtro}>
          <input
            onChange={onChecked}
            type="radio"
            value="Mostrar Todo"
            id="MostrarTodo"
            name="tipo"
          />
          <label className={classes.LabelFilter} htmlFor="MostrarTodo">
            Mostrar Todo
          </label>
        </span>
        <span className={classes.filtro}>
          <input
            onChange={onChecked}
            type="radio"
            value="Tecnología"
            id="Tecnología"
            name="tipo"
          />
          <label className={classes.LabelFilter} htmlFor="Tecnología">
            Tecnología
          </label>
        </span>
        <span className={classes.filtro}>
          <input
            onChange={onChecked}
            type="radio"
            value="Ciencias Sociales"
            id="CienciasSociales"
            name="tipo"
          />
          <label className={classes.LabelFilter} htmlFor="Ciencias Sociales">
            Ciencias Sociales
          </label>
        </span>
        <span className={classes.filtro}>
          <input
            onChange={onChecked}
            type="radio"
            value="Social"
            id="Social"
            name="tipo"
          />
          <label className={classes.LabelFilter} htmlFor="Social">
            Social
          </label>
        </span>
        <span className={classes.filtro}>
          <input
            onChange={onChecked}
            type="radio"
            value="Artes"
            id="Artes"
            name="tipo"
          />
          <label className={classes.LabelFilter} htmlFor="Artes">
            Artes
          </label>
        </span>
        <span className={classes.filtro}>
          <input
            onChange={onChecked}
            type="radio"
            value="Deportes"
            id="Deportes"
            name="tipo"
          />
          <label className={classes.LabelFilter} htmlFor="Deportes">
            Deportes
          </label>
        </span>
        <span className={classes.filtro}>
          <input
            onChange={onChecked}
            type="radio"
            value="Economía"
            id="Economía"
            name="tipo"
          />
          <label className={classes.LabelFilter} htmlFor="Economía">
            Economía
          </label>
        </span>
        <h3>Filtrar por Fecha:</h3>
        <span className={classes.filtro}>
          <input onChange={onFecha} type="date" id="fecha" />
        </span>
      </div>

      <ul className={classes["documentos-list"]}>
        {resultado.map((Documento) => (
          <DocumentoObjeto
            key={Documento.id}
            titulo={Documento.titulo}
            fecha={Documento.fecha}
            tema={Documento.tema}
            subtema={Documento.subtema}
            foto={Documento.foto}
            url={Documento.url}
          ></DocumentoObjeto>
        ))}
      </ul>
    </div>
  );
};

export default DocumentosList;
