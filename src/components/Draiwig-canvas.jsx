import React from "react";
import "../App.css";
import { RiRectangleLine } from "react-icons/ri";
import { FaRegCircle } from "react-icons/fa";
import { TbTriangle } from "react-icons/tb";
import { CiEraser } from "react-icons/ci";
import { RiBrushAiLine } from "react-icons/ri";
import { PiBroomBold } from "react-icons/pi";
import { FaRegImages } from "react-icons/fa6";

const DraiwingCanvas = () => {
  return (
    <div className="container-draiwing">
      <div className="config">
        <div className="shapes">
          <label htmlFor="" className="tittle">
            Formas
          </label>
          <ul className="options">
            <li className="option">
              <span>
                <RiRectangleLine /> Retângulo
              </span>
            </li>
            <li className="option">
              <span>
                <TbTriangle />
                Triângulo
              </span>
            </li>
            <li className="option">
              <span>
                <FaRegCircle />
                Círculo
              </span>
            </li>
            <li className="option">
              <input type="checkbox" id="fill-color" />
              <label htmlFor="">Cor da forma</label>
            </li>
          </ul>
        </div>
        <div className="options-draw">
          <label htmlFor="" className="tittle">
            Opções
          </label>
          <ul className="options">
            <li className="option">
              <span>
                <RiBrushAiLine />
                Pincel
              </span>
            </li>
            <li className="option">
              <span>
                <CiEraser />
                Borracha
              </span>
            </li>
            <li className="option">
              <input type="range" id="size-slider" />
            </li>
          </ul>
        </div>
        <div className="colors">
          <label htmlFor="" className="tittle">
            Cores
          </label>
          <ul className="options">
            <li className="option"></li>
            <li className="option"></li>
            <li className="option"></li>
            <li className="option"></li>
            <li className="option"></li>
          </ul>
        </div>
        <div className="buttons">
          <button className="clear=canvas">
            <PiBroomBold />
            Limpar
          </button>
          <button className="save-img">
            {" "}
            <FaRegImages />
            Salvar Imagem
          </button>
        </div>
      </div>
      <div className="canvas"></div>
    </div>
  );
};

export default DraiwingCanvas;
