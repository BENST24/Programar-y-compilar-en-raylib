// =============================
//  Lógica del juego (JavaScript)
// =============================

// Referencias a elementos del DOM
const boardEl = document.getElementById('board');   // contenedor del tablero
const statusEl = document.getElementById('status'); // muestra el turno/resultado
const resetBtn  = document.getElementById('reset'); // botón reiniciar

// Estado del juego
let board = Array(9).fill(null); // arreglo de 9 posiciones con null (vacío)
let current = 'X';               // jugador actual: inicia siempre 'X'
let gameOver = false;            // flag: true cuando la partida terminó

// Combinaciones ganadoras (índices del arreglo "board")
const lines = [
  [0,1,2], [3,4,5], [6,7,8], // filas
  [0,3,6], [1,4,7], [2,5,8], // columnas
  [0,4,8], [2,4,6]           // diagonales
];

// Inicializa la UI (crea 9 botones/celdas)
function init() 
{
  boardEl.innerHTML = '';                 // limpiar tablero por si acaso
  for (let i = 0; i < 9; i++) {           // iterar 9 posiciones
    const btn = document.createElement('button'); // crear botón/celda
    btn.type = 'button';                           // tipo botón
    btn.className = 'cell';                        // estilos de celda
    btn.setAttribute('aria-label', `Casilla ${i+1}`); // accesibilidad
    btn.addEventListener('click', () => play(i));  // al clic, jugar en i
    boardEl.appendChild(btn);                      // agregar al tablero
  }
  render(); // pintar según el estado actual
}

// Pinta el tablero y el estado
function render()
{
  for (let i = 0; i < 9; i++) 
  {            // recorrer celdas
    const v = board[i];                    // valor en la posición i
    const btn = boardEl.children[i];       // botón correspondiente
    btn.textContent = v ? v : '';          // mostrar 'X'/'O' o vacío
    btn.classList.toggle('x', v === 'X');  // aplicar clase color X
    btn.classList.toggle('o', v === 'O');  // aplicar clase color O
    btn.disabled = !!v || gameOver;        // deshabilitar si ocupada o fin
  }
  // Texto de estado: si terminó, ya fue seteado en endGame; si no, mostrar turno
  statusEl.textContent = gameOver ? statusEl.textContent : `Turno: ${current}`;
}

// Evalúa si hay ganador o empate
function checkWinner(b = board) 
{
  for (const [a, c, d] of lines) 
  {         // para cada terna ganadora
    if (b[a] && b[a] === b[c] && b[a] === b[d]) return b[a]; // retorna 'X' u 'O'
  }
  return b.every(Boolean) ? 'D' : null;    // si todas llenas y sin ganador: 'D' (draw)
}

// Finaliza la partida con mensaje y bloquea celdas
function endGame(result) 
{
  gameOver = true;                          // marcar fin de juego
  if (result === 'D') statusEl.textContent = 'Empate'; // empate
  else statusEl.textContent = `Ganó ${result}`;        // victoria X u O
  for (let i = 0; i < 9; i++) boardEl.children[i].disabled = true; // bloquear todo
}

// Maneja una jugada en la posición i
function play(i) 
{
  if (board[i] || gameOver) return;         // si ocupada o terminado, ignorar
  board[i] = current;                        // colocar la pieza actual
  const result = checkWinner();              // verificar estado
  if (result) 
  {                              // si hay ganador o empate
    endGame(result);                         // finalizar
    render();                                // re‑pintar estado final
    return;                                  // salir
  }
  current = current === 'X' ? 'O' : 'X';     // alternar turno X<->O
  render();                                   // re‑pintar siguiente turno
}

// Reinicia la partida manteniendo reglas de inicio en X
function reset() 
{
  board = Array(9).fill(null);  // limpiar tablero
  current = 'X';                 // vuelve a empezar X
  gameOver = false;              // habilitar juego
  render();                      // refrescar UI
}

// Listeners iniciales y arranque
resetBtn.addEventListener('click', reset); // clic en "Reiniciar" => reset
init();                                    // construir tablero y render inicial