// Panel de administración (reservas.html): listar, buscar, registrar, editar y eliminar
const formPanel = document.getElementById('form-panel');
const tituloForm = document.getElementById('titulo-form');
const mensajePanel = document.getElementById('mensaje-panel');
const btnGuardar = document.getElementById('btn-guardar');
const btnCancelar = document.getElementById('btn-cancelar');
const formBuscar = document.getElementById('form-buscar');
const btnTodas = document.getElementById('btn-todas');
const estadoLista = document.getElementById('estado-lista');
const cuerpoTabla = document.getElementById('cuerpo-tabla');

// ---------- Listado ----------

async function cargarReservas() {
  estadoLista.textContent = 'Cargando…';
  try {
    const reservas = await listarReservas();
    pintarTabla(reservas);
    estadoLista.textContent = reservas.length
      ? `${reservas.length} reserva(s) registrada(s).`
      : 'No hay reservas registradas.';
  } catch (error) {
    pintarTabla([]);
    estadoLista.textContent = error.message;
  }
}

function agregarCelda(fila, texto) {
  const celda = document.createElement('td');
  celda.textContent = texto;   // textContent evita inyectar HTML
  fila.append(celda);
  return celda;
}

function crearBoton(texto, accion, id, clase) {
  const boton = document.createElement('button');
  boton.type = 'button';
  boton.textContent = texto;
  boton.className = `mini ${clase}`;
  boton.dataset.accion = accion;
  boton.dataset.id = id;
  return boton;
}

function pintarTabla(reservas) {
  cuerpoTabla.replaceChildren();
  reservas.forEach((r) => {
    const fila = document.createElement('tr');
    agregarCelda(fila, r.id_reserva);
    agregarCelda(fila, r.nombre_cliente);
    agregarCelda(fila, `${r.email} · ${r.telefono}`);
    agregarCelda(fila, r.paquete);
    agregarCelda(fila, r.fecha_viaje);
    agregarCelda(fila, r.num_viajeros);

    const etiqueta = document.createElement('span');
    etiqueta.className = `estado ${r.estado}`;
    etiqueta.textContent = r.estado;
    agregarCelda(fila, '').append(etiqueta);

    const acciones = agregarCelda(fila, '');
    acciones.append(
      crearBoton('Editar', 'editar', r.id_reserva, 'secundario'),
      crearBoton('Eliminar', 'eliminar', r.id_reserva, 'peligro'),
    );
    cuerpoTabla.append(fila);
  });
}

// ---------- Buscar por id (GET /:id) ----------

formBuscar.addEventListener('submit', async (evento) => {
  evento.preventDefault();
  if (!formBuscar.reportValidity()) return;
  const id = formBuscar['buscar-id'].value;
  try {
    const reserva = await obtenerReserva(id);
    pintarTabla([reserva]);
    estadoLista.textContent = `Resultado de la búsqueda: reserva #${id}.`;
  } catch (error) {
    pintarTabla([]);
    estadoLista.textContent = error.message;
  }
});

btnTodas.addEventListener('click', () => {
  formBuscar.reset();
  cargarReservas();
});

// ---------- Editar y eliminar (delegación de eventos en la tabla) ----------

cuerpoTabla.addEventListener('click', (evento) => {
  const boton = evento.target.closest('button[data-accion]');
  if (!boton) return;
  const id = boton.dataset.id;
  if (boton.dataset.accion === 'editar') editar(id);
  if (boton.dataset.accion === 'eliminar') eliminar(id);
});

async function editar(id) {
  ocultarMensaje(mensajePanel);
  try {
    const r = await obtenerReserva(id);
    formPanel.id_reserva.value = r.id_reserva;
    formPanel.nombre_cliente.value = r.nombre_cliente;
    formPanel.email.value = r.email;
    formPanel.telefono.value = r.telefono;
    formPanel.paquete.value = r.paquete;
    formPanel.fecha_viaje.value = r.fecha_viaje;
    formPanel.num_viajeros.value = r.num_viajeros;
    formPanel.estado.value = r.estado;
    formPanel.comentarios.value = r.comentarios || '';
    tituloForm.textContent = `Editar reserva #${r.id_reserva}`;
    btnGuardar.textContent = 'Guardar cambios';
    btnCancelar.hidden = false;
    formPanel.scrollIntoView({ behavior: 'smooth' });
  } catch (error) {
    mostrarMensaje(mensajePanel, 'error', mensajesDeError(error));
  }
}

async function eliminar(id) {
  if (!confirm(`¿Seguro que deseas eliminar la reserva #${id}?`)) return;
  try {
    const respuesta = await eliminarReserva(id);
    mostrarMensaje(mensajePanel, 'exito', respuesta.mensaje);
    if (formPanel.id_reserva.value === String(id)) limpiarFormulario();
    cargarReservas();
  } catch (error) {
    mostrarMensaje(mensajePanel, 'error', mensajesDeError(error));
  }
}

// ---------- Registrar (POST) o actualizar (PUT) ----------

function limpiarFormulario() {
  formPanel.reset();
  formPanel.id_reserva.value = '';
  formPanel.fecha_viaje.min = fechaDeManana();
  tituloForm.textContent = 'Nueva reserva';
  btnGuardar.textContent = 'Guardar reserva';
  btnCancelar.hidden = true;
}

btnCancelar.addEventListener('click', () => {
  limpiarFormulario();
  ocultarMensaje(mensajePanel);
});

formPanel.addEventListener('submit', async (evento) => {
  evento.preventDefault();
  ocultarMensaje(mensajePanel);
  if (!formPanel.reportValidity()) return;

  const id = formPanel.id_reserva.value;
  const reserva = {
    nombre_cliente: formPanel.nombre_cliente.value.trim(),
    email: formPanel.email.value.trim(),
    telefono: formPanel.telefono.value.trim(),
    paquete: formPanel.paquete.value,
    fecha_viaje: formPanel.fecha_viaje.value,
    num_viajeros: Number(formPanel.num_viajeros.value),
    estado: formPanel.estado.value,
    comentarios: formPanel.comentarios.value.trim(),
  };

  const errores = validarReserva(reserva, true);
  if (errores.length > 0) {
    mostrarMensaje(mensajePanel, 'error', errores);
    return;
  }

  btnGuardar.disabled = true;
  try {
    if (id) {
      await actualizarReserva(id, reserva);
      mostrarMensaje(mensajePanel, 'exito', `Reserva #${id} actualizada correctamente.`);
    } else {
      const creada = await crearReserva(reserva);
      mostrarMensaje(mensajePanel, 'exito', `Reserva #${creada.id_reserva} registrada correctamente.`);
    }
    limpiarFormulario();
    cargarReservas();
  } catch (error) {
    mostrarMensaje(mensajePanel, 'error', mensajesDeError(error));
  } finally {
    btnGuardar.disabled = false;
  }
});

// ---------- Inicio ----------
limpiarFormulario();
cargarReservas();
