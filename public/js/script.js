// MODAL DE IMÁGENES (galería simple, solo imagen + título)
function openModal(imgSrc, captionText) {
    document.getElementById('modalDescription').textContent = '';
    document.getElementById('modalDescription').classList.add('hidden');
    document.getElementById('modalImg').src = imgSrc;
    document.getElementById('modalCaption').textContent = captionText;
    document.getElementById('imageModal').style.display = 'flex';
}

// MODAL DE CONTENIDO (imagen + título + texto descriptivo)
function openContentModal(imgSrc, titleText, descriptionText) {
    document.getElementById('modalImg').src = imgSrc;
    document.getElementById('modalCaption').textContent = titleText;
    const desc = document.getElementById('modalDescription');
    desc.textContent = descriptionText;
    desc.classList.remove('hidden');
    document.getElementById('imageModal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('imageModal').style.display = 'none';
}

// PLANTILLAS DISPONIBLES
// Para agregar una plantilla nueva, solo agrega un objeto más a este arreglo. 
// id : identificador corto usado en Google Analytics (así se distingue cada plantilla en el dashboard)
// nombre: título visible en la tarjeta
// descripcion: texto corto visible en la tarjeta
// url: enlace de descarga
const PLANTILLAS = [
    {
        id: 'ppt_educativa_vr',
        nombre: 'Plantilla Educativa VR',
        descripcion: 'Presentación editable para presentar proyectos de realidad virtual educativa.',
        url: 'https://docs.google.com/presentation/d/1T46m_jTxV6snWi3crkis9siSd5GwD_A_/edit?usp=drive_link&ouid=103594639259985294879&rtpof=true&sd=true'
    }
    // Ejemplo de cómo agregar otra plantilla:
    // {
    //     id: 'ppt_pitch_deck',
    //     nombre: 'Plantilla Pitch Deck',
    //     descripcion: 'Ideal para presentar tu proyecto a inversores.',
    //     url: 'https://docs.google.com/presentation/d/TU_ID_AQUI/edit'
    // }
];

// Genera dinámicamente las tarjetas de plantillas
function renderPlantillas() {
    const grid = document.getElementById('plantillasGrid');
    grid.innerHTML = '';

    PLANTILLAS.forEach(function (plantilla) {
        const card = document.createElement('div');
        card.className = 'plantilla-card';
        card.innerHTML =
            '<h3>' + plantilla.nombre + '</h3>' +
            '<p>' + plantilla.descripcion + '</p>' +
            '<button type="button" class="plantilla-btn">Descargar</button>';

        card.querySelector('.plantilla-btn').addEventListener('click', function () {
            descargarPlantilla(plantilla);
        });

        grid.appendChild(card);
    });
}

// Dispara el evento de Analytics específico de la plantilla y abre la descarga
function descargarPlantilla(plantilla) {
    if (typeof gtag === 'function') {
        gtag('event', 'template_download', {
            'event_category': 'plantilla',
            'event_label': plantilla.id,      //  así identificas cada plantilla en GA
            'plantilla_nombre': plantilla.nombre
        });
    }
    window.open(plantilla.url, '_blank');
}

// FORMULARIO: se envía UNA sola vez, luego se muestran las plantillas
document.getElementById('landingForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const GOOGLE_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSc_y_QdU37vLFo5X2ZLR0Juz3Lcrp8UUMhS8ZD7ebx8nffQPA/formResponse";
    const ENTRY_NOMBRE = "entry.2005620554";
    const ENTRY_CORREO = "entry.1045781291";

    const formData = new FormData();
    formData.append(ENTRY_NOMBRE, document.getElementById('nombre').value);
    formData.append(ENTRY_CORREO, document.getElementById('correo').value);

    const boton = e.target.querySelector('button');
    boton.textContent = "Procesando...";
    boton.disabled = true;

    // Evento de conversión a Google Analytics (se dispara solo una vez)
    if (typeof gtag === 'function') {
        gtag('event', 'generate_lead', {
            'event_category': 'formulario',
            'event_label': 'registro_plantillas'
        });
    }

    fetch(GOOGLE_FORM_URL, {
        method: 'POST',
        mode: 'no-cors',
        body: formData
    }).then(mostrarPlantillas).catch(function (error) {
        console.error('Error al enviar:', error);
        mostrarPlantillas(); // aunque falle el registro, no bloqueamos la descarga
    });
});

function mostrarPlantillas() {
    document.getElementById('formBlock').classList.add('hidden');
    document.getElementById('plantillasBlock').classList.remove('hidden');
}

// Pinta las tarjetas de plantillas al cargar la página
renderPlantillas();

// TARJETA "PRÓXIMAMENTE" (independiente del formulario)
// Si #comingSoonWord no existe en el DOM, este bloque no hace nada.
(function () {
    const wordEl = document.getElementById('comingSoonWord');
    if (!wordEl) return;

    const proximosRecursos = [
        'la guía del jaguar',
        'la ficha del ajolote',
        'la actividad de ecosistemas',
        'el cuestionario interactivo VR'
    ];

    let index = 0;

    setInterval(function () {
        index = (index + 1) % proximosRecursos.length;
        wordEl.style.opacity = 0;

        setTimeout(function () {
            wordEl.textContent = proximosRecursos[index];
            wordEl.style.opacity = 1;
        }, 300);
    }, 2600);
})();


