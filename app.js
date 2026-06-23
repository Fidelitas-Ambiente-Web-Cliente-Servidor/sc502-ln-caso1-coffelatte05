const menu = [
  { nombre: 'Bruschetta Clásica', descripcion: 'Pan tostado con tomate y albahaca fresca',     precio: 4500,  categoria: 'Entrada'      },
  { nombre: 'Tabla de Quesos',    descripcion: 'Selección de quesos importados con mermelada', precio: 7800,  categoria: 'Entrada'      },
  { nombre: 'Lomo al Vino Tinto', descripcion: 'Lomo de res en reducción de vino tinto',       precio: 15500, categoria: 'Plato Fuerte' },
  { nombre: 'Pasta Carbonara',    descripcion: 'Pasta con tocino, huevo y queso parmesano',    precio: 10200, categoria: 'Plato Fuerte' },
  { nombre: 'Salmón a la Plancha',descripcion: 'Filete de salmón con vegetales al vapor',      precio: 13800, categoria: 'Plato Fuerte' },
  { nombre: 'Tiramisú',           descripcion: 'Postre italiano con café y mascarpone',        precio: 5200,  categoria: 'Postre'       },
  { nombre: 'Cheesecake de Maracuyá', descripcion: 'Cheesecake cremoso con coulis de maracuyá',precio: 4800,  categoria: 'Postre'       },
];

const reservas = [];


// Esta función va a mostrar todos los platillos del menú en la página

function renderMenu(lista) {
 const contenedor = document.getElementById("contenedor-menu");
  if (!contenedor) return; // evita error si el ID no existe
  contenedor.innerHTML = "";

  lista.forEach(plato => {
    const card = document.createElement("div");
    card.classList.add("card-plato");
    card.innerHTML = `
      <img src="${imagenesMenu[plato.nombre]}" alt="${plato.nombre}" style="width:100%; border-radius:8px;">
      <h3>${plato.nombre}</h3>
      <p>${plato.descripcion}</p>
      <p><strong>₡${plato.precio.toLocaleString()}</strong></p>
      <p>${plato.categoria}</p>
    `;
    contenedor.appendChild(card);
  });
}


function filtrarCategoria(categoria) {
  if (categoria === "Todos") {
    renderMenu(menu);
  } else {
    const filtrados = menu.filter(plato => plato.categoria === categoria);
    renderMenu(filtrados);
  }
}

//Imagenes para las card
const imagenesMenu = {
    "Bruschetta Clásica": "https://tse4.mm.bing.net/th/id/OIP.4-aDQrUwyM6B6vxTZrXAJAHaEz?r=0&cb=thfvnextfalcon2&rs=1&pid=ImgDetMain&o=7&rm=3",
    "Tabla de Quesos": "https://laroussecocina.mx/wp-content/uploads/2023/12/Tabla-de-quesos-y-charcuteria.jpg",
    "Lomo al Vino Tinto": "https://tse1.mm.bing.net/th/id/OIP.rX3N3_biqP5b5mpIKNDQDAHaJQ?r=0&cb=thfvnextfalcon2&rs=1&pid=ImgDetMain&o=7&rm=3",
    "Pasta Carbonara": "https://thfvnext.bing.com/th/id/R.daf3a7b8713ca722ae68169f8600cab2?rik=so0ijgBEbNiAgw&pid=ImgRaw&r=0",
    "Salmón a la Plancha": "https://i.pinimg.com/originals/e7/d0/7a/e7d07a4dd386f3ecdccbc985b99aae30.jpg",
    "Tiramisú": "https://www.rouses.com/wp-content/uploads/2018/03/Tiramisu-585178794.jpg",
    "Cheesecake de Maracuyá": "https://thfvnext.bing.com/th/id/R.aee52eb5a6647b892a9f0acde385fc02?rik=04TCMys5%2bsIuXQ&riu=http%3a%2f%2fbacigalupo.com.ar%2fwp-content%2fuploads%2fbfi_thumb%2fcheesecake-de-maracuya-ni3lsbkorbsd5mx00l1465cnd0t86cekvl5w6sdsdc.jpg&ehk=pcEqach4guJ6IIKsqdN%2f%2b4doS9%2fucqlT7Hr2mdxYYuA%3d&risl=&pid=ImgRaw&r=0"
};

function validarFormulario() {

   let valido = true; 

  let nombre = document.getElementById("nombre").value.trim();
  let errorNombre = document.getElementById("error-nombre");

  if (nombre.length < 5 || !/^[A-Za-zÁÉÍÓÚáéíóúÑñ ]+$/.test(nombre)) {
    errorNombre.textContent = "Ingrese un nombre válido.";
    valido = false;
  } else {
    errorNombre.textContent = "";
  }

  let correo = document.getElementById("correo").value.trim();
  let errorCorreo = document.getElementById("error-correo");

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
    errorCorreo.textContent = "Correo inválido.";
    valido = false;
  } else {
    errorCorreo.textContent = "";
  }

  let fecha = document.getElementById("fecha").value;
  let errorFecha = document.getElementById("error-fecha");

  let hoy = new Date();
  hoy.setHours(0, 0, 0, 0);

  if (!fecha || new Date(fecha) < hoy) {
    errorFecha.textContent = "Fecha inválida.";
    valido = false;
  } else {
    errorFecha.textContent = "";
  }

  let hora = document.getElementById("hora").value;

  if (hora === "") {
    valido = false;
  }

  let personas = parseInt(document.getElementById("personas").value);
  let errorPersonas = document.getElementById("error-personas");

  if (isNaN(personas) || personas < 1 || personas > 20) {
    errorPersonas.textContent = "Debe ser entre 1 y 20.";
    valido = false;
  } else {
    errorPersonas.textContent = "";
  }

  return valido;
}

function agregarReserva() {

   let reserva = {
    nombre: document.getElementById("nombre").value,
    correo: document.getElementById("correo").value,
    fecha: document.getElementById("fecha").value,
    hora: document.getElementById("hora").value,
    personas: parseInt(document.getElementById("personas").value)
  };

  reservas.push(reserva);

  let tr = document.createElement("tr");
  tr.classList.add("fila-reserva");

  if (reserva.personas >= 6) {
    tr.classList.add("grupo-grande");
  }

  tr.innerHTML = `
    <td>${reserva.nombre}</td>
    <td>${reserva.correo}</td>
    <td>${reserva.fecha}</td>
    <td>${reserva.hora}</td>
    <td>${reserva.personas}</td>
  `;

  document.getElementById("tbody-reservas").appendChild(tr);
  document.getElementById("form-reserva").reset();
  document.getElementById("btn-enviar").disabled = false;
  document.getElementById("mensaje-form").textContent = "Reserva registrada correctamente.";

  actualizarResumen();
}


function actualizarResumen() {
  const div = document.getElementById("resumen");
  if (!div) return;

  const totalReservas = reservas.length;
  const totalPersonas = reservas.reduce((sum, r) => sum + r.personas, 0);
  const mayor = reservas.reduce((max, r) => r.personas > max.personas ? r : max, reservas[0]);

  div.innerHTML = `
    <p>Total de reservas: ${totalReservas}</p>
    <p>Total de personas esperadas: ${totalPersonas}</p>
    <p>Reserva con mayor número de personas: ${mayor.nombre} (${mayor.personas})</p>
  `;
}


document.addEventListener('DOMContentLoaded', function () {
  renderMenu();

});


document.getElementById('form-reserva').addEventListener('submit', function (e) {
  e.preventDefault(); // Evitar recarga de página
  if (validarFormulario()) agregarReserva();
  

});
