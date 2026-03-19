function login(){

fetch("/api/login",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({
usuario:usuario.value,
password:password.value
})
})
.then(res=>res.json())
.then(data=>{

if(data.status=="ok"){
window.location="dashboard.html";
}else{
alert("Datos incorrectos");
}

});

}