# Aplicativo de Desenho

Uma aplicação de desenhos feita com React JS, utilizando o canvas do HTML e feita para testar minhas habilidades como programador react, já que me inspirei em um projeto feito com javascript puro e tornei com react, utilizando os principais Hooks do React no projeto, UseState, UseEffect e UseRef.

link do projeto -> https://aplicativo-de-desenho.vercel.app/

**⚠️o Projeto não está responsivo para tablets e celulares📱**

<img  alt="tela do aplicativo de desenho" width="500" src=".github\image.png"/>

## Tecnologias usadas no projeto

![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)
![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white)
![Vercel](https://img.shields.io/badge/vercel-%23000000.svg?style=for-the-badge&logo=vercel&logoColor=white)

## Como usar meu projeto

```bash
# clone o projeto
$git clone https://github.com/Carlos-bonfim26/Aplicativo-de-desenho.git
# entre na pasta
$cd Aplicativo-de-desenho
# instala as dependências
$npm install
# instala os icons
$npm install react-icons --save
# rodar a aplicação
$npm run dev
```

## UseState

O useState é Utilizado para rastrear o estado de um componente de função ou variável, como o React renderiza bastante esse tipo de salvamento de estado consegue manter o código coeso e que a variável tenha um valor único para todos

### exemplo no código

```bash
# aqui ele está inicializando o estado da ferramenta selecionada
  const [selectedTool, setSelectedTool] = useState("brush");

# nesta função ele procura quem clicou no butão e conforme o id altera o valor da ferramenta selecionada
  const handleClick = (e) => {
      const buttonsActive = toolsRef.current.querySelectorAll(".option.active");
      buttonsActive.forEach((btn) => {
        btn.classList.remove("active");
      });
      e.currentTarget.classList.add("active");
# aqui ele atualiza o valor da ferramenta selecionada
      setSelectedTool(e.currentTarget.id);
    };
# e por fim por meio de um switch ele verifica qual Tool está selecionada vendo a variável inicializada lá em cima
    switch (selectedTool) {

      case "brush":
      case "eraser":
        ctx.strokeStyle = selectedTool === "eraser" ? "#fff" : color;
        ctx.lineTo(e.nativeEvent.offsetX, e.nativeEvent.offsetY);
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
```

## UseEffect

O useEffectHook permite que você execute efeitos colaterais em seus componentes.

Alguns exemplos de efeitos colaterais são: busca de dados, atualização direta do DOM e temporizadores.

### exemplo no código

```bash
# esse useEffect permite uma pausa no desenho, para que o usuário não desenhe na página caso não esteja precionando o mouse
  useEffect(() => {
    const stopDraw = () => setIsDrawing(false);
    window.addEventListener("mouseup", stopDraw);

    return () => {
      window.addEventListener("mouseup", stopDraw);
    };
  }, []);
```

## UseRef

### exemplo no código
O useRefHook permite que você persista valores entre renderizações.

Ele pode ser usado para armazenar um valor mutável que não causa uma nova renderização quando atualizado.

Ele pode ser usado para acessar um elemento DOM diretamente.
```bash
# referencia a esse trecho da página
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
# ... no react ele está sendo usado para selecionar todos os elementos com a classe btn-color dentro dele
         const colors = colorsRef.current.querySelectorAll(".btn-color");
```
