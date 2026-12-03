// One shared script: each section runs only if its controls exist on the page.
const topicFilter = document.querySelector('#topic-filter');

if (topicFilter) {
  const cards = document.querySelectorAll('[data-topic]');
  const filterStatus = document.querySelector('#filter-status');
  document.querySelector('#topic-filters').hidden = false;
  topicFilter.value = 'all';

  // Compare each card's topic with the dropdown, then report the result count.
  function filterResources() {
    let count = 0;
    cards.forEach(function (card) {
      const matches = topicFilter.value === 'all' || card.dataset.topic === topicFilter.value;
      card.hidden = !matches;
      if (matches) count += 1;
    });
    filterStatus.textContent = 'Showing ' + count + (count === 1 ? ' resource.' : ' resources.');
  }

  topicFilter.addEventListener('change', filterResources);
  filterResources();
}

const checklist = document.querySelector('#session-checklist');

if (checklist) {
  const boxes = checklist.querySelectorAll('input[type="checkbox"]');
  const status = document.querySelector('#checklist-status');
  const progress = document.querySelector('#session-progress');
  const message = document.querySelector('#session-message');
  const storageNote = document.querySelector('#storage-note');
  // Keep the original key and IDs so earlier saved ticks still work.
  const storageKey = 'first-take-checklist-v1';
  document.querySelector('#progress-summary').hidden = false;

  function restoreProgress() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
      if (!Array.isArray(saved) || !saved.every(function (id) { return typeof id === 'string'; })) {
        throw new Error('Saved progress must be a list of IDs.');
      }
      boxes.forEach(function (box) {
        box.checked = saved.includes(box.id);
      });
      storageNote.textContent = saved.length > 0
        ? 'Your saved ticks have been restored. Progress stays in this browser.'
        : 'Your ticks will be saved in this browser. They are not sent anywhere.';
    } catch (error) {
      storageNote.textContent = 'Saved progress could not be loaded. You can still use the checklist for this visit.';
    }
  }

  // Collect completed steps and update the counter, bar, and encouragement.
  function updateProgress() {
    const checkedIds = [];
    boxes.forEach(function (box) {
      if (box.checked) checkedIds.push(box.id);
    });
    const count = checkedIds.length;
    status.textContent = count + ' of ' + boxes.length + ' steps complete.';
    progress.max = boxes.length;
    progress.value = count;
    progress.textContent = status.textContent;
    if (count === boxes.length) {
      message.textContent = 'You finished your first take. Keep that idea and build on it next time!';
    } else if (count > 0) {
      message.textContent = 'Nice progress. Take your time with the remaining steps.';
    } else {
      message.textContent = 'Start small. Choose a tool you already have.';
    }
    return checkedIds;
  }

  function saveProgress() {
    const checkedIds = updateProgress();
    try {
      localStorage.setItem(storageKey, JSON.stringify(checkedIds));
      storageNote.textContent = 'Progress saved in this browser. You can come back and continue.';
    } catch (error) {
      storageNote.textContent = 'This browser could not save your ticks. The checklist still works for this visit.';
    }
  }

  restoreProgress();
  updateProgress();
  checklist.addEventListener('change', saveProgress);
}
