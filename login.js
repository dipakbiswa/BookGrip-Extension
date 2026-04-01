
    window.addEventListener("DOMContentLoaded", (event) => {

        event.preventDefault();

        //login if already login
        chrome.storage.local.get(["is_login", "email", "password"]).then((result) => {

            const login = "https://app.bookgrip.com/api/login";

                fetch(login, {
                    method: "POST",
                    headers: {
                        Accept: "application/json, text/plain, */*",
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        email: result.email,
                        password: result.password,
                    }),
                })
                .then((response) => response.json())
                .then((data) => {
                    console.log(data);
                    // code here //
                    let is_paid = data['data']['is_paid'];
                    if(result.is_login == true && is_paid == 1){
                        window.location.replace("popup.html");
                    }
                })
                .catch((err) => {
                    console.log(err);
                });

            
        });


        
        const button = document.getElementById('signin');
        document.querySelector(".loader").style.display = "none";
        if (button) {
          button.addEventListener('click', function(){
            document.querySelector(".loader").style.display = "block";
            var email = document.getElementById("email");
            var password = document.getElementById("password");

            const login = "https://app.bookgrip.com/api/login";

            fetch(login, {
                method: "POST",
                headers: {
                    Accept: "application/json, text/plain, */*",
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    email: email.value,
                    password: password.value,
                }),
            })
                .then((response) => response.json())
                .then((data) => {
                    console.log(data);
                    // code here //
                    if(data['success']){
                        if(data['data']['is_paid'] === 1){
                            chrome.storage.local.set({ is_login: true, email: email.value, password: password.value }).then(() => {
                                window.location.replace("popup.html");
                            });
                        }
                        else{
                            window.location.replace("upgrade.html");
                        } 
                    }
                    else{
                        document.querySelector(".wrongpass").style.display = "block";
                        document.querySelector(".logdiv").style.display = "flex";
                        document.querySelector(".loader").style.display = "none";
                    }
                })
                .catch((err) => {
                    console.log(err);
                });


          }, false);
        }
    });

// chrome.storage.local.get(["is_login"]).then((result) => {
//     // console.log("Value is set");
//     if(result.is_login == false){
//         window.location.replace("popup.html");
//     }
// });