// ==========================================
// CONFIGURAÇÃO DA LUMIA DECOR
// Altere links e códigos de emoji aqui
// ==========================================
const EMOJIS = {
  tulipa: 0x1f337,    // 🌷
  brilho: 0x2728,    // ✨
  presente: 0x1f381,  // 🎁
  vela: 0x1f56f,      // 🕯️
  coracao: 0x1f497    // 💗
};

// Função segura para montar o emoji sem quebrar encoding
const emoji = (nome) => {
  const codigo = EMOJIS[nome];
  return codigo ? String.fromCodePoint(codigo) : "";
};

const CONFIG_LOJA = {
  whatsappNumero: "559584100066", // DDI + DDD + Número (somente números)
  whatsappMensagemPadrao: `Olá! Vim pelo link da bio e gostaria de ver o catálogo da Lumia Decor ${emoji("tulipa")}`,
  instagramUrl: "https://www.instagram.com/lumiadecor.bv/",
  tiktokUrl: "https://tiktok.com/@lumiadecor"
};

document.addEventListener("DOMContentLoaded", () => {
  const btnWhatsapp = document.getElementById("btn-whatsapp");
  const btnInstagram = document.getElementById("btn-instagram");
  const btnTiktok = document.getElementById("btn-tiktok");
  const btnInfo = document.getElementById("btn-info");
  const modal = document.getElementById("info-modal");
  const closeModal = document.getElementById("close-modal");
  const categoryButtons = document.querySelectorAll(".category-chip");
  const yearSpan = document.getElementById("current-year");

  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  const montarUrlWhatsapp = (mensagem) => {
    const textoCodificado = encodeURIComponent(mensagem);
    return `https://wa.me/${CONFIG_LOJA.whatsappNumero}?text=${textoCodificado}`;
  };

  if (btnWhatsapp) {
    btnWhatsapp.href = montarUrlWhatsapp(CONFIG_LOJA.whatsappMensagemPadrao);
  }
  if (btnInstagram) {
    btnInstagram.href = CONFIG_LOJA.instagramUrl;
  }
  if (btnTiktok) {
    btnTiktok.href = CONFIG_LOJA.tiktokUrl;
  }

  categoryButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const categoria = btn.getAttribute("data-categoria");
      const msg = `Olá! Tenho interesse nos produtos da categoria *${categoria}* da Lumia Decor ${emoji("tulipa")}`;
      window.open(montarUrlWhatsapp(msg), "_blank", "noopener,noreferrer");
    });
  });

  if (btnInfo && modal && closeModal) {
    btnInfo.addEventListener("click", () => {
      modal.classList.add("active");
      modal.setAttribute("aria-hidden", "false");
    });

    closeModal.addEventListener("click", () => {
      modal.classList.remove("active");
      modal.setAttribute("aria-hidden", "true");
    });

    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        modal.classList.remove("active");
        modal.setAttribute("aria-hidden", "true");
      }
    });
  }
});