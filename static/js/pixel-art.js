(() => {
    const page = document.querySelector('.pixel-page');
    if (!page) return;

    const filters = page.querySelector('.pixel-art-filters');
    const buttons = filters.querySelectorAll('[data-filter]');
    const gallery = page.querySelector('#pixel-art-gallery');
    const status = page.querySelector('.pixel-art-filter-status');
    const viewer = page.querySelector('.pixel-viewer');
    const originalOrder = [...gallery.children];
    const visible = () => [...gallery.children].filter(piece => !piece.hidden);

    for (const button of buttons) {
        button.addEventListener('click', () => {
            const filter = button.dataset.filter;
            if (filter === 'all') gallery.append(...originalOrder);
            for (const piece of gallery.children) {
                piece.hidden = filter !== 'all' && !piece.dataset.tags.split(' ').includes(filter);
            }
            for (const option of buttons) {
                option.setAttribute('aria-pressed', String(option === button));
            }
            status.textContent = `${visible().length} artworks shown for ${button.textContent}.`;
        });
    }

    filters.querySelector('.pixel-shuffle').addEventListener('click', () => {
        const pieces = visible();
        for (let i = pieces.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [pieces[i], pieces[j]] = [pieces[j], pieces[i]];
        }
        // Keep tab order and the viewer's arrows in sync with the wall.
        gallery.append(...pieces);
        status.textContent = `Shuffled ${pieces.length} artworks.`;
    });
    filters.hidden = false;

    // The gallery links still open the original files without dialog support.
    if (!viewer.showModal) return;

    const image = viewer.querySelector('img');
    let current;
    function sizeImage() {
        const preview = current.querySelector('.pixel-preview');
        const unit = Number(preview.dataset.unit);
        // Zoom from the original pixel grid, including for tiny GIFs.
        const ratio = preview.getAttribute('width') / preview.getAttribute('height');
        const available = Math.min(innerWidth * 0.96 - 12, innerHeight * 0.75 * ratio);
        // Let the browser fit oversized sheets proportionally on small screens.
        image.style.width = available < unit ? '' : Math.floor(available / unit) * unit + 'px';
    }

    function show(piece) {
        current = piece;
        const preview = piece.querySelector('.pixel-preview');
        image.alt = preview.alt;
        image.src = piece.href;
        sizeImage();
        viewer.querySelector('a').href = piece.href;
        viewer.querySelector('strong').textContent = piece.dataset.title;
    }

    window.addEventListener('resize', () => {
        if (viewer.open) sizeImage();
    });

    function step(direction) {
        const pieces = visible();
        show(pieces[(pieces.indexOf(current) + direction + pieces.length) % pieces.length]);
    }

    gallery.addEventListener('click', event => {
        const piece = event.target.closest('.pixel-piece');
        if (!piece || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        show(piece);
        viewer.showModal();
    });
    viewer.querySelector('[autofocus]').addEventListener('click', () => viewer.close());
    for (const button of viewer.querySelectorAll('[data-step]')) {
        button.addEventListener('click', () => step(Number(button.dataset.step)));
    }
    viewer.addEventListener('keydown', event => {
        if (event.key === 'ArrowLeft') step(-1);
        if (event.key === 'ArrowRight') step(1);
    });
    viewer.addEventListener('click', event => {
        if (event.target === viewer) viewer.close();
    });
})();
