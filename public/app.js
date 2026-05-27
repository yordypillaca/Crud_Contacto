const API_URL = "/api/contactos";

const form = document.getElementById("formContacto");
const tabla = document.getElementById("tablaContactos");
const btnGuardar = document.getElementById("btnGuardar");

async function cargarContactos() {
    const res = await fetch(API_URL);
    const contactos = await res.json();

    tabla.innerHTML = "";

    contactos.forEach(contacto => {
        tabla.innerHTML += `
            <tr>
                <td>${contacto.nombre}</td>
                <td>${contacto.telefono}</td>
                <td>${contacto.correo}</td>
                <td>
                    <button onclick="editarContacto(${contacto.id}, '${contacto.nombre}', '${contacto.telefono}', '${contacto.correo}')">
                        Editar
                    </button>
                    <button class="eliminar" onclick="eliminarContacto(${contacto.id})">
                        Eliminar
                    </button>
                </td>
            </tr>
        `;
    });
}

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const id = document.getElementById("idContacto").value;

    const contacto = {
        nombre: document.getElementById("nombre").value,
        telefono: document.getElementById("telefono").value,
        correo: document.getElementById("correo").value
    };

    if (id) {
        await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(contacto)
        });

        document.getElementById("idContacto").value = "";
        btnGuardar.textContent = "Agregar contacto";
    } else {
        await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(contacto)
        });
    }

    form.reset();
    cargarContactos();
});

function editarContacto(id, nombre, telefono, correo) {
    document.getElementById("idContacto").value = id;
    document.getElementById("nombre").value = nombre;
    document.getElementById("telefono").value = telefono;
    document.getElementById("correo").value = correo;
    btnGuardar.textContent = "Actualizar contacto";
}

async function eliminarContacto(id) {
    await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });

    cargarContactos();
}

cargarContactos();
