// Interacciones comunes. Edita el contenido y las respuestas en cada HTML.
document.querySelectorAll('[role="tablist"]').forEach(list => {
  const tabs = [...list.querySelectorAll('[role="tab"]')];

  function activate(tab) {
    tabs.forEach(item => {
      const selected = item === tab;
      item.setAttribute('aria-selected', selected);
      item.tabIndex = selected ? 0 : -1;
      const panel = document.getElementById(item.getAttribute('aria-controls'));
      panel.hidden = !selected;
    });
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activate(tab));
    tab.addEventListener('keydown', event => {
      let next;
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      if (event.key === 'ArrowLeft') next = (index + tabs.length - 1) % tabs.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = tabs.length - 1;
      if (next !== undefined) {
        event.preventDefault();
        activate(tabs[next]);
        tabs[next].focus();
      }
    });
  });
});

document.querySelectorAll('[data-carousel]').forEach(carousel => {
  const slides = [...carousel.querySelectorAll('[data-carousel-slide]')];
  const previous = carousel.querySelector('[data-carousel-previous]');
  const next = carousel.querySelector('[data-carousel-next]');
  const status = carousel.querySelector('[data-carousel-status]');
  let currentIndex = 0;

  function showSlide(index) {
    currentIndex = index;
    slides.forEach((slide, slideIndex) => {
      slide.hidden = slideIndex !== currentIndex;
      slide.setAttribute('aria-label', `Diapositiva ${slideIndex + 1} de ${slides.length}`);
    });
    previous.disabled = currentIndex === 0;
    next.disabled = currentIndex === slides.length - 1;
    status.textContent = `Diapositiva ${currentIndex + 1} de ${slides.length}`;
  }

  previous.addEventListener('click', () => showSlide(currentIndex - 1));
  next.addEventListener('click', () => showSlide(currentIndex + 1));
  showSlide(0);
});

