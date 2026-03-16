(function () {
  const radio = document.getElementById('radioPlayer');
  const playBtn = document.getElementById('playBtn');
  const stopBtn = document.getElementById('stopBtn');
  const muteBtn = document.getElementById('muteBtn');
  const volumeRange = document.getElementById('volumeRange');
  const hint = document.getElementById('playerHint');
  const trackTitle = document.getElementById('trackTitle');
  const trackSubtitle = document.getElementById('trackSubtitle');
  const currentProgram = document.getElementById('currentProgram');
  const currentShowHost = document.getElementById('currentShowHost');
  const whatsappButton = document.getElementById('whatsappButton');
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  const year = document.getElementById('year');

  const config = window.RADIO_CONFIG || {};
  const streamUrl = (config.streamUrl || '').trim();
  const siteTitle = config.siteTitle || 'Rádio Vibe FM';
  const whatsappNumber = String(config.whatsappNumber || '').replace(/\D/g, '');
  const whatsappText = encodeURIComponent(config.whatsappMessage || 'Olá! Quero pedir uma música na rádio.');

  document.title = `${siteTitle} — Web Rádio Online`;
  const brandStrong = document.querySelector('.brand strong');
  if (brandStrong) brandStrong.textContent = siteTitle;

  year.textContent = new Date().getFullYear();

  if (config.currentProgramTitle) currentProgram.textContent = config.currentProgramTitle;
  if (config.currentProgramHost) currentShowHost.textContent = config.currentProgramHost;
  if (config.defaultTrackTitle) trackTitle.textContent = config.defaultTrackTitle;
  if (config.defaultTrackSubtitle) trackSubtitle.textContent = config.defaultTrackSubtitle;

  if (streamUrl) {
    radio.src = streamUrl;
  } else {
    hint.textContent = 'Edite o arquivo config.js e coloque a URL do streaming da sua rádio.';
  }

  radio.volume = Number(volumeRange.value);

  function setPlayingUI(isPlaying) {
    document.body.classList.toggle('playing', isPlaying);
    playBtn.textContent = isPlaying ? '❚❚' : '▶';
    hint.textContent = isPlaying
      ? 'A transmissão está tocando. Caso não escute, verifique a URL do stream.'
      : (streamUrl
          ? 'Clique em “Tocar” para iniciar a rádio.'
          : 'Edite o arquivo config.js e coloque a URL do streaming da sua rádio.');
  }

  async function togglePlay() {
    if (!streamUrl) {
      alert('Antes de tocar, edite o arquivo config.js e adicione a URL do streaming da sua rádio.');
      return;
    }

    try {
      if (radio.paused) {
        await radio.play();
        setPlayingUI(true);
      } else {
        radio.pause();
        setPlayingUI(false);
      }
    } catch (error) {
      console.error(error);
      hint.textContent = 'Não foi possível iniciar automaticamente. Tente novamente ou verifique a URL do stream.';
    }
  }

  playBtn.addEventListener('click', togglePlay);

  stopBtn.addEventListener('click', function () {
    radio.pause();
    radio.currentTime = 0;
    setPlayingUI(false);
  });

  muteBtn.addEventListener('click', function () {
    radio.muted = !radio.muted;
    muteBtn.textContent = radio.muted ? '🔇' : '🔊';
  });

  volumeRange.addEventListener('input', function () {
    radio.volume = Number(volumeRange.value);
    radio.muted = radio.volume === 0;
    muteBtn.textContent = radio.muted ? '🔇' : '🔊';
  });

  radio.addEventListener('playing', function () {
    setPlayingUI(true);
  });

  radio.addEventListener('pause', function () {
    if (!radio.ended) setPlayingUI(false);
  });

  radio.addEventListener('error', function () {
    setPlayingUI(false);
    hint.textContent = 'Erro ao carregar a transmissão. Confirme a URL do stream em config.js.';
  });

  if (whatsappNumber) {
    whatsappButton.href = `https://wa.me/${whatsappNumber}?text=${whatsappText}`;
  } else {
    whatsappButton.addEventListener('click', function (event) {
      event.preventDefault();
      alert('Edite o arquivo config.js e informe seu número de WhatsApp.');
    });
  }

  menuToggle.addEventListener('click', function () {
    mainNav.classList.toggle('open');
  });

  document.querySelectorAll('.nav a').forEach(function (link) {
    link.addEventListener('click', function () {
      mainNav.classList.remove('open');
    });
  });
})();
