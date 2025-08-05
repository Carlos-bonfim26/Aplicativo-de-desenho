import { useState, useRef, useEffect } from "react";
import "../App.css";
// import de icons
import { RiRectangleLine } from "react-icons/ri";
import { FaRegCircle } from "react-icons/fa";
import { TbTriangle } from "react-icons/tb";
import { CiEraser } from "react-icons/ci";
import { RiBrushAiLine } from "react-icons/ri";
import { PiBroomBold } from "react-icons/pi";
import { FaRegImages } from "react-icons/fa6";

const DrawingCanvas = () => {
  //todos os useState utilizados
  const [isDrawing, setIsDrawing] = useState(false);
  const canvasRef = useRef(null);
  const [selectedTool, setSelectedTool] = useState("brush");
  const [color, setColor] = useState("#000");
  const [snapshot, setSnapshot] = useState(0);
  const [prevMouseX, setPrevMouseX] = useState(0);
  const [prevMouseY, setPrevMouseY] = useState(0);
  const [isChecked, setIsChecked] = useState(false);
  const [canvas, setCanvas] = useState();
  const [ctx, setCtx] = useState();
  const toolsRef = useRef(null);
  const colorsRef = useRef(null);
  const [brushWidth, setBrushWidth] = useState(5);
//mantém o background do canvas branco
  const setCanvasBackground = () => {
    //verifica se o ctx e o canvas existem antes de rodar a função
    if (!ctx || !canvas) return;
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = color;
  };
  //verifica se a checkbox está clicada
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
  // seta o valor do fundo do background
  useEffect(() => {
    if (ctx && canvas) {
      setCanvasBackground();
    }
  }, [ctx, canvas]);
  const drawClean = () => {
    //verifica se o ctx existe
    if (!ctx) return;
    //limpa o  canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setCanvasBackground();
  };
  const drawRect = (e) => {
    const currentX = e.nativeEvent.offsetX;
    const currentY = e.nativeEvent.offsetY;

    const width = currentX - prevMouseX;
    const height = currentY - prevMouseY;
    //verifica se ele vem preenchido ou só a borda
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
    //desenha o circulo
    ctx.arc(prevMouseX, prevMouseY, radius, 0, 2 * Math.PI);
    isChecked ? ctx.fill() : ctx.stroke(); //se ele vem preenchido ou só a borda
  };
  const drawTriangle = (e) => {
     //verifica se o ctx existe
    if (!ctx) return;

    const mouseX = e.nativeEvent.offsetX;
    const mouseY = e.nativeEvent.offsetY;

    // Base do triângulo: do ponto inicial até o ponto atual do mouse
    const baseX1 = prevMouseX;
    const baseY1 = prevMouseY;

    const baseX2 = mouseX;
    const baseY2 = mouseY;

    // Cálculo do topo (meio da base horizontal, altura invertida)
    const topX = (baseX1 + baseX2) / 2;
    const topY = baseY1 - Math.abs(baseY2 - baseY1); // Inverte a altura para subir

    ctx.beginPath();
    ctx.moveTo(baseX1, baseY1); // primeiro ponto da base
    ctx.lineTo(baseX2, baseY2); // segundo ponto da base
    ctx.lineTo(topX, topY); // topo do triângulo
    ctx.closePath();

    isChecked ? ctx.fill() : ctx.stroke(); //se ele vem preenchido ou só a borda
  };
  const startDraw = (e) => {
    //salva o contexto da tela
    const canvasElement = canvasRef.current;
    const context = canvasElement.getContext("2d");
    setCanvas(canvasElement);
    setCtx(context);
    //verifica se o contexto já teve retorno
    if (!canvas || !ctx) return;
    setIsDrawing(true);
    setPrevMouseX(e.nativeEvent.offsetX);
    setPrevMouseY(e.nativeEvent.offsetY);
    context.beginPath();
    context.lineWidth = brushWidth;
    context.strokeStyle = color; //passando a cor para as linhas
    context.fillStyle = color; //passando a cor para o preenchimento
    setSnapshot(context.getImageData(0, 0, canvas.width, canvas.height));
  };
  const drawing = (e) => {
    if (!isDrawing || !ctx || !snapshot) return;
    ctx.putImageData(snapshot, 0, 0);
    if (!ctx) return;
    switch (selectedTool) {
      //gambiarra, primeiro ele vê um caso e depois o outro, independente de qual for irá entrar aqui
      case "brush":
      case "eraser":
        //define se vai pintar ou vai "apagar"
        ctx.strokeStyle = selectedTool === "eraser" ? "#fff" : color;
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
      case "triangle":
        drawTriangle(e);
        break;
    }
  };
  const saveImage = () => {
    const link = document.createElement("a"); //cria elemento
    link.download = `${Date.now}.jpg`;
    link.href = canvas.toDataURL();
    link.click(); //qnd clicar fará o download da img
  };
  const slider = (e) => {
    setBrushWidth(e.target.value);
  };
//se o usuario tirar o dedo do mouse para o desenho
  useEffect(() => {
    const stopDraw = () => setIsDrawing(false);
    window.addEventListener("mouseup", stopDraw);

    return () => {
      window.addEventListener("mouseup", stopDraw);
    };
  }, []);
  useEffect(() => {
    if (!colorsRef) return;
    const colors = colorsRef.current.querySelectorAll(".btn-color");
    //
    const handleClick = (e) => {
      const colorsSelected = colorsRef.current.querySelectorAll(
        ".btn-color.selected"
      );
      colorsSelected.forEach((btn) => {
        btn.classList.remove("selected");
      });
      e.currentTarget.classList.add("selected");

      // seta o valor da cor igual a do botão selecionado
      setColor(
        window
          .getComputedStyle(e.currentTarget)
          .getPropertyValue("background-color")
      );
    };
    colors.forEach((btn) => {
      btn.addEventListener("click", handleClick);
    });
  }, []);
  useEffect(() => {
    if (!toolsRef.current) return;

    const buttons = toolsRef.current.querySelectorAll(".option");
// seleciona qual tool está ativa no momento
    const handleClick = (e) => {
      const buttonsActive = toolsRef.current.querySelectorAll(".option.active");
      buttonsActive.forEach((btn) => {
        btn.classList.remove("active");
      });
      e.currentTarget.classList.add("active");

      setSelectedTool(e.currentTarget.id);
    };
//coloca a fução de clique nos tools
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
            <li className="option active" id="brush">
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
              <input
                type="range"
                id="size-slider"
                onChange={slider}
                value={brushWidth}
                min={1}
                max={30}
              />
            </li>
          </ul>
        </div>
        <div className="colors" ref={colorsRef}>
          <label htmlFor="" className="tittle">
            Cores
          </label>
          <ul className="options">
            <li className="btn-color" id="white"></li>
            <li className="btn-color selected" id="black"></li>
            <li className="btn-color" id="red"></li>
            <li className="btn-color" id="green"></li>
            <li className="btn-color" id="yellow"></li>
            <li className="btn-color" id="blue"></li>
          </ul>
        </div>
        <div className="buttons">
          <button className="clear-canvas" onClick={drawClean}>
            <PiBroomBold />
            Limpar
          </button>
          <button className="save-img" onClick={saveImage}>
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
