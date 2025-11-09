/* 🌸 Archivo: main.js 
   Efectos básicos y animaciones del portafolio de Michelle Falcones
*/

// ✅ Mostrar un pequeño mensaje en la consola
console.log("✨ Portafolio de Michelle Falcones cargado correctamente ✨");

// 🌈 Animación de aparición al hacer scroll
const secciones = document.querySelectorAll("section");

const aparecer = () => {
  secciones.forEach((sec) => {
    const distancia = sec.getBoundingClientRect().top;
    const altura = window.innerHeight;
    if (distancia < altura - 100) {
      sec.style.opacity = "1";
      sec.style.transform = "translateY(0)";
      sec.style.transition = "all 1s ease";
    }
  });
};

window.addEventListener("scroll", aparecer);

// 🔼 Botón para volver arriba
const botonArriba = document.createElement("button");
botonArriba.textContent = "↑";
botonArriba.className = "btn-top";
document.body.appendChild(botonArriba);

botonArriba.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    botonArriba.style.display = "block";
  } else {
    botonArriba.style.display = "none";
  }
});

// 🎨 Estilos para el botón desde JS
const estiloBoton = document.createElement("style");
estiloBoton.textContent = `
  .btn-top {
    position: fixed;
    bottom: 25px;
    right: 25px;
    background: #7c3aed;
    color: white;
    border: none;
    border-radius: 50%;
    width: 45px;
    height: 45px;
    font-size: 1.4rem;
    cursor: pointer;
    display: none;
    box-shadow: 0 4px 15px rgba(0,0,0,0.2);
    transition: background 0.3s ease, transform 0.3s ease;
  }
  .btn-top:hover {
    background: #6d28d9;
    transform: scale(1.1);
  }
`;
document.head.appendChild(estiloBoton);
