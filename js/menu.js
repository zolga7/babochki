document.querySelectorAll('.menu-item > a').forEach(link => {
    link.addEventListener('click', function(e) {
        if (window.matchMedia('(hover: none)').matches) {
            const parent = this.parentElement;

            if (!parent.classList.contains('active')) {
                e.preventDefault();
                parent.classList.add('active');
            }
        }
    });
});