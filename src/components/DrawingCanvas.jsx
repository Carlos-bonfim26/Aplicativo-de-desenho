import React, { useState, useRef, useEffect } from "react";
import "../App.css";
import { RiRectangleLine } from "react-icons/ri";
import { FaRegCircle } from "react-icons/fa";
import { TbTriangle } from "react-icons/tb";
import { CiEraser } from "react-icons/ci";
import { RiBrushAiLine } from "react-icons/ri";
import { PiBroomBold } from "react-icons/pi";
import { FaRegImages } from "react-icons/fa6";

const DrawingCanvas = () => {
  //acessa o elemento canvas na DOM
  const [isDrawing, setIsDrawing] = useState(false);
  const canvasRef = useRef(null);
  const [selectedTool, setSelectedTool] = useState("brush");
  const [snapshot, setSnapshot] = useState(0);
  const [prevMouseX, setPrevMouseX] = useState(0);
  const [prevMouseY, setPrevMouseY] = useState(0);
  const [isChecked, setIsChecked] = useState(false);
  const [canvas, setCanvas] = useState();
  const [ctx, setCtx] = useState();
  const toolsRef = useRef(null);
  let brushWidth = 5;

  const handleCheckedBoxChange = (e) => {
    setIsChecked(e.target.checked);
  };
  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    }
  }, []);
  const drawClean = () => {
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };
  const drawRect = (e) => {
    const currentX = e.nativeEvent.offsetX;
    const currentY = e.nativeEvent.offsetY;

    const width = currentX - prevMouseX;
    const height = currentY - prevMouseY;
    if (!isChecked) {
      ctx.strokeRect(prevMouseX, prevMouseY, width, height);
    } else {
      ctx.fillRect(prevMouseX, prevMouseY, width, height);
    }
  };
  const drawCircle = (e) => {
    ctx.beginPath();
    let radius = Math.sqrt(
      Math.pow(prevMouseX - e.nativeEvent.offsetX, 2) +
        Math.pow(prevMouseY - e.nativeEvent.offsetY, 2)
    );
    ctx.arc(prevMouseX, prevMouseY, radius, 0, 2 * Math.PI);
    isChecked ? ctx.fill() : ctx.stroke();
  };
  const startDraw = (e) => {
    setCanvas(canvasRef.current);
    setCtx(canvas?.getContext("2d"));
    setIsDrawing(true);
    setPrevMouseX(e.nativeEvent.offsetX);
    setPrevMouseY(e.nativeEvent.offsetY);
    ctx.beginPath();
    ctx.lineWidth = brushWidth;
    setSnapshot(ctx.getImageData(0, 0, canvas.width, canvas.height));
  };
  const drawing = (e) => {
    if (!isDrawing) return;
    ctx.putImageData(snapshot, 0, 0);
    if (!ctx) return;
    switch (selectedTool) {
      case "brush":
        //desenha a codernada do mouse
        ctx.lineTo(e.nativeEvent.offsetX, e.nativeEvent.offsetY);
        //finaliza o traço
        ctx.stroke();
        break;
      case "rectangle":
        drawRect(e);
        break;
      case "circle":
        drawCircle(e);
        break;
    }
  };
  useEffect(() => {
    const stopDraw = () => setIsDrawing(false);
    window.addEventListener("mouseup", stopDraw);

    return () => {
      window.addEventListener("mouseup", stopDraw);
    };
  }, []);
  useEffect(() => {
    if (!toolsRef.current) return;

    const buttons = toolsRef.current.querySelectorAll(".option");

    const handleClick = (e) => {
      const buttonsActive = toolsRef.current.querySelectorAll(".option.active");
      buttonsActive.forEach((btn) => {
        btn.classList.remove("active");
      });
      e.currentTarget.classList.add("active");

      setSelectedTool(e.currentTarget.id);
    };

    buttons.forEach((btn) => {
      btn.addEventListener("click", handleClick);
    });

    return () => {
      buttons.forEach((btn) => {
        btn.removeEventListener("click", handleClick);
      });
    };
  }, []);

  return (
    <div className="container-draiwing" ref={toolsRef}>
      <div className="config">
        <div className="shapes">
          <label htmlFor="" className="tittle">
            Formas
          </label>
          <ul className="options">
            <li className="option" id="rectangle">
              <span>
                <RiRectangleLine /> Retângulo
              </span>
            </li>
            <li className="option" id="triangle">
              <span>
                <TbTriangle />
                Triângulo
              </span>
            </li>
            <li className="option" id="circle">
              <span>
                <FaRegCircle />
                Círculo
              </span>
            </li>
            <li>
              <input
                type="checkbox"
                id="fill-color"
                checked={isChecked}
                onChange={handleCheckedBoxChange}
              />
              <label htmlFor="">Cor da forma</label>
            </li>
          </ul>
        </div>
        <div className="options-draw">
          <label htmlFor="" className="tittle">
            Opções
          </label>
          <ul className="options">
            <li className="option" id="brush">
              <span>
                <RiBrushAiLine />
                Pincel
              </span>
            </li>
            <li className="option" id="eraser">
              <span>
                <CiEraser />
                Borracha
              </span>
            </li>
            <li>
              <input type="range" id="size-slider" className="option" />
            </li>
          </ul>
        </div>
        <div className="colors">
          <label htmlFor="" className="tittle">
            Cores
          </label>
          <ul className="options">
            <li className="option" id="white"></li>
            <li className="option active" id="black"></li>
            <li className="option" id="red"></li>
            <li className="option" id="green"></li>
            <li className="option" id="blue"></li>
          </ul>
        </div>
        <div className="buttons">
          <button className="clear-canvas" onClick={drawClean}>
            <PiBroomBold />
            Limpar
          </button>
          <button className="save-img">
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
          onMouseUp={() => setIsDrawing(false)}
        ></canvas>
      </div>
    </div>
  );
};

export default DrawingCanvas;
