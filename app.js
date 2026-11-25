const modelBase =
  "https://raw.githubusercontent.com/Nissmo89/Supercar-Vault-3D/main/models/";

const cars = [
  {
    brand: "Ferrari",
    name: "F50",
    description: "An open-top Ferrari with a naturally aspirated V12 and a design shaped by Formula One.",
    accent: "#ff7777",
    file: "1995_ferrari_f50.glb"
  },
  {
    brand: "Porsche",
    name: "911 GT3 RS",
    description: "A track-focused 911 with a large rear wing, prominent air vents, and a flat-six engine.",
    accent: "#b8d7ff",
    file: "2023_porsche_911_gt3_rs_2.7_carrera_tribute_992.glb"
  },
  {
    brand: "McLaren",
    name: "P1 GTR",
    description: "A track-only version of the P1, with hybrid power and a fixed rear wing.",
    accent: "#ffcb79",
    file: "free_mclaren_p1_gtr.glb"
  },
  {
    brand: "Pagani",
    name: "Imola",
    description: "A carbon-fibre hypercar with pronounced air intakes and a twin-turbo V12.",
    accent: "#d8b4ff",
    file: "2021_pagani_imola.glb"
  },
  {
    brand: "Koenigsegg",
    name: "One:1",
    description: "A Swedish hypercar named for its target ratio of one metric horsepower per kilogram.",
    accent: "#bfe889",
    file: "2014_koenigsegg_one-1.glb"
  }
];

const viewer = document.querySelector("#viewer");
const status = document.querySelector("#status");
const list = document.querySelector("#car-list");
const previous = document.querySelector("#previous");
const next = document.querySelector("#next");
const angleButtons = [...document.querySelectorAll("[data-orbit]")];
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

let current = 0;
let switching = false;

const carButtons = cars.map((car, index) => {
  const button = document.createElement("button");
  const brand = document.createElement("span");
  const name = document.createElement("strong");

  button.type = "button";
  brand.textContent = car.brand;
  name.textContent = car.name;
  button.append(brand, name);
  button.addEventListener("click", () => selectCar(index));
  list.append(button);
  return button;
});

function updateDetails(index) {
  const car = cars[index];
  document.querySelector("#brand").textContent = car.brand;
  document.querySelector("#car-name").textContent = car.name;
  document.querySelector("#description").textContent = car.description;
  document.documentElement.style.setProperty("--accent", car.accent);
  viewer.alt = `Interactive 3D model of the ${car.brand} ${car.name}`;

  carButtons.forEach((button, position) => {
    button.setAttribute("aria-pressed", String(position === index));
  });
}

function setBusy(busy) {
  switching = busy;
  [previous, next, ...carButtons, ...angleButtons].forEach(button => {
    button.disabled = busy;
  });
}

function moveCar(from, to, duration) {
  return viewer.animate(
    [
      { transform: `translateX(${from}%)` },
      { transform: `translateX(${to}%)` }
    ],
    {
      duration: reducedMotion.matches ? 0 : duration,
      easing: "cubic-bezier(.4, 0, .2, 1)"
    }
  ).finished;
}

function loadModel(car) {
  return new Promise((resolve, reject) => {
    const listeners = new AbortController();
    const options = { once: true, signal: listeners.signal };

    function finish(success) {
      clearTimeout(timer);
      listeners.abort();
      if (success) resolve();
      else reject(new Error("Model could not load"));
    }

    const timer = setTimeout(() => finish(false), 45000);
    viewer.addEventListener("load", () => finish(true), options);
    viewer.addEventListener("error", () => finish(false), options);
    viewer.src = modelBase + car.file;
  });
}

async function selectCar(index, first = false) {
  if (switching || (!first && index === current && viewer.loaded)) return;

  setBusy(true);
  try {
    if (!first && viewer.loaded) await moveCar(0, 110, 430);

    viewer.style.visibility = "hidden";
    current = index;
    updateDetails(index);
    status.textContent = "Loading 3D model…";
    viewer.cameraOrbit = angleButtons[0].dataset.orbit;

    await loadModel(cars[index]);

    viewer.jumpCameraToGoal();
    viewer.style.visibility = "visible";
    status.textContent = "";
    if (!first) await moveCar(-110, 0, 570);
  } catch {
    status.textContent = "The model could not load. Check your connection or select the car to retry.";
  } finally {
    setBusy(false);
  }
}

previous.addEventListener("click", () => {
  selectCar((current - 1 + cars.length) % cars.length);
});

next.addEventListener("click", () => {
  selectCar((current + 1) % cars.length);
});

angleButtons.forEach(button => {
  button.addEventListener("click", () => {
    viewer.cameraOrbit = button.dataset.orbit;
  });
});

updateDetails(0);
setBusy(true);

const startupTimeout = setTimeout(() => {
  status.textContent = "The 3D viewer could not start. Check your internet connection and reload.";
}, 15000);

customElements.whenDefined("model-viewer").then(() => {
  clearTimeout(startupTimeout);
  setBusy(false);
  selectCar(0, true);
});