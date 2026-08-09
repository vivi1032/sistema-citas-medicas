const formulario = document.getElementById("formCita");
const listaCitas = document.getElementById("listaCitas");

formulario.addEventListener("submit", function (event) {
    event.preventDefault();

    const paciente = document.getElementById("paciente").value;
    const medico = document.getElementById("medico").value;
    const fecha = document.getElementById("fecha").value;
    const hora = document.getElementById("hora").value;

    if (paciente === "" || medico === "" || fecha === "" || hora === "") {
        alert("Por favor complete todos los campos.");
        return;
    }

    listaCitas.innerHTML = `
        <div class="cita">
            <h5>Cita programada</h5>
            <p><strong>Paciente:</strong> ${paciente}</p>
            <p><strong>Médico:</strong> ${medico}</p>
            <p><strong>Fecha:</strong> ${fecha}</p>
            <p><strong>Hora:</strong> ${hora}</p>
            <p><strong>Estado:</strong> 
                <span class="badge bg-success">Programada</span>
            </p>

            <button class="btn btn-danger btn-sm" onclick="cancelarCita()">
                Cancelar cita
            </button>
        </div>
    `;

    formulario.reset();

    document.getElementById("mis-citas").scrollIntoView({
        behavior: "smooth"
    });
});

function cancelarCita() {
    const confirmar = confirm("¿Desea cancelar esta cita?");

    if (confirmar) {
        listaCitas.innerHTML = `
            <div class="alert alert-secondary text-center">
                La cita fue cancelada correctamente.
            </div>
        `;
    }
}