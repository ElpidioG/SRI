import DocumentosList from "./DocumentosList";
import React, { useState, useEffect, useCallback } from "react";
import "./archivero.css";
import { DOCUMENTOS_MOCK } from "../../data/mockData";
const Archivero = (props) => {
  const [Documentos, setDocumentos] = useState([]);

  const ObtenerDocumentos = useCallback(() => {
    setDocumentos(DOCUMENTOS_MOCK);
    document.getElementById("root").classList.add("scroll");
  }, []);

  //Cargar datos desde el inicio
  useEffect(() => {
    ObtenerDocumentos();
  }, [ObtenerDocumentos]);

  return (
    <div>
      <DocumentosList Documentos={Documentos} />
    </div>
  );
};

export default Archivero;
