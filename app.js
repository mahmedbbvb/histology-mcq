(function () {
  'use strict';

  var QUESTIONS = [
 {
  "id": "em-picture-of-cell-membrane",
  "name": "EM picture of cell membrane",
  "options": [
   "EM picture of cell membrane",
   "EM picture of rough ER",
   "EM picture of a nucleus",
   "EM picture of Golgi apparatus"
  ],
  "answer": 0
 },
 {
  "id": "tem-of-mitochondria",
  "name": "T.E.M of mitochondria",
  "options": [
   "EM picture of a heterolysosome",
   "T.E.M of mitochondria",
   "EM picture of smooth ER",
   "EM picture of an autolysosome"
  ],
  "answer": 1
 },
 {
  "id": "em-picture-of-golgi-apparatus",
  "name": "EM picture of Golgi apparatus",
  "options": [
   "EM picture of rough ER",
   "EM picture of smooth ER",
   "EM picture of Golgi apparatus",
   "EM picture of a nucleus"
  ],
  "answer": 2
 },
 {
  "id": "em-picture-of-rough-er",
  "name": "EM picture of rough ER",
  "options": [
   "EM picture of smooth ER",
   "EM picture of Golgi apparatus",
   "EM picture of a nucleus",
   "EM picture of rough ER"
  ],
  "answer": 3
 },
 {
  "id": "em-picture-of-smooth-er",
  "name": "EM picture of smooth ER",
  "options": [
   "EM picture of smooth ER",
   "EM picture of rough ER",
   "EM picture of Golgi apparatus",
   "EM picture of a heterolysosome"
  ],
  "answer": 0
 },
 {
  "id": "em-picture-of-a-heterolysosome",
  "name": "EM picture of a heterolysosome",
  "options": [
   "EM picture of an autolysosome",
   "EM picture of a heterolysosome",
   "EM picture of a multivesicular body",
   "T.E.M of mitochondria"
  ],
  "answer": 1
 },
 {
  "id": "em-picture-of-a-multivesicular-body",
  "name": "EM picture of a multivesicular body",
  "options": [
   "EM picture of a heterolysosome",
   "EM picture of an autolysosome",
   "EM picture of a multivesicular body",
   "EM picture of Golgi apparatus"
  ],
  "answer": 2
 },
 {
  "id": "em-picture-of-an-autolysosome",
  "name": "EM picture of an autolysosome",
  "options": [
   "EM picture of a heterolysosome",
   "EM picture of a multivesicular body",
   "T.E.M of mitochondria",
   "EM picture of an autolysosome"
  ],
  "answer": 3
 },
 {
  "id": "lm-picture-of-glycogen-stained-with-best-carmine",
  "name": "LM picture of glycogen stained with best carmine",
  "options": [
   "LM picture of glycogen stained with best carmine",
   "EM picture of alpha-glycogen",
   "EM picture of beta-glycogen (rosettes)",
   "Adipose connective tissue (Sudan III stain)"
  ],
  "answer": 0
 },
 {
  "id": "em-picture-of-alpha-glycogen",
  "name": "EM picture of alpha-glycogen",
  "options": [
   "EM picture of beta-glycogen (rosettes)",
   "EM picture of alpha-glycogen",
   "LM picture of glycogen stained with best carmine",
   "EM picture of smooth ER"
  ],
  "answer": 1
 },
 {
  "id": "em-picture-of-beta-glycogen-rosettes",
  "name": "EM picture of beta-glycogen (rosettes)",
  "options": [
   "EM picture of alpha-glycogen",
   "LM picture of glycogen stained with best carmine",
   "EM picture of beta-glycogen (rosettes)",
   "EM picture of a heterolysosome"
  ],
  "answer": 2
 },
 {
  "id": "em-picture-of-a-nucleus",
  "name": "EM picture of a nucleus",
  "options": [
   "EM picture of rough ER",
   "EM picture of a heterolysosome",
   "EM picture of smooth ER",
   "EM picture of a nucleus"
  ],
  "answer": 3
 },
 {
  "id": "simple-squamous-epithelium",
  "name": "Simple squamous epithelium",
  "options": [
   "Simple squamous epithelium",
   "Simple cubical epithelium",
   "Simple columnar ciliated epithelium",
   "Transitional epithelium"
  ],
  "answer": 0
 },
 {
  "id": "simple-cubical-epithelium",
  "name": "Simple cubical epithelium",
  "options": [
   "Simple squamous epithelium",
   "Simple cubical epithelium",
   "Simple columnar ciliated epithelium",
   "Pseudostratified columnar ciliated epithelium with goblet cells"
  ],
  "answer": 1
 },
 {
  "id": "simple-columnar-ciliated-epithelium",
  "name": "Simple columnar ciliated epithelium",
  "options": [
   "Simple cubical epithelium",
   "Pseudostratified columnar ciliated epithelium with goblet cells",
   "Simple columnar ciliated epithelium",
   "Simple squamous epithelium"
  ],
  "answer": 2
 },
 {
  "id": "pseudostratified-columnar-ciliated-epithelium-with-goblet-cells",
  "name": "Pseudostratified columnar ciliated epithelium with goblet cells",
  "options": [
   "Simple columnar ciliated epithelium",
   "Transitional epithelium",
   "Keratinized stratified squamous epithelium",
   "Pseudostratified columnar ciliated epithelium with goblet cells"
  ],
  "answer": 3
 },
 {
  "id": "keratinized-stratified-squamous-epithelium",
  "name": "Keratinized stratified squamous epithelium",
  "options": [
   "Keratinized stratified squamous epithelium",
   "Non-keratinized stratified squamous epithelium",
   "Transitional epithelium",
   "Pseudostratified columnar ciliated epithelium with goblet cells"
  ],
  "answer": 0
 },
 {
  "id": "non-keratinized-stratified-squamous-epithelium",
  "name": "Non-keratinized stratified squamous epithelium",
  "options": [
   "Keratinized stratified squamous epithelium",
   "Non-keratinized stratified squamous epithelium",
   "Transitional epithelium",
   "Simple cubical epithelium"
  ],
  "answer": 1
 },
 {
  "id": "transitional-epithelium",
  "name": "Transitional epithelium",
  "options": [
   "Non-keratinized stratified squamous epithelium",
   "Keratinized stratified squamous epithelium",
   "Transitional epithelium",
   "Simple cubical epithelium"
  ],
  "answer": 2
 },
 {
  "id": "loose-areolar-connective-tissue",
  "name": "Loose areolar connective tissue",
  "options": [
   "Adipose connective tissue",
   "Reticular connective tissue (silver stain)",
   "White fibrous connective tissue",
   "Loose areolar connective tissue"
  ],
  "answer": 3
 },
 {
  "id": "reticular-connective-tissue-silver-stain",
  "name": "Reticular connective tissue (silver stain)",
  "options": [
   "Reticular connective tissue (silver stain)",
   "Loose areolar connective tissue",
   "White fibrous connective tissue",
   "Yellow elastic connective tissue (Van Gieson stain)"
  ],
  "answer": 0
 },
 {
  "id": "white-fibrous-connective-tissue",
  "name": "White fibrous connective tissue",
  "options": [
   "Yellow elastic connective tissue (Van Gieson stain)",
   "White fibrous connective tissue",
   "Loose areolar connective tissue",
   "Reticular connective tissue (silver stain)"
  ],
  "answer": 1
 },
 {
  "id": "yellow-elastic-connective-tissue-van-gieson-stain",
  "name": "Yellow elastic connective tissue (Van Gieson stain)",
  "options": [
   "White fibrous connective tissue",
   "Reticular connective tissue (silver stain)",
   "Yellow elastic connective tissue (Van Gieson stain)",
   "Loose areolar connective tissue"
  ],
  "answer": 2
 },
 {
  "id": "adipose-connective-tissue",
  "name": "Adipose connective tissue",
  "options": [
   "Adipose connective tissue (Sudan III stain)",
   "Loose areolar connective tissue",
   "White fibrous connective tissue",
   "Adipose connective tissue"
  ],
  "answer": 3
 },
 {
  "id": "adipose-connective-tissue-sudan-iii-stain",
  "name": "Adipose connective tissue (Sudan III stain)",
  "options": [
   "Adipose connective tissue (Sudan III stain)",
   "Adipose connective tissue",
   "Loose areolar connective tissue",
   "Reticular connective tissue (silver stain)"
  ],
  "answer": 0
 },
 {
  "id": "thymus-and-hassalls-corpuscles",
  "name": "Thymus and Hassall's corpuscles",
  "options": [
   "Lymph node",
   "Thymus and Hassall's corpuscles",
   "Spleen",
   "Palatine tonsils"
  ],
  "answer": 1
 },
 {
  "id": "lymph-node",
  "name": "Lymph node",
  "options": [
   "Spleen",
   "Thymus and Hassall's corpuscles",
   "Lymph node",
   "Palatine tonsils"
  ],
  "answer": 2
 },
 {
  "id": "lymph-node-silver-stain",
  "name": "Lymph node (silver stain)",
  "options": [
   "Lymph node",
   "Spleen",
   "Reticular connective tissue (silver stain)",
   "Lymph node (silver stain)"
  ],
  "answer": 3
 },
 {
  "id": "spleen",
  "name": "Spleen",
  "options": [
   "Spleen",
   "Lymph node",
   "Thymus and Hassall's corpuscles",
   "Palatine tonsils"
  ],
  "answer": 0
 },
 {
  "id": "palatine-tonsils",
  "name": "Palatine tonsils",
  "options": [
   "Lymph node",
   "Palatine tonsils",
   "Spleen",
   "Thymus and Hassall's corpuscles"
  ],
  "answer": 1
 },
 {
  "id": "neutrophils",
  "name": "Neutrophils",
  "options": [
   "Eosinophils",
   "Basophils",
   "Neutrophils",
   "Monocytes"
  ],
  "answer": 2
 },
 {
  "id": "eosinophils",
  "name": "Eosinophils",
  "options": [
   "Neutrophils",
   "Basophils",
   "Lymphocytes",
   "Eosinophils"
  ],
  "answer": 3
 },
 {
  "id": "basophils",
  "name": "Basophils",
  "options": [
   "Basophils",
   "Eosinophils",
   "Neutrophils",
   "Lymphocytes"
  ],
  "answer": 0
 },
 {
  "id": "lymphocytes",
  "name": "Lymphocytes",
  "options": [
   "Monocytes",
   "Lymphocytes",
   "Neutrophils",
   "Basophils"
  ],
  "answer": 1
 },
 {
  "id": "monocytes",
  "name": "Monocytes",
  "options": [
   "Lymphocytes",
   "Neutrophils",
   "Monocytes",
   "Eosinophils"
  ],
  "answer": 2
 },
 {
  "id": "rbcs-and-platelets",
  "name": "RBCs and platelets",
  "options": [
   "Lymphocytes",
   "Monocytes",
   "Neutrophils",
   "RBCs and platelets"
  ],
  "answer": 3
 },
 {
  "id": "aorta",
  "name": "Aorta",
  "options": [
   "Aorta",
   "Medium sized artery and vein",
   "Basilar artery",
   "Coronary artery"
  ],
  "answer": 0
 },
 {
  "id": "medium-sized-artery-and-vein",
  "name": "Medium sized artery and vein",
  "options": [
   "Aorta",
   "Medium sized artery and vein",
   "Basilar artery",
   "Coronary artery"
  ],
  "answer": 1
 },
 {
  "id": "basilar-artery",
  "name": "Basilar artery",
  "options": [
   "Coronary artery",
   "Aorta",
   "Basilar artery",
   "Medium sized artery and vein"
  ],
  "answer": 2
 },
 {
  "id": "coronary-artery",
  "name": "Coronary artery",
  "options": [
   "Basilar artery",
   "Aorta",
   "Medium sized artery and vein",
   "Coronary artery"
  ],
  "answer": 3
 },
 {
  "id": "continuous-capillaries",
  "name": "Continuous capillaries",
  "options": [
   "Continuous capillaries",
   "Fenestrated capillaries",
   "Coronary artery",
   "Medium sized artery and vein"
  ],
  "answer": 0
 },
 {
  "id": "fenestrated-capillaries",
  "name": "Fenestrated capillaries",
  "options": [
   "Continuous capillaries",
   "Fenestrated capillaries",
   "Basilar artery",
   "Coronary artery"
  ],
  "answer": 1
 },
 {
  "id": "hyaline-cartilage",
  "name": "Hyaline cartilage",
  "options": [
   "Yellow elastic cartilage",
   "White fibrocartilage",
   "Hyaline cartilage",
   "Compact bone"
  ],
  "answer": 2
 },
 {
  "id": "yellow-elastic-cartilage",
  "name": "Yellow elastic cartilage",
  "options": [
   "Hyaline cartilage",
   "White fibrocartilage",
   "Yellow elastic connective tissue (Van Gieson stain)",
   "Yellow elastic cartilage"
  ],
  "answer": 3
 },
 {
  "id": "white-fibrocartilage",
  "name": "White fibrocartilage",
  "options": [
   "White fibrocartilage",
   "Hyaline cartilage",
   "Yellow elastic cartilage",
   "Compact bone"
  ],
  "answer": 0
 },
 {
  "id": "compact-bone",
  "name": "Compact bone",
  "options": [
   "Cancellous bone (spongy bone)",
   "Compact bone",
   "Hyaline cartilage",
   "White fibrocartilage"
  ],
  "answer": 1
 },
 {
  "id": "cancellous-bone-spongy-bone",
  "name": "Cancellous bone (spongy bone)",
  "options": [
   "Compact bone",
   "White fibrocartilage",
   "Cancellous bone (spongy bone)",
   "Hyaline cartilage"
  ],
  "answer": 2
 }
];

  var KEY = 'histology-mcq-v1';
  var INTRO_KEY = 'histology-mcq-intro-v1';
  var state = { cur: 0, answers: {} };

  var el = {
    counter: document.getElementById('counter'),
    answered: document.getElementById('answeredCount'),
    progress: document.getElementById('progressFill'),
    image: document.getElementById('qImage'),
    options: document.getElementById('options'),
    feedback: document.getElementById('feedback'),
    prev: document.getElementById('prevBtn'),
    next: document.getElementById('nextBtn'),
    tabQuiz: document.getElementById('tabQuiz'),
    tabMistakes: document.getElementById('tabMistakes'),
    badge: document.getElementById('mistakeBadge'),
    quizView: document.getElementById('quizView'),
    mistakesView: document.getElementById('mistakesView'),
    mistakesList: document.getElementById('mistakesList'),
    mistakesSummary: document.getElementById('mistakesSummary'),
    clearBtn: document.getElementById('clearBtn'),
    modal: document.getElementById('clearModal'),
    cancelClear: document.getElementById('cancelClear'),
    confirmClear: document.getElementById('confirmClear'),
    toast: document.getElementById('toast'),
    navbar: document.getElementById('navbar'),
    intro: document.getElementById('introModal'),
    introOk: document.getElementById('introOk'),
    introBtn: document.getElementById('introBtn'),
    about: document.getElementById('aboutModal'),
    aboutClose: document.getElementById('aboutClose'),
    aboutShowIntro: document.getElementById('aboutShowIntro')
  };

  function clamp(n, lo, hi) { return Math.min(Math.max(n, lo), hi); }

  function load() {
    var raw;
    try { raw = localStorage.getItem(KEY); } catch (e) { return; }
    if (!raw) return;
    var parsed;
    try { parsed = JSON.parse(raw); } catch (e) { return; }
    if (!parsed || typeof parsed !== 'object') return;
    if (parsed.answers && typeof parsed.answers === 'object') {
      Object.keys(parsed.answers).forEach(function (id) {
        var a = parsed.answers[id];
        if (a && typeof a.chosen === 'number') state.answers[id] = { chosen: a.chosen };
      });
    }
    if (typeof parsed.cur === 'number' && isFinite(parsed.cur)) {
      state.cur = clamp(Math.floor(parsed.cur), 0, QUESTIONS.length - 1);
    }
  }

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify({ v: 1, cur: state.cur, answers: state.answers }));
    } catch (e) { /* storage blocked: app still works for this session */ }
  }

  function answeredCount() { return Object.keys(state.answers).length; }

  function wrongList() {
    var out = [];
    QUESTIONS.forEach(function (q, idx) {
      var a = state.answers[q.id];
      if (a && a.chosen !== q.answer) out.push({ q: q, idx: idx, chosen: a.chosen });
    });
    return out;
  }

  function updateBadge() {
    var n = wrongList().length;
    el.badge.textContent = String(n);
    el.badge.style.display = n ? '' : 'none';
  }

  function renderQuiz() {
    var q = QUESTIONS[state.cur];
    var a = state.answers[q.id];

    el.image.src = q.id + '.jpg';
    el.image.alt = 'صورة مجهرية — سؤال ' + (state.cur + 1);
    el.counter.textContent = 'السؤال ' + (state.cur + 1) + ' من ' + QUESTIONS.length;
    el.answered.textContent = answeredCount() + ' مُجاب';
    el.progress.style.width = (((state.cur + 1) / QUESTIONS.length) * 100) + '%';

    el.options.innerHTML = '';
    q.options.forEach(function (text, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'opt';
      b.textContent = text;
      if (a) {
        b.disabled = true;
        if (i === q.answer) b.classList.add('correct');
        if (i === a.chosen && a.chosen !== q.answer) b.classList.add('wrong');
      } else {
        b.addEventListener('click', function () { choose(i); });
      }
      el.options.appendChild(b);
    });

    if (!a) {
      el.feedback.textContent = 'اختر الإجابة الصحيحة';
      el.feedback.className = 'feedback muted';
    } else if (a.chosen === q.answer) {
      el.feedback.textContent = 'إجابة صحيحة ✓';
      el.feedback.className = 'feedback ok';
    } else {
      el.feedback.textContent = 'إجابة خاطئة — الإجابة الصحيحة: \u200E' + q.options[q.answer] + '\u200E';
      el.feedback.className = 'feedback no';
    }

    el.prev.disabled = state.cur === 0;
    el.next.disabled = state.cur === QUESTIONS.length - 1;
    el.next.textContent = state.cur === QUESTIONS.length - 1 ? 'آخر سؤال' : 'التالي';

    var nx = QUESTIONS[state.cur + 1];
    if (nx) { var im = new Image(); im.src = nx.id + '.jpg'; }

    updateBadge();
  }

  function renderMistakes() {
    var list = wrongList();
    el.mistakesList.innerHTML = '';
    el.mistakesSummary.textContent = list.length
      ? 'أخطأت في ' + list.length + ' من ' + QUESTIONS.length + ' سؤال'
      : 'لا توجد أخطاء حتى الآن';

    if (!list.length) {
      var p = document.createElement('p');
      p.className = 'empty';
      p.textContent = 'أكمل الأسئلة، وسيظهر هنا كل سؤال أخطأت فيه مع الصورة والإجابة الصحيحة.';
      el.mistakesList.appendChild(p);
      return;
    }

    list.forEach(function (item) {
      var card = document.createElement('div');
      card.className = 'm-card';

      var img = document.createElement('img');
      img.src = item.q.id + '.jpg';
      img.alt = 'صورة السؤال ' + (item.idx + 1);
      img.loading = 'lazy';

      var body = document.createElement('div');
      body.className = 'm-body';

      var t = document.createElement('div');
      t.className = 'm-title';
      t.textContent = 'السؤال ' + (item.idx + 1);

      var c = document.createElement('div');
      c.className = 'm-chosen';
      c.textContent = 'اخترت: ' + item.q.options[item.chosen];

      var r = document.createElement('div');
      r.className = 'm-right';
      r.textContent = 'الصحيح: ' + item.q.options[item.q.answer];

      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'm-jump';
      btn.textContent = 'اذهب إلى السؤال';
      btn.addEventListener('click', function () {
        showView('quiz');
        goTo(item.idx);
      });

      body.appendChild(t);
      body.appendChild(c);
      body.appendChild(r);
      body.appendChild(btn);
      card.appendChild(img);
      card.appendChild(body);
      el.mistakesList.appendChild(card);
    });
  }

  function choose(i) {
    var q = QUESTIONS[state.cur];
    if (state.answers[q.id]) return;
    state.answers[q.id] = { chosen: i };
    save();
    renderQuiz();
    if (i !== q.answer) updateBadge();
  }

  function goTo(i) {
    state.cur = clamp(i, 0, QUESTIONS.length - 1);
    save();
    renderQuiz();
    window.scrollTo(0, 0);
  }

  function showView(name) {
    var isQuiz = name === 'quiz';
    el.quizView.hidden = !isQuiz;
    el.mistakesView.hidden = isQuiz;
    el.navbar.style.display = isQuiz ? '' : 'none';
    el.tabQuiz.classList.toggle('is-active', isQuiz);
    el.tabMistakes.classList.toggle('is-active', !isQuiz);
    if (!isQuiz) { renderMistakes(); window.scrollTo(0, 0); }
    if (isQuiz) renderQuiz();
  }

  var toastTimer = null;
  function toast(msg) {
    el.toast.textContent = msg;
    el.toast.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.toast.hidden = true; }, 2200);
  }

  function lockScroll(on) {
    document.body.classList.toggle('is-locked', on);
  }

  function openModal() { el.modal.hidden = false; lockScroll(true); }
  function closeModal() { el.modal.hidden = true; lockScroll(false); }

  function introSeen() {
    try { return localStorage.getItem(INTRO_KEY) === '1'; } catch (e) { return false; }
  }

  function openIntro() {
    el.intro.hidden = false;
    lockScroll(true);
    if (el.introOk && el.introOk.focus) el.introOk.focus();
  }

  function closeIntro() {
    el.intro.hidden = true;
    lockScroll(false);
    try { localStorage.setItem(INTRO_KEY, '1'); } catch (e) {}
  }

  function openAbout() { el.about.hidden = false; lockScroll(true); }
  function closeAbout() { el.about.hidden = true; lockScroll(false); }

  function clearAll() {
    try { localStorage.removeItem(KEY); } catch (e) {}
    state = { cur: 0, answers: {} };
    closeModal();
    renderQuiz();
    renderMistakes();
    toast('تم مسح كل البيانات');
  }

  el.prev.addEventListener('click', function () { goTo(state.cur - 1); });
  el.next.addEventListener('click', function () { goTo(state.cur + 1); });
  el.tabQuiz.addEventListener('click', function () { showView('quiz'); });
  el.tabMistakes.addEventListener('click', function () { showView('mistakes'); });
  el.clearBtn.addEventListener('click', openModal);
  el.cancelClear.addEventListener('click', closeModal);
  el.confirmClear.addEventListener('click', clearAll);
  el.modal.addEventListener('click', function (e) { if (e.target === el.modal) closeModal(); });
  el.introOk.addEventListener('click', closeIntro);
  el.introBtn.addEventListener('click', openAbout);
  el.aboutClose.addEventListener('click', closeAbout);
  el.aboutShowIntro.addEventListener('click', function () { closeAbout(); openIntro(); });
  el.about.addEventListener('click', function (e) { if (e.target === el.about) closeAbout(); });
  el.intro.addEventListener('click', function (e) {
    if (e.target === el.intro) closeIntro();
  });

  document.addEventListener('keydown', function (e) {
    if (!el.intro.hidden) {
      if (e.key === 'Escape') closeIntro();
      return;
    }
    if (!el.about.hidden) {
      if (e.key === 'Escape') closeAbout();
      return;
    }
    if (e.key === 'Escape') closeModal();
    if (el.modal.hidden && el.mistakesView.hidden) {
      if (e.key === 'ArrowLeft') goTo(state.cur + 1);
      if (e.key === 'ArrowRight') goTo(state.cur - 1);
    }
  });

  load();
  renderQuiz();
  renderMistakes();
  if (!introSeen()) openIntro();
})();
