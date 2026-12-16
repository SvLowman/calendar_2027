(() => {
  const calendarYear = 2027;
  const enforceMonthlyRelease = true; // Für lokale Tests auf false setzen.
  const page = document.querySelector("[data-parcours]");
  const container = page?.querySelector(".parcours-container");
  const data = parcoursDaten[page?.dataset.parcours];
  if (!container || !data) return;

  function element(tag, text = "", className = "") {
    const node = document.createElement(tag);
    node.textContent = text;
    node.className = className;
    return node;
  }

  const month = Number(page.dataset.parcours);
  if (enforceMonthlyRelease && month > 0) {
    const berlinDate = new Intl.DateTimeFormat("de-DE", {
      timeZone: "Europe/Berlin",
      year: "numeric",
      month: "numeric",
    }).formatToParts(new Date());
    const yearNow = Number(berlinDate.find(({ type }) => type === "year").value);
    const monthNow = Number(berlinDate.find(({ type }) => type === "month").value);
    if (yearNow * 12 + monthNow < calendarYear * 12 + month) {
      const releaseDate = new Intl.DateTimeFormat("de-DE", {
        timeZone: "UTC",
        day: "numeric",
        month: "long",
        year: "numeric",
      }).format(new Date(Date.UTC(calendarYear, month - 1, 1)));
      const notice = element("section", "", "quiz-container");
      notice.append(
        element("h2", "Dieser Parcours öffnet bald"),
        element("p", `Ab dem ${releaseDate} um 00:00 Uhr deutscher Zeit kannst du hier eine weitere Stadt entdecken.`),
      );
      container.append(notice);
      return;
    }
  }

  function image(src, alt) {
    const node = element("img");
    node.src = src;
    node.alt = alt;
    return node;
  }

  function shuffle(items) {
    for (let index = items.length - 1; index > 0; index--) {
      const other = Math.floor(Math.random() * (index + 1));
      [items[index], items[other]] = [items[other], items[index]];
    }
    return items;
  }

  function station(number, instruction, content) {
    const section = element("section", "", "quiz-container");
    const instructions = element("div", "", "instruction-container");
    const text = element("div", "", "instruction");
    text.append(element("span", number, "instruction-number"), document.createTextNode(` ${instruction}`));
    instructions.append(text);
    section.append(instructions, content);
    return section;
  }

  function accordionItem(label, id, ...content) {
    const item = element("div", "", "accordion-container");
    const button = element("button", "", "accordion-button");
    const panel = element("div", "", "accordion-panel");
    panel.id = id;
    panel.inert = true;
    button.append(element("span", label));
    button.setAttribute("aria-controls", panel.id);
    button.setAttribute("aria-expanded", "false");
    panel.append(...content);
    item.append(button, panel);
    return item;
  }

  function renderAccordion(entry, geography) {
    const wrapper = element("div", "", "accordion-wrapper");
    const photo = image(entry["panel-image"], entry["panel-image-alt"]);
    photo.className = "accordion-image";
    wrapper.append(accordionItem("Wir befinden uns hier in...", "accordion-city",
      photo, element("div", entry["panel-info"], "accordion-info")));
    if (geography) {
      wrapper.append(accordionItem("Diese Stadt liegt...", "accordion-geography", renderGeography(geography)));
    }
    return station("1️⃣", "Tippe auf die blauen Balken, um mehr Informationen zu bekommen!", wrapper);
  }

  function renderGeography({ fields }) {
    const form = element("form", "", "city-task geography-task");
    const feedbackArea = element("div", "", "single-choice-feedback-container");
    const feedbackBox = element("div", "", "single-choice-feedback");
    const feedback = element("div");
    const submit = element("button", "Überprüfen", "single-choice-submit-button");
    const retry = element("button", "Noch einmal!", "refresh-single-choice-button");
    feedbackArea.setAttribute("role", "status");
    feedbackBox.append(feedback);
    feedbackArea.append(feedbackBox);
    retry.type = "button";
    retry.hidden = true;
    const selections = fields.map(({ name, options, answer }, index) => {
      const field = element("div", "", "city-field");
      const select = element("select");
      const result = element("span", "", "city-field-result");
      result.id = `city-field-result-${index}`;
      select.setAttribute("aria-label", name);
      select.setAttribute("aria-describedby", result.id);
      const placeholder = element("option", `${name} auswählen`);
      placeholder.value = "";
      placeholder.disabled = true;
      placeholder.hidden = true;
      placeholder.defaultSelected = true;
      select.append(placeholder, ...options.map((option) => element("option", option)));
      field.append(select, result);
      form.append(field);
      return { select, answer, result };
    });

    form.append(feedbackArea, submit, retry);
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (submit.hidden) return;
      const results = selections.map(({ select, answer, result }) => {
        const correct = select.value === answer;
        select.dataset.result = correct ? "correct" : "incorrect";
        select.setAttribute("aria-invalid", String(!correct));
        result.textContent = select.value === "" ? "Wähle eine Antwort aus!" : "";
        select.disabled = true;
        return correct;
      });
      const correct = results.every(Boolean);
      feedback.textContent = correct ? "Das ist richtig!" : "Das war noch nicht ganz richtig!";
      feedbackBox.style.backgroundColor = correct ? "var(--green)" : "var(--red)";
      submit.hidden = true;
      retry.hidden = false;
      retry.focus({ preventScroll: true });
    });
    retry.addEventListener("click", () => {
      form.reset();
      for (const { select, result } of selections) {
        delete select.dataset.result;
        select.removeAttribute("aria-invalid");
        select.disabled = false;
        result.textContent = "";
      }
      feedback.textContent = "";
      retry.hidden = true;
      submit.hidden = false;
      selections[0]?.select.focus();
    });
    return form;
  }

  function renderPopulation({ city, inhabitants, feedback: detail }) {
    const minimum = 400000;
    const maximum = 4000000;
    const tolerance = 0.05;
    const comparisons = [
      { city: "Siegburg", inhabitants: 40000, style: "small" },
      { city: "Los Angeles", inhabitants: maximum, style: "large" },
    ];
    const format = new Intl.NumberFormat("de-DE");
    const form = element("form", "", "city-task population-task");
    const scene = element("div", "", "population-scene");
    const legend = element("ul", "", "population-legend");
    const circle = element("div", "", "population-circle population-circle-estimate");
    const label = element("label", `Wie viele Einwohner hat ${city}?`);
    const slider = element("input", "", "population-slider");
    const scale = element("div", "", "population-scale");
    const estimate = element("p", "", "population-estimate");
    const feedbackArea = element("div", "", "single-choice-feedback-container");
    const feedbackBox = element("div", "", "single-choice-feedback");
    const feedback = element("div");
    const answer = element("div", "", "single-choice-answer");
    const submit = element("button", "Überprüfen", "single-choice-submit-button");
    const retry = element("button", "Noch einmal!", "refresh-single-choice-button");
    let correct;

    function resize(disc, population) {
      // Die Fläche ist proportional zur Einwohnerzahl.
      disc.style.width = `${52 * Math.sqrt(population / maximum)}%`;
    }

    scene.setAttribute("aria-hidden", "true");
    for (const comparison of comparisons) {
      const disc = element("div", "", `population-circle population-circle-${comparison.style}`);
      resize(disc, comparison.inhabitants);
      scene.append(disc);
      legend.append(element("li", `${comparison.city}: ca. ${format.format(comparison.inhabitants)} Einwohner`));
    }
    scene.append(circle);
    slider.type = "range";
    slider.id = "population-slider";
    slider.min = "0";
    slider.max = "1000";
    slider.value = "0";
    label.htmlFor = slider.id;
    scale.append(element("span", format.format(minimum)), element("span", format.format(maximum)));
    feedbackArea.setAttribute("role", "status");
    feedbackBox.append(feedback);
    feedbackArea.append(feedbackBox, answer);
    retry.type = "button";
    retry.hidden = true;

    function updateEstimate() {
      const position = Number(slider.value) / Number(slider.max);
      slider.style.setProperty("--slider-progress", `${position * 100}%`);
      // Eine Mischung aus linearer und logarithmischer Skala.
      const linear = minimum + (maximum - minimum) * position;
      const logarithmic = minimum * (maximum / minimum) ** position;
      const value = Math.round((linear * 0.25 + logarithmic * 0.75) / 1000) * 1000;
      correct = Math.abs(value - inhabitants) <= inhabitants * tolerance;
      const number = `ca. ${format.format(value)} Einwohner`;
      const description = correct ? `${number} · Im Zielbereich` : number;
      slider.setAttribute("aria-valuetext", description);
      estimate.textContent = description;
      circle.classList.toggle("population-circle-correct", correct);
      resize(circle, value);
    }

    slider.addEventListener("input", updateEstimate);
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (submit.hidden) return;
      feedback.textContent = correct ? "Das ist richtig!" : "Das war noch nicht richtig!";
      feedbackBox.style.backgroundColor = correct ? "var(--green)" : "var(--red)";
      answer.textContent = `${city} hat etwa ${format.format(inhabitants)} Einwohner.`;
      if (detail) answer.textContent += ` ${detail}`;
      slider.disabled = true;
      submit.hidden = true;
      retry.hidden = false;
      retry.focus({ preventScroll: true });
    });
    retry.addEventListener("click", () => {
      slider.value = slider.min;
      slider.disabled = false;
      feedback.textContent = "";
      answer.textContent = "";
      retry.hidden = true;
      submit.hidden = false;
      updateEstimate();
      slider.focus({ preventScroll: true });
    });
    form.append(label, scene, legend, slider, scale, estimate, feedbackArea, submit, retry);
    updateEstimate();
    return station("2️⃣", "Schätze die Größe der Stadt mit dem Schieberegler!", form);
  }

  function renderMemory(pairs, city) {
    const game = element("div", "", "memory-game-container");
    const board = element("div", "", "memory-cards-container");
    const feedbackArea = element("div", "", "memory-feedback-container");
    const feedback = element("div", "", "memory-feedback-pair");
    feedback.setAttribute("role", "status");
    const dialog = element("dialog", "", "memory-feedback-dialog");
    const dialogPhoto = element("img", "", "memory-dialog-image");
    const dialogResult = element("div", "", "single-choice-feedback memory-dialog-result");
    dialogResult.append(element("div", "Das ist richtig!"));
    const pairFeedback = element("p");
    const next = element("button", "Weiter", "memory-feedback-continue");
    pairFeedback.id = "memory-pair-description";
    dialog.setAttribute("aria-label", "Richtiges Paar");
    dialog.setAttribute("aria-describedby", pairFeedback.id);
    next.autofocus = true;
    dialog.append(dialogPhoto, dialogResult, pairFeedback, next);
    const final = element("div", "", "memory-feedback-final");
    final.setAttribute("role", "status");
    const restart = element("button", "Noch einmal!", "refresh-memory-button");
    const colors = ["var(--accent-1)", "var(--accent-2)", "var(--accent-3)"];
    let selected = [];
    let matches = 0;
    let waiting = false;
    let feedbackTimer;

    function showCard(card, visible) {
      card.button.classList.toggle("flipped", visible);
      card.face.setAttribute("aria-hidden", String(!visible));
      card.button.setAttribute("aria-disabled", String(visible));
      card.button.setAttribute("aria-label", visible ? card.label + ": " + card.contentLabel : card.label);
    }

    function flipCard(card) {
      if (waiting || card.button.classList.contains("flipped")) return;
      showCard(card, true);
      selected.push(card);
      if (selected.length < 2) return;

      waiting = true;
      const [first, second] = selected;
      if (first.pair === second.pair) {
        matches++;
        dialogPhoto.src = first.pair.image;
        dialogPhoto.alt = first.pair.imageAlt;
        pairFeedback.textContent = first.pair.feedback;
        feedbackTimer = setTimeout(() => dialog.showModal(), 2000);
        return;
      }

      feedback.textContent = "Diese Karten gehören nicht zusammen.";
      feedbackTimer = setTimeout(() => {
        selected.forEach((card) => showCard(card, false));
        continueGame();
      }, 2000);
    }

    function continueGame() {
      selected = [];
      waiting = false;
      feedback.textContent = "";
    }

    function startGame() {
      clearTimeout(feedbackTimer);
      continueGame();
      matches = 0;
      final.textContent = "";
      restart.hidden = true;
      const cards = shuffle(pairs.flatMap((pair, index) => [
        { pair, color: colors[index % colors.length], isImage: false },
        { pair, color: colors[index % colors.length], isImage: true },
      ]));
      board.replaceChildren(...cards.map(({ pair, color, isImage }, index) => {
        const button = element("button", "", "memory-card");
        const cover = element("span", "", "memory-card-back");
        const face = element("span", "", `memory-card-front ${isImage ? "is-image" : "is-text"}`);
        face.style.border = `0.5rem solid ${color}`;
        if (isImage) {
          const photo = image(pair.image, pair.imageAlt);
          photo.className = "memory-card-image";
          face.append(photo);
        } else {
          face.textContent = pair.text;
        }
        const card = {
          pair, button, face,
          label: `Karte ${index + 1}`,
          contentLabel: isImage ? pair.imageAlt : pair.text,
        };
        showCard(card, false);
        button.append(face, cover);
        button.addEventListener("click", () => flipCard(card));
        return button;
      }));
      if (city) {
        const titleContainer = element("div", "", "memory-title-container");
        titleContainer.append(element("h2", `Gebäude und Orte in ${city}`, "memory-title"));
        board.prepend(titleContainer);
      }
    }

    dialog.addEventListener("cancel", (event) => event.preventDefault());
    next.addEventListener("click", () => {
      dialog.close();
      continueGame();
      if (matches === pairs.length) {
        final.textContent = "Du hast alle Kartenpaare gefunden!";
        restart.hidden = false;
        restart.focus();
      } else {
        board.querySelector(".memory-card:not(.flipped)").focus({ preventScroll: true });
      }
    });
    restart.addEventListener("click", () => {
      startGame();
      board.querySelector(".memory-card").focus({ preventScroll: true });
    });
    feedbackArea.append(feedback, final, restart);
    game.append(board, feedbackArea, dialog);
    startGame();
    return station("3️⃣", "Decke die Kartenpaare auf, die zueinander gehören!", game);
  }

  function renderQuestion(entry) {
    const card = element("div", "", "single-choice-container");
    const question = element("div", "", "single-choice-question");
    question.append(element("div", entry.question));
    const optionsContainer = element("div", "", "single-choice-options-container");
    const form = element("form");
    form.setAttribute("aria-label", entry.question);
    const submit = element("button", "Überprüfen", "single-choice-submit-button");
    const retry = element("button", "Noch einmal!", "refresh-single-choice-button");
    const feedbackArea = element("div", "", "single-choice-feedback-container");
    const feedbackBox = element("div", "", "single-choice-feedback");
    const feedback = element("div");
    const answer = element("div", "", "single-choice-answer");
    feedbackArea.setAttribute("role", "status");
    retry.type = "button";
    retry.hidden = true;
    submit.disabled = true;

    const options = shuffle(entry.options.map((text, index) => ({ text, index })));
    for (const { text, index } of options) {
      const row = element("div", "", "single-choice-option");
      const label = element("label", "", "single-choice-option-label");
      const input = element("input");
      input.type = "radio";
      input.name = "antwort";
      input.value = String(index);
      input.required = true;
      label.append(input, document.createTextNode(` ${text}`));
      row.append(label);
      form.append(row);
    }

    form.addEventListener("change", () => { submit.disabled = false; });
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const selected = form.querySelector("input:checked");
      if (!selected) return;
      const correct = selected.value === "0";
      feedback.textContent = correct ? "Das ist richtig!" : "Das ist leider falsch.";
      feedbackBox.style.backgroundColor = correct ? "var(--green)" : "var(--red)";
      answer.textContent = entry.feedback;
      optionsContainer.hidden = true;
      retry.hidden = false;
      retry.focus();
    });

    retry.addEventListener("click", () => {
      form.reset();
      optionsContainer.hidden = false;
      submit.disabled = true;
      retry.hidden = true;
      feedback.textContent = "";
      answer.textContent = "";
      form.querySelector("input").focus();
    });
    form.append(submit);
    optionsContainer.append(form);
    feedbackBox.append(feedback);
    feedbackArea.append(feedbackBox, answer);
    card.append(question, optionsContainer, feedbackArea, retry);
    return card;
  }

  const questions = element("div");
  questions.append(...data.quiz.map(renderQuestion));
  const quiz = station("4️⃣", "Tippe auf die richtige Antwort und überprüfe deine Auswahl!", questions);
  container.append(renderAccordion(data.accordion, data.geography));
  if (data.population) container.append(renderPopulation(data.population));
  container.append(renderMemory(data.memory, data.population?.city), quiz);
})();
