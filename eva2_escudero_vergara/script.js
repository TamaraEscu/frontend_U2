document.addEventListener("DOMContentLoaded", function () {

  const btnMensaje = document.getElementById("btnMensaje");
  const mensajeMunicipal = document.getElementById("mensajeMunicipal");
  const btnExplorar = document.getElementById("btnExplorar");
  const fechaActual = document.getElementById("fechaActual");

  const botonesServicio = document.querySelectorAll(".btn-servicio");
  const tarjetasServicio = document.querySelectorAll(".servicio-card");
  const detalleServicio = document.getElementById("detalleServicio");

  const btnAgregarNoticia = document.getElementById("btnAgregarNoticia");
  const btnEliminarNoticia = document.getElementById("btnEliminarNoticia");
  const listaNoticias = document.getElementById("listaNoticias");
  const buscadorNoticias = document.getElementById("buscadorNoticias");
  const contadorInteres = document.getElementById("contadorInteres");

  const formContacto = document.getElementById("formContacto");
  const nombre = document.getElementById("nombre");
  const correo = document.getElementById("correo");
  const mensaje = document.getElementById("mensaje");

  const errorNombre = document.getElementById("errorNombre");
  const errorCorreo = document.getElementById("errorCorreo");
  const errorMensaje = document.getElementById("errorMensaje");
  const resultadoFormulario = document.getElementById("resultadoFormulario");

  const btnModoOscuro = document.getElementById("btnModoOscuro");
  const btnSubir = document.getElementById("btnSubir");
  const btnAumentarTexto = document.getElementById("btnAumentarTexto");
  const btnDisminuirTexto = document.getElementById("btnDisminuirTexto");

  const carruselMunicipal = document.getElementById("carruselMunicipal");
  const btnPausarCarrusel = document.getElementById("btnPausarCarrusel");
  const indicadorCarrusel = document.getElementById("indicadorCarrusel");
  const textoCarrusel = document.getElementById("textoCarrusel");

  let intereses = 0;
  let noticiasAgregadas = 0;
  let carruselPausado = false;
  let escalaTexto = 1;

  // EVENTO 1: mostrar fecha actual
  const fecha = new Date();
  fechaActual.textContent = fecha.toLocaleDateString("es-CL", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  });

  // EVENTO 2: click para mostrar mensaje municipal
  btnMensaje.addEventListener("click", function () {
    mensajeMunicipal.textContent = "La Municipalidad de Cholchol trabaja para entregar información clara, cercana y útil a toda la comunidad.";
    btnMensaje.textContent = "Mensaje mostrado";
    btnMensaje.classList.remove("btn-warning");
    btnMensaje.classList.add("btn-success");
  });

  // EVENTO 3: botón para bajar hacia información destacada
  btnExplorar.addEventListener("click", function () {
    document.getElementById("informacion").scrollIntoView({ behavior: "smooth" });
  });

  // EVENTOS 4, 5 y 6: interacción en servicios
  botonesServicio.forEach(function (boton) {
    boton.addEventListener("mouseover", function () {
      boton.textContent = "Haz clic para revisar";
      boton.classList.add("btn-primary");
      boton.classList.remove("btn-outline-primary");
    });

    boton.addEventListener("mouseout", function () {
      boton.textContent = "Ver más";
      boton.classList.remove("btn-primary");
      boton.classList.add("btn-outline-primary");
    });

    boton.addEventListener("click", function () {
      tarjetasServicio.forEach(function (tarjeta) {
        tarjeta.classList.remove("activa");
      });

      boton.closest(".servicio-card").classList.add("activa");
      detalleServicio.textContent = boton.dataset.detalle;
    });
  });

  // EVENTO 7: actualizar texto cuando cambia el carrusel
  carruselMunicipal.addEventListener("slid.bs.carousel", function (evento) {
    const total = carruselMunicipal.querySelectorAll(".carousel-item").length;
    const numero = evento.to + 1;
    const itemActivo = carruselMunicipal.querySelectorAll(".carousel-item")[evento.to];

    indicadorCarrusel.textContent = `Imagen ${numero} de ${total}`;
    textoCarrusel.textContent = itemActivo.dataset.titulo;
  });

  // EVENTO 8: pausar/reproducir carrusel
  btnPausarCarrusel.addEventListener("click", function () {
    const instanciaCarrusel = bootstrap.Carousel.getOrCreateInstance(carruselMunicipal);

    if (carruselPausado) {
      instanciaCarrusel.cycle();
      btnPausarCarrusel.textContent = "Pausar carrusel";
      carruselPausado = false;
    } else {
      instanciaCarrusel.pause();
      btnPausarCarrusel.textContent = "Reproducir carrusel";
      carruselPausado = true;
    }
  });

  // EVENTO 9: agregar noticia nueva al DOM
  btnAgregarNoticia.addEventListener("click", function () {
    noticiasAgregadas++;
    const nuevaNoticia = document.createElement("article");
    nuevaNoticia.className = "col-md-6 noticia-extra noticia-item";
    nuevaNoticia.dataset.texto = "nueva información municipal javascript dom";

    nuevaNoticia.innerHTML = `
      <div class="card noticia h-100">
        <div class="card-body">
          <span class="badge text-bg-info mb-2">Nueva</span>
          <h3 class="h5">Nueva información municipal ${noticiasAgregadas}</h3>
          <p>Se agrega contenido dinámico usando JavaScript y manipulación del DOM.</p>
          <button class="btn btn-sm btn-outline-primary btn-me-interesa">Me interesa</button>
        </div>
      </div>
    `;

    listaNoticias.appendChild(nuevaNoticia);
  });

  // EVENTO 10: eliminar última noticia agregada
  btnEliminarNoticia.addEventListener("click", function () {
    const noticiasExtra = document.querySelectorAll(".noticia-extra");

    if (noticiasExtra.length > 0) {
      noticiasExtra[noticiasExtra.length - 1].remove();
    } else {
      alert("No hay noticias nuevas para eliminar.");
    }
  });

  // EVENTO 11: buscador de noticias
  buscadorNoticias.addEventListener("input", function () {
    const texto = buscadorNoticias.value.toLowerCase().trim();
    const noticias = document.querySelectorAll(".noticia-item");

    noticias.forEach(function (noticia) {
      const contenido = noticia.dataset.texto.toLowerCase();
      if (contenido.includes(texto)) {
        noticia.classList.remove("oculta");
      } else {
        noticia.classList.add("oculta");
      }
    });
  });

  // EVENTO 12: contador de interés usando delegación de eventos
  listaNoticias.addEventListener("click", function (evento) {
    if (evento.target.classList.contains("btn-me-interesa")) {
      intereses++;
      contadorInteres.textContent = `${intereses} personas marcaron interés.`;
      evento.target.textContent = "Interés registrado";
      evento.target.classList.remove("btn-outline-primary");
      evento.target.classList.add("btn-success");
      evento.target.disabled = true;
    }
  });

  function validarNombre() {
    if (nombre.value.trim() === "") {
      errorNombre.textContent = "El nombre es obligatorio.";
      nombre.classList.add("input-error");
      nombre.classList.remove("input-correcto");
      return false;
    } else {
      errorNombre.textContent = "";
      nombre.classList.remove("input-error");
      nombre.classList.add("input-correcto");
      return true;
    }
  }

  function validarCorreo() {
    const formatoCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (correo.value.trim() === "") {
      errorCorreo.textContent = "El correo es obligatorio.";
      correo.classList.add("input-error");
      correo.classList.remove("input-correcto");
      return false;
    } else if (!formatoCorreo.test(correo.value.trim())) {
      errorCorreo.textContent = "Ingresa un correo válido.";
      correo.classList.add("input-error");
      correo.classList.remove("input-correcto");
      return false;
    } else {
      errorCorreo.textContent = "";
      correo.classList.remove("input-error");
      correo.classList.add("input-correcto");
      return true;
    }
  }

  function validarMensaje() {
    if (mensaje.value.trim() === "") {
      errorMensaje.textContent = "El mensaje es obligatorio.";
      mensaje.classList.add("input-error");
      mensaje.classList.remove("input-correcto");
      return false;
    } else if (mensaje.value.trim().length < 10) {
      errorMensaje.textContent = "El mensaje debe tener al menos 10 caracteres.";
      mensaje.classList.add("input-error");
      mensaje.classList.remove("input-correcto");
      return false;
    } else {
      errorMensaje.textContent = "";
      mensaje.classList.remove("input-error");
      mensaje.classList.add("input-correcto");
      return true;
    }
  }

  // EVENTOS 13, 14 y 15: validaciones en tiempo real
  nombre.addEventListener("input", validarNombre);
  correo.addEventListener("input", validarCorreo);
  mensaje.addEventListener("input", validarMensaje);

  // EVENTO 16: envío del formulario
  formContacto.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const nombreValido = validarNombre();
    const correoValido = validarCorreo();
    const mensajeValido = validarMensaje();

    if (nombreValido && correoValido && mensajeValido) {
      resultadoFormulario.textContent = "Mensaje enviado correctamente. Pronto nos comunicaremos contigo.";
      resultadoFormulario.className = "mt-3 fw-bold text-success";
      formContacto.reset();

      nombre.classList.remove("input-correcto");
      correo.classList.remove("input-correcto");
      mensaje.classList.remove("input-correcto");
    } else {
      resultadoFormulario.textContent = "Revisa los campos marcados antes de enviar.";
      resultadoFormulario.className = "mt-3 fw-bold text-danger";
    }
  });

  // EVENTO 17: activar o desactivar modo oscuro
  btnModoOscuro.addEventListener("click", function () {
    document.body.classList.toggle("modo-oscuro");

    if (document.body.classList.contains("modo-oscuro")) {
      btnModoOscuro.textContent = "Desactivar modo oscuro";
    } else {
      btnModoOscuro.textContent = "Activar modo oscuro";
    }
  });

  // EVENTOS 18 y 19: aumentar o disminuir tamaño del texto
  btnAumentarTexto.addEventListener("click", function () {
    if (escalaTexto < 1.2) {
      escalaTexto += 0.05;
      document.body.style.fontSize = `${escalaTexto}rem`;
    }
  });

  btnDisminuirTexto.addEventListener("click", function () {
    if (escalaTexto > 0.9) {
      escalaTexto -= 0.05;
      document.body.style.fontSize = `${escalaTexto}rem`;
    }
  });

  // EVENTO 20: mostrar botón volver arriba al hacer scroll
  window.addEventListener("scroll", function () {
    if (window.scrollY > 400) {
      btnSubir.classList.add("mostrar");
    } else {
      btnSubir.classList.remove("mostrar");
    }
  });

  // EVENTO 21: volver arriba
  btnSubir.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Animación de contadores
  const contadores = document.querySelectorAll(".contador");
  let contadoresListos = false;

  function animarContadores() {
    if (contadoresListos) return;

    contadores.forEach(function (contador) {
      const objetivo = Number(contador.dataset.numero);
      let actual = 0;
      const incremento = Math.max(1, Math.ceil(objetivo / 40));

      const intervalo = setInterval(function () {
        actual += incremento;
        if (actual >= objetivo) {
          contador.textContent = objetivo;
          clearInterval(intervalo);
        } else {
          contador.textContent = actual;
        }
      }, 35);
    });

    contadoresListos = true;
  }

  window.addEventListener("scroll", function () {
    if (window.scrollY > 120) {
      animarContadores();
    }
  });

  animarContadores();
});
