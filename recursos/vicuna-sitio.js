(() => {
    const config = document.currentScript.dataset;
    const homepage = new URL(config.raiz, document.baseURI);
    const pages = window.VICUNA_PAGES || [];
    const normalize = text => text.toLocaleLowerCase().normalize('NFKD').replace(/\p{M}/gu, '');

    const mobileMenu = document.querySelector('#mob-menu');
    const regions = document.querySelector('.header-wrapper-mobile .landings-menu');
    const regionToggle = regions?.parentElement.querySelector('.wpml-ls-item-toggle');
    if (mobileMenu && regionToggle && document.querySelector('.vicuna-idiomas')) {
        const details = document.createElement('details');
        details.className = 'vicuna-mobile-regions';
        const summary = document.createElement('summary');
        summary.textContent = regionToggle.textContent.trim();
        details.append(summary, ...[...regions.querySelectorAll('a[href]')].map(link => link.cloneNode(true)));
        mobileMenu.prepend(details);
    }

    const banner = document.querySelector('.vicuna-mobile-banner');
    if (banner) {
        const track = banner.querySelector('.vicuna-mobile-banner__track');
        const slides = [...track.children];
        banner.querySelectorAll('button[data-slide-step]').forEach(button => {
            button.addEventListener('click', () => {
                const current = Math.round(track.scrollLeft / track.clientWidth);
                const next = (current + Number(button.dataset.slideStep) + slides.length) % slides.length;
                const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
                track.scrollTo({ left: next * track.clientWidth, behavior: reduceMotion ? 'instant' : 'smooth' });
            });
        });
    }

    document.querySelectorAll('[data-formulario-local]').forEach(form => {
        form.addEventListener('submit', event => event.preventDefault());
    });

    document.querySelectorAll('[data-busqueda-local]').forEach(form => {
        form.addEventListener('submit', event => {
            event.preventDefault();
            const field = form.querySelector('input[type=search],input[name=s]');
            const query = field?.value.trim();
            if (!query) return;
            const terms = normalize(query).split(/\s+/);
            const matches = pages.filter(([title, file, language]) => {
                const searchable = normalize(title + ' ' + file.replace(/[-_]/g, ' '));
                return language === form.dataset.busquedaLocal && terms.every(term => searchable.includes(term));
            });
            showResults(query, matches);
        });
    });

    function showResults(query, matches) {
        const dialog = document.createElement('dialog');
        dialog.className = 'resultados-locales';
        dialog.setAttribute('aria-labelledby', 'titulo-busqueda-local');
        const heading = document.createElement('h2');
        heading.id = 'titulo-busqueda-local';
        heading.textContent = config.buscar + ' · ' + query;
        const close = document.createElement('button');
        close.type = 'button';
        close.textContent = '×';
        close.setAttribute('aria-label', config.cerrar || 'Close');
        close.addEventListener('click', () => dialog.close());
        dialog.append(heading, close);
        if (matches.length) {
            const list = document.createElement('ul');
            for (const [title, file] of matches.slice(0, 60)) {
                const item = document.createElement('li');
                const link = document.createElement('a');
                link.href = new URL(file.split('/').map(encodeURIComponent).join('/'), homepage);
                link.textContent = title;
                item.append(link);
                list.append(item);
            }
            dialog.append(list);
        } else {
            const message = document.createElement('p');
            message.textContent = config.vacio;
            dialog.append(message);
        }
        dialog.addEventListener('close', () => dialog.remove(), { once: true });
        document.body.append(dialog);
        dialog.showModal();
        close.focus();
    }
})();
