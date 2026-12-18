(() => {
  const GROUPS = window.INGREDIENT_GROUPS;
  const API = "https://image.pollinations.ai/prompt/";
  const SIZE = 768;
  const TIMEOUT_MS = 90000;

  const groupsEl = document.getElementById("groups");
  const form = document.getElementById("builder");
  const generateBtn = document.getElementById("generate");
  const randomBtn = document.getElementById("random");
  const retryBtn = document.getElementById("retry");
  const stage = document.getElementById("stage");
  const img = document.getElementById("burger-img");
  const summaryEl = document.getElementById("summary");

  let requestId = 0;

  // ---------- Побудова форми ----------

  function renderGroups() {
    GROUPS.forEach((group) => {
      const fieldset = document.createElement("fieldset");
      fieldset.className = "group";

      const legend = document.createElement("legend");
      legend.textContent = group.title;
      if (group.type === "multi") {
        const hint = document.createElement("span");
        hint.className = "hint";
        hint.textContent = " — за бажанням";
        legend.appendChild(hint);
      }
      fieldset.appendChild(legend);

      const chips = document.createElement("div");
      chips.className = "chips";

      group.items.forEach((item, index) => {
        const label = document.createElement("label");
        label.className = "chip";

        const input = document.createElement("input");
        input.type = group.type === "single" ? "radio" : "checkbox";
        input.name = group.id;
        input.value = item.id;
        if (group.required && index === 0) input.checked = true;

        const text = document.createElement("span");
        text.textContent = item.name;

        label.append(input, text);
        chips.appendChild(label);
      });

      fieldset.appendChild(chips);
      groupsEl.appendChild(fieldset);
    });
  }

  // ---------- Вибір користувача ----------

  function getSelection() {
    const selection = {};
    GROUPS.forEach((group) => {
      const checked = form.querySelectorAll(`input[name="${group.id}"]:checked`);
      selection[group.id] = Array.from(checked).map((input) =>
        group.items.find((item) => item.id === input.value)
      );
    });
    return selection;
  }

  function updateSummary() {
    const selection = getSelection();
    const names = GROUPS.flatMap((group) => selection[group.id].map((item) => item.name));
    summaryEl.textContent = names.join(", ");
  }

  function buildPrompt(selection) {
    const list = (id) => selection[id].map((item) => item.en);
    const [bun] = list("bun");
    const [patty] = list("patty");
    const fillings = [
      ...list("cheese"),
      ...list("extras"),
      ...list("veggies"),
      ...list("sauces")
    ];

    return [
      "Professional food photography of a tall gourmet burger, side view,",
      `${bun}, ${patty}`,
      fillings.length ? `, layered with ${fillings.join(", ")}` : "",
      ". Only these ingredients, no fries, no extra toppings.",
      " Dark wooden board, dark background, warm studio lighting,",
      " shallow depth of field, highly detailed, appetizing."
    ].join("");
  }

  // ---------- Генерація ----------

  function setState(state) {
    stage.dataset.state = state;
    const busy = state === "loading";
    generateBtn.disabled = busy;
    randomBtn.disabled = busy;
  }

  function generate() {
    const selection = getSelection();
    const prompt = buildPrompt(selection);
    const seed = Math.floor(Math.random() * 1e9);
    const url =
      API + encodeURIComponent(prompt) +
      `?width=${SIZE}&height=${SIZE}&seed=${seed}&nologo=true&model=flux`;

    const id = ++requestId;
    setState("loading");

    const loader = new Image();
    const timer = setTimeout(() => {
      if (id !== requestId) return;
      loader.src = "";
      setState("error");
    }, TIMEOUT_MS);

    loader.onload = () => {
      clearTimeout(timer);
      if (id !== requestId) return;
      img.src = url;
      img.alt = "Згенероване зображення бургера: " + summaryEl.textContent;
      setState("ready");
    };

    loader.onerror = () => {
      clearTimeout(timer);
      if (id !== requestId) return;
      setState("error");
    };

    loader.src = url;
  }

  function randomize() {
    GROUPS.forEach((group) => {
      const inputs = Array.from(form.querySelectorAll(`input[name="${group.id}"]`));

      if (group.type === "single") {
        const pick = inputs[Math.floor(Math.random() * inputs.length)];
        pick.checked = true;
        return;
      }

      inputs.forEach((input) => { input.checked = Math.random() < 0.3; });
    });

    updateSummary();
    generate();
  }

  // ---------- Події ----------

  form.addEventListener("change", updateSummary);

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    generate();
  });

  randomBtn.addEventListener("click", randomize);
  retryBtn.addEventListener("click", generate);

  renderGroups();
  updateSummary();
})();
