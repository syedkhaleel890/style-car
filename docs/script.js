"use strict";

/**
 * Apex Redline — Supercar Data & Interactive Showcase
 *
 * Replace or hydrate SUPERCAR_COLLECTION from an API or database later.
 * All image paths are relative so the site runs cleanly on GitHub Pages
 * project URLs (e.g., username.github.io/repository-name/).
 */
const SUPERCAR_COLLECTION = [
  {
    id: "lamborghini-revuelto",
    name: "Lamborghini Revuelto",
    showcaseNickname: "Raging Volt",
    manufacturer: "Lamborghini",
    year: 2024,
    powertrain: "6.5L V12 Plug-In Hybrid",
    topSpeed: {
      kmh: 350,
      mph: 217,
      displayKmh: "> 350 km/h",
      displayMph: "> 217 mph",
      basis: "Manufacturer claimed figure"
    },
    price: {
      currency: "EUR",
      displayEur: "~€510,000",
      basis: "Estimated European base price (varies by market, taxes, and options)"
    },
    description:
      "Sant'Agata's flagship HPEV pairs a naturally aspirated 6.5-litre V12 with three electric motors for 1,015 CV and a carbon-fibre monofuselage chassis.",
    views: {
      front: {
        src: "assets/images/revuelto-front.jpg",
        alt: "Front three-quarter view of a dark metallic Lamborghini Revuelto inside a motorsport garage",
        label: "Front 3/4",
        credit: "Apex Redline Studio Archive (Local Asset)"
      },
      side: null,
      rear: {
        src: "assets/images/revuelto-rear-track.jpg",
        alt: "Rear three-quarter view of a matte black Lamborghini Revuelto in a twilight pit lane",
        label: "Rear 3/4",
        credit: "Apex Redline Studio Archive (Local Asset)"
      }
    }
  },
  {
    id: "ferrari-sf90-stradale",
    name: "Ferrari SF90 Stradale",
    showcaseNickname: "Maranello Apex",
    manufacturer: "Ferrari",
    year: 2020,
    powertrain: "4.0L Twin-Turbo V8 PHEV",
    topSpeed: {
      kmh: 340,
      mph: 211,
      displayKmh: "340 km/h",
      displayMph: "211 mph",
      basis: "Manufacturer claimed figure"
    },
    price: {
      currency: "EUR",
      displayEur: "~€440,000",
      basis: "Original European base price estimate at launch (varies by market and Assetto Fiorano spec)"
    },
    description:
      "Ferrari's first series-production plug-in hybrid combines a 780 CV twin-turbo V8 with three electric motors for 1,000 CV total output and all-wheel torque vectoring.",
    views: {
      front: {
        src: "assets/images/sf90-front.jpg",
        alt: "Front three-quarter view of a Rosso Corsa Ferrari SF90 Stradale in a motorsport paddock bay",
        label: "Front 3/4",
        credit: "Apex Redline Studio Archive (Local Asset)"
      },
      side: null,
      rear: null
    }
  },
  {
    id: "porsche-911-gt3-rs",
    name: "Porsche 911 GT3 RS",
    showcaseNickname: "Track Scalpel",
    manufacturer: "Porsche",
    year: 2023,
    powertrain: "4.0L Naturally Aspirated Flat-Six",
    topSpeed: {
      kmh: 296,
      mph: 184,
      displayKmh: "296 km/h",
      displayMph: "184 mph",
      basis: "Manufacturer claimed figure (992 generation)"
    },
    price: {
      currency: "EUR",
      displayEur: "~€248,157",
      basis: "Original German base MSRP incl. VAT at launch (varies by market and Weissach package)"
    },
    description:
      "Built for circuit lap times, the 992-generation GT3 RS revs to 9,000 rpm and generates up to 860 kg of downforce via active swan-neck DRS aerodynamics.",
    views: {
      front: {
        src: "assets/images/gt3rs-front.jpg",
        alt: "Front three-quarter view of a silver-grey Porsche 911 GT3 RS inside a concrete pit garage",
        label: "Front 3/4",
        credit: "Apex Redline Studio Archive (Local Asset)"
      },
      side: null,
      rear: null
    }
  },
  {
    id: "mclaren-750s",
    name: "McLaren 750S",
    showcaseNickname: "Woking Featherweight",
    manufacturer: "McLaren",
    year: 2024,
    powertrain: "4.0L Twin-Turbo V8",
    topSpeed: {
      kmh: 332,
      mph: 206,
      displayKmh: "332 km/h",
      displayMph: "206 mph",
      basis: "Manufacturer claimed figure"
    },
    price: {
      currency: "EUR",
      displayEur: "~€280,000",
      basis: "Estimated European base price (varies by market, taxes, and MSO options)"
    },
    description:
      "An evolution of Woking's carbon-tub Monocage II platform, pairing a 750 PS twin-turbo V8 with electro-hydraulic steering and a 1,277 kg lightest dry weight.",
    views: {
      front: {
        src: "assets/images/mclaren-750s-front.jpg",
        alt: "Front three-quarter view of a deep crimson McLaren 750S coupe in an obsidian pit garage",
        label: "Front 3/4",
        credit: "Apex Redline Studio Archive (Local Asset)"
      },
      side: null,
      rear: null
    }
  },
  {
    id: "bugatti-chiron-super-sport",
    name: "Bugatti Chiron Super Sport",
    showcaseNickname: "Molsheim Longtail",
    manufacturer: "Bugatti",
    year: 2022,
    powertrain: "8.0L Quad-Turbo W16",
    topSpeed: {
      kmh: 440,
      mph: 273,
      displayKmh: "440 km/h",
      displayMph: "273 mph",
      basis: "Manufacturer electronically limited road speed"
    },
    price: {
      currency: "EUR",
      displayEur: "~€3,200,000",
      basis: "Original base price net of taxes at launch; collector market values vary widely"
    },
    description:
      "Extended by 25 cm at the rear for low-drag high-speed balance, the Chiron Super Sport unleashes 1,600 PS from its quad-turbocharged 8.0-litre W16 engine.",
    views: {
      front: {
        src: "assets/images/chiron-ss-front.jpg",
        alt: "Front three-quarter view of an exposed carbon-fibre Bugatti Chiron Super Sport in a dark showroom",
        label: "Front 3/4",
        credit: "Apex Redline Studio Archive (Local Asset)"
      },
      side: null,
      rear: null
    }
  }
];

