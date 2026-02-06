document.getElementById('date').innerHTML = new Date().toDateString();

setInterval(() => {
    document.getElementById('time').innerHTML = new Date().toLocaleTimeString();
},1000);

let a = 999 ;
let b = 899 ;
let c = 1999 ;

console.log(a + b + c);

(() => {
  const forms = document.querySelectorAll('.needs-validation')

  forms.forEach(form => {
    form.addEventListener('submit', event => {

      if (!form.checkValidity()) {
        event.preventDefault()
      } else {
        event.preventDefault()

        const confirmSubmit = confirm("Are you sure you want to submit the signup form?");
        if (confirmSubmit) {
          alert("Signup successful!");
          form.submit(); // real submit
        }
      }

      form.classList.add('was-validated')
    })
  })
})();




