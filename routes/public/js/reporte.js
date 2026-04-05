fetch("/api/libros")
.then(res=>res.json())
.then(data=>{

// Contar libros por género
let generos = {};
data.forEach(libro => {
  if(generos[libro.genero]){
    generos[libro.genero]++;
  }else{
    generos[libro.genero] = 1;
  }
});

let labels = Object.keys(generos);
let valores = Object.values(generos);

// Crear gráfico
new Chart(document.getElementById("grafico"),{
  type:"bar",
  data:{
    labels:labels,
    datasets:[{
      label:"Cantidad de Libros por Género",
      data:valores,
      backgroundColor: [
        '#FF6384',
        '#36A2EB',
        '#FFCE56',
        '#4BC0C0',
        '#9966FF',
        '#FF9F40',
        '#FF6384',
        '#C9CBCF'
      ]
    }]
  },
  options:{
    scales:{
      y:{
        beginAtZero: true
      }
    }
  }
});

// Poblar la tabla del reporte
let tablaReporte = document.getElementById("tabla-reporte");
tablaReporte.innerHTML = "";
data.forEach(libro => {
    tablaReporte.innerHTML += `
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
    </tr>
    `;
});

});

function exportarPDF(){
const reporte = document.getElementById("reporte");

html2canvas(reporte).then(canvas => {

const imgData = canvas.toDataURL("image/png");

const { jsPDF } = window.jspdf;

const pdf = new jsPDF();

const imgWidth = 190;
const imgHeight = canvas.height * imgWidth / canvas.width;

pdf.addImage(imgData,'PNG',10,10,imgWidth,imgHeight);

pdf.save("reporte_libros.pdf");

});

}
