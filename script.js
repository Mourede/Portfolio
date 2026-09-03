// Run only after the page is fully parsed, and guard every lookup.
document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('nav');

  // Mobile menu toggle — only wire up if both elements exist
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open);
    });

    // Close the menu after tapping a link (mobile)
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', false);
      });
    });
  }

  // Resume placeholder link
  document.querySelectorAll('.js-resume').forEach(function (link) {
    link.addEventListener('click', function (e) {
      if (link.getAttribute('href') === '#') {
        e.preventDefault();
        alert('Add your resume PDF: upload resume.pdf to the repo and set the link href to "resume.pdf".');
      }
    });
  });
});
