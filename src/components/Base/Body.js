import React from "react";
import "./Body.css";
import { Routes, Route, useLocation, Navigate } from "react-router-dom";
import { useEffect } from "react";
import { CSSTransition, TransitionGroup } from "react-transition-group";
import Archivero from "../Archivero/Archivero";
import SubirDocumentos from "../AgregarDocumentos/SubirDocumentos";
import Principal from "./Principal";
import Login from "../Usuario/Login";

const Body = (props) => {
  const location = useLocation();
  const onShow = props.onShowRegister;

  useEffect(() => {
   
  }, [props.isLoggedIn]);

  return (
    <div className="pageWrapper">
      <TransitionGroup>
        <CSSTransition key={location.key} timeout={1000} classNames="fade">
          <Routes>
            <Route exact path="" element={<Principal onShowR={onShow} isLoggedIn={props.isLoggedIn} />} />
            {props.isLoggedIn ? (
          <Route
          path="*"
          element={<Navigate to="" replace />}
      />
            ) : (
              <Route
                exact
                path="/Login/"
                element={<Login isLoggedIn={props.onLogin} />}
              />
            )}
            <Route exact path="/Subir/" element={<SubirDocumentos />} />
            <Route exact path="/Archivero/" element={<Archivero />} />
          </Routes>
        </CSSTransition>
      </TransitionGroup>
    </div>
  );
};
export default Body;
