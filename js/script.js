document.addEventListener('DOMContentLoaded', () => {
    
    const formulario = document.getElementById('form-asociarse');
    const modal = document.getElementById('modal-exxito');
    const mensajeModal = document.getElementById('mensaje-modal');
    const btnCerrar = document.getElementById('btn-cerrar-modal');

    // Al enviar el formulario
    formulario.addEventListener('submit', (evento) => {
        evento.preventDefault();

        // Capturar datos
        const nombre = document.getElementById('nombre').value;
        const email = document.getElementById('email').value;
        const localidad = document.getElementById('localidad').options[document.getElementById('localidad').selectedIndex].text;

        // Inyectar el texto personalizado dentro del cartel prolijo
        mensajeModal.innerHTML = `¡Hola <strong>${nombre}</strong>! Tu solicitud para sumarte desde <strong>${localidad}</strong> fue procesada con éxito.<br><br>Pronto nos comunicaremos a <strong>${email}</strong> para finalizar tu incorporación.`;

        // Mostrar el cartel agregando la clase CSS
        modal.classList.add('modal-visible');
        
        // Limpiar el formulario
        formulario.reset();
    });

    // Al hacer click en el botón "Entendido" del cartel, se cierra
    btnCerrar.addEventListener('click', () => {
        modal.classList.remove('modal-visible');
    });
});