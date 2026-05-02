let cursos = [];
let categoriaActual = "Todos";

const catalogo = document.getElementById("catalogo");
const buscador = document.getElementById("buscador");
const botonesFiltro = document.querySelectorAll(".btn-filtro");
const modal = document.getElementById("modal");
const cerrarModal = document.getElementById("cerrarModal");
const detalleCurso = document.getElementById("detalleCurso");
const formulario = document.getElementById("formulario");
const cursoInteres = document.getElementById("cursoInteres");
const mensajeFormulario = document.getElementById("mensajeFormulario");

fetch("courses.json")
  .then(function(respuesta) {
    return respuesta.json();
  })
  .then(function(data) {
    cursos = data;
    mostrarCursos(cursos);
    llenarSelectCursos(cursos);
  })
  .catch(function(error) {
    console.log("Error al cargar el JSON:", error);
    catalogo.innerHTML = "<p>No se pudieron cargar los cursos.</p>";
  });

function mostrarCursos(listaCursos) {
  catalogo.innerHTML = "";

  if (listaCursos.length === 0) {
    catalogo.innerHTML = "<p>No se encontraron cursos.</p>";
    return;
  }

  listaCursos.forEach(function(curso) {
    const estadoTexto = curso.disponible ? "Disponible" : "No disponible";
    const estadoClase = curso.disponible ? "disponible" : "no-disponible";

    catalogo.innerHTML += `
      <article class="card">
        <div class="card-imagen">
          <img src="${curso.imagen}" alt="${curso.nombre}">
        </div>

        <div class="card-contenido">
          <h3>${curso.nombre}</h3>
          <p><strong>Categoría:</strong> ${curso.categoria}</p>
          <p><strong>Nivel:</strong> ${curso.nivel}</p>
          <p><strong>Profesor:</strong> ${curso.profesor}</p>
          <p><strong>Duración:</strong> ${curso.duracion}</p>
          <p><strong>Precio:</strong> S/ ${curso.precio}</p>
          <span class="estado ${estadoClase}">${estadoTexto}</span>
          <button onclick="verDetalle(${curso.id})">Ver más</button>
        </div>
      </article>
    `;
  });
}

function aplicarFiltros() {
  const texto = buscador.value.toLowerCase();

  const cursosFiltrados = cursos.filter(function(curso) {
    const coincideCategoria =
      categoriaActual === "Todos" || curso.categoria === categoriaActual;

    const coincideTexto =
      curso.nombre.toLowerCase().includes(texto);

    return coincideCategoria && coincideTexto;
  });

  mostrarCursos(cursosFiltrados);
}

botonesFiltro.forEach(function(boton) {
  boton.addEventListener("click", function() {
    botonesFiltro.forEach(function(btn) {
      btn.classList.remove("activo");
    });

    boton.classList.add("activo");
    categoriaActual = boton.dataset.categoria;
    aplicarFiltros();
  });
});

buscador.addEventListener("input", function() {
  aplicarFiltros();
});

function verDetalle(idCurso) {
  const curso = cursos.find(function(item) {
    return item.id === idCurso;
  });

  if (!curso) {
    return;
  }

  const estadoTexto = curso.disponible ? "Disponible" : "No disponible";
  const estadoClase = curso.disponible ? "disponible" : "no-disponible";

  detalleCurso.innerHTML = `
    <img class="detalle-imagen" src="${curso.imagen}" alt="${curso.nombre}">

    <h2>${curso.nombre}</h2>
    <span class="estado ${estadoClase}">${estadoTexto}</span>

    <p>${curso.descripcion}</p>

    <p><strong>Profesor:</strong> ${curso.profesor}</p>
    <p><strong>Duración:</strong> ${curso.duracion}</p>
    <p><strong>Nivel:</strong> ${curso.nivel}</p>
    <p><strong>Precio:</strong> S/ ${curso.precio}</p>

    <h3>Temario:</h3>
    <ul>
      ${curso.temario.map(function(tema) {
        return `<li>${tema}</li>`;
      }).join("")}
    </ul>
  `;

  modal.style.display = "flex";
}

cerrarModal.addEventListener("click", function() {
  modal.style.display = "none";
});

modal.addEventListener("click", function(evento) {
  if (evento.target === modal) {
    modal.style.display = "none";
  }
});

function llenarSelectCursos(listaCursos) {
  cursoInteres.innerHTML = `<option value="">Seleccione un curso</option>`;

  listaCursos.forEach(function(curso) {
    cursoInteres.innerHTML += `
      <option value="${curso.nombre}">${curso.nombre}</option>
    `;
  });
}

formulario.addEventListener("submit", function(evento) {
  evento.preventDefault();

  const nombre = document.getElementById("nombre").value.trim();
  const correo = document.getElementById("correo").value.trim();
  const curso = document.getElementById("cursoInteres").value;
  const mensaje = document.getElementById("mensaje").value.trim();

  if (nombre === "" || correo === "" || curso === "" || mensaje === "") {
    mensajeFormulario.textContent = "Por favor, complete todos los campos.";
    mensajeFormulario.className = "error";
    return;
  }

  mensajeFormulario.textContent = "Consulta enviada correctamente.";
  mensajeFormulario.className = "exito";

  formulario.reset();
});