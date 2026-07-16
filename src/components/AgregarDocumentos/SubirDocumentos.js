import React from "react";
import AddDocumento from "./AddDocumento";

const SubirDocumentos = () => {
  function addDocumentoHandler(Documento) {
    console.log("Documento (simulado, no se persiste):", Documento);
  }

  document.getElementById("root").classList.remove("scroll");

  return (
    <div>
      <AddDocumento onAddDocumento={addDocumentoHandler} />
    </div>
  );
};

export default SubirDocumentos;
