import React, { Fragment } from "react";

import ReactDOM from "react-dom" 
import modalUI from "./Modal.module.css";


const portalElement = document.getElementById("overlays");

const Backdrop = (props) => {
  return <div className={modalUI.backdrop} onClick={props.onClose}>{props.children}</div>;
};
const ModalOverlay = (props) => {
  return (
    <div className={modalUI.modal}>
      <div className={modalUI.content}>{props.children}</div>
    </div>
  );
};
const Modal = (props) => {
  return (
    <Fragment>
      {ReactDOM.createPortal(<Backdrop onClose ={props.onClose} />, portalElement)}
      {ReactDOM.createPortal(
        <ModalOverlay>{props.children}</ModalOverlay>,
        portalElement
      )}
    </Fragment>
  );
};
export default Modal;
