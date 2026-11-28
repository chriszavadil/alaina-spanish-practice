/* A worksheet-style quiz. The bank stays fixed until the learner starts a new set. */
(() => {
  'use strict';
  const {escapeHTML: esc, shuffle} = HistoryCore;
  const key = 'history-studio-empires-matching-v1';
  const sizes = [5, 10, 20];
  const cards = new Map(HISTORY_TERMS.map(card => [card.term, card]));
  const names = [...cards.keys()];
  // One concise description and three definition-specific explanations per term.
  const explanations = {
    "Caravel": [
      "A small, maneuverable exploration ship.",
      "The shallow hull and ability to explore bays identify a caravel, a small ship suited to coastal exploration.",
      "Triangular lateen sails helped a caravel sail at an angle toward the wind. The clue describes a ship's design, not a voyage or trade system.",
      "The Niña and Pinta were caravels on Columbus's 1492 voyage. Their ship type is what the definition is asking for."
    ],
    "Colony": [
      "A territory governed by an outside country.",
      "The key clue is that another country governs the territory. Settlers may live there, but outside political rule is what makes it a colony.",
      "A colony can have a local assembly, but the ruling country retains the power to overrule it. Local representation does not necessarily mean independence.",
      "Spain governed Puerto Rico for roughly four centuries. The clue names the territory under Spanish rule, not Spain's entire empire."
    ],
    "Mercantilism": [
      "A state-directed trade policy intended to increase national wealth and power.",
      "The goal of selling more abroad than buying, to accumulate gold and silver, is central to mercantilist thinking.",
      "Taxes on imports and favoritism toward home producers show a government directing trade to strengthen its own economy.",
      "England's shipping restrictions aimed to keep colonial trade and its benefits within the empire. That is mercantilist policy."
    ],
    "Export": [
      "A good or service sold abroad, or the act of selling it abroad.",
      "The apples are sold to a buyer in another country. From the seller's country, that action is exporting.",
      "The coffee leaves Brazil for sale in France. It is Brazil's export and France's import because the words depend on the direction of the sale.",
      "The translator sells work to a foreign customer. Exports can be services as well as physical goods."
    ],
    "Plantation": [
      "A large commercial farming estate.",
      "The clue describes an entire large farm specializing in crops for sale, rather than the crop itself.",
      "The fields, mill and boiling house form one large agricultural estate where crops are grown and processed for market.",
      "The clue describes large farms in the colonial Americas that produced crops for sale, often through enslaved labor. It is naming the estate."
    ],
    "Middle Passage": [
      "The forced Atlantic crossing of captive Africans to the Americas.",
      "The key detail is captive Africans being forced across the Atlantic to the Americas. This is the specific sea crossing known as the Middle Passage.",
      "Captivity, overcrowding, disease and resistance aboard ships describe the forced Atlantic voyage itself, not the slave trade as a whole.",
      "The forced crossing from Africa to destinations such as the Caribbean and South America is the Atlantic leg known as the Middle Passage."
    ],
    "Peninsulares": [
      "Spaniards born in Spain who lived in Spanish colonies.",
      "The merchant was born in Madrid and later lived in colonial Lima. Birth in Spain, rather than occupation, identifies a peninsular.",
      "The parents were born in Spain, while their American-born children of Spanish ancestry were creoles. Birthplace distinguishes these colonial groups.",
      "The crown often favored Spain-born colonists for high offices. The clue identifies that particular social group, not all wealthy or powerful people."
    ],
    "Encomienda": [
      "A Spanish royal grant of tribute from a specific Indigenous community.",
      "The decisive detail is a grant from the Spanish crown giving someone the right to demand tribute, including goods or labor, from an Indigenous community.",
      "The grant holder's supposed duties of protection and Christian instruction, alongside the right to collect tribute, identify the encomienda system.",
      "The grant concerns tribute from a community, not automatic ownership of its land. That legal distinction is characteristic of an encomienda."
    ],
    "Cash Crop": [
      "A crop grown primarily for sale rather than personal consumption.",
      "Rice is a cash crop when the farmer grows it chiefly to sell. The purpose of growing the crop, not whether it is food, determines the term.",
      "Cotton prices influence planting decisions because the farmer plans to earn money by selling the harvest. The clue emphasizes why the crop is grown.",
      "Indigo was grown to supply paying buyers with dye. A crop grown mainly to sell is a cash crop, whether sold locally or abroad."
    ],
    "Commodity": [
      "A basic good traded in markets, often in interchangeable grades.",
      "Wheat, sugar and silver can all be traded in bulk. Commodity describes the basic goods themselves, including mined materials as well as crops.",
      "The clue emphasizes products being interchangeable when they have the same grade or quality, a characteristic of commodity markets.",
      "Salt and gold are basic goods with trade value, even when exchanged by barter. Both can be commodities without being farm crops."
    ],
    "Imperialism": [
      "A policy of expanding a country's power over other peoples or lands.",
      "The clue describes a policy of extending control beyond a country's borders. Taking land by force is one possible method of imperialism.",
      "Pressure on local rulers can extend a country's power even without direct annexation. That broader strategy of control is imperialism.",
      "Britain's forced opening of Chinese ports illustrates the use of military victory and economic pressure to extend influence abroad."
    ],
    "Sphere of Influence": [
      "A region in which an outside power has special influence or privileges.",
      "The key is an area where a foreign power influences decisions while a local government may remain in place. The clue names the region, not the policy.",
      "Special mining rights and foreign influence in a region without full political takeover are characteristic of a sphere of influence.",
      "The separate areas of foreign privilege in late nineteenth-century China were spheres of influence; China retained formal authority over them."
    ],
    "Empire": [
      "A political unit that controls multiple territories and peoples.",
      "The clue describes several territories and peoples controlled by one ruling power. The entire political unit is an empire.",
      "Governors or subordinate local rulers answer to the same central authority. This is a way an empire can govern its territories.",
      "The Inca state ruled multiple Andean provinces from Cusco and linked them with roads. The clue describes the whole political state."
    ],
    "Columbian Exchange": [
      "The movement of people, crops, animals and diseases between the Americas and other regions after 1492.",
      "Maize traveling from the Americas to other continents is part of the post-1492 transfer of living things known as the Columbian Exchange.",
      "Livestock was transported intentionally and smallpox spread unintentionally. Both are part of the exchange of living things across hemispheres.",
      "Cassava traveled outward from the Americas, while wheat traveled to the Americas. The movement in both directions identifies the Columbian Exchange."
    ],
    "Shogun": [
      "The commander who headed Japan's military government.",
      "The clue describes the head of Japan's military government, not a lord who ruled only one region. The emperor could remain on the throne.",
      "The emperor granted the title, and the holder could direct powerful regional lords. That higher military office was the shogun.",
      "The Tokugawa family held the shogun's office and governed from Edo for more than 250 years. The clue names the national military office."
    ],
    "Daimyo": [
      "A Japanese regional lord who governed a domain.",
      "The lord governs a specific domain and has samurai in his service. That regional role identifies a daimyo.",
      "Harvest taxes paid officials and warriors in a lord's own domain. This describes a daimyo's regional government.",
      "Castle towns served as centers of many daimyo domains under the Tokugawa shoguns. The clue identifies those regional lords."
    ],
    "Capitalism": [
      "An economic system based on private ownership, markets and profit.",
      "Individuals or companies own businesses and seek profit. Private business ownership and earning profit are central features of capitalism.",
      "Private businesses compete for customers, and prices and production respond to market demand. Those features characterize capitalism.",
      "Private investors can own shares, share profits and risk losing their investment. This describes private investment in a capitalist economy."
    ],
    "Aristocracy": [
      "A privileged upper class, or government by a small elite.",
      "Inherited noble rank, titles and privileges describe an aristocracy as a social class.",
      "The clue uses the political meaning of aristocracy: government by a small privileged elite, such as noble families.",
      "Earls and barons were high-ranking nobles whose social status gave them political influence. Together they were part of the aristocracy."
    ],
    "Conquistador": [
      "A Spanish participant in military expeditions to seize territory.",
      "The clue names a person who fought to take territory for Spain, rather than the military takeover itself.",
      "It describes a Spanish participant in an armed campaign. Indigenous allies also played major roles, but the term refers to the Spanish expedition members.",
      "Francisco Pizarro led a Spanish expedition against the Inca. His role as a participant in Spain's military expansion identifies him as a conquistador."
    ],
    "Conquest": [
      "The act of gaining control of land or people by military force.",
      "The key is taking control of territory through military victory. The clue names the action of taking power, not a soldier.",
      "An invading power defeats defenders and gains control of territory. That military takeover is a conquest, even if resistance continues elsewhere.",
      "William's 1066 military takeover of England illustrates conquest: military force brought the territory under a new ruler."
    ]
  };
  function matchFeedback(row, i) {
    if (!round.graded) return '';
    const correct = isRight(i);
    const chosen = round.answers[i];
    const reason = explanations[row.term][row.variant + 1];
    const heading = correct ? 'Correct: ' + row.term : 'Incorrect — correct answer: ' + row.term;
    return '<div class="match-answer match-explanation">' +
      '<p><strong>' + esc(heading) + '</strong></p>' +
      '<p class="match-why"><b>Why ' + esc(row.term) + ' fits:</b> ' + esc(reason) + '</p>' +
      (correct ? '' : '<p class="match-why-not"><b>Why your choice (' + esc(chosen) + ') does not fit:</b> ' +
        esc(explanations[chosen][0]) + ' Compare that meaning with the specific clue above.</p>') + '</div>';
  }

  const host = document.getElementById('matching-view');
  let counts = {};
  let round;
  let pendingSize;
  let active = 0;

  function save() {
    try {
      localStorage.setItem(key, JSON.stringify({counts, round, active}));
    } catch {
      document.getElementById('storage-note').hidden = false;
    }
  }

  function validRound(r) {
    if (!r || !sizes.includes(r.size) || !Array.isArray(r.bank) || r.bank.length !== r.size ||
        !r.bank.every(name => cards.has(name)) || new Set(r.bank).size !== r.bank.length ||
        !Array.isArray(r.rows) || !r.rows.length || r.rows.length > r.size ||
        !Array.isArray(r.answers) || r.answers.length !== r.rows.length) return false;
    const assigned = r.answers.filter(Boolean);
    return r.rows.every(row => row && r.bank.includes(row.term) && Number.isInteger(row.variant) &&
      row.variant >= 0 && row.variant < 3) && new Set(r.rows.map(row => row.term)).size === r.rows.length &&
      r.answers.every(name => name === '' || r.bank.includes(name)) && new Set(assigned).size === assigned.length &&
      typeof r.graded === 'boolean' && (!r.graded || assigned.length === r.rows.length);
  }

  function restore() {
    try {
      const saved = JSON.parse(localStorage.getItem(key));
      if (!saved) return;
      for (const name of cards.keys()) {
        const count = saved.counts?.[name];
        if (Number.isSafeInteger(count) && count >= 0) counts[name] = count;
      }
      if (validRound(saved.round)) {
        round = saved.round;
        active = Number.isInteger(saved.active) && saved.active >= 0 && saved.active < round.rows.length ? saved.active : 0;
      }
    } catch { /* Missing or outdated data starts a fresh quiz. */ }
  }

  function newSet(size) {
    // Draw the least-practiced words first; shuffle ties and the two display orders.
    const pool = shuffle(names).sort((a,b) => (counts[a] || 0) - (counts[b] || 0));
    const selected = pool.slice(0, size);
    const rows = shuffle(selected).map(term => {
      const n = counts[term] || 0;
      const offset = names.indexOf(term);
      counts[term] = n + 1;
      return {term, variant:(n + offset) % 3};
    });
    const bank = shuffle(selected);
    if (bank.every((name,i) => rows[i].term === name)) bank.push(bank.shift());
    round = {size, bank, rows, answers:rows.map(() => ''), graded:false};
    active = 0;
    pendingSize = undefined;
    save();
  }

  const letter = i => String.fromCharCode(65 + i);
  const filled = () => round.answers.filter(Boolean).length;
  const isRight = i => round.answers[i] === round.rows[i].term;
  const byId = id => host.querySelector('#' + id);
  function rowHTML(row, i) {
    const card = cards.get(row.term);
    const number = i + 1;
    const options = round.bank.map((name, bankIndex) =>
      '<option value="' + esc(name) + '">' + letter(bankIndex) + '. ' + esc(name) + '</option>');
    const feedback = matchFeedback(row, i);
    const gradeClass = round.graded ? (isRight(i) ? ' correct' : ' incorrect') : '';
    return '<li class="match-row' + gradeClass + '" data-index="' + i + '">' +
      '<button class="match-number" type="button" data-activate="' + i + '" aria-label="Select definition ' + number + '"' +
      (round.graded ? ' disabled' : '') + '>' + number + '</button><div class="match-row-body">' +
      '<label class="match-definition" id="match-prompt-' + i + '" for="match-select-' + i + '">' +
      esc(card.quizDefinitions[row.variant]) + '</label><select class="match-select" id="match-select-' + i +
      '" data-row="' + i + '" aria-label="Word for definition ' + number + '" aria-describedby="match-prompt-' + i + '"' +
      (round.graded ? ' disabled' : '') + '><option value="">Choose a word</option>' + options.join('') +
      '</select>' + feedback + '</div></li>';
  }

  function render() {
    const correct = round.rows.filter((_,i) => isRight(i)).length;
    const total = round.rows.length;
    const isRetry = total < round.bank.length;
    const bankButtons = round.bank.map((word,i) => '<button type="button" class="match-word" data-word="' + esc(word) +
      '"' + (round.graded ? ' disabled' : '') + '><span class="match-letter" aria-hidden="true">' + letter(i) +
      '</span><span class="match-word-name">' + esc(word) + '</span></button>').join('');
    host.innerHTML = `
      <header class="match-heading"><div><div class="eyebrow">Empires vocabulary</div><h1 tabindex="-1">Word bank quiz</h1>
        <p>Match each numbered definition to a word in the bank. ${isRetry ? 'Some bank words will be left over.' : 'Use each word once.'}</p></div>
        <div class="match-size"><label for="match-size">Words per set</label><select id="match-size">
        ${sizes.map(n => '<option value="'+n+'"'+(round.size===n?' selected':'')+'>'+n+' words'+(n===20?' · full test':'')+'</option>').join('')}</select></div></header>
      <div id="match-reset" class="match-reset" hidden>
        <p>Start a new set and replace your unfinished answers?</p>
        <button type="button" class="primary" id="match-replace">Start new set</button>
        <button type="button" class="secondary" id="match-keep">Keep working</button></div>
      <div class="match-layout"><aside class="match-bank-panel" aria-labelledby="match-bank-title">
        <h2 id="match-bank-title">Word bank</h2><p id="match-bank-guide"></p>
        <div class="match-bank" id="match-bank">${bankButtons}</div></aside>
        <section class="match-sheet" aria-labelledby="match-sheet-title"><div class="match-sheet-head"><h2 id="match-sheet-title">${isRetry?'Missed definitions':'Definitions'}</h2>
        <span id="match-count"></span></div>
        ${round.graded ? '<div class="match-result" id="match-result" tabindex="-1" role="status"><strong>'+correct+' of '+total+' correct</strong><p>'+(correct===total?'Every definition has the right match. Read the explanations below to reinforce what you learned.':'Explanations appear under every definition, including why each missed choice does not fit.')+'</p></div>' : ''}
        <ol id="match-questions">${round.rows.map(rowHTML).join('')}</ol>
        <p id="match-message" role="status"></p><div class="match-actions">
        ${!round.graded ? '<button class="primary" type="button" id="match-check">Check answers</button>' :
          correct < total ? '<button class="primary" type="button" id="match-retry">Retry missed</button>' : ''}
        <button class="${round.graded && correct===total?'primary':'secondary'}" type="button" id="match-new">New set</button></div></section></div>`;
    syncControls();
  }

  function syncControls() {
    byId('match-count').textContent = filled() + ' of ' + round.rows.length + ' matched';
    byId('match-bank-guide').textContent = round.graded ? 'Letters match the choices on your sheet.' :
      'Tap a word for definition ' + (active + 1) + ', or use the menu under any definition.';
    for (const row of host.querySelectorAll('.match-row')) {
      const i = Number(row.dataset.index);
      row.classList.toggle('active', !round.graded && i === active);
      row.querySelector('select').value = round.answers[i];
      const number = row.querySelector('.match-number');
      if (!round.graded && i === active) number.setAttribute('aria-current','true');
      else number.removeAttribute('aria-current');
    }
    for (const chip of host.querySelectorAll('[data-word]')) {
      const at = round.answers.indexOf(chip.dataset.word);
      chip.classList.toggle('used', at !== -1);
      chip.title = at === -1 ? 'Available' : 'Used for definition ' + (at + 1);
      chip.setAttribute('aria-label', chip.dataset.word + (at === -1 ? ', available' : ', used for definition ' + (at + 1)));
    }
  }

  function assign(i, word, advance) {
    if (round.graded || (word && !round.bank.includes(word))) return;
    const previous = round.answers[i];
    const other = word ? round.answers.indexOf(word) : -1;
    if (other >= 0 && other !== i) round.answers[other] = previous;
    round.answers[i] = word;
    active = i;
    if (advance) {
      for (let step = 1; step < round.rows.length; step++) {
        const next = (i + step) % round.rows.length;
        if (!round.answers[next]) { active = next; break; }
      }
    }
    save();
    syncControls();
    const moved = other >= 0 && other !== i;
    const message = word ? word + ' matched to definition ' + (i+1) + '.' : 'Definition ' + (i+1) + ' cleared.';
    byId('match-message').textContent = moved ? message + ' Definition ' + (other + 1) +
      (previous ? ' now uses ' + previous + '.' : ' is now empty.') : message;
  }

  function showFresh(size) {
    newSet(size);
    render();
    host.querySelector('h1').focus();
    window.scrollTo(0,0);
  }

  let returnFocus = 'match-new';
  function requestFresh(size, trigger) {
    if (round.graded || !filled()) { showFresh(size); return; }
    returnFocus = trigger;
    pendingSize = size;
    byId('match-size').value = String(round.size);
    byId('match-reset').hidden = false;
    byId('match-keep').focus();
  }

  function grade() {
    if (round.graded) return;
    const empty = round.answers.indexOf('');
    if (empty >= 0) {
      byId('match-select-' + empty).focus();
      byId('match-message').textContent = 'Choose a word for each definition before checking. Definition ' + (empty+1) + ' still needs a match.';
      document.getElementById('status').textContent = byId('match-message').textContent;
      return;
    }
    round.graded = true;
    save();
    round.rows.forEach((row,i) => window.Empires.report(row.term, isRight(i)));
    window.Empires.playFeedback(round.rows.every((_,i) => isRight(i)));
    render();
    byId('match-result').focus();
  }

  function retry() {
    const missed = round.rows.filter((_,i) => !isRight(i));
    if (!round.graded || !missed.length) return;
    round = {...round, rows:shuffle(missed), answers:missed.map(() => ''), graded:false};
    active = 0;
    save();
    render();
    byId('match-select-0').focus();
  }

  host.addEventListener('focusin', event => {
    const control = event.target.closest('[data-row],[data-activate]');
    if (!control || !round || round.graded) return;
    active = Number(control.dataset.row ?? control.dataset.activate);
    syncControls();
  });
  host.addEventListener('change', event => {
    const el = event.target;
    if (el.id === 'match-size') requestFresh(Number(el.value), el.id);
    else if (el.matches('select[data-row]')) assign(Number(el.dataset.row), el.value, false);
  });
  host.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button || button.disabled) return;
    if (button.dataset.word) assign(active, button.dataset.word, true);
    else if (button.dataset.activate !== undefined) {
      active = Number(button.dataset.activate);
      syncControls();
      byId('match-message').textContent = 'Choose a bank word for definition ' + (active + 1) + '.';
    } else if (button.id === 'match-check') grade();
    else if (button.id === 'match-retry') retry();
    else if (button.id === 'match-new') requestFresh(round.size, button.id);
    else if (button.id === 'match-replace' && pendingSize) showFresh(pendingSize);
    else if (button.id === 'match-keep') {
      pendingSize = undefined;
      byId('match-reset').hidden = true;
      byId(returnFocus).focus();
    }
  });

  window.addEventListener('storage', event => {
    if (event.key !== key || !event.newValue) return;
    restore();
    pendingSize = undefined;
    if (!host.hidden && round) render();
  });
  restore();
  window.EmpiresMatching = {open() {
    if (!round) newSet(5);
    pendingSize = undefined;
    render();
  }};
})();
