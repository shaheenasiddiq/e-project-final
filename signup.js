let name=document.querySelector('#username');
let email=document.querySelector('#email');
let password=document.querySelector('#password');
let confirmpassword=document.querySelector('#confirmpassword');
let btn=document.querySelector('#btn');
let cb=document.querySelector('#cb');
let studentdata=[]
cb.addEventListener('click',()=>{
    if (cb.checked) {
        password.type='text'
         confirmpassword.type='text'
    }
    else{
        password.type='password'
         confirmpassword.type='password'
    }
})
btn.addEventListener('click',()=>{
    if (name.value==''&&email.value==''&&password.value==''&&confirmpassword.value=='') {
        alert('Enter your detail');
        return;
    }
    if (password.value!=confirmpassword.value) {
        alert('password incorrect');
        return;
    }
   let userinput ={
        name:name.value,
        email:email.value,
         password:password.value,
        confirmpassword:confirmpassword.value,

    }
   

        studentdata.push(userinput);
      
        localStorage.setItem('data',JSON.stringify(studentdata));



        name.value="";
        email.value="";
        password.value="";
        confirmpassword.value="";
    

})
function login(){

let email=document.querySelector('#email')
let password=document.querySelector('#password')
let userdata=JSON.parse(localStorage.getItem('data'))
if(userdata.find(value=>value.email==email.value&&value.password==password.value)){
setTimeout(function(){
    window.location.href="index.html";
},0.5000)
}
else{
    alert('incorrect plzz check your email and password')
}
}

  