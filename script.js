
    // Función para mostrar calculadoras
    function showCalculator(id) {
      document.getElementById("menu").classList.remove("active");
      document.getElementById(id).classList.add("active");
    }

    // Función para regresar al menú
    function goBack() {
      document.querySelectorAll(".container").forEach(div => div.classList.remove("active"));
      document.getElementById("menu").classList.add("active");
    }

   