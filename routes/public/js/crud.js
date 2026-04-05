function cargar(){
  console.log("=== CARGANDO LIBROS ===");
  fetch("/api/libros")
    .then(res=>{
      console.log("Respuesta cargar status", res.status);
      return res.json();
    })
    .then(data=>{
      console.log("Datos cargados:", data.length, "libros");
      let tabla = document.getElementById("tabla");
      tabla.innerHTML="";

      data.forEach(libro=>{
        tabla.innerHTML+=`
        <tr>
          <td>${libro.id}</td>
          <td>${libro.titulo}</td>
          <td>${libro.autor}</td>
          <td>${libro.isbn}</td>
          <td>${libro.año}</td>
          <td>$${parseFloat(libro.precio).toFixed(2)}</td>
          <td>${libro.cantidad}</td>
          <td>${libro.editorial}</td>
          <td>${libro.genero}</td>
          <td>
            <button onclick="editar(${libro.id},'${libro.titulo}','${libro.autor}','${libro.isbn}',${libro.año},${libro.precio},${libro.cantidad},'${libro.editorial}','${libro.genero}')" class="btn btn-primary btn-sm">Editar</button>
            <button onclick="eliminar(${libro.id})" class="btn btn-danger btn-sm">Eliminar</button>
          </td>
        </tr>
        `;
      });
    })
    .catch(err=>{
      console.error("Error al cargar libros:", err);
    });
}

function guardar(){
  let titulo = document.getElementById("titulo").value;
  let autor = document.getElementById("autor").value;
  let isbn = document.getElementById("isbn").value;
  let año = document.getElementById("año").value;
  let precio = document.getElementById("precio").value;
  let cantidad = document.getElementById("cantidad").value;
  let editorial = document.getElementById("editorial").value;
  let genero = document.getElementById("genero").value;

  if(!titulo || !autor || !isbn || !año || !precio || !cantidad || !editorial || !genero){
    alert("Todos los campos son obligatorios");
    return;
  }

  fetch("/api/libros",{
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify({
      titulo:titulo,
      autor:autor,
      isbn:isbn,
      año:año,
      precio:precio,
      cantidad:cantidad,
      editorial:editorial,
      genero:genero
    })
  })
  .then(res=>res.json())
  .then(data=>{
    alert(data.mensaje);
    limpiar();
    cargar();
  });
}

function editar(id, titulo, autor, isbn, año, precio, cantidad, editorial, genero){
  document.getElementById("id").value = id;
  document.getElementById("titulo").value = titulo;
  document.getElementById("autor").value = autor;
  document.getElementById("isbn").value = isbn;
  document.getElementById("año").value = año;
  document.getElementById("precio").value = precio;
  document.getElementById("cantidad").value = cantidad;
  document.getElementById("editorial").value = editorial;
  document.getElementById("genero").value = genero;
}

function actualizar(){
  let id = document.getElementById("id").value;
  
  if(!id){
    alert("Selecciona un libro para actualizar");
    return;
  }

  let titulo = document.getElementById("titulo").value;
  let autor = document.getElementById("autor").value;
  let isbn = document.getElementById("isbn").value;
  let año = document.getElementById("año").value;
  let precio = document.getElementById("precio").value;
  let cantidad = document.getElementById("cantidad").value;
  let editorial = document.getElementById("editorial").value;
  let genero = document.getElementById("genero").value;

  fetch("/api/libros/"+id,{
    method:"PUT",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify({
      titulo:titulo,
      autor:autor,
      isbn:isbn,
      año:año,
      precio:precio,
      cantidad:cantidad,
      editorial:editorial,
      genero:genero
    })
  })
  .then(res=>res.json())
  .then(data=>{
    alert(data.mensaje);
    limpiar();
    cargar();
  });
}

function eliminar(id){
  if(confirm("¿Estás seguro de que deseas eliminar este libro?")){
    fetch("/api/libros/"+id,{
      method:"DELETE"
    })
    .then(res=>res.json())
    .then(data=>{
      alert(data.mensaje);
      cargar();
    });
  }
}

function limpiar(){
  document.getElementById("id").value = "";
  document.getElementById("titulo").value = "";
  document.getElementById("autor").value = "";
  document.getElementById("isbn").value = "";
  document.getElementById("año").value = "";
  document.getElementById("precio").value = "";
  document.getElementById("cantidad").value = "";
  document.getElementById("editorial").value = "";
  document.getElementById("genero").value = "";
}

function buscar(){
  let query = document.getElementById("busqueda").value.trim();
  
  if(!query){
    alert("Ingresa un término de búsqueda");
    return;
  }

  const url = "/api/libros/buscar?q=" + encodeURIComponent(query);
  console.log("Buscando en URL:", url);

  fetch(url)
    .then(res=>{
      console.log("Respuesta búsqueda status", res.status);
      return res.json();
    })
    .then(data=>{
      let tabla = document.getElementById("tabla");
      tabla.innerHTML="";

      if(data.length === 0){
        tabla.innerHTML="<tr><td colspan='10' class='text-center'>No se encontraron libros</td></tr>";
        return;
      }

      data.forEach(libro=>{
        tabla.innerHTML+=`
        <tr>
          <td>${libro.id}</td>
          <td>${libro.titulo}</td>
          <td>${libro.autor}</td>
          <td>${libro.isbn}</td>
          <td>${libro.año}</td>
          <td>$${parseFloat(libro.precio).toFixed(2)}</td>
          <td>${libro.cantidad}</td>
          <td>${libro.editorial}</td>
          <td>${libro.genero}</td>
          <td>
            <button onclick="editar(${libro.id},'${libro.titulo}','${libro.autor}','${libro.isbn}',${libro.año},${libro.precio},${libro.cantidad},'${libro.editorial}','${libro.genero}')" class="btn btn-primary btn-sm">Editar</button>
            <button onclick="eliminar(${libro.id})" class="btn btn-danger btn-sm">Eliminar</button>
          </td>
        </tr>
        `;
      });
    })
    .catch(err=>{
      console.error("Error en búsqueda:", err);
      alert("Error al buscar libros");
    });
}

window.onload = cargar;

