// Swiper 1
const swiper1 = new Swiper(".mySwiper-1", {
  slidesPerView: 1,
  spaceBetween: 30,
  loop: true,
  pagination: {
    el: ".swiper-pagination",
    clickable: true
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev"
  }
});

// Swiper 2
const swiper2 = new Swiper(".mySwiper-2", {
  slidesPerView: 3,
  spaceBetween: 30,
  loop: true,
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev"
  },
  breakpoints: {
    0: {
      slidesPerView: 1
    },
    520: {
      slidesPerView: 2
    },
    950: {
      slidesPerView: 3
    }
  }
});

// Carrito
const carrito = document.getElementById('carrito');
const imgCarrito = document.getElementById('img-carrito');
const btnCerrar = document.getElementById('cerrar-carrito');

const elementos1 = document.getElementById('lista-1');
const elementos2 = document.getElementById('lista-2');
const elementos3 = document.getElementById('lista-3');
const lista = document.querySelector('#lista-carrito tbody');
const vaciarCarritoBtn = document.getElementById('vaciar-carrito');

let articulosCarrito = [];

document.addEventListener('DOMContentLoaded', () => {
  cargarEventListeners();
  cargarCarritoDeStorage();
});

function cargarEventListeners() {
  [elementos1, elementos2, elementos3].forEach(elemento => {
    if (elemento) elemento.addEventListener('click', comprarElemento);
  });

  carrito.addEventListener('click', eliminarElemento);
  vaciarCarritoBtn.addEventListener('click', vaciarCarrito);
  imgCarrito.addEventListener('click', toggleCarrito);
  if (btnCerrar) btnCerrar.addEventListener('click', cerrarCarrito);
}

function comprarElemento(e) {
  e.preventDefault();
  if (e.target.classList.contains('agregar-carrito')) {
    const elemento = e.target.closest('.product') || e.target.closest('.categorie-1');
    if (!elemento) return;
    leerDatosElemento(elemento);
  }
}

function leerDatosElemento(elemento) {
  const infoElemento = {
    imagen: elemento.querySelector('img').src,
    titulo: elemento.querySelector('h3').textContent,
    precio: elemento.querySelector('.precio').textContent,
    id: elemento.querySelector('a').getAttribute('data-id')
  };

  const existe = articulosCarrito.some(item => item.id === infoElemento.id);
  if (!existe) {
    articulosCarrito.push(infoElemento);
    insertarCarrito(infoElemento);
    guardarCarritoEnStorage();
  }

  carrito.classList.add('activo');
}

function insertarCarrito(elemento) {
  const row = document.createElement('tr');
  row.innerHTML = `
    <td><img src="${elemento.imagen}" width="100"></td>
    <td>${elemento.titulo}</td>
    <td>${elemento.precio}</td>
    <td><a href="#" class="borrar" data-id="${elemento.id}">X</a></td>
  `;
  lista.appendChild(row);
}

function eliminarElemento(e) {
  e.preventDefault();
  if (e.target.classList.contains('borrar')) {
    const id = e.target.getAttribute('data-id');
    articulosCarrito = articulosCarrito.filter(item => item.id !== id);
    e.target.parentElement.parentElement.remove();
    guardarCarritoEnStorage();
  }
}

function vaciarCarrito() {
  articulosCarrito = [];
  limpiarHTML();
  guardarCarritoEnStorage();
}

function limpiarHTML() {
  while (lista.firstChild) {
    lista.removeChild(lista.firstChild);
  }
}

function toggleCarrito() {
  carrito.classList.toggle('activo');
}

function cerrarCarrito() {
  carrito.classList.remove('activo');
}

function guardarCarritoEnStorage() {
  localStorage.setItem('carrito', JSON.stringify(articulosCarrito));
}

function cargarCarritoDeStorage() {
  const carritoStorage = JSON.parse(localStorage.getItem('carrito')) || [];
  articulosCarrito = carritoStorage;
  articulosCarrito.forEach(item => insertarCarrito(item));
}
