// Portfolio interactions: Project lightbox modal, copy-email helper, and floating nav

document.addEventListener("DOMContentLoaded", () => {
  initFloatingNav();
  initCopyEmail();
  initProjectModal();
});

function initFloatingNav() {
  const nav = document.getElementById("floatingNav");
  if (!nav) return;

  const toggleVisibility = () => {
    if (window.scrollY > 240) {
      nav.classList.add("is-visible");
    } else {
      nav.classList.remove("is-visible");
    }
  };

  window.addEventListener("scroll", toggleVisibility, { passive: true });
  toggleVisibility();
}

function initCopyEmail() {
  const btn = document.getElementById("copyEmailBtn");
  if (!btn) return;

  btn.addEventListener("click", async () => {
    const email = btn.dataset.email || "rmnpryr@gmail.com";
    const originalText = btn.textContent;

    try {
      await navigator.clipboard.writeText(email);
      btn.textContent = "Copied!";
    } catch {
      // Fallback for non-HTTPS local file previews
      const tempInput = document.createElement("input");
      tempInput.value = email;
      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand("copy");
      document.body.removeChild(tempInput);
      btn.textContent = "Copied!";
    }

    setTimeout(() => {
      btn.textContent = originalText;
    }, 1800);
  });
}

function initProjectModal() {
  const modal = document.getElementById("projectModal");
  const closeBtn = document.getElementById("modalCloseBtn");
  const modalImg = document.getElementById("modalImg");
  const modalCategory = document.getElementById("modalCategory");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalLink = document.getElementById("modalLink");
  const cards = document.querySelectorAll(".polaroid-card");

  if (!modal || !cards.length) return;

  let lastFocused = null;

  const openModal = (card) => {
    lastFocused = document.activeElement;
    modalImg.src = card.dataset.img || "";
    modalImg.alt = `${card.dataset.title || "Project"} preview`;
    modalCategory.textContent = card.dataset.category || "";
    modalTitle.textContent = card.dataset.title || "";
    modalDesc.textContent = card.dataset.desc || "";
    modalLink.href = card.dataset.link || "https://github.com/ReMan-1";

    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  };

  const closeModal = () => {
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  };

  cards.forEach((card) => {
    card.addEventListener("click", () => openModal(card));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal(card);
      }
    });
  });

  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });
}