const VIEW_ORDER = ["front", "side", "rear"];
const VIEW_LABELS = {
  front: "Front",
  side: "Side",
  rear: "Rear"
};

const prefersReducedMotion = () =>
  window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Shared SVG car silhouette used inside CSS fallback panels if an image fails to load.
 */
function createFallbackElement(carName, subtitle) {
  const wrapper = document.createElement("div");
  wrapper.className = "image-fallback";

  wrapper.innerHTML = `
    <svg class="fallback-silhouette" viewBox="0 0 240 80" fill="none" aria-hidden="true">
      <path
        d="M18 54 L34 38 L78 30 L126 22 L176 28 L216 40 L226 52 L212 58 L194 58 A16 16 0 0 1 162 58 L78 58 A16 16 0 0 1 46 58 L24 58 Z"
        stroke="currentColor"
        stroke-width="2"
        stroke-linejoin="round"
      />
      <circle cx="62" cy="58" r="11" stroke="currentColor" stroke-width="2" />
      <circle cx="178" cy="58" r="11" stroke="currentColor" stroke-width="2" />
    </svg>
    <span class="fallback-title"></span>
    <span class="fallback-note"></span>
  `;

  wrapper.querySelector(".fallback-title").textContent = carName;
  wrapper.querySelector(".fallback-note").textContent = subtitle;
  return wrapper;
}

