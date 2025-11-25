// Función para abrir categoría (mostrar solo la seleccionada)
function abrirCategoria(evt, categoria) {
  let secciones = document.getElementsByClassName("categoria");
  for (let i = 0; i < secciones.length; i++) {
    secciones[i].style.display = "none";
  }
  document.getElementById(categoria).style.display = "block";
}

// Función para mostrar producto en modal con características
function mostrarProducto(nombre, precio, caracteristicas) {
  document.getElementById("productoTitulo").innerText = nombre;
  document.getElementById("productoPrecio").innerText = precio;
  document.getElementById("productoCaracteristicas").innerText = caracteristicas;
  document.getElementById("modalProducto").style.display = "block";
}

// Función para mostrar formulario de registro
function mostrarFormulario() {
  document.getElementById("formulario").style.display = "block";
}


// Función para cerrar cualquier modal abierto
function cerrarModal() {
  document.getElementById("modalProducto").style.display = "none";
  document.getElementById("formulario").style.display = "none";
}

// Función para registrar datos personales
function registrarDatos(event) {
  event.preventDefault(); // evita recargar la página
  let nombre = document.getElementById("nombre").value;
  let correo = document.getElementById("correo").value;

  alert("✅ Datos registrados:\n\nNombre: " + nombre + "\nCorreo: " + correo);

  // cerrar modal después de registrar
  cerrarModal();

  // limpiar formulario
  document.getElementById("nombre").value = "";
  document.getElementById("correo").value = "";
}
