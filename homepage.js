const filter = document.querySelector('.publication-filter');
const buttons = filter.querySelectorAll('button');
const additionalPublications = document.querySelectorAll('[data-additional]');

function showPublications(showAll) {
  for (const publication of additionalPublications) {
    publication.hidden = !showAll;
  }

  for (const button of buttons) {
    button.setAttribute('aria-pressed', String(button.hasAttribute('data-show-all') === showAll));
  }
}

function revealLinkedPublication() {
  const target = document.getElementById(window.location.hash.slice(1));
  if (target?.matches('[data-additional]')) {
    showPublications(true);
    target.scrollIntoView();
  }
}

for (const button of buttons) {
  button.addEventListener('click', () => showPublications(button.hasAttribute('data-show-all')));
}

showPublications(false);
revealLinkedPublication();
window.addEventListener('hashchange', revealLinkedPublication);
filter.hidden = false;
