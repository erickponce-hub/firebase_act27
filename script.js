const nombre = document.getElementById("nombre");
const grupo = document.getElementById("grupo");
const fecha = document.getElementById("fecha");
const tema = document.getElementById("tema");
const lugar = document.getElementById("lugar");
const hallazgo = document.getElementById("hallazgo");
const observaciones = document.getElementById("observaciones");

const salida = document.getElementById("salida");

const btnGuardar = document.getElementById("btnGuardar");
const btnConsultar = document.getElementById("btnConsultar");

function obtenerDatos() {
    return {
        nombre: nombre.value,
        grupo: grupo.value,
        fecha: fecha.value,
        tema: tema.value,
        lugar: lugar.value,
        hallazgo: hallazgo.value,
        observaciones: observaciones.value
    };
}

btnGuardar.addEventListener("click", async () => {

    const datos = obtenerDatos();

    try {
        await addDoc(collection(db, "bitacoras"), datos);
        alert("Datos guardados correctamente");
    } catch (e) {
        alert("Error al guardar");
        console.log(e);
    }
});

btnConsultar.addEventListener("click", async () => {

    salida.innerHTML = "<p>Cargando...</p>";

    const querySnapshot = await getDocs(collection(db, "bitacoras"));

    salida.innerHTML = "";

    querySnapshot.forEach((doc) => {
        const d = doc.data();

        const tarjeta = document.createElement("div");
        tarjeta.classList.add("tarjeta");

        tarjeta.innerHTML = `
            <h3>${d.nombre}</h3>
            <p><strong>Grupo:</strong> ${d.grupo}</p>
            <p><strong>Fecha:</strong> ${d.fecha}</p>
            <p><strong>Tema:</strong> ${d.tema}</p>
            <p><strong>Lugar:</strong> ${d.lugar}</p>
            <p><strong>Hallazgo:</strong> ${d.hallazgo}</p>
            <p><strong>Observaciones:</strong> ${d.observaciones}</p>
        `;

        salida.appendChild(tarjeta);
    });

});