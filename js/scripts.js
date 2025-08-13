// Cuando el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function () {
    // Seleccionamos el primer .option-card (el de "Solicitar cita")
    const solicitarCitaCard = document.querySelector('.option-card');

    // Añadimos el evento de clic
    if (solicitarCitaCard) {
        solicitarCitaCard.addEventListener('click', function () {
            window.location.href = 'request-appointment.html';
        });
    }
});