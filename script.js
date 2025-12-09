// Animate skill bars when in viewport
const progressBars = document.querySelectorAll('.progress');

function animateSkills() {
  progressBars.forEach(bar => {
    const value = bar.getAttribute('data-progress');
    bar.style.width = value + '%';
  });
}

function isInViewport(element) {
  const rect = element.getBoundingClientRect();
  return (
    rect.top <= window.innerHeight &&
    rect.bottom >= 0
  );
}

window.addEventListener('scroll', () => {
  const skillsSection = document.querySelector('.skills-section');
  if (isInViewport(skillsSection)) {
    animateSkills();
  }
});

window.addEventListener('load', () => {
  animateSkills();
});
