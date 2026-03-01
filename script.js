document.querySelectorAll('.card').forEach(card => {
    const videoSrc  = card.dataset.video;
    const btnPlay   = card.querySelector('.btn-play');
    const btnClose  = card.querySelector('.btn-close-video');
    const videoWrap = card.querySelector('.video-wrapper');

    btnPlay.addEventListener('click', () => {
        if (!videoWrap.querySelector('video')) {
            const video = document.createElement('video');
            video.src       = videoSrc;
            video.controls  = true;
            video.autoplay  = true;
            video.style.width        = '100%';
            video.style.borderRadius = '8px';
            videoWrap.appendChild(video);
        }
        card.classList.add('video-active');
    });

    btnClose.addEventListener('click', () => {
        card.classList.remove('video-active');
        videoWrap.innerHTML = '';
    });
});

function actualizarReloj() {
    const ahora = new Date();

    let horas   = ahora.getHours();
    const minutos  = String(ahora.getMinutes()).padStart(2, '0');
    const segundos = String(ahora.getSeconds()).padStart(2, '0');
    const ampm  = horas >= 12 ? 'PM' : 'AM';

    horas = horas % 12 || 12;
    horas = String(horas).padStart(2, '0');

    document.getElementById('reloj').textContent = `🕐 Hora: ${horas}:${minutos}:${segundos} ${ampm}`;
}

actualizarReloj();
setInterval(actualizarReloj, 1000);
