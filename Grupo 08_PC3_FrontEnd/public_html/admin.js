document.addEventListener('DOMContentLoaded', function() {
  loadStatistics();
});

function loadStatistics() {
  // Obtener datos del localStorage o API
  const totalPatients = localStorage.getItem('totalPatients') || 0;
  const totalConsultations = localStorage.getItem('totalConsultations') || 0;
  const answeredConsultations = localStorage.getItem('answeredConsultations') || 0;

  // Actualizar el DOM
  document.getElementById('totalPatients').textContent = totalPatients;
  document.getElementById('totalConsultations').textContent = totalConsultations;
  document.getElementById('answeredConsultations').textContent = answeredConsultations;
}