document.querySelectorAll('form[data-quiz]').forEach(form => {
  form.querySelectorAll('fieldset').forEach((group, groupIndex) => {
    const labels = [...group.querySelectorAll('label')].filter(label =>
      label.querySelector('input[type="radio"]')
    );
    if (!labels.length) return;

    const instructions = document.createElement('p');
    instructions.className = 'drag-instructions';
    instructions.textContent = 'Arrastra una opción a la zona de respuesta. En móvil o con teclado, selecciona una opción y activa la zona.';

    const answer = document.createElement('div');
    answer.className = 'drag-answer-slot';
    answer.dataset.answerSlot = '';
    answer.tabIndex = 0;
    answer.setAttribute('role', 'group');
    answer.setAttribute('aria-label', 'Zona de respuesta. Selecciona una opción y activa esta zona para colocarla.');
    answer.textContent = 'Suelta aquí tu respuesta';

    const bank = document.createElement('div');
    bank.className = 'puzzle-pieces drag-options';
    bank.setAttribute('aria-label', 'Opciones disponibles');

    const pieces = labels.map((label, optionIndex) => {
      const input = label.querySelector('input[type="radio"]');
      const piece = document.createElement('button');
      piece.type = 'button';
      piece.className = 'puzzle-piece drag-option';
      piece.draggable = true;
      piece.dataset.optionId = `quiz-${groupIndex}-${optionIndex}`;
      piece.dataset.correct = input.dataset.correct === 'true' ? 'true' : 'false';
      piece.textContent = label.textContent.trim();
      piece.setAttribute('aria-label', `Seleccionar opción: ${piece.textContent}`);
      bank.appendChild(piece);
      label.remove();
      return piece;
    });

    const legend = group.querySelector('legend');
    if (legend) {
      legend.insertAdjacentElement('afterend', instructions);
      instructions.insertAdjacentElement('afterend', answer);
    } else {
      group.prepend(answer);
      group.prepend(instructions);
    }
    answer.insertAdjacentElement('afterend', bank);

    let selectedPiece = null;
    function clearSelection() {
      if (selectedPiece) selectedPiece.classList.remove('is-selected');
      selectedPiece = null;
    }
    function returnToBank(piece) {
      bank.appendChild(piece);
      answer.classList.remove('has-piece');
      answer.textContent = 'Suelta aquí tu respuesta';
      answer.dataset.answered = 'false';
      answer.setAttribute('aria-label', 'Zona de respuesta. Selecciona una opción y activa esta zona para colocarla.');
    }
    function placePiece(piece) {
      const existing = answer.querySelector('[data-option-id]');
      if (existing && existing !== piece) bank.appendChild(existing);
      answer.textContent = '';
      answer.appendChild(piece);
      answer.classList.add('has-piece');
      answer.dataset.answered = 'true';
      answer.setAttribute('aria-label', `Respuesta seleccionada: ${piece.textContent}. Activa para quitarla.`);
      clearSelection();
    }

    pieces.forEach(piece => {
      piece.addEventListener('click', event => {
        event.stopPropagation();
        if (piece.parentElement === answer) {
          returnToBank(piece);
          clearSelection();
          return;
        }
        clearSelection();
        selectedPiece = piece;
        piece.classList.add('is-selected');
      });
      piece.addEventListener('dragstart', event => {
        clearSelection();
        event.dataTransfer.setData('text/plain', piece.dataset.optionId);
        event.dataTransfer.effectAllowed = 'move';
      });
    });

    answer.addEventListener('click', () => {
      if (selectedPiece) {
        placePiece(selectedPiece);
      } else {
        const existing = answer.querySelector('[data-option-id]');
        if (existing) returnToBank(existing);
      }
    });
    answer.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        answer.click();
      }
    });
    answer.addEventListener('dragover', event => {
      event.preventDefault();
      answer.classList.add('is-over');
    });
    answer.addEventListener('dragleave', () => answer.classList.remove('is-over'));
    answer.addEventListener('drop', event => {
      event.preventDefault();
      answer.classList.remove('is-over');
      const optionId = event.dataTransfer.getData('text/plain');
      const piece = pieces.find(item => item.dataset.optionId === optionId);
      if (piece) placePiece(piece);
    });
    bank.addEventListener('dragover', event => event.preventDefault());
    bank.addEventListener('drop', event => {
      event.preventDefault();
      const optionId = event.dataTransfer.getData('text/plain');
      const piece = pieces.find(item => item.dataset.optionId === optionId);
      if (piece) returnToBank(piece);
    });
  });

  form.addEventListener('submit', event => {
    event.preventDefault();
    let score = 0;
    const groups = [...form.querySelectorAll('fieldset')];

    groups.forEach(group => {
      const chosen = group.querySelector('.drag-answer-slot [data-option-id]');
      const feedback = group.querySelector('[role="status"]');
      const correct = Boolean(chosen && chosen.dataset.correct === 'true');
      if (correct) score++;
      const prefix = correct ? 'Correcto. ' : 'Revisa tu respuesta. ';
      if (feedback) feedback.textContent = prefix + group.dataset.explanation;
    });

    const result = form.querySelector('[data-result]');
    if (result) {
      result.textContent =
        `Resultado: ${score} de ${groups.length}. Puedes cambiar tus respuestas y volver a revisar.`;
    }
  });

  form.addEventListener('reset', () => {
    form.querySelectorAll('.drag-answer-slot').forEach(answer => {
      const bank = answer.parentElement.querySelector('.drag-options');
      const piece = answer.querySelector('[data-option-id]');
      if (piece && bank) bank.appendChild(piece);
      answer.classList.remove('has-piece', 'is-over');
      answer.dataset.answered = 'false';
      answer.setAttribute('aria-label', 'Zona de respuesta. Selecciona una opción y activa esta zona para colocarla.');
      answer.textContent = 'Suelta aquí tu respuesta';
    });
    form.querySelectorAll('.drag-option.is-selected').forEach(piece => {
      piece.classList.remove('is-selected');
    });
    form.querySelectorAll('[role="status"]').forEach(element => {
      element.textContent = '';
    });
  });
});

