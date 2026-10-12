/* Shared script: click any photo inside a .gallery to open it full screen.
   Arrow keys move between photos, Esc closes. */
document.addEventListener('DOMContentLoaded', function () {
    var imgs = Array.prototype.slice.call(document.querySelectorAll('.gallery img'));
    if (!imgs.length) return;

    var box = document.createElement('div');
    box.id = 'lightbox';
    box.innerHTML =
        '<button class="lb-close" aria-label="Close">&times;</button>' +
        '<button class="lb-prev" aria-label="Previous">&#10094;</button>' +
        '<img alt="">' +
        '<button class="lb-next" aria-label="Next">&#10095;</button>';
    document.body.appendChild(box);

    var big = box.querySelector('img');
    var i = 0;
    function show(n) {
        i = (n + imgs.length) % imgs.length;
        big.src = imgs[i].src;
        big.alt = imgs[i].alt;
        box.classList.add('open');
    }
    function close() { box.classList.remove('open'); }

    imgs.forEach(function (img, n) { img.addEventListener('click', function () { show(n); }); });
    box.querySelector('.lb-prev').addEventListener('click', function (e) { e.stopPropagation(); show(i - 1); });
    box.querySelector('.lb-next').addEventListener('click', function (e) { e.stopPropagation(); show(i + 1); });
    box.querySelector('.lb-close').addEventListener('click', close);
    box.addEventListener('click', function (e) { if (e.target === box) close(); });
    document.addEventListener('keydown', function (e) {
        if (!box.classList.contains('open')) return;
        if (e.key === 'Escape') close();
        if (e.key === 'ArrowLeft') show(i - 1);
        if (e.key === 'ArrowRight') show(i + 1);
    });
});
