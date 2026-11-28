<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <meta name="theme-color" content="#3f0979">
    <title>KitOffline Wildnode Studios</title>


    <link rel="manifest" href="{{ asset('manifest.json') }}">
    <link rel="icon" type="image/png" href="{{ asset('icon-96.png') }}">
    <link href="css/bootstrap.min.css" rel="stylesheet" crossorigin="anonymous">
    <link href="css/all.min.css" rel="stylesheet" crossorigin="anonymous">
    <link href="{{ asset('vendor/bootstrap-icons/bootstrap-icons.min.css') }}" rel="stylesheet">
    <link href="{{ asset('css/stylesdashboard.css') }}" rel="stylesheet">
</head>
<body>

     <!-- barra superior  -->
    <header class="dx-appbar sticky-top d-flex align-items-center gap-3 bg-white px-3">
        <a class="d-flex align-items-center gap-3 fs-4 text-secondary text-decoration-none" href="{{ url('/') }}" aria-label="Wildnode Studios, inicio">
               <span class="dx-logo d-flex align-items-center justify-content-center text-white overflow-hidden" aria-hidden="true">
               <img src="{{ asset('icon-96.png') }}" alt="logo" class="w-100 h-100 object-fit-contain">
               </span>
            <span class="d-none d-md-inline">Inicio</span>
        </a>

        <form class="dx-search d-flex align-items-center gap-2 flex-fill rounded-pill ps-4 pe-2" role="search" id="searchForm" onsubmit="return false">
            <i class="bi bi-search" aria-hidden="true"></i>
            <input id="searchInput" type="search" class="form-control border-0 bg-transparent shadow-none fs-6 px-1"
                   placeholder="Buscar por título, materia o descripción" autocomplete="off" aria-label="Buscar recursos">
            <button id="searchClear" class="dx-icon-btn" type="button" aria-label="Borrar búsqueda" hidden>
                <i class="bi bi-x-lg"></i>
            </button>
        </form>

        <div class="d-flex align-items-center gap-2">
            <span id="connChip" class="d-inline-flex align-items-center gap-2 rounded-pill px-3 py-1 small bg-body-secondary" role="status">
                <i id="connDot" class="bi bi-circle-fill text-success" style="font-size:.6em" aria-hidden="true"></i>
                <span id="connText" class="d-none d-lg-inline">En línea</span>
            </span>
            <button id="btnInstall" class="btn rounded-pill px-4 bg-primary-subtle text-primary-emphasis d-none" type="button">Instalar app</button>
            <span class="d-none d-md-flex align-items-center justify-content-center rounded-circle text-white ms-1"
                  style="width:36px;height:36px;background:#0b6a0b" aria-hidden="true">W</span>
        </div>
    </header>

 <!-- galería de plantillas -->
    <section class="bg-body-secondary py-4" aria-labelledby="bandTitle">
        <div class="container">
            <h2 id="bandTitle" class="fs-6 fw-medium mb-3">Explorar por tipo de archivo</h2>
            <div id="typeTiles" class="d-flex gap-4 overflow-auto p-1"></div>
        </div>
    </section>

    <!-- recursos  -->
    <main class="container">
        <div class="d-flex flex-wrap align-items-center gap-3 pt-4 pb-2">
            <h2 class="fs-6 fw-medium mb-0">Recursos</h2>

            <div class="d-flex flex-wrap align-items-center gap-2 ms-md-auto">
                <select id="filterMateria" class="form-select form-select-sm w-auto" aria-label="Filtrar por materia"></select>
                <select id="filterNivel" class="form-select form-select-sm w-auto" aria-label="Filtrar por nivel educativo"></select>
                <button class="btn btn-link btn-sm rounded-pill text-decoration-none js-clear" type="button">Limpiar</button>
                <button id="btnSort" class="dx-icon-btn" type="button" aria-label="Ordenar de la A a la Z" title="Ordenar de la A a la Z">
                    <i class="bi bi-sort-alpha-down"></i>
                </button>
            </div>
        </div>

        <p id="resultInfo" class="small text-secondary mb-3" aria-live="polite"></p>

        <div id="grid" class="dx-grid"></div>

        <div id="emptyState" class="text-center text-secondary py-5 my-4 d-none">
            <i class="bi bi-folder2-open" style="font-size:4rem" aria-hidden="true"></i>
            <h3 id="emptyTitle" class="fs-5 fw-medium text-body mt-2"></h3>
            <p id="emptyText" class="mx-auto mb-3" style="max-width:440px"></p>
            <button class="btn rounded-pill px-4 bg-primary-subtle text-primary-emphasis js-clear" type="button">Limpiar filtros</button>
        </div>
    </main>

    <!-- detalle  recurso -->
    <div class="modal fade" id="detailModal" tabindex="-1" aria-labelledby="detailTitle" aria-hidden="true">
        <div class="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
            <div class="modal-content border-0 rounded-4">
                <div class="modal-header border-0">
                    <h2 class="modal-title fs-5" id="detailTitle"></h2>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Cerrar"></button>
                </div>
                <div class="modal-body">
                    <div id="detailTags" class="d-flex flex-wrap gap-2 mb-3"></div>
                    <p id="detailDesc" class="text-secondary"></p>
                    <div id="detailPreview" class="dx-preview d-flex align-items-center justify-content-center bg-body-secondary rounded overflow-hidden"></div>
                </div>
                 
                
                <div class="modal-footer border-0">
                 <a id="detailDownload" class="btn btn-link rounded-pill text-decoration-none d-inline-flex align-items-center gap-2">
                  <i class="bi bi-download"></i> Descargar
                 </a>
                 <button id="detailSave" type="button" class="btn btn-primary rounded-pill px-4"></button>
               </div>

            </div>
        </div>
    </div>

    <!-- mensajes -->
    <div id="toastWrap" class="toast-container position-fixed bottom-0 start-0 p-3" aria-live="polite"></div>

    <!-- atos del catálogo  -->
    <script>
        window.WN = {
            recursos: @json($recursos),
            storageBase: "{{ asset('storage') }}",
            swUrl: "{{ asset('sw.js') }}"
        };
    </script>

    
    <script src="{{ asset('js/jquery-4.0.0.min.js') }}"></script>
    <script type="text/javascript" src="js/bootstrap.min.js" crossorigin="anonymous"></script>
    <script src="{{ asset('js/dashboard.js') }}"></script>

</body>
</html>