document.querySelectorAll('[data-matching]').forEach(matching => {
  const rows = [...matching.querySelectorAll('.matching-row')];
  const feedback = matching.querySelector('[data-matching-feedback]');
  const checkButton = matching.querySelector('[data-matching-check]');
  const resetButton = matching.querySelector('[data-matching-reset]');
  const selects = [...matching.querySelectorAll('select[data-match]')];
  if (!selects.length) return;

  const bank = document.createElement('div');
  bank.className = 'puzzle-pieces drag-options';
  bank.setAttribute('aria-label', 'Opciones para relacionar');
  const options = [...selects[0].options].filter(option => option.value);
  const pieces = options.map((option, index) => {
    const piece = document.createElement('button');
    piece.type = 'button';
    piece.className = 'puzzle-piece drag-option';
    piece.draggable = true;
    piece.dataset.matchValue = option.value;
    piece.dataset.optionId = `matching-${index}`;
    piece.textContent = option.textContent.trim();
    piece.setAttribute('aria-label', `Seleccionar opción: ${piece.textContent}`);
    bank.appendChild(piece);
    return piece;
  });

  const instructions = document.createElement('p');
  instructions.className = 'drag-instructions';
  instructions.textContent = 'Arrastra cada opción a la situación correspondiente. En móvil o con teclado, selecciona una opción y activa una zona.';
  rows[0].before(instructions);
  rows.forEach((row, index) => {
    const select = row.querySelector('select[data-match]');
    const prompt = row.querySelector('span');
    const label = document.createElement('div');
    label.className = 'drag-answer-slot';
    label.dataset.matchSlot = '';
    label.dataset.match = select.dataset.match;
    label.dataset.rowIndex = String(index);
    label.tabIndex = 0;
    label.setAttribute('role', 'group');
    label.setAttribute('aria-label', `${prompt.textContent} Zona para soltar una opción.`);
    label.textContent = 'Suelta aquí';
    const rowContainer = document.createElement('div');
    rowContainer.className = row.className;
    row.replaceWith(rowContainer);
    rowContainer.append(prompt, label);
    rows[index] = rowContainer;
  });
  rows[rows.length - 1].insertAdjacentElement('afterend', bank);

  let selectedPiece = null;
  function clearSelection() {
    if (selectedPiece) selectedPiece.classList.remove('is-selected');
    selectedPiece = null;
  }
  function clearSlot(slot) {
    slot.classList.remove('has-piece', 'is-correct', 'is-wrong', 'is-over');
    slot.textContent = 'Suelta aquí';
    slot.dataset.answered = 'false';
    slot.setAttribute(
      'aria-label',
      `${rows[Number(slot.dataset.rowIndex)].querySelector('span').textContent} Zona para soltar una opción.`
    );
  }
  function returnToBank(piece) {
    const oldSlot = piece.parentElement;
    if (oldSlot && oldSlot.matches('[data-match-slot]')) clearSlot(oldSlot);
    bank.appendChild(piece);
  }
  function placePiece(piece, slot) {
    const alreadyPlaced = matching.querySelector(`[data-match-slot] [data-option-id="${piece.dataset.optionId}"]`);
    if (alreadyPlaced && alreadyPlaced !== piece) {
      const oldSlot = alreadyPlaced.parentElement;
      clearSlot(oldSlot);
      bank.appendChild(alreadyPlaced);
    }
    const occupying = slot.querySelector('[data-option-id]');
    if (occupying && occupying !== piece) bank.appendChild(occupying);
    slot.textContent = '';
    slot.appendChild(piece);
    slot.classList.add('has-piece');
    slot.classList.remove('is-correct', 'is-wrong');
    slot.dataset.answered = 'true';
    slot.setAttribute('aria-label', `Respuesta: ${piece.textContent}. Activa para quitarla.`);
    clearSelection();
  }

  pieces.forEach(piece => {
    piece.addEventListener('click', event => {
      event.stopPropagation();
      if (piece.parentElement.matches('[data-match-slot]')) {
        returnToBank(piece);
        clearSelection();
        return;
      }
      clearSelection();
      selectedPiece = piece;
      piece.classList.add('is-selected');
    });
    piece.addEventListener('dragstart', event => {
      clearSelection();
      event.dataTransfer.setData('text/plain', piece.dataset.optionId);
      event.dataTransfer.effectAllowed = 'move';
    });
  });

  const slots = [...matching.querySelectorAll('[data-match-slot]')];
  slots.forEach(slot => {
    slot.addEventListener('click', () => {
      if (selectedPiece) {
        placePiece(selectedPiece, slot);
      } else {
        const piece = slot.querySelector('[data-option-id]');
        if (piece) returnToBank(piece);
      }
    });
    slot.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        slot.click();
      }
    });
    slot.addEventListener('dragover', event => {
      event.preventDefault();
      slot.classList.add('is-over');
    });
    slot.addEventListener('dragleave', () => slot.classList.remove('is-over'));
    slot.addEventListener('drop', event => {
      event.preventDefault();
      slot.classList.remove('is-over');
      const optionId = event.dataTransfer.getData('text/plain');
      const piece = pieces.find(item => item.dataset.optionId === optionId);
      if (piece) placePiece(piece, slot);
    });
  });
  bank.addEventListener('dragover', event => event.preventDefault());
  bank.addEventListener('drop', event => {
    event.preventDefault();
    const optionId = event.dataTransfer.getData('text/plain');
    const piece = pieces.find(item => item.dataset.optionId === optionId);
    if (piece) returnToBank(piece);
  });

  checkButton.addEventListener('click', () => {
    const complete = slots.every(slot => slot.querySelector('[data-option-id]'));
    if (!complete) {
      feedback.textContent = `Selecciona una opción en las ${rows.length} situaciones.`;
      return;
    }

    let correctCount = 0;
    rows.forEach(row => {
      const slot = row.querySelector('[data-match-slot]');
      const piece = slot.querySelector('[data-option-id]');
      const correct = piece.dataset.matchValue === slot.dataset.match;
      slot.classList.remove('is-correct', 'is-wrong');
      slot.classList.add(correct ? 'is-correct' : 'is-wrong');
      if (correct) correctCount++;
    });

    feedback.textContent = correctCount === rows.length
      ? `Correcto. Elegiste el formato adecuado en las ${rows.length} situaciones.`
      : `Obtienes ${correctCount} de ${rows.length} respuestas correctas. Revisa las opciones marcadas en rojo.`;
  });

  resetButton.addEventListener('click', () => {
    pieces.forEach(piece => {
      bank.appendChild(piece);
    });
    slots.forEach(slot => {
      clearSlot(slot);
    });
    clearSelection();
    feedback.textContent = '';
  });
});

