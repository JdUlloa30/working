/* eslint-disable react-hooks/exhaustive-deps */
import React from "react";
import axios from "axios";
import { Link,useNavigate } from "react-router-dom";
import { GeneralContext } from "../context/Index";
import logo from "../assets/imgs/logoOriginal.png";
import heroimg from "../assets/imgs/hero6.png";
import "../scss/index.scss";

export default function Index() {
  const navigate = useNavigate();
  const { user,loadUser } = React.useContext(GeneralContext);
  const [loggeado, setLoggeado] = React.useState(true);
  const activeBackend = () => {
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: process.env.REACT_APP_BACKEND_URI + "auth",
    };
    axios.request(config);
  };
  React.useEffect(() => {
    setLoggeado(loadUser());
    activeBackend();
  }, []);
  return (
    <div id="index">
      <div className="logo--container" onClick={()=>{
        if(loggeado && user.user.tipo_cuenta === "admin"){
          navigate("/admin/dieta");
        }
      }}>
        <img src={logo} alt="logo" />
      </div>
      <div className="hero--container">
        <img src={heroimg} alt="" />
        {/* <h1>JFIT7.COM</h1> */}
      </div>
      <div className="buttons--container">
        <p>¿Qué te trae por aquí?</p>
        {/* {loggeado ? (
          <Link to="/asesorias/">INICIAR DIA</Link>
        ) : (
          <Link to="/asesorias/no-registrado/preguntas">ASESORIAS</Link>
        )} */}
        <Link to={loggeado ? "/asesorias/" : "/asesorias/no-registrado/preguntas"}>
          ASESORIAS
        </Link>
        <Link to="/tienda">TIENDA</Link>
        <p>
          Ya tienes cuenta? <Link to="/auth">Inicia Sesión</Link>
        </p>
      </div>
    </div>
  );
}
