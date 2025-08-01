import React, { useState, useRef, useEffect } from "react";
import "../App.css";
import { RiRectangleLine } from "react-icons/ri";
import { FaRegCircle } from "react-icons/fa";
import { TbTriangle } from "react-icons/tb";
import { CiEraser } from "react-icons/ci";
import { RiBrushAiLine } from "react-icons/ri";
import { PiBroomBold } from "react-icons/pi";
import { FaRegImages } from "react-icons/fa6";

const DraiwingCanvas = () => {
  //acessa o elemento canvas na DOM
  const [isDrawing, setIsDrawing] = useState(false);
  const canvasRef = useRef(null);
  
  const brushWidth = 5;
  
  useEffect(() => {
      const canvas = canvasRef.current;
    if (canvas) {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    }
  }, []);
  const startDraw = () => {
      const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    setIsDrawing(true);
    ctx.beginPath();
    ctx.lineWidth = brushWidth;
  };
  const drawing = (e) => {
      const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!isDrawing) return;
    //acessa o elemento <canvas>

    //coloca o contexto em 2D

    if (ctx) {
      //desenha a codernada do mouse
      ctx.lineTo(e.nativeEvent.offsetX, e.nativeEvent.offsetY);
      //finaliza o traço
      ctx.stroke();
    }
  };
  useEffect(() => {
    const stopDraw = () => setIsDrawing(false);
    window.addEventListener("mouseup", stopDraw);

    return () => {
      window.addEventListener("mouseup", stopDraw);
    };
  }, []);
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
      <div className="canvas">
        <canvas
          ref={canvasRef}
          onMouseMove={drawing}
          onMouseDown={startDraw}
          
        ></canvas>
      </div>
    </div>
  );
};

export default DraiwingCanvas;
