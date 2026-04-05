function registrar(){
  console.log("=== REGISTRAR FUNCTION CALLED ===");
  
  // Paso 1: Obtener elementos
  const usuarioInput = document.getElementById("usuario");
  const nombreInput = document.getElementById("nombre");
  const apellidoInput = document.getElementById("apellido");
  const passwordInput = document.getElementById("password");
  
  console.log("Elementos encontrados:", {
    usuario: usuarioInput ? "✓" : "✗",
    nombre: nombreInput ? "✓" : "✗",
    apellido: apellidoInput ? "✓" : "✗",
    password: passwordInput ? "✓" : "✗"
  });

  // Paso 2: Validar campos no vacíos
  if (!usuarioInput?.value || !nombreInput?.value || !apellidoInput?.value || !passwordInput?.value) {
    console.error("Campos vacíos detectados");
    alert("Todos los campos son obligatorios");
    return;
  }

  // Paso 3: Validar longitud contraseña
  if (passwordInput.value.length < 6) {
    console.error("Contraseña muy corta");
    alert("La contraseña debe tener al menos 6 caracteres");
    return;
  }

  // Paso 4: Preparar datos
  const datos = {
    usuario: usuarioInput.value,
    nombre: nombreInput.value,
    apellido: apellidoInput.value,
    password: passwordInput.value
  };
  
  console.log("Datos a enviar:", datos);

  // Paso 5: Enviar fetch
  console.log("Iniciando fetch a /api/registro...");
  
  fetch("/api/registro", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(datos)
  })
    .then(response => {
      console.log("Respuesta recibida, status:", response.status);
      return response.json();
    })
    .then(data => {
      console.log("Datos JSON parsedos:", data);
      alert(data.mensaje);
      
      if (data.mensaje === "Usuario registrado") {
        console.log("Redirigiedo a index.html...");
        window.location = "index.html";
      } else {
        console.log("No se redirige porque mensaje no es 'Usuario registrado'");
      }
    })
    .catch(error => {
      console.error("ERROR en fetch:", error);
      alert("Error al registrar: " + error.message);
    });
}