document.querySelectorAll('[data-puzzle]').forEach(puzzle => {
    const bank = puzzle.querySelector('[data-piece-bank]');
    const slots = [...puzzle.querySelectorAll('[data-slot]')];
    const pieces = [...puzzle.querySelectorAll('[data-piece]')];
    const feedback = puzzle.querySelector('[data-puzzle-feedback]');
    let selectedPiece = null;

    slots.forEach(slot => {
      slot.dataset.placeholder = slot.textContent.trim();
      slot.setAttribute('role', 'button');
      slot.setAttribute('tabindex', '0');
      slot.setAttribute('aria-label', `Posición de rompecabezas: ${slot.dataset.placeholder}`);
    });

    function clearSelection() {
      if (selectedPiece) selectedPiece.classList.remove('is-selected');
      selectedPiece = null;
    }

    function moveToSlot(piece, slot) {
      const occupied = slot.querySelector('[data-piece]');
      if (occupied) moveToBank(occupied);
      slot.textContent = '';
      slot.appendChild(piece);
      slot.classList.add('has-piece');
    }

    function moveToBank(piece) {
      const oldSlot = piece.parentElement;
      if (oldSlot && oldSlot.matches('[data-slot]')) {
        oldSlot.classList.remove('has-piece');
        oldSlot.textContent = oldSlot.dataset.placeholder;
      }
      bank.appendChild(piece);
    }

    pieces.forEach(piece => {
      piece.setAttribute('aria-label', `Seleccionar pieza ${piece.textContent.trim()}`);
      piece.addEventListener('click', event => {
        event.stopPropagation();
        if (selectedPiece === piece) {
          clearSelection();
          return;
        }
        clearSelection();
        selectedPiece = piece;
        piece.classList.add('is-selected');
      });
      piece.addEventListener('dragstart', event => {
        clearSelection();
        event.dataTransfer.setData('text/plain', piece.dataset.piece);
        event.dataTransfer.effectAllowed = 'move';
    });
    });

    slots.forEach(slot => {
      slot.addEventListener('click', () => {
        if (selectedPiece) {
          moveToSlot(selectedPiece, slot);
          clearSelection();
          feedback.textContent = '';
        } else {
          const occupied = slot.querySelector('[data-piece]');
          if (occupied) {
            moveToBank(occupied);
            feedback.textContent = '';
          }
        }
      });
      slot.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          slot.click();
        }
      });
      slot.addEventListener('dragover', event => {
        event.preventDefault();
        slot.classList.add('is-over');
      });
      slot.addEventListener('dragleave', () => slot.classList.remove('is-over'));
      slot.addEventListener('drop', event => {
        event.preventDefault();
        slot.classList.remove('is-over');
        const value = event.dataTransfer.getData('text/plain');
        const piece = pieces.find(item => item.dataset.piece === value);
        if (piece) moveToSlot(piece, slot);
      });
    });

    bank.addEventListener('dragover', event => {
      event.preventDefault();
    });
    bank.addEventListener('drop', event => {
      event.preventDefault();
      const value = event.dataTransfer.getData('text/plain');
      const piece = pieces.find(item => item.dataset.piece === value);
      if (piece) moveToBank(piece);
    });

    puzzle.querySelector('[data-puzzle-reset]').addEventListener('click', () => {
      clearSelection();
      pieces.forEach(piece => moveToBank(piece));
      feedback.textContent = '';
    });

    puzzle.querySelector('[data-puzzle-check]').addEventListener('click', () => {
      const complete = slots.every(slot => slot.querySelector('[data-piece]'));
      if (!complete) {
        feedback.textContent = 'Coloca todas las piezas antes de comprobar.';
        return;
      }

      const correct = slots.every(slot => {
        const piece = slot.querySelector('[data-piece]');
        return piece && piece.dataset.piece === slot.dataset.correct;
      });

      feedback.textContent = correct
        ? 'Correcto. Las piezas forman la estructura adecuada en APA 7.'
        : 'No todavía. Observa el orden y vuelve a intentarlo.';
    });
});
