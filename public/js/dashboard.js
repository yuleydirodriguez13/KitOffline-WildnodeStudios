$(function () {
    'use strict';

    const CFG = $.extend({ recursos: [], storageBase: '/storage', swUrl: '/sw.js' }, window.WN || {});

    // Caché donde se guardan los archivos que el usuario elige (ECURSOS_CACHE en sw.js)
    const CACHE_NAME = 'wn-recursos-v1';
    // Clave de localStorage donde se guardan la info de los recursos (título, materia, nivel, etc.)
    const LS_KEY = 'wn_recursos_guardados';

    const TYPES = {
        pdf:   { label: 'PDF imprimible',    icon: 'bi-file-earmark-pdf',   cls: 'type-pdf' },
        word:  { label: 'Documento de Word', icon: 'bi-file-earmark-word',  cls: 'type-word' },
        excel: { label: 'Hoja de Excel',     icon: 'bi-file-earmark-excel', cls: 'type-excel' }
    };

    /*utilidades*/
    const isOnline = () => navigator.onLine;
    const norm = (s) => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    const $icon = (name) => $('<i>', { class: `bi ${name}`, 'aria-hidden': 'true' });

    /*  datos  */
    function typeKey(r) {
        const t = norm(r.tipo_recurso);
        if (t.includes('pdf') || t.includes('imprim')) return 'pdf';
        if (t.includes('word') || t.includes('docx') || t.includes('documento')) return 'word';
        if (t.includes('excel') || t.includes('xls') || t.includes('hoja')) return 'excel';
        const ext = String(r.archivo || '').split('.').pop().toLowerCase();
        if (['doc', 'docx'].includes(ext)) return 'word';
        if (['xls', 'xlsx', 'csv'].includes(ext)) return 'excel';
        return 'pdf';
    }

    // archivos carpetas
    function fileUrl(r) {
        const f = String(r.archivo || '').trim();
        if (!f) return '';
        if (/^(https?:)?\/\//i.test(f) || f.startsWith('/')) return f;
        return `${String(CFG.storageBase).replace(/\/+$/, '')}/${f.replace(/^\/+/, '')}`;
    }

    const prep = (r) => $.extend({}, r, { _tipo: typeKey(r), _url: fileUrl(r) });
    let catalog = $.map(CFG.recursos || [], prep);

    const state = { q: '', materia: '', nivel: '', tipo: '', sort: 'recientes' };
    let deferredInstall = null;
    let currentId = null;
    let $opener = null;

    /* elementos */
    const $grid = $('#grid'), $empty = $('#emptyState'), $emptyTitle = $('#emptyTitle'), $emptyText = $('#emptyText');
    const $info = $('#resultInfo'), $tiles = $('#typeTiles'), $toasts = $('#toastWrap');
    const $search = $('#searchInput'), $searchClear = $('#searchClear');
    const $materia = $('#filterMateria'), $nivel = $('#filterNivel'), $btnSort = $('#btnSort');
    const $install = $('#btnInstall'), $chip = $('#connChip'), $chipDot = $('#connDot'), $chipText = $('#connText');
    const $modal = $('#detailModal'), $dTitle = $('#detailTitle'), $dTags = $('#detailTags'), $dDesc = $('#detailDesc');
    const $dPreview = $('#detailPreview'), $dDownload = $('#detailDownload'), $dSave = $('#detailSave');

    /* mensajes */
    function toast(msg, isError = false) {
        const $t = $('<div>', { class: `toast show border-0 ${isError ? 'text-bg-danger' : 'text-bg-dark'}`, role: 'status' })
            .append($('<div>', { class: 'toast-body', text: msg }))
            .appendTo($toasts);
        $t.delay(4000).fadeOut(300, function () { $(this).remove(); });
    }

    /* Recursos guardados. */
    let saved = {};

    /* local storage*/
    function guardarEnLocalStorage(r) {
        saved[r.id] = r;
        try {
            localStorage.setItem(LS_KEY, JSON.stringify(saved));
        } catch (e) {
            delete saved[r.id];   
            throw e;
        }
    }

    function quitarDeLocalStorage(id) {
        delete saved[id];
        localStorage.setItem(LS_KEY, JSON.stringify(saved));
    }

    async function saveOffline(r) {
        if (!isOnline()) throw new Error('Necesitas conexión para guardar este recurso.');
        if (!r._url) throw new Error('Este recurso no tiene archivo asociado.');
        if (!('caches' in window)) throw new Error('Tu navegador no permite guardar archivos sin conexión.');

        //  El archivo va a cache
        const res = await fetch(r._url, { credentials: 'same-origin' });
        if (!res.ok) throw new Error('No se pudo descargar el archivo.');
        const cache = await caches.open(CACHE_NAME);
        await cache.put(r._url, res);

        //  Los datos van a localStorage
        try {
            guardarEnLocalStorage(r);
        } catch {
            await cache.delete(r._url);
            throw new Error('No hay espacio en el navegador para guardar este recurso.');
        }
        toast(`«${r.titulo}» ya está disponible sin conexión.`);
    }

    async function removeOffline(r) {
        if ('caches' in window) {
            const cache = await caches.open(CACHE_NAME);
            await cache.delete(r._url);
        }
        quitarDeLocalStorage(r.id);
        toast(`«${r.titulo}» se quitó de sin conexión.`);
    }

    /* lectura offline*/
    function leerDeLocalStorage() {
        try { return JSON.parse(localStorage.getItem(LS_KEY)) || {}; } catch { return {}; }
    }

    // Lista que se muestra sin conexión que sale de localStorage 
    function leerRecursosOffline() {
        saved = leerDeLocalStorage();
        return Object.values(saved);
    }

    // Si el usuario limpio la cache del navegador se quitan de la lista los archivos que ya no existen
    async function verificarArchivosGuardados() {
        if (!('caches' in window)) return;
        try {
            const cache = await caches.open(CACHE_NAME);
            let changed = false;
            for (const [id, r] of Object.entries(saved)) {
                if (!(await cache.match(r._url))) { delete saved[id]; changed = true; }
            }
            if (changed) {
                localStorage.setItem(LS_KEY, JSON.stringify(saved));
                populateFilters();
                render();
            }
        } catch { /* no tiene acceso caché */ }
    }

    saved = leerDeLocalStorage();   // lectura al cargar la página

    /* catalago: con conexión muestra todo y sin conexión solo lo guardado*/
    const pool = () => isOnline() ? catalog : leerRecursosOffline();
    const findResource = (id) => catalog.find((r) => String(r.id) === String(id)) || saved[id];

    function applyFilters(list) {
        const q = norm(state.q).trim();
        const out = $.grep(list, (r) => {
            if (state.materia && r.categoria !== state.materia) return false;
            if (state.nivel && r.nivel_educativo !== state.nivel) return false;
            if (state.tipo && r._tipo !== state.tipo) return false;
            if (q) {
                const hay = norm([r.titulo, r.categoria, r.descripcion_corta, r.nivel_educativo, r.tipo_recurso].join(' '));
                if (!hay.includes(q)) return false;
            }
            return true;
        });
        return out.sort((a, b) => state.sort === 'az'
            ? String(a.titulo || '').localeCompare(String(b.titulo || ''), 'es')
            : (Number(b.id) || 0) - (Number(a.id) || 0));
    }

    /* filtros*/
    function fillSelect($sel, values, placeholder, current) {
        $sel.empty().append($('<option>', { value: '', text: placeholder }));
        $.each(values, (_, v) => { $sel.append($('<option>', { value: v, text: v })); });
        $sel.val(values.includes(current) ? current : '');
        return $sel.val() || '';
    }

    function populateFilters() {
        const p = pool();
        const uniq = (k) => [...new Set(p.map((r) => r[k]).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'es'));
        state.materia = fillSelect($materia, uniq('categoria'), 'Todas las materias', state.materia);
        state.nivel = fillSelect($nivel, uniq('nivel_educativo'), 'Todos los niveles', state.nivel);
    }

    function renderTypeTiles() {
        const p = pool();
        $tiles.empty();
        $.each(TYPES, (key, t) => {
            const count = p.filter((r) => r._tipo === key).length;
            const active = state.tipo === key;
            $('<button>', {
                type: 'button',
                class: `dx-type-tile p-0 border-0 bg-transparent text-start ${t.cls}${active ? ' is-active' : ''}`,
                'aria-pressed': String(active)
            })
                .on('click', () => { state.tipo = active ? '' : key; render(); })
                .append(
                    $('<span>', { class: 'dx-type-art d-flex align-items-center justify-content-center' }).append($icon(t.icon)),
                    $('<span>', { class: 'd-block fw-medium mt-2', text: t.label }),
                    $('<span>', { class: 'd-block small text-secondary', text: `${count} ${count === 1 ? 'recurso' : 'recursos'}` })
                )
                .appendTo($tiles);
        });
    }

    /* tarjetas  */
    function pageThumb(r, t) {
        return $('<div>', { class: 'dx-page' }).append(
            $('<span>', { class: 'dx-page-cat', text: r.categoria || '' }),
            $('<span>', { class: 'dx-page-title', text: r.titulo || 'Sin título' }),
            $('<p>', { class: 'dx-page-desc', text: r.descripcion_corta || '' }),
            $('<div>', { class: 'dx-page-art' }).append($icon(t.icon))
        );
    }

    function renderCard(r) {
        const t = TYPES[r._tipo];
        const isSaved = !!saved[r.id];

        const $eye = $('<button>', {
            type: 'button', class: 'dx-icon-btn dx-eye', title: 'Ver detalle', 'aria-label': `Ver detalle de ${r.titulo}`
        }).append($icon('bi-eye')).on('click', () => openDetail(r.id));

        const $thumb = $('<button>', {
            type: 'button', class: 'dx-thumb', 'aria-label': `Ver detalle de ${r.titulo}`
        }).append(pageThumb(r, t)).on('click', () => openDetail(r.id));

        const $title = $('<button>', {
            type: 'button', title: r.titulo, text: r.titulo,
            class: 'dx-card-title w-100 p-0 border-0 bg-transparent text-start text-reset fw-medium text-truncate'
        }).on('click', () => openDetail(r.id));

        const $meta = $('<div>', { class: 'd-flex align-items-center gap-2 small text-secondary' }).append(
            $('<span>', {
                class: 'dx-type-ico d-flex align-items-center justify-content-center rounded-1 text-white', title: t.label
            }).append($icon(t.icon)),
            $('<span>', { class: 'dx-saved-ico text-success', title: 'Disponible sin conexión' })
                .prop('hidden', !isSaved).append($icon('bi-check-circle')),
            $('<span>', { class: 'flex-fill text-truncate', text: r.nivel_educativo || '' }),
            $eye
        );

        return $('<article>', { class: `dx-card card ${t.cls}` })
            .attr('data-id', r.id)
            .append($thumb, $('<div>', { class: 'dx-card-foot' }).append($title, $meta));
    }

    function syncCardSaved(id) {
        const on = !!saved[id];
        $grid.find('.dx-card')
            .filter((_, c) => String($(c).attr('data-id')) === String(id))
            .find('.dx-saved-ico').prop('hidden', !on);
    }

    function renderGrid() {
        const all = pool();
        const list = applyFilters(all);

        $grid.empty();
        $.each(list, (_, r) => { $grid.append(renderCard(r)); });

        const empty = list.length === 0;
        $empty.toggleClass('d-none', !empty);
        const base = `${list.length} de ${all.length} ${all.length === 1 ? 'recurso' : 'recursos'}`;
        $info.text(empty ? '' : (isOnline() ? base : `${base} (guardados sin conexión)`));

        if (empty) {
            if (all.length === 0 && !isOnline()) {
                $emptyTitle.text('Aún no guardaste recursos');
                $emptyText.text('Con conexión, abre un recurso con el ojo y toca «Guardar para uso sin conexión».');
            } else if (all.length === 0) {
                $emptyTitle.text('Todavía no hay recursos en el catálogo');
                $emptyText.text('Cuando se agreguen recursos, aparecerán aquí.');
            } else {
                $emptyTitle.text('No encontramos recursos');
                $emptyText.text('Prueba con otra palabra o quita algún filtro.');
            }
        }
    }

    function render() {
        renderTypeTiles();
        renderGrid();
    }

    /* detalle p */
    const modal = window.bootstrap ? window.bootstrap.Modal.getOrCreateInstance($modal[0]) : null;

    function tag(iconName, text, cls = '') {
        return $('<span>', {
            class: `badge rounded-pill fw-normal d-inline-flex align-items-center gap-1 ${cls || 'bg-body-secondary text-body-secondary'}`
        })
            .css('font-size', '12px')
            .css(cls ? { background: 'var(--t-bg)', color: 'var(--t)' } : {})
            .append($icon(iconName), $('<span>').text(text));
    }

    function buildPreview(r) {
        if (!r._url) return $('<p>', { class: 'text-secondary m-4', text: 'Este recurso no tiene archivo asociado.' });
        if (r._tipo === 'pdf') return $('<iframe>', { class: 'dx-preview-frame', src: r._url, title: r.titulo });
        // word y excel vistas
        const t = TYPES[r._tipo];
        return $('<div>', { class: `dx-preview-fallback ${t.cls}` }).append(
            $icon(t.icon),
            $('<strong>').text('Vista previa no disponible'),
            $('<span>').text('Descarga el archivo para abrirlo en Word o Excel.')
        );
    }

    // Botón "Guardar para uso sin conexión" y "Guardado, quitar de sin conexión"
    function syncDetailButton() {
        const r = findResource(currentId);
        if (!r) return;
        const on = !!saved[r.id];
        $dSave
            .empty()
            .append($icon(on ? 'bi-check-circle-fill' : 'bi-cloud-arrow-down'),
                $('<span>').text(on ? 'Guardado, quitar de sin conexión' : 'Guardar para uso sin conexión'))
            .attr('class', `btn rounded-pill px-4 d-inline-flex align-items-center gap-2 ${on ? 'bg-primary-subtle text-primary-emphasis' : 'btn-primary'}`)
            .prop('disabled', !on && !isOnline());
        syncCardSaved(r.id);
    }

    async function toggleSaved(r, want) {
        $dSave.prop('disabled', true);
        try {
            if (want) await saveOffline(r); else await removeOffline(r);
        } catch (err) {
            toast(err.message || 'No se pudo completar la acción.', true);
        } finally {
            syncCardSaved(r.id);
            syncDetailButton();
            if (!isOnline()) { populateFilters(); render(); }
        }
    }

    function openDetail(id) {
        const r = findResource(id);
        if (!r || !modal) return;

        currentId = r.id;
        const t = TYPES[r._tipo];
        $dTitle.text(r.titulo);
        $dTags.empty().append(...[
            tag(t.icon, t.label, t.cls),
            r.categoria && tag('bi-book', r.categoria),
            r.nivel_educativo && tag('bi-mortarboard', r.nivel_educativo)
        ].filter(Boolean));
        $dDesc.text(r.descripcion_corta || 'Este recurso aún no tiene descripción.');
        $dPreview.empty().append(buildPreview(r));
        // Descargar: sin conexión, el service worker entrega la copia guardada en la caché
        $dDownload.attr({ href: r._url || '#', download: String(r.archivo || '').split('/').pop() });
        syncDetailButton();
        modal.show();
    }

    $dSave.on('click', () => {
        const r = findResource(currentId);
        if (r) toggleSaved(r, !saved[r.id]);
    });

    //  bootstrap addEventListener
    // Antes de cerrar, el foco sale del modal: Bootstrap le pone aria-hidden="true" al terminar
    // de cerrarlo y el navegador avisa si el foco todavía está dentro.
    $modal[0].addEventListener('hide.bs.modal', () => {
        if ($modal[0].contains(document.activeElement)) document.activeElement.blur();
    });
    $modal[0].addEventListener('hidden.bs.modal', () => {
        $dPreview.empty();
        currentId = null;
        // El foco vuelve al botón que abrió el modal (si todavía existe en la página)
        if ($opener && $opener.length && document.contains($opener[0])) $opener.trigger('focus');
        $opener = null;
    });

    /* conexion: indica si estás en línea o sin conexión */
    function checkStatus() {
        const on = isOnline();
        const text = on ? 'En línea' : 'Sin conexión';
        $chip.removeClass('d-none').attr({ title: text, 'aria-label': text });
        $chipDot.toggleClass('text-success', on).toggleClass('text-warning', !on);
        $chipText.text(text);
    }
    // al cambiar la conexión se actualiza el indicador y la lista (online: catálogo; offline: guardados)
    $(window).on('offline online', () => {
        checkStatus();
        populateFilters();
        render();
    });

    /* service worker */
    if ('serviceWorker' in navigator) {
        const registerSW = () => navigator.serviceWorker.register(CFG.swUrl)
            .catch(() => { /* sin sw.js */ });
        if (document.readyState === 'complete') registerSW(); else $(window).on('load', registerSW);
    }

    /* instalar app */
    $(window).on('beforeinstallprompt', (e) => {
        e.preventDefault();
        deferredInstall = e.originalEvent; 
        $install.removeClass('d-none');
    });
    $(window).on('appinstalled', () => {
        deferredInstall = null;
        $install.addClass('d-none');
        toast('Aplicación instalada.');
    });
    $install.on('click', async () => {
        if (!deferredInstall) return;
        deferredInstall.prompt();
        await deferredInstall.userChoice;
        deferredInstall = null;
        $install.addClass('d-none');
    });


    /* otros eventos */
    let searchTimer;
    $search.on('input', function () {
        $searchClear.prop('hidden', $(this).val() === '');
        clearTimeout(searchTimer);
        searchTimer = setTimeout(() => { state.q = $search.val(); renderGrid(); }, 150);
    });
    $searchClear.on('click', () => {
        $search.val('').trigger('focus');
        $searchClear.prop('hidden', true);
        state.q = '';
        renderGrid();
    });
    $(document).on('keydown', (e) => {
        if (e.key === '/' && !$(document.activeElement).is('input, textarea, select')) {
            e.preventDefault();
            $search.trigger('focus');
        }
    });

    $materia.on('change', function () { state.materia = $(this).val(); renderGrid(); });
    $nivel.on('change', function () { state.nivel = $(this).val(); renderGrid(); });

    $('.js-clear').on('click', () => {
        $.extend(state, { q: '', materia: '', nivel: '', tipo: '' });
        $search.val('');
        $searchClear.prop('hidden', true);
        populateFilters();
        render();
    });

    $btnSort.on('click', () => {
        state.sort = state.sort === 'recientes' ? 'az' : 'recientes';
        const az = state.sort === 'az';
        const label = az ? 'Ordenar por más recientes' : 'Ordenar de la A a la Z';
        $btnSort.empty().append($icon(az ? 'bi-clock-history' : 'bi-sort-alpha-down'))
            .attr({ title: label, 'aria-label': label });
        renderGrid();
    });


    function loadCatalogAjax() {
        if (!CFG.apiUrl || !isOnline()) return;
        $.getJSON(CFG.apiUrl)
            .done((data) => {
                catalog = $.map(data, prep);
                populateFilters();
                render();
            })
            .fail(() => toast('No se pudo actualizar el catálogo; se muestra la última versión cargada.', true));
    }

    checkStatus();
    populateFilters();
    render();
    verificarArchivosGuardados();
    loadCatalogAjax();
});

