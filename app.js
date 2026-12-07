"use strict";

(function () {
  const HISTORIAS = window.HISTORIAS || {};
  const MODO_DOCENTE = window.MODO_DOCENTE || {
    generalObjective: "",
    screens: {},
    frameworks: []
  };

  const MANDATE_ALERTS = [
    {
      tag: "Mandato activado · Intento 1 de 3",
      text: "«Una niña buena no se aparta del camino. Volvé a la línea marcada.»",
      caption: "El mandato te frena justo al borde del sendero.",
      buttonSub: "Intentar desviarse otra vez"
    },
    {
      tag: "Alerta de vigilancia · Intento 2 de 3",
      text: "«¿Qué van a decir si te ven sola entre los árboles? Si te salís de lugar, después no te quejes.»",
      caption: "La mirada ajena funciona como una cerca invisible.",
      buttonSub: "Insistir una vez más"
    }
  ];

  const GRIMM_MESSAGES = {
    obeyed:
      "Elegiste el sendero marcado. En el cuento clásico de los hermanos Grimm, la obediencia evita el castigo: cumplir el mandato sin preguntar funciona como garantía de seguridad y disciplina.",
    deviated:
      "Insististe hasta forzar el límite del mandato. En el cuento clásico de los hermanos Grimm, la obediencia evita el castigo: apartarse del camino trae consecuencias ejemplares para advertir sobre el peligro. Ahora podés pasar al Selector de Rutas para reescribir la historia."
  };

  const LOCK_ICON_SVG =
    '<svg viewBox="0 0 20 20" fill="none" aria-hidden="true">' +
    '<rect x="4.5" y="9" width="11" height="8" rx="2" stroke="currentColor" stroke-width="1.8"/>' +
    '<path d="M7 9V6.5C7 4.84 8.34 3.5 10 3.5C11.66 3.5 13 4.84 13 6.5V9" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>' +
    "</svg>";

  function createInitialRouteResponses() {
    const map = {};
    Object.keys(HISTORIAS).forEach(function (routeId) {
      map[routeId] = HISTORIAS[routeId].scenes.map(function () {
        return {
          choiceId: null,
          note: ""
        };
      });
    });
    return map;
  }

  function createInitialRouteDrafts() {
    const map = {};
    Object.keys(HISTORIAS).forEach(function (routeId) {
      const route = HISTORIAS[routeId];
      map[routeId] = {
        title: route.defaultDraftTitle || route.title,
        body: "",
        needsReassemble: true
      };
    });
    return map;
  }

  const state = {
    currentScreen: "cover",
    deviateAttempts: 0,
    prologueResolved: false,
    activeRouteId: null,
    activeSceneIndex: 0,
    routeResponses: createInitialRouteResponses(),
    routeDrafts: createInitialRouteDrafts(),
    teacherModalOpen: false
  };

  const elements = {
    screens: {
      cover: document.getElementById("screen-cover"),
      prologue: document.getElementById("screen-prologue"),
      routes: document.getElementById("screen-routes"),
      story: document.getElementById("screen-story"),
      summary: document.getElementById("screen-summary")
    },
    chapterIndicator: document.getElementById("chapter-indicator"),
    btnHome: document.getElementById("btn-home"),
    btnTeacherMode: document.getElementById("btn-teacher-mode"),
    btnStart: document.getElementById("btn-start"),
    btnObey: document.getElementById("btn-obey"),
    btnDeviate: document.getElementById("btn-deviate"),
    deviateSub: document.getElementById("deviate-sub"),
    btnToRoutes: document.getElementById("btn-to-routes"),
    btnResetPrologue: document.getElementById("btn-reset-prologue"),
    btnBackPrologue: document.getElementById("btn-back-prologue"),
    prologueSvg: document.getElementById("prologue-svg"),
    sceneCaption: document.getElementById("scene-caption"),
    mandateAlert: document.getElementById("mandate-alert"),
    mandateAlertTag: document.getElementById("mandate-alert-tag"),
    mandateAlertText: document.getElementById("mandate-alert-text"),
    grimmReflection: document.getElementById("grimm-reflection"),
    grimmReflectionText: document.getElementById("grimm-reflection-text"),
    routeCards: document.querySelectorAll(".route-card"),
    routeStatusBadges: document.querySelectorAll("[data-route-status]"),
    storyRouteLabel: document.getElementById("story-route-label"),
    storyProgressText: document.getElementById("story-progress-text"),
    storyProgressBar: document.getElementById("story-progressbar"),
    storyProgressFill: document.getElementById("story-progress-fill"),
    storySvgFrame: document.getElementById("story-svg-frame"),
    storySceneCaption: document.getElementById("story-scene-caption"),
    storySceneKicker: document.getElementById("story-scene-kicker"),
    storySceneTitle: document.getElementById("story-scene-title"),
    storyFragment: document.getElementById("story-fragment"),
    storyChoices: document.getElementById("story-choices"),
    storyPromptLabel: document.getElementById("story-prompt-label"),
    storyNote: document.getElementById("story-note"),
    storyCharCount: document.getElementById("story-char-count"),
    btnStoryBack: document.getElementById("btn-story-back"),
    btnStoryBackLabel: document.getElementById("btn-story-back-label"),
    btnStoryNext: document.getElementById("btn-story-next"),
    btnStoryNextLabel: document.getElementById("btn-story-next-label"),
    storyNextHint: document.getElementById("story-next-hint"),
    summaryRouteEyebrow: document.getElementById("summary-route-eyebrow"),
    summaryTitle: document.getElementById("summary-title"),
    draftTitleInput: document.getElementById("draft-title-input"),
    draftBodyTextarea: document.getElementById("draft-body-textarea"),
    draftWordCount: document.getElementById("draft-word-count"),
    btnReassembleDraft: document.getElementById("btn-reassemble-draft"),
    summaryCopyFeedback: document.getElementById("summary-copy-feedback"),
    btnSummaryBack: document.getElementById("btn-summary-back"),
    btnSummaryRoutes: document.getElementById("btn-summary-routes"),
    btnCopyDraft: document.getElementById("btn-copy-draft"),
    btnDownloadDraft: document.getElementById("btn-download-draft"),
    debateQuestionsList: document.getElementById("debate-questions-list"),
    teacherModal: document.getElementById("teacher-modal"),
    teacherBackdrop: document.getElementById("teacher-backdrop"),
    btnCloseTeacher: document.getElementById("btn-close-teacher"),
    btnCloseTeacherFooter: document.getElementById("btn-close-teacher-footer"),
    teacherCurrentLabel: document.getElementById("teacher-current-label"),
    teacherCurrentFocus: document.getElementById("teacher-current-focus"),
    teacherGeneralObjective: document.getElementById("teacher-general-objective"),
    teacherFrameworks: document.getElementById("teacher-frameworks")
  };

  function getChapterLabel(screenKey) {
    if (screenKey === "cover") return "Portada";
    if (screenKey === "prologue") return "Prólogo";
    if (screenKey === "routes") return "Selector de Rutas";
    if (screenKey === "story" && state.activeRouteId) {
      const route = HISTORIAS[state.activeRouteId];
      return route.code + " · Escena " + (state.activeSceneIndex + 1) + "/3";
    }
    if (screenKey === "summary" && state.activeRouteId) {
      return HISTORIAS[state.activeRouteId].code + " · Borrador";
    }
    return "Recorrido";
  }

  function showScreen(screenKey) {
    state.currentScreen = screenKey;

    Object.keys(elements.screens).forEach(function (key) {
      const section = elements.screens[key];
      const isTarget = key === screenKey;
      section.hidden = !isTarget;
      section.classList.toggle("screen--active", isTarget);
    });

    elements.chapterIndicator.textContent = getChapterLabel(screenKey);
    elements.btnHome.hidden = screenKey === "cover";

    if (screenKey === "routes") {
      updateRouteStatuses();
    }

    if (state.teacherModalOpen) {
      updateTeacherContext();
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* =========================================================
     PRÓLOGO: EL CAMINO DEL MANDATO
     ========================================================= */

  function clearSvgStates() {
    elements.prologueSvg.classList.remove(
      "state-blocked",
      "state-obeyed",
      "state-deviated"
    );
  }

  function triggerAlertShake() {
    elements.mandateAlert.classList.remove("is-shaking");
    void elements.mandateAlert.offsetWidth;
    elements.mandateAlert.classList.add("is-shaking");
  }

  function resolvePrologue(mode) {
    state.prologueResolved = true;

    elements.mandateAlert.hidden = true;
    elements.btnObey.disabled = true;
    elements.btnDeviate.disabled = true;

    clearSvgStates();
    if (mode === "obeyed") {
      elements.prologueSvg.classList.add("state-obeyed");
      elements.sceneCaption.textContent =
        "Elegiste seguir la línea recta sin salir del límite.";
      elements.grimmReflectionText.textContent = GRIMM_MESSAGES.obeyed;
    } else {
      elements.prologueSvg.classList.add("state-deviated");
      elements.sceneCaption.textContent =
        "Cruzaste el borde: el bosque deja de tener un único sentido.";
      elements.grimmReflectionText.textContent = GRIMM_MESSAGES.deviated;
    }

    elements.grimmReflection.hidden = false;
    elements.btnToRoutes.disabled = false;
    elements.btnResetPrologue.hidden = false;
  }

  function resetPrologue() {
    state.deviateAttempts = 0;
    state.prologueResolved = false;

    clearSvgStates();
    elements.sceneCaption.textContent =
      "Sendero trazado: recto, visible y bajo control.";
    elements.deviateSub.textContent = "Salirse del recorrido impuesto";

    elements.mandateAlert.hidden = true;
    elements.mandateAlert.classList.remove("is-shaking");
    elements.grimmReflection.hidden = true;
    elements.grimmReflectionText.textContent = "";

    elements.btnObey.disabled = false;
    elements.btnDeviate.disabled = false;
    elements.btnToRoutes.disabled = true;
    elements.btnResetPrologue.hidden = true;
  }

  function handleObey() {
    if (state.prologueResolved) {
      return;
    }
    resolvePrologue("obeyed");
  }

  function handleDeviate() {
    if (state.prologueResolved) {
      return;
    }

    state.deviateAttempts += 1;

    if (state.deviateAttempts <= MANDATE_ALERTS.length) {
      const alertData = MANDATE_ALERTS[state.deviateAttempts - 1];
      elements.mandateAlertTag.textContent = alertData.tag;
      elements.mandateAlertText.textContent = alertData.text;
      elements.mandateAlert.hidden = false;
      triggerAlertShake();

      clearSvgStates();
      elements.prologueSvg.classList.add("state-blocked");
      elements.sceneCaption.textContent = alertData.caption;
      elements.deviateSub.textContent = alertData.buttonSub;
      return;
    }

    resolvePrologue("deviated");
  }

  /* =========================================================
     RUTAS A, B y C (3 ESCENAS CADA UNA + PERSISTENCIA)
     ========================================================= */

  function updateRouteStatuses() {
    elements.routeStatusBadges.forEach(function (badge) {
      const routeId = badge.getAttribute("data-route-status");
      const responses = state.routeResponses[routeId] || [];
      const answeredCount = responses.filter(function (entry) {
        return Boolean(entry.choiceId);
      }).length;
      const hasAnyNote = responses.some(function (entry) {
        return entry.note.trim().length > 0;
      });

      if (answeredCount === responses.length && responses.length > 0) {
        badge.textContent = "Completada";
        badge.classList.add("is-done");
        badge.hidden = false;
      } else if (answeredCount > 0 || hasAnyNote) {
        badge.textContent = "En curso";
        badge.classList.remove("is-done");
        badge.hidden = false;
      } else {
        badge.hidden = true;
        badge.classList.remove("is-done");
      }
    });
  }

  function getActiveResponse() {
    if (!state.activeRouteId) {
      return null;
    }
    return state.routeResponses[state.activeRouteId][state.activeSceneIndex];
  }

  function markDraftNeedsReassemble(routeId) {
    if (routeId && state.routeDrafts[routeId]) {
      state.routeDrafts[routeId].needsReassemble = true;
    }
  }

  function saveCurrentNote() {
    const activeResponse = getActiveResponse();
    if (!activeResponse) {
      return;
    }
    if (activeResponse.note !== elements.storyNote.value) {
      activeResponse.note = elements.storyNote.value;
      markDraftNeedsReassemble(state.activeRouteId);
    }
    elements.storyCharCount.textContent =
      elements.storyNote.value.length + " / 420";
  }

  function openRoute(routeId, sceneIndex) {
    if (!HISTORIAS[routeId]) {
      return;
    }
    state.activeRouteId = routeId;
    state.activeSceneIndex = typeof sceneIndex === "number" ? sceneIndex : 0;
    renderScene();
    showScreen("story");
  }

  function selectChoice(choiceId) {
    const activeResponse = getActiveResponse();
    if (!activeResponse) {
      return;
    }
    if (activeResponse.choiceId !== choiceId) {
      activeResponse.choiceId = choiceId;
      markDraftNeedsReassemble(state.activeRouteId);
    }

    const buttons = elements.storyChoices.querySelectorAll(
      ".choice-option:not(:disabled)"
    );
    buttons.forEach(function (btn) {
      const isSelected = btn.getAttribute("data-choice-id") === choiceId;
      btn.classList.toggle("choice-option--selected", isSelected);
      btn.setAttribute("aria-checked", isSelected ? "true" : "false");
    });

    elements.btnStoryNext.disabled = false;
    elements.storyNextHint.hidden = true;
  }

  function createChoiceElement(choice, selectedChoiceId) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "choice-option";

    if (choice.locked) {
      button.classList.add("choice-option--locked");
      button.disabled = true;
      button.setAttribute("aria-disabled", "true");

      const lockBadge = document.createElement("span");
      lockBadge.className = "choice-lock-badge";
      lockBadge.innerHTML = LOCK_ICON_SVG;
      button.appendChild(lockBadge);
    } else {
      const isSelected = selectedChoiceId === choice.id;
      button.setAttribute("role", "radio");
      button.setAttribute("data-choice-id", choice.id);
      button.setAttribute("aria-checked", isSelected ? "true" : "false");
      if (isSelected) {
        button.classList.add("choice-option--selected");
      }

      const indicator = document.createElement("span");
      indicator.className = "choice-indicator";
      indicator.setAttribute("aria-hidden", "true");
      button.appendChild(indicator);

      button.addEventListener("click", function () {
        selectChoice(choice.id);
      });
    }

    const body = document.createElement("span");
    body.className = "choice-body";

    const title = document.createElement("span");
    title.className = "choice-title";
    title.textContent = choice.label;
    body.appendChild(title);

    if (choice.hint) {
      const hint = document.createElement("span");
      hint.className = "choice-hint";
      hint.textContent = choice.hint;
      body.appendChild(hint);
    }

    button.appendChild(body);
    return button;
  }

  function renderScene() {
    const route = HISTORIAS[state.activeRouteId];
    if (!route) {
      return;
    }

    const sceneIndex = state.activeSceneIndex;
    const totalScenes = route.scenes.length;
    const scene = route.scenes[sceneIndex];
    const saved = state.routeResponses[route.id][sceneIndex];

    const progressPercent = ((sceneIndex + 1) / totalScenes) * 100;
    elements.storyRouteLabel.textContent = route.code + " · " + route.title;
    elements.storyProgressText.textContent =
      "Escena " + scene.number + " de " + totalScenes;
    elements.storyProgressBar.setAttribute("aria-valuemax", String(totalScenes));
    elements.storyProgressBar.setAttribute("aria-valuenow", String(scene.number));
    elements.storyProgressFill.style.width = progressPercent.toFixed(2) + "%";
    elements.chapterIndicator.textContent = getChapterLabel("story");

    elements.storySvgFrame.innerHTML = scene.svg;
    elements.storySceneCaption.textContent = scene.caption;
    elements.storySceneKicker.textContent =
      route.code + " · Escena " + scene.number + " de " + totalScenes;
    elements.storySceneTitle.textContent = scene.title;
    elements.storyFragment.textContent = scene.fragment;

    elements.storyChoices.innerHTML = "";
    scene.choices.forEach(function (choice) {
      elements.storyChoices.appendChild(
        createChoiceElement(choice, saved.choiceId)
      );
    });

    elements.storyPromptLabel.textContent = "2. " + scene.promptGuide;
    elements.storyNote.placeholder = scene.placeholder;
    elements.storyNote.value = saved.note;
    elements.storyCharCount.textContent = saved.note.length + " / 420";

    elements.btnStoryBackLabel.textContent =
      sceneIndex === 0
        ? "Volver al Selector de Rutas"
        : "Volver a la Escena " + sceneIndex;

    elements.btnStoryNextLabel.textContent =
      sceneIndex < totalScenes - 1
        ? "Siguiente escena"
        : "Ver borrador final";

    const hasSelection = Boolean(saved.choiceId);
    elements.btnStoryNext.disabled = !hasSelection;
    elements.storyNextHint.hidden = hasSelection;
  }

  function handleStoryBack() {
    saveCurrentNote();

    if (state.activeSceneIndex > 0) {
      state.activeSceneIndex -= 1;
      renderScene();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    showScreen("routes");
  }

  function handleStoryNext() {
    saveCurrentNote();

    const route = HISTORIAS[state.activeRouteId];
    const saved = getActiveResponse();
    if (!route || !saved || !saved.choiceId) {
      return;
    }

    if (state.activeSceneIndex < route.scenes.length - 1) {
      state.activeSceneIndex += 1;
      renderScene();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    renderSummary();
    showScreen("summary");
  }

  /* =========================================================
     PANTALLA FINAL: TU BORRADOR DE REESCRITURA + DEBATE
     ========================================================= */

  function findChoiceById(scene, choiceId) {
    return scene.choices.find(function (item) {
      return item.id === choiceId;
    });
  }

  function normalizeSentenceEnding(text) {
    const trimmed = text.trim();
    if (!trimmed) {
      return "";
    }
    if (/[.!?…»"]$/.test(trimmed)) {
      return trimmed;
    }
    return trimmed + ".";
  }

  function assembleDraftBody(route, responses) {
    const paragraphs = [];

    if (route.openingLine) {
      paragraphs.push(route.openingLine);
    }

    route.scenes.forEach(function (scene, index) {
      const response = responses[index];
      const chosen = findChoiceById(scene, response.choiceId);
      const parts = [];

      if (chosen && chosen.draftText) {
        parts.push(chosen.draftText.trim());
      }

      const studentNote = normalizeSentenceEnding(response.note);
      if (studentNote) {
        parts.push(studentNote);
      }

      if (parts.length > 0) {
        paragraphs.push(parts.join(" "));
      }
    });

    return paragraphs.join("\n\n");
  }

  function updateDraftWordCount() {
    const text = elements.draftBodyTextarea.value.trim();
    const words = text ? text.split(/\s+/).length : 0;
    elements.draftWordCount.textContent =
      words === 1 ? "1 palabra" : words + " palabras";
  }

  function saveEditedDraft() {
    const routeId = state.activeRouteId;
    if (!routeId || !state.routeDrafts[routeId]) {
      return;
    }
    state.routeDrafts[routeId].title = elements.draftTitleInput.value;
    state.routeDrafts[routeId].body = elements.draftBodyTextarea.value;
    state.routeDrafts[routeId].needsReassemble = false;
    updateDraftWordCount();
  }

  function renderDebateQuestions(route) {
    elements.debateQuestionsList.innerHTML = "";
    const questions = route.debateQuestions || [];

    questions.forEach(function (question) {
      const li = document.createElement("li");
      li.textContent = question;
      elements.debateQuestionsList.appendChild(li);
    });
  }

  function renderSummary(forceReassemble) {
    const route = HISTORIAS[state.activeRouteId];
    if (!route) {
      return;
    }

    const responses = state.routeResponses[route.id];
    const draftState = state.routeDrafts[route.id];

    if (forceReassemble || draftState.needsReassemble || !draftState.body) {
      draftState.body = assembleDraftBody(route, responses);
      draftState.needsReassemble = false;
    }

    elements.summaryRouteEyebrow.textContent =
      "Borrador final · " + route.code + " (" + route.title + ")";
    elements.draftTitleInput.value =
      draftState.title || route.defaultDraftTitle || route.title;
    elements.draftBodyTextarea.value = draftState.body;
    updateDraftWordCount();

    renderDebateQuestions(route);

    if (!forceReassemble) {
      elements.summaryCopyFeedback.hidden = true;
    }
  }

  function buildExportText() {
    const route = HISTORIAS[state.activeRouteId];
    const title =
      elements.draftTitleInput.value.trim() ||
      (route ? route.defaultDraftTitle : "Reescritura de Caperucita");
    const body = elements.draftBodyTextarea.value.trim();
    const subtitle = route
      ? "Salirse del camino: Reescribiendo a Caperucita — " +
        route.code +
        ": " +
        route.title
      : "Salirse del camino: Reescribiendo a Caperucita";

    return [title, subtitle, "=".repeat(Math.min(title.length + 6, 56)), "", body]
      .join("\n")
      .trim() + "\n";
  }

  function showSummaryFeedback(message) {
    elements.summaryCopyFeedback.textContent = message;
    elements.summaryCopyFeedback.hidden = false;
  }

  function handleCopyDraft() {
    saveEditedDraft();
    const title = elements.draftTitleInput.value.trim();
    const body = elements.draftBodyTextarea.value.trim();
    const textToCopy = title ? title + "\n\n" + body : body;

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(textToCopy)
        .then(function () {
          showSummaryFeedback(
            "¡Texto copiado! Ya podés pegarlo en un documento o compartirlo en clase."
          );
        })
        .catch(function () {
          fallbackCopyText(textToCopy);
        });
      return;
    }

    fallbackCopyText(textToCopy);
  }

  function fallbackCopyText(text) {
    const tempTextarea = document.createElement("textarea");
    tempTextarea.value = text;
    tempTextarea.setAttribute("readonly", "");
    tempTextarea.style.position = "fixed";
    tempTextarea.style.opacity = "0";
    document.body.appendChild(tempTextarea);
    tempTextarea.select();

    try {
      document.execCommand("copy");
      showSummaryFeedback(
        "¡Texto copiado! Ya podés pegarlo en un documento o compartirlo en clase."
      );
    } catch (error) {
      showSummaryFeedback(
        "No se pudo copiar automáticamente, pero podés seleccionar y copiar el texto directamente desde el recuadro."
      );
    }

    document.body.removeChild(tempTextarea);
  }

  function handleDownloadDraft() {
    saveEditedDraft();
    const route = HISTORIAS[state.activeRouteId];
    const fileSlug = route && route.slug ? route.slug : "reescritura-caperucita";
    const filename = "borrador-" + fileSlug + ".txt";
    const content = buildExportText();

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    window.setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 500);

    showSummaryFeedback("Se descargó el archivo «" + filename + "».");
  }

  /* =========================================================
     MODO DOCENTE (FUNDAMENTACIÓN PEDAGÓGICA Y FILOSÓFICA)
     ========================================================= */

  function getTeacherScreenKey() {
    if (state.currentScreen === "story" && state.activeRouteId) {
      return "route" + state.activeRouteId;
    }
    return state.currentScreen || "cover";
  }

  function updateTeacherContext() {
    const key = getTeacherScreenKey();
    const context =
      (MODO_DOCENTE.screens && MODO_DOCENTE.screens[key]) ||
      MODO_DOCENTE.screens.cover;

    if (context) {
      elements.teacherCurrentLabel.textContent = context.label;
      elements.teacherCurrentFocus.textContent = context.focus;
    }
  }

  function initTeacherModalContent() {
    elements.teacherGeneralObjective.textContent =
      MODO_DOCENTE.generalObjective || "";

    elements.teacherFrameworks.innerHTML = "";
    (MODO_DOCENTE.frameworks || []).forEach(function (item) {
      const card = document.createElement("article");
      card.className = "framework-card";

      const head = document.createElement("div");
      head.className = "framework-head";

      const author = document.createElement("span");
      author.className = "framework-author";
      author.textContent = item.author;
      head.appendChild(author);

      const work = document.createElement("span");
      work.className = "framework-work";
      work.textContent = item.work;
      head.appendChild(work);

      card.appendChild(head);

      const list = document.createElement("ul");
      list.className = "framework-list";

      (item.points || []).forEach(function (point) {
        const li = document.createElement("li");
        li.textContent = point;
        list.appendChild(li);
      });

      card.appendChild(list);
      elements.teacherFrameworks.appendChild(card);
    });
  }

  function openTeacherModal() {
    updateTeacherContext();
    state.teacherModalOpen = true;
    elements.teacherModal.hidden = false;
    elements.btnTeacherMode.setAttribute("aria-expanded", "true");
    document.body.classList.add("modal-open");
    elements.btnCloseTeacher.focus();
  }

  function closeTeacherModal() {
    if (!state.teacherModalOpen) {
      return;
    }
    state.teacherModalOpen = false;
    elements.teacherModal.hidden = true;
    elements.btnTeacherMode.setAttribute("aria-expanded", "false");
    document.body.classList.remove("modal-open");
    elements.btnTeacherMode.focus();
  }

  /* =========================================================
     EVENTOS
     ========================================================= */

  function bindEvents() {
    elements.btnStart.addEventListener("click", function () {
      showScreen("prologue");
    });

    elements.btnHome.addEventListener("click", function () {
      saveCurrentNote();
      if (state.currentScreen === "summary") {
        saveEditedDraft();
      }
      showScreen("cover");
    });

    elements.btnObey.addEventListener("click", handleObey);
    elements.btnDeviate.addEventListener("click", handleDeviate);
    elements.btnResetPrologue.addEventListener("click", resetPrologue);

    elements.btnToRoutes.addEventListener("click", function () {
      if (!state.prologueResolved) {
        return;
      }
      showScreen("routes");
    });

    elements.btnBackPrologue.addEventListener("click", function () {
      showScreen("prologue");
    });

    elements.routeCards.forEach(function (card) {
      card.addEventListener("click", function () {
        const routeId = card.getAttribute("data-route");
        openRoute(routeId, 0);
      });
    });

    elements.storyNote.addEventListener("input", saveCurrentNote);
    elements.btnStoryBack.addEventListener("click", handleStoryBack);
    elements.btnStoryNext.addEventListener("click", handleStoryNext);

    elements.draftTitleInput.addEventListener("input", saveEditedDraft);
    elements.draftBodyTextarea.addEventListener("input", saveEditedDraft);

    elements.btnReassembleDraft.addEventListener("click", function () {
      renderSummary(true);
      showSummaryFeedback(
        "Se restauró el borrador ensamblado automáticamente a partir de tus 3 escenas."
      );
    });

    elements.btnSummaryBack.addEventListener("click", function () {
      saveEditedDraft();
      const route = HISTORIAS[state.activeRouteId];
      if (!route) {
        showScreen("routes");
        return;
      }
      openRoute(route.id, route.scenes.length - 1);
    });

    elements.btnSummaryRoutes.addEventListener("click", function () {
      saveEditedDraft();
      showScreen("routes");
    });

    elements.btnCopyDraft.addEventListener("click", handleCopyDraft);
    elements.btnDownloadDraft.addEventListener("click", handleDownloadDraft);

    // Modo Docente
    elements.btnTeacherMode.addEventListener("click", openTeacherModal);
    elements.btnCloseTeacher.addEventListener("click", closeTeacherModal);
    elements.btnCloseTeacherFooter.addEventListener("click", closeTeacherModal);
    elements.teacherBackdrop.addEventListener("click", closeTeacherModal);

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && state.teacherModalOpen) {
        closeTeacherModal();
      }
    });
  }

  initTeacherModalContent();
  bindEvents();
})();
