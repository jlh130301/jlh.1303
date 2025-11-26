// Mostrar notificación tipo toast
function mostrarToast(mensaje) {
  const toast = document.createElement("div");
  toast.classList.add("toast");
  toast.textContent = mensaje;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 2000);
}

// Actualizar contador del carrito en el menú
function actualizarContador() {
  const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  const total = carrito.reduce((acc, p) => acc + (p.cantidad || 1), 0);
  const span = document.getElementById("contador-carrito");
  if (span) span.textContent = total;
}

// Añadir al carrito desde tarjetas simples (página principal)
document.querySelectorAll(".card .btn").forEach((boton) => {
  boton.addEventListener("click", (e) => {
    e.preventDefault();
    const card = boton.closest(".card");
    const nombre = card.querySelector("h3").textContent;
    const precioTexto = card.querySelector("p").textContent.replace(/[^0-9.]/g, "");
    const precio = parseFloat(precioTexto);
    const imagen = card.querySelector("img").src;

    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    const existente = carrito.find(p => p.nombre === nombre);
    if (existente) {
      existente.cantidad = (existente.cantidad || 1) + 1;
    } else {
      carrito.push({ nombre, precio, imagen, cantidad: 1 });
    }

    localStorage.setItem("carrito", JSON.stringify(carrito));
    mostrarToast(`${nombre} ha sido añadido al carrito 🛒`);
    actualizarContador();
  });
});

// Añadir al carrito desde páginas de detalle
document.querySelectorAll(".agregar-carrito").forEach((boton) => {
  boton.addEventListener("click", (e) => {
    e.preventDefault();
    const nombre = boton.dataset.nombre;
    const precio = parseFloat(boton.dataset.precio);
    const imagen = boton.dataset.imagen || document.querySelector("img").src;

    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    const existente = carrito.find(p => p.nombre === nombre);
    if (existente) {
      existente.cantidad = (existente.cantidad || 1) + 1;
    } else {
      carrito.push({ nombre, precio, imagen, cantidad: 1 });
    }

    localStorage.setItem("carrito", JSON.stringify(carrito));
    mostrarToast(`${nombre} ha sido añadido al carrito 🛒`);
    actualizarContador();
  });
});

// Inicializar contador al cargar
actualizarContador();
