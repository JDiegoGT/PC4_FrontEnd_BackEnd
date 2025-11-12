document.addEventListener("DOMContentLoaded", () => {
  const optionPaciente = document.getElementById("option-paciente");
  const optionMedico = document.getElementById("option-medico");

  optionPaciente.addEventListener("click", () => {
    window.location.href = "register-paciente.html";
  });

  optionMedico.addEventListener("click", () => {
    window.location.href = "register-medico.html";
  });
});
