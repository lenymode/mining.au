const header = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");

navToggle?.addEventListener("click", () => {
  const isOpen = header.classList.toggle("nav-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelector(".breaking-close")?.addEventListener("click", () => {
  document.querySelector(".ad-hero")?.classList.add("is-hidden");
  document.querySelector(".breaking-bar")?.classList.add("is-hidden");
});

document.querySelectorAll(".faq-item").forEach((item) => {
  item.addEventListener("click", () => {
    const wasOpen = item.classList.contains("active");
    document.querySelectorAll(".faq-item").forEach((button) => {
      button.classList.remove("active");
      button.querySelector("b").textContent = "⌄";
    });

    if (!wasOpen) {
      item.classList.add("active");
      item.querySelector("b").textContent = "⌃";
    }
  });
});

const wireTrack = document.querySelector("[data-wire-track]");
const stockTrack = document.querySelector(".stock-ticker__track");

if (stockTrack) {
  const stockItems = Array.from(stockTrack.children);
  const fillStockTicker = () => {
    stockTrack.querySelectorAll("[data-stock-clone]").forEach((item) => item.remove());

    const gap = Number.parseFloat(getComputedStyle(stockTrack).columnGap) || 0;
    const itemWidths = stockItems.map((item) => item.getBoundingClientRect().width);
    const baseWidth = itemWidths.reduce((total, width) => total + width, 0) + gap * Math.max(stockItems.length - 1, 0);
    if (!baseWidth) return;

    const targetWidth = window.innerWidth + baseWidth * 2;
    let trackWidth = baseWidth;

    while (trackWidth < targetWidth) {
      stockItems.forEach((item) => {
        const clone = item.cloneNode(true);
        clone.dataset.stockClone = "true";
        clone.setAttribute("aria-hidden", "true");
        stockTrack.appendChild(clone);
      });
      trackWidth += baseWidth + gap;
    }

    stockTrack.style.setProperty("--stock-scroll-distance", `${baseWidth + gap}px`);
  };

  fillStockTicker();
  window.addEventListener("resize", fillStockTicker);
}

if (wireTrack) {
  const prevButton = document.querySelector("[data-wire-prev]");
  const nextButton = document.querySelector("[data-wire-next]");
  const originalCards = Array.from(wireTrack.children);
  const wireRail = document.createElement("div");
  let currentIndex = 0;
  let stepSize = 0;
  let autoplayId;

  wireRail.className = "wire-track__rail";
  originalCards.forEach((card) => wireRail.appendChild(card));
  wireTrack.appendChild(wireRail);

  originalCards.forEach((card) => {
    const clone = card.cloneNode(true);
    clone.dataset.wireClone = "true";
    clone.setAttribute("aria-hidden", "true");
    wireRail.appendChild(clone);
  });

  const measureWire = () => {
    const firstCard = wireRail.querySelector(".wire-card");
    if (!firstCard) return;

    const gap = Number.parseFloat(getComputedStyle(wireRail).columnGap) || 0;
    stepSize = firstCard.getBoundingClientRect().width + gap;
    wireRail.style.transform = `translate3d(${-currentIndex * stepSize}px, 0, 0)`;
  };

  const resetWirePosition = (index) => {
    currentIndex = index;
    wireRail.classList.add("is-resetting");
    wireRail.style.transform = `translate3d(${-currentIndex * stepSize}px, 0, 0)`;
    void wireRail.offsetHeight;
    wireRail.classList.remove("is-resetting");
  };

  const moveWire = (direction = 1) => {
    if (!stepSize) measureWire();
    if (direction < 0 && currentIndex === 0) {
      resetWirePosition(originalCards.length);
    }

    currentIndex += direction;
    wireRail.style.transform = `translate3d(${-currentIndex * stepSize}px, 0, 0)`;
  };

  wireRail.addEventListener("transitionend", () => {
    if (currentIndex >= originalCards.length) {
      resetWirePosition(0);
    }

    if (currentIndex < 0) {
      resetWirePosition(originalCards.length - 1);
    }
  });

  const startWireAutoplay = () => {
    stopWireAutoplay();
    autoplayId = window.setInterval(() => moveWire(1), 2800);
  };

  const stopWireAutoplay = () => {
    if (autoplayId) {
      window.clearInterval(autoplayId);
      autoplayId = undefined;
    }
  };

  prevButton?.addEventListener("click", () => {
    moveWire(-1);
    startWireAutoplay();
  });

  nextButton?.addEventListener("click", () => {
    moveWire(1);
    startWireAutoplay();
  });

  wireTrack.addEventListener("mouseenter", stopWireAutoplay);
  wireTrack.addEventListener("mouseleave", startWireAutoplay);
  wireTrack.addEventListener("focusin", stopWireAutoplay);
  wireTrack.addEventListener("focusout", startWireAutoplay);
  window.addEventListener("resize", measureWire);

  measureWire();
  startWireAutoplay();
}

document.querySelectorAll(".commodity-tabs button").forEach((button) => {
  button.addEventListener("click", () => {
    button.parentElement.querySelectorAll("button").forEach((tab) => tab.classList.remove("active"));
    button.classList.add("active");
  });
});

document.querySelectorAll("[data-commodity-strip]").forEach((strip) => {
  let isPointerDown = false;
  let startX = 0;
  let startScrollLeft = 0;

  const getStep = () => {
    const firstTile = strip.querySelector(".commodity-tile");
    if (!firstTile) return strip.clientWidth * 0.8;

    const gap = Number.parseFloat(getComputedStyle(strip).columnGap) || 0;
    return firstTile.getBoundingClientRect().width + gap;
  };

  strip.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;

    event.preventDefault();
    strip.scrollBy({
      left: event.key === "ArrowRight" ? getStep() : -getStep(),
      behavior: "smooth",
    });
  });

  strip.addEventListener("pointerdown", (event) => {
    if (event.button !== 0) return;

    isPointerDown = true;
    startX = event.clientX;
    startScrollLeft = strip.scrollLeft;
    strip.setPointerCapture(event.pointerId);
  });

  strip.addEventListener("pointermove", (event) => {
    if (!isPointerDown) return;

    strip.scrollLeft = startScrollLeft - (event.clientX - startX);
  });

  const stopDragging = (event) => {
    if (!isPointerDown) return;

    isPointerDown = false;
    strip.releasePointerCapture(event.pointerId);
  };

  strip.addEventListener("pointerup", stopDragging);
  strip.addEventListener("pointercancel", stopDragging);
});
