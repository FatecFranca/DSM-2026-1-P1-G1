// ════════════════════════════════════════
// FUNCIONALIDADE DE NAVEGAÇÃO
// ════════════════════════════════════════
document.querySelectorAll(".btn-nav").forEach((button) => {
  button.addEventListener("click", function (e) {
    // Remove classe 'active' de todos os botões
    document
      .querySelectorAll(".btn-nav")
      .forEach((btn) => btn.classList.remove("active"));

    // Adiciona classe 'active' ao botão clicado
    this.classList.add("active");
  });
});

// Ativa o botão "Início" por padrão
document.querySelector(".btn-nav--inicio")?.classList.add("active");

// ════════════════════════════════════════
// CARROSSEL DE SERVIÇOS
// ════════════════════════════════════════
const carouselTrack = document.getElementById("carouselTrack");
const carouselPrev = document.getElementById("carouselPrev");
const carouselNext = document.getElementById("carouselNext");
let currentSlide = 0;

// Configuração responsiva
function getSlideWidth() {
  const slides = carouselTrack.querySelectorAll(".carousel-slide");
  if (slides.length === 0) return 0;

  const wrapper = carouselTrack.parentElement;
  const wrapperWidth = wrapper.offsetWidth;

  // Calcula a largura de cada slide baseada na viewport
  if (window.innerWidth <= 480) {
    return wrapperWidth; // 1 slide por vez
  } else if (window.innerWidth <= 768) {
    return wrapperWidth / 2; // 2 slides por vez
  } else {
    return wrapperWidth / 3; // 3 slides por vez
  }
}

function getMaxSlide() {
  const slides = carouselTrack.querySelectorAll(".carousel-slide");
  return Math.max(0, slides.length - 3);
}

function updateCarouselPosition() {
  const slideWidth = getSlideWidth();
  const maxSlide = getMaxSlide();

  // Garante que currentSlide não ultrapasse o máximo
  if (currentSlide > maxSlide) {
    currentSlide = maxSlide;
  }

  const offset = -(currentSlide * slideWidth);
  carouselTrack.style.transform = `translateX(${offset}px)`;
}

// Evento: Próximo slide
carouselNext?.addEventListener("click", () => {
  const slides = carouselTrack.querySelectorAll(".carousel-slide");
  const maxSlide = getMaxSlide();

  if (currentSlide < maxSlide) {
    currentSlide++;
  } else {
    currentSlide = 0; // Volta ao começo
  }

  updateCarouselPosition();
});

// Evento: Slide anterior
carouselPrev?.addEventListener("click", () => {
  if (currentSlide > 0) {
    currentSlide--;
  } else {
    const maxSlide = getMaxSlide();
    currentSlide = maxSlide; // Vai para o último
  }

  updateCarouselPosition();
});

// Atualiza quando a janela é redimensionada
window.addEventListener("resize", () => {
  updateCarouselPosition();
});

// Inicializa o carrossel na primeira carga
window.addEventListener("load", () => {
  updateCarouselPosition();
});

// ════════════════════════════════════════
// SUPORTE A TECLADO (OPCIONAL)
// ════════════════════════════════════════
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") {
    carouselNext?.click();
  } else if (e.key === "ArrowLeft") {
    carouselPrev?.click();
  }
});
