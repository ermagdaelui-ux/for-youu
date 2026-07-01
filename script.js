function login(){

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if(username=="Arlyn Palermo" && password=="Forever123"){

        document.getElementById("message").innerHTML =
        "❤️ Login Successful! Welcome! ❤️";

        setTimeout(function(){

            window.location.href="surprise.html";

        },2000);

    }

    else{

        document.getElementById("message").innerHTML =
        "❌ Wrong Username or Password";

    }

}