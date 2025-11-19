import React from "react";
import Hugo from "../assets/hugo.png";
import "./home.css";
import Nav from "../components/nav";

export default function Home() {
  return (
    <>
      <Nav />

      <div className="Principal">
        <h1>Projeto Ping</h1>
        <p>Seja bem-vindo ao nosso site! Aqui você encontra tudo que pode pensar sobre ping pong!</p>
        <img src={Hugo} alt="Hugo Calderano" className="imagem" />
      </div>
    </>
  );
}
