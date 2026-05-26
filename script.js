document.addEventListener('DOMContentLoaded', function() {
    const btn = document.getElementById('like-btn');
    btn.addEventListener('click', function() {
        btn.textContent = 'Curtido';
        btn.classList.add('curtido');
    });
});