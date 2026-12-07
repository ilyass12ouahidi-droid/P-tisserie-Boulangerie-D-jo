function showSection(sectionId, clickedBtn) {
  document.querySelectorAll('.page-section').forEach(section => {
    section.classList.remove('active');
  });

  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.classList.remove('active');
  });

  document.getElementById(sectionId).classList.add('active');

  if (clickedBtn) {
    clickedBtn.classList.add('active');
  }
}