/**
 * Attaches an error handler to any <img> so missing or broken photos never leave broken frames.
 */
function wireImageFallback(imgElement, containerElement, carName, fallbackText) {
  const showFallback = () => {
    imgElement.hidden = true;
    if (!containerElement.querySelector(".image-fallback")) {
      containerElement.appendChild(createFallbackElement(carName, fallbackText));
    } else {
      const existing = containerElement.querySelector(".image-fallback");
      if (existing) existing.hidden = false;
    }
  };

  imgElement.addEventListener("error", showFallback);
  if (imgElement.complete && imgElement.naturalWidth === 0) {
    showFallback();
  }
}

(function initApexRedline() {
  if (!Array.isArray(SUPERCAR_COLLECTION) || SUPERCAR_COLLECTION.length === 0) {
    return;
  }

  let activeIndex = 0;
  let activeViewKey = getFirstAvailableView(SUPERCAR_COLLECTION[0]);

  const heroImage = document.getElementById("hero-image");
  const heroMedia = document.getElementById("hero-media");
  const exploreBtn = document.getElementById("explore-garage-btn");
  const pitStage = document.getElementById("pit-stage");
  const pitTrack = document.getElementById("pit-track");
  const prevBtn = document.getElementById("prev-car-btn");
  const nextBtn = document.getElementById("next-car-btn");
  const counterEl = document.getElementById("viewer-counter");
  const angleSelector = document.getElementById("angle-selector");
  const angleAvailability = document.getElementById("angle-availability");
  const photoCreditEl = document.getElementById("photo-credit");
  const specPanel = document.getElementById("spec-panel");
  const thumbnailStrip = document.getElementById("thumbnail-strip");
  const garageGrid = document.getElementById("garage-grid");

  // Wire hero image fallback
  if (heroImage && heroMedia) {
    const showHeroFallback = () => {
      heroImage.hidden = true;
      const fallback = heroMedia.querySelector(".hero-fallback");
      if (fallback) fallback.hidden = false;
    };
    heroImage.addEventListener("error", showHeroFallback);
    if (heroImage.complete && heroImage.naturalWidth === 0) {
      showHeroFallback();
    }
  }

  // Smooth scroll for Explore button respecting reduced motion
  if (exploreBtn) {
    exploreBtn.addEventListener("click", (event) => {
      const target = document.getElementById("garage");
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({
        behavior: prefersReducedMotion() ? "auto" : "smooth",
        block: "start"
      });
    });
  }

  function getFirstAvailableView(car) {
    for (const key of VIEW_ORDER) {
      if (car.views && car.views[key] && car.views[key].src) {
        return key;
      }
    }
    return "front";
  }

  function getAvailableViews(car) {
    return VIEW_ORDER.filter((key) => car.views && car.views[key] && car.views[key].src);
  }

  function buildSlideElement(car, viewKey) {
    const viewData = (car.views && car.views[viewKey]) || null;
    const slide = document.createElement("div");
    slide.className = "pit-slide";

    if (viewData && viewData.src) {
      const img = document.createElement("img");
      img.className = "pit-slide-image";
      img.src = viewData.src;
      img.alt = viewData.alt || `${car.name} ${viewData.label || viewKey} view`;
      img.referrerPolicy = "no-referrer";
      wireImageFallback(
        img,
        slide,
        car.name,
        `${VIEW_LABELS[viewKey] || viewKey} photo unavailable`
      );
      slide.appendChild(img);
    } else {
      slide.appendChild(
        createFallbackElement(car.name, `${VIEW_LABELS[viewKey] || viewKey} photo unavailable`)
      );
    }

    const scrim = document.createElement("div");
    scrim.className = "pit-slide-scrim";
    scrim.setAttribute("aria-hidden", "true");

    const caption = document.createElement("div");
    caption.className = "pit-slide-caption";

    const nameEl = document.createElement("span");
    nameEl.className = "pit-slide-name";
    nameEl.textContent = car.name;

    const viewLabelEl = document.createElement("span");
    viewLabelEl.className = "pit-slide-view-label";
    viewLabelEl.textContent = viewData ? viewData.label : VIEW_LABELS[viewKey] || "View";

    caption.appendChild(nameEl);
    caption.appendChild(viewLabelEl);
    slide.appendChild(scrim);
    slide.appendChild(caption);

    return slide;
  }

  function renderStageSlide(car, viewKey, direction) {
    const newSlide = buildSlideElement(car, viewKey);
    const currentSlide = pitTrack.querySelector(".pit-slide:last-of-type");

    if (!currentSlide || direction === "none" || prefersReducedMotion()) {
      pitTrack.innerHTML = "";
      pitTrack.appendChild(newSlide);
      return;
    }

    // Clear any leftover exiting slides before starting new pit-lane transition
    const staleSlides = pitTrack.querySelectorAll(".pit-slide");
    staleSlides.forEach((node, idx) => {
      if (idx < staleSlides.length - 1) {
        node.remove();
      }
    });

    const exitClass = direction === "next" ? "exit-to-left" : "exit-to-right";
    const enterClass = direction === "next" ? "enter-from-right" : "enter-from-left";

    currentSlide.classList.add(exitClass);
    newSlide.classList.add(enterClass);
    pitTrack.appendChild(newSlide);

    const cleanup = () => {
      if (currentSlide.parentNode === pitTrack) {
        currentSlide.remove();
      }
      newSlide.classList.remove(enterClass);
    };

    newSlide.addEventListener("animationend", cleanup, { once: true });
    // Safety cleanup in case animationend does not fire
    window.setTimeout(cleanup, 480);
  }

  function renderAngleControls(car) {
    const available = getAvailableViews(car);
    const missing = VIEW_ORDER.filter((key) => !available.includes(key));

    angleSelector.innerHTML = "";
    available.forEach((viewKey) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "angle-btn";
      btn.textContent = VIEW_LABELS[viewKey] || viewKey;
      btn.setAttribute("aria-pressed", String(viewKey === activeViewKey));
      btn.addEventListener("click", () => {
        if (viewKey === activeViewKey) return;
        const currentOrderIdx = VIEW_ORDER.indexOf(activeViewKey);
        const nextOrderIdx = VIEW_ORDER.indexOf(viewKey);
        const dir = nextOrderIdx >= currentOrderIdx ? "next" : "prev";
        activeViewKey = viewKey;
        renderAngleControls(car);
        renderStageSlide(car, activeViewKey, dir);
        updatePhotoCredit(car, activeViewKey);
      });
      angleSelector.appendChild(btn);
    });

    if (missing.length > 0) {
      const missingNames = missing.map((k) => VIEW_LABELS[k]).join(" & ");
      angleAvailability.textContent = `${missingNames} views unavailable for this model`;
    } else {
      angleAvailability.textContent = "All camera angles available";
    }
  }

  function updatePhotoCredit(car, viewKey) {
    const viewData = car.views && car.views[viewKey];
    if (viewData && viewData.credit) {
      photoCreditEl.textContent = `Photo credit: ${viewData.credit} · File: ${viewData.src}`;
    } else {
      photoCreditEl.textContent = "Photo credit: Unavailable for this angle";
    }
  }

  function renderSpecPanel(car) {
    specPanel.innerHTML = `
      <div>
        <p class="spec-meta">
          <span>${car.manufacturer}</span>
          <span aria-hidden="true">&middot;</span>
          <span>${car.year}</span>
          <span aria-hidden="true">&middot;</span>
          <span>${car.powertrain}</span>
        </p>
        <h3 class="spec-car-name">${car.name}</h3>
        <p class="spec-nickname">
          Showcase nickname: <strong>${car.showcaseNickname}</strong>
        </p>
        <p class="spec-description">${car.description}</p>
      </div>

      <div class="spec-metrics">
        <div class="metric-block">
          <span class="metric-label">Top Speed</span>
          <span class="metric-value">${car.topSpeed.displayKmh}</span>
          <span class="metric-subvalue">${car.topSpeed.displayMph}</span>
          <span class="metric-basis">${car.topSpeed.basis}</span>
        </div>

        <div class="metric-block">
          <span class="metric-label">Approximate Price (EUR)</span>
          <span class="metric-value">${car.price.displayEur}</span>
          <span class="metric-basis">${car.price.basis}</span>
        </div>
      </div>

      <p class="spec-footer-note">
        Prices vary by market, import duties, registration taxes, and bespoke factory options.
      </p>
    `;
  }

  function updateCounter() {
    const num = String(activeIndex + 1).padStart(2, "0");
    const total = String(SUPERCAR_COLLECTION.length).padStart(2, "0");
    counterEl.textContent = `${num} / ${total}`;
  }

  function updateThumbnailsAndGarageSelection() {
    const thumbButtons = thumbnailStrip.querySelectorAll(".thumb-btn");
    thumbButtons.forEach((btn, idx) => {
      const selected = idx === activeIndex;
      btn.setAttribute("aria-selected", String(selected));
      btn.setAttribute("tabindex", selected ? "0" : "-1");
    });

    const garageCards = garageGrid.querySelectorAll(".garage-card");
    garageCards.forEach((card, idx) => {
      card.classList.toggle("is-active", idx === activeIndex);
    });
  }

  function selectCar(nextIndex, direction = "none") {
    const total = SUPERCAR_COLLECTION.length;
    const normalized = ((nextIndex % total) + total) % total;

    if (direction === "auto") {
      direction = normalized >= activeIndex ? "next" : "prev";
    }

    activeIndex = normalized;
    const car = SUPERCAR_COLLECTION[activeIndex];
    activeViewKey = getFirstAvailableView(car);

    updateCounter();
    renderAngleControls(car);
    renderStageSlide(car, activeViewKey, direction);
    updatePhotoCredit(car, activeViewKey);
    renderSpecPanel(car);
    updateThumbnailsAndGarageSelection();
  }

  function buildThumbnails() {
    thumbnailStrip.innerHTML = "";
    SUPERCAR_COLLECTION.forEach((car, index) => {
      const firstViewKey = getFirstAvailableView(car);
      const viewData = car.views[firstViewKey];

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "thumb-btn";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(index === activeIndex));
      btn.setAttribute("tabindex", index === activeIndex ? "0" : "-1");

      const media = document.createElement("div");
      media.className = "thumb-media";

      if (viewData && viewData.src) {
        const img = document.createElement("img");
        img.className = "thumb-img";
        img.src = viewData.src;
        img.alt = `${car.name} thumbnail`;
        img.loading = "lazy";
        img.referrerPolicy = "no-referrer";
        wireImageFallback(img, media, car.name, "Thumbnail unavailable");
        media.appendChild(img);
      } else {
        media.appendChild(createFallbackElement(car.name, "Thumbnail unavailable"));
      }

      const body = document.createElement("div");
      body.className = "thumb-body";
      body.innerHTML = `
        <span class="thumb-index">${String(index + 1).padStart(2, "0")}</span>
        <span class="thumb-name"></span>
      `;
      body.querySelector(".thumb-name").textContent = car.name;

      btn.appendChild(media);
      btn.appendChild(body);
      btn.addEventListener("click", () => {
        if (index === activeIndex) return;
        const dir = index > activeIndex ? "next" : "prev";
        selectCar(index, dir);
      });

      thumbnailStrip.appendChild(btn);
    });
  }

  function buildGarageGrid() {
    garageGrid.innerHTML = "";
    SUPERCAR_COLLECTION.forEach((car, index) => {
      const firstViewKey = getFirstAvailableView(car);
      const viewData = car.views[firstViewKey];

      const card = document.createElement("article");
      card.className = "garage-card";
      if (index === activeIndex) {
        card.classList.add("is-active");
      }

      const media = document.createElement("div");
      media.className = "card-media";

      if (viewData && viewData.src) {
        const img = document.createElement("img");
        img.className = "card-image";
        img.src = viewData.src;
        img.alt = viewData.alt || car.name;
        img.loading = "lazy";
        img.referrerPolicy = "no-referrer";
        wireImageFallback(img, media, car.name, "Photo unavailable");
        media.appendChild(img);
      } else {
        media.appendChild(createFallbackElement(car.name, "Photo unavailable"));
      }

      const body = document.createElement("div");
      body.className = "card-body";
      body.innerHTML = `
        <div>
          <p class="card-meta">
            <span>${car.manufacturer}</span>
            <span aria-hidden="true">&middot;</span>
            <span>${car.year}</span>
            <span aria-hidden="true">&middot;</span>
            <span>${car.powertrain}</span>
          </p>
          <h3 class="card-title">${car.name}</h3>
          <p class="card-nickname">Showcase nickname: ${car.showcaseNickname}</p>
        </div>

        <p class="card-description">${car.description}</p>

        <div class="card-specs">
          <div>
            <span class="card-spec-label">Top Speed</span>
            <span class="card-spec-value">${car.topSpeed.displayKmh}</span>
            <span class="card-spec-sub">${car.topSpeed.displayMph} &middot; ${car.topSpeed.basis}</span>
          </div>
          <div>
            <span class="card-spec-label">Approx. Price (EUR)</span>
            <span class="card-spec-value">${car.price.displayEur}</span>
            <span class="card-spec-sub">${car.price.basis}</span>
          </div>
        </div>

        <button type="button" class="card-action">Inspect in Pit-Lane Viewer</button>
      `;

      const inspectBtn = body.querySelector(".card-action");
      inspectBtn.addEventListener("click", () => {
        const dir = index === activeIndex ? "none" : index > activeIndex ? "next" : "prev";
        selectCar(index, dir);
        const viewerEl = document.getElementById("viewer");
        if (viewerEl) {
          viewerEl.scrollIntoView({
            behavior: prefersReducedMotion() ? "auto" : "smooth",
            block: "start"
          });
        }
        if (pitStage) {
          pitStage.focus({ preventScroll: true });
        }
      });

      card.appendChild(media);
      card.appendChild(body);
      garageGrid.appendChild(card);
    });
  }

  // Previous / Next button handlers
  prevBtn.addEventListener("click", () => {
    selectCar(activeIndex - 1, "prev");
  });

  nextBtn.addEventListener("click", () => {
    selectCar(activeIndex + 1, "next");
  });

  // Keyboard navigation across the viewer & page
  document.addEventListener("keydown", (event) => {
    const tag = event.target && event.target.tagName ? event.target.tagName.toLowerCase() : "";
    if (tag === "input" || tag === "textarea" || tag === "select") {
      return;
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      selectCar(activeIndex - 1, "prev");
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      selectCar(activeIndex + 1, "next");
    } else if (event.key === "Home" && document.activeElement === pitStage) {
      event.preventDefault();
      selectCar(0, "prev");
    } else if (event.key === "End" && document.activeElement === pitStage) {
      event.preventDefault();
      selectCar(SUPERCAR_COLLECTION.length - 1, "next");
    } else if (event.key >= "1" && event.key <= String(SUPERCAR_COLLECTION.length)) {
      const targetIndex = Number(event.key) - 1;
      if (targetIndex !== activeIndex) {
        selectCar(targetIndex, targetIndex > activeIndex ? "next" : "prev");
      }
    }
  });

  // Initial render
  buildThumbnails();
  buildGarageGrid();
  selectCar(0, "none");
})();
