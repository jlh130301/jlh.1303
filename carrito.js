function mostrarToast(mensaje) {
  const toast = document.createElement("div");
  toast.classList.add("toast");
  toast.textContent = mensaje;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 2000);
}

const contenedor = document.querySelector(".carrito-items");
const subtotalSpan = document.querySelector(".subtotal");
const envioSpan = document.querySelector(".envio");
const totalFinalSpan = document.querySelector(".total-final");

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

function formatearPrecio(precio) {
  return `$${Number(precio).toLocaleString("es-MX", { minimumFractionDigits: 2 })} MXN`;
}

function mostrarCarrito() {
  contenedor.innerHTML = "";

  if (carrito.length === 0) {
    contenedor.innerHTML = "<p>No hay productos en el carrito todavía.</p>";
    actualizarResumen(0);
    actualizarContadorCarrito();
    return;
  }

  let total = 0;

  carrito.forEach((producto, index) => {
    const item = document.createElement("div");
    item.classList.add("item-carrito");
    item.innerHTML = `
      <img src="${producto.imagen}" alt="${producto.nombre}">
      <div class="item-info">
        <h4>${producto.nombre}</h4>
        <p>${formatearPrecio(producto.precio)} x ${producto.cantidad}</p>
      </div>

      <div class="cantidad">
        <button class="btn-menos" data-index="${index}">−</button>
        <input type="number" value="${producto.cantidad}" min="1">
        <button class="btn-mas" data-index="${index}">+</button>
      </div>

      <button class="btn-eliminar" data-index="${index}">✕</button>
    `;

    contenedor.appendChild(item);
    total += producto.precio * producto.cantidad;
  });

  actualizarResumen(total);
  actualizarContadorCarrito();
}

function actualizarResumen(total) {
  const envio = total > 0 ? 30 : 0;
  subtotalSpan.textContent = formatearPrecio(total);
  envioSpan.textContent = formatearPrecio(envio);
  totalFinalSpan.textContent = formatearPrecio(total + envio);
}

contenedor.addEventListener("click", (e) => {
  const index = e.target.dataset.index;

  if (e.target.classList.contains("btn-eliminar")) {
    carrito.splice(index, 1);
  } 
  else if (e.target.classList.contains("btn-mas")) {
    carrito[index].cantidad++;
  } 
  else if (e.target.classList.contains("btn-menos")) {
    carrito[index].cantidad = Math.max(carrito[index].cantidad - 1, 1);
  }

  localStorage.setItem("carrito", JSON.stringify(carrito));
  mostrarCarrito();
});

document.querySelector(".btn-vaciar")?.addEventListener("click", () => {
  carrito = [];
  localStorage.setItem("carrito", JSON.stringify(carrito));
  mostrarCarrito();
  mostrarToast("Carrito vaciado 🧺");
});

// Mostrar carrito al cargar
mostrarCarrito();


// ------------------------
// 💥 FUNCIÓN DEL CONTADOR
// ------------------------
function actualizarContadorCarrito() {
  const contador = document.getElementById("contador-carrito");

  if (!contador) return;

  const carritoGuardado = JSON.parse(localStorage.getItem("carrito")) || [];
  const totalProductos = carritoGuardado.reduce((acc, p) => acc + p.cantidad, 0);

  contador.textContent = totalProductos;
}
