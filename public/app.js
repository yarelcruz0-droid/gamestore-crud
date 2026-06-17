const API = "https://gamestore-crud.onrender.com/videojuegos";

const form = document.getElementById("formVideojuego");
const lista = document.getElementById("listaVideojuegos");
const buscar = document.getElementById("buscar");

const id = document.getElementById("id");
const nombre = document.getElementById("nombre");
const desarrollador = document.getElementById("desarrollador");
const genero = document.getElementById("genero");
const plataforma = document.getElementById("plataforma");
const precio = document.getElementById("precio");
const anio = document.getElementById("anio");
const clasificacion = document.getElementById("clasificacion");
const stock = document.getElementById("stock");
const imagen = document.getElementById("imagen");
const descripcion = document.getElementById("descripcion");

const tituloFormulario = document.getElementById("tituloFormulario");
const btnGuardar = document.getElementById("btnGuardar");
const btnCancelar = document.getElementById("btnCancelar");

let videojuegosGuardados = [];

async function cargarVideojuegos() {
  const respuesta = await fetch(API);
  const videojuegos = await respuesta.json();

  videojuegosGuardados = videojuegos;
  mostrarVideojuegos(videojuegos);
}

function mostrarVideojuegos(videojuegos) {
  lista.innerHTML = "";

  videojuegos.forEach(juego => {
    lista.innerHTML += `
      <div class="card">
        <img src="${juego.imagen}" alt="${juego.nombre}">
        <div class="card-content">
          <h3>${juego.nombre}</h3>
          <p><strong>Desarrollador:</strong> ${juego.desarrollador}</p>
          <p><strong>Género:</strong> ${juego.genero}</p>
          <p><strong>Plataforma:</strong> ${juego.plataforma}</p>
          <p><strong>Año:</strong> ${juego.anio}</p>
          <p><strong>Clasificación:</strong> ${juego.clasificacion}</p>
          <p><strong>Stock:</strong> ${juego.stock}</p>
          <p>${juego.descripcion}</p>
          <p class="precio">$${juego.precio}</p>

          <div class="acciones">
            <button class="btnEditar" onclick="editarVideojuego('${juego._id}')">Editar</button>
            <button class="btnEliminar" onclick="eliminarVideojuego('${juego._id}')">Eliminar</button>
          </div>
        </div>
      </div>
    `;
  });
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const datos = {
    nombre: nombre.value,
    desarrollador: desarrollador.value,
    genero: genero.value,
    plataforma: plataforma.value,
    precio: Number(precio.value),
    anio: Number(anio.value),
    clasificacion: clasificacion.value,
    stock: Number(stock.value),
    imagen: imagen.value,
    descripcion: descripcion.value
  };

  if (id.value === "") {
    await fetch(API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(datos)
    });

    alert("Videojuego guardado");
  } else {
    await fetch(`${API}/${id.value}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(datos)
    });

    alert("Videojuego actualizado");
  }

  limpiarFormulario();
  cargarVideojuegos();
});

function editarVideojuego(idJuego) {
  const juego = videojuegosGuardados.find(j => j._id === idJuego);

  id.value = juego._id;
  nombre.value = juego.nombre;
  desarrollador.value = juego.desarrollador;
  genero.value = juego.genero;
  plataforma.value = juego.plataforma;
  precio.value = juego.precio;
  anio.value = juego.anio;
  clasificacion.value = juego.clasificacion;
  stock.value = juego.stock;
  imagen.value = juego.imagen;
  descripcion.value = juego.descripcion;

  tituloFormulario.textContent = "Editar Videojuego";
  btnGuardar.textContent = "Actualizar videojuego";
  btnCancelar.style.display = "block";

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

async function eliminarVideojuego(idJuego) {
  const confirmar = confirm("¿Seguro que quieres eliminar este videojuego?");

  if (confirmar) {
    await fetch(`${API}/${idJuego}`, {
      method: "DELETE"
    });

    alert("Videojuego eliminado");
    cargarVideojuegos();
  }
}

btnCancelar.addEventListener("click", limpiarFormulario);

function limpiarFormulario() {
  id.value = "";
  form.reset();

  tituloFormulario.textContent = "Registrar Videojuego";
  btnGuardar.textContent = "Guardar videojuego";
  btnCancelar.style.display = "none";
}

buscar.addEventListener("input", () => {
  const texto = buscar.value.toLowerCase();

  const filtrados = videojuegosGuardados.filter(juego =>
    juego.nombre.toLowerCase().includes(texto)
  );

  mostrarVideojuegos(filtrados);
});

cargarVideojuegos();