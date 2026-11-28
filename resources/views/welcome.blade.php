<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>WildNode Studios - Descubre el Futuro del Aprendizaje</title>

    <!-- Google tag (gtag.js) -->
    <script async src="https://www.googletagmanager.com/gtag/js?id=G-98KNWVL3GD"></script>
    <script>
        window.dataLayer = window.dataLayer || [];
        function gtag() { dataLayer.push(arguments); }
        gtag('js', new Date());
        gtag('config', 'G-98KNWVL3GD');
    </script>

    <!-- Tipografías -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link
        href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&family=JetBrains+Mono:wght@500;600&display=swap"
        rel="stylesheet">

    <link rel="stylesheet" href="css/styles.css">
</head>

<body>

    <div class="page-sheet">

        <!-- HEADER -->
        <header>
            <a href="#" class="logo">WildNode Studios</a>
            <nav>
                <a href="#acerca">Nosotros</a>
                <a href="#galeria">Novedades</a>
                <a href="equipo.html">Equipo</a>
                <a href="{{ route('dashboard') }}">KitOffline</a>
                
                <!-- <a href="#descarga">Plantilla</a> -->
            </nav>
        </header>

        <div class="wave-divider">
            <div class="wave-line wave-line--dash"></div>
            <div class="wave-line wave-line--dot"></div>
            <div class="wave-line wave-line--solid"></div>
        </div>

        <!-- HERO SECTION -->
        <section class="hero">
            <div class="hero-inner">

                <div class="hero-visual">
                    <img class="hero-visual-svg" viewBox="0 0 320 320" role="img" src="images/logo.png">           
                </div>

                <div class="hero-content">
                    <span class="eyebrow">Realidad virtual educativa</span>
                    <h1>Hola, somos WildNode Studios</h1>
                    <p>Diseñamos experiencias inmersivas para transformar la educación. Explora los avances de EduZoo y
                        descarga material de prueba exclusivo.</p>

                    <div class="hero-tags">
                        <span class="tag-chip">Ciencia</span>
                        <span class="tag-chip">Educación</span>
                        <span class="tag-chip">Tecnología educativa</span>
                    </div>

                    <!-- Redes Sociales -->
                    <div class="social-links">
                        <a href="https://www.facebook.com/1194065680450671?ref=PROFILE_EDIT_xav_ig_profile_page_web"
                            title="Facebook"> <img src="images/facebook.svg" alt="Facebook Preview"></a>
                        <a href="https://www.instagram.com/wildnodestudio2026/?__pwa=1" title="Instagram"><img
                                src="images/instagram.svg" alt="Instagram Preview"></a>
                        <a href="mailto:wildnodestudio2026@gmail.com" title="Correo"><img src="images/envelope.svg"
                                alt="Correo Preview"></a>
                    </div>

                    <a href="#descarga" class="btn-cta">
                        Descargar Plantilla ↓
                    </a>
                </div>

            </div>
        </section>

        <div class="wave-divider">
            <div class="wave-line wave-line--dash"></div>
            <div class="wave-line wave-line--dot"></div>
            <div class="wave-line wave-line--solid"></div>
        </div>

        <!-- ACERCA DE NOSOTROS -->
        <section class="about-section" id="acerca">

            <div class="about-statement">
                <span class="eyebrow">Acerca de nosotros</span>
                <h2>El aprendizaje evoluciona con tecnología, no por casualidad. Combinamos código y
                    pedagogía para construir experiencias educativas memorables.</h2>
                <p>Somos un equipo que cree en aprender explorando. Cada
                    módulo une realidad virtual y buenas prácticas de enseñanza.</p>
            </div>

            <div class="about-cards">

                <div class="about-card">
                    <div class="about-card-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="var(--forest-dark)" stroke-width="1.8">
                            <circle cx="12" cy="12" r="9" />
                            <circle cx="12" cy="12" r="5" />
                            <circle cx="12" cy="12" r="1.4" fill="var(--leaf-bright)" stroke="none" />
                        </svg>
                    </div>
                    <div class="about-card-header">
                        <h3>Misión</h3>
                    </div>
                    <div class="about-card-body">
                        <p>Desarrollar soluciones tecnológicas que integren educación, ciencia y experiencias digitales
                            inmersivas,
                            contribuyendo al aprendizaje significativo y al aprovechamiento de las tecnologías
                            emergentes en distintos contextos educativos y sociales.</p>
                    </div>
                </div>

                <div class="about-card">
                    <div class="about-card-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="var(--forest-dark)" stroke-width="1.8">
                            <path d="M2 12C4.5 7 8 4.5 12 4.5S19.5 7 22 12C19.5 17 16 19.5 12 19.5S4.5 17 2 12Z" />
                            <circle cx="12" cy="12" r="3" fill="var(--leaf-bright)" stroke="none" />
                        </svg>
                    </div>
                    <div class="about-card-header">
                        <h3>Visión</h3>
                    </div>
                    <div class="about-card-body">
                        <p>Consolidarnos como un estudio de desarrollo reconocido por la creación de experiencias
                            tecnológicas con potencial educativo,
                            desarrollando productos digitales orientados inicialmente al sector educativo y explorando
                            oportunidades futuras de crecimiento.</p>
                    </div>
                </div>

                <div class="about-card">
                    <div class="about-card-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="var(--forest-dark)" stroke-width="1.8">
                            <path
                                d="M12 21C12 21 4 16 4 9.5C4 6 6.5 3.5 9.5 3.5C11 3.5 12 4.5 12 4.5C12 4.5 13 3.5 14.5 3.5C17.5 3.5 20 6 20 9.5C20 16 12 21 12 21Z" />
                        </svg>
                    </div>
                    <div class="about-card-header">
                        <h3>Lo que nos mueve</h3>
                    </div>
                    <div class="about-card-body">

                        <ul>
                            <li> Accesibilidad.</li>
                        </ul>

                        <ul>
                            <li>Rigor científico.</li>
                        </ul>

                        <ul>
                            <li>Diseño centrado en el docente.</li>
                        </ul>

                        <ul>
                            <li>Impacto ambiental.</li>
                        </ul>

                        <ul>
                            <li>Calidad y mejora continua.</li>
                        </ul>

                    </div>
                </div>

            </div>
        </section>

        <!-- QUÉ NOS HACE DIFERENTES -->
        <section class="differentiator">
            <div class="differentiator-inner">
                <span class="eyebrow">Por qué WildNode</span>
                <h2></h2>
                <div class="differentiator-grid">
                    <div>
                        <h4>Un equipo, una meta</h4>
                        <p>Contamos con un equipo multidisciplinario y red de consultores especializados alineados a un
                            mismo objetivo: que aprender sea memorable.
                        </p>
                        <p>No tercerizamos el contenido educativo: lo construimos junto a docentes desde el primer
                            boceto.</p>
                    </div>
                    <div>
                        <h4>Cómo trabajamos</h4>
                        <ul>
                            <li>Contenido validado con especialistas en educación.</li>
                            <li>Experiencias compatibles con visores Oculus y, próximamente, Cardboard.</li>
                            <li>Mejora continua basada en calidad y rigor pedagógico, perfeccionando cada detalle..</li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>

        <div class="wave-divider">
            <div class="wave-line wave-line--dash"></div>
            <div class="wave-line wave-line--dot"></div>
            <div class="wave-line wave-line--solid"></div>
        </div>

        <!-- GALERÍA DE NOVEDADES (CLICKLEABLES) -->
        <section class="gallery-container" id="galeria">

            <div class="section-intro">
                <span class="eyebrow">Novedades</span>
                <h2>Explora nuestros avances</h2>
                <p>Un vistazo a los módulos, la app y la visión detrás de EduZoo. Toca cualquier tarjeta para conocer
                    más.</p>
            </div>

            <div class="gallery-grid">

                <div class="gallery-card"
                    onclick="openModal('images/full-1.jpg', 'Espera por nuestros módulos del jaguar y ajolote!')">
                    <img src="images/preview-1.png" alt="Preview 1">
                    <div class="card-caption">Módulos</div>
                </div>

                <div class="gallery-card" onclick="openModal('images/full-2.jpg', 'MUY PRONTO EduZoo!')">
                    <img src="images/preview-2.png" alt="Preview 2">
                    <div class="card-caption">Nuestra APP VR</div>
                </div>


                <div class="gallery-card"
                    onclick="openModal('images/full-6.png', 'Compatible con visores Oculus y próximamente Carboard')">
                    <img src="images/preview-6.png" alt="Preview 6">
                    <div class="card-caption">Compatibilidad de Nuestros Productos</div>
                </div>

            </div>
        </section>

        <!-- FORMULARIO DE CAPTURA (AL FINAL) -->
        <section class="form-section" id="descarga">
            <div class="form-container">

                <!-- BLOQUE 1: FORMULARIO (se envía una sola vez) -->

                <!-- TARJETA TEMPORAL: "PRÓXIMAMENTE" (reemplaza visualmente al formulario) -->
                <div id="comingSoonCard" class="coming-soon-card">
                    <div class="coming-soon-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="var(--forest-dark)" stroke-width="1.8">
                            <path d="M12 2C12 2 7 8 7 13a5 5 0 0 0 10 0c0-5-5-11-5-11Z" />
                            <path d="M12 21v-4" stroke-linecap="round" />
                            <circle cx="12" cy="13" r="2" fill="var(--leaf-bright)" stroke="none" />
                        </svg>
                    </div>

                    <span class="eyebrow">Próximamente</span>
                    <h2>Espera nuestros próximos recursos docentes</h2>
                    <p>Estamos afinando el siguiente lote de guías y actividades listas para el aula. Muy pronto podrás
                        descargarlas aquí mismo.</p>

                    <p class="coming-soon-rotator">Preparando <span id="comingSoonWord">la guía del jaguar</span>…</p>

                    <span class="badge">🌱 En desarrollo activo</span>
                </div>

                <div id="formBlock" class="hidden">
                    <span class="badge">🎁 Regalo Exclusivo</span>
                    <h2>Descarga tus Plantillas Gratuitas</h2>
                    <p>Introduce tu nombre y correo para desbloquear el acceso a todas nuestras plantillas.</p>

                    <form id="landingForm">
                        <div class="form-group">
                            <label for="nombre">Nombre completo</label>
                            <input type="text" id="nombre" placeholder="Ej. Juan Pérez" required>
                        </div>

                        <div class="form-group">
                            <label for="correo">Correo electrónico</label>
                            <input type="email" id="correo" placeholder="ejemplo@correo.com" required>
                        </div>

                        <button type="submit">Enviar y Ver Plantillas</button>
                    </form>

                    <p class="footer-text">Tus datos están seguros. Al hacer clic desbloquearás las descargas.</p>
                </div>

                <!-- BLOQUE 2: PLANTILLAS (aparece tras enviar el formulario, una sola vez) -->
                <div id="plantillasBlock" class="hidden">
                    <span class="badge">✅ Acceso Desbloqueado</span>
                    <h2>Elige tu Plantilla</h2>
                    <p class="plantillas-intro">Haz clic en "Descargar" en cualquiera de las plantillas disponibles.</p>

                    <div id="plantillasGrid" class="plantillas-grid"></div>
                </div>

            </div>
        </section>

        <!-- FOOTER -->
        <footer>
            © WildNode Studios. Todos los derechos reservados.
        </footer>

    </div>

    <!-- MODAL DE IMÁGENES (PANTALLA COMPLETA AL HACER CLIC) -->
    <div id="imageModal" class="modal" onclick="closeModal()">
        <div class="modal-content" onclick="event.stopPropagation()">
            <span class="close-modal" onclick="closeModal()">&times;</span>
            <img id="modalImg" src="" alt="Imagen ampliada">
            <div id="modalCaption" class="modal-caption"></div>
            <div id="modalDescription" class="modal-description"></div>
        </div>
    </div>

    <!-- SCRIPTS -->
    <script src="js/script.js"></script>

</body>

</html>
