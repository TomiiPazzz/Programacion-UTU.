function miFuncion(event) {
    event.preventDefault();

   const email = document.getElementById('exampleInputEmail1');
   const emailContent = email.value;
   const password = document.getElementById('exampleInputPassword1');
   const passwordContent = password.value;
    const form = document.getElementById("form");
    const textoExito = document.getElementById("succesful")
   if(emailContent == "test@test.com" || passwordContent == "1234"){
    form.style.display="none";
    textoExito.classList.remove("oculto")

   }else{
    alert("Incorrecto")
   }
  }