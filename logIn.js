/*Steps to creating a registration form
1. Creating a form using bootstrap
2. dom selection/ declare form variables/ grab the elements with Javascript
3. We listen for events ie eventListener eg submit event/ Form handling
4. Validation --Name starts with a capital letter, the email, the phone number is Ugandan, the passwords match ie password and confirm password, storing in database
5. Table visualization
6. Chart visualization
*/
//This below is called dom selection or variable declaration.
let form = document.getElementById("signupForm");
let userName = document.getElementById("userName");
let password = document.getElementById("password");


//We are now going to form handling
form.addEventListener("submit", function() {
    verification()
})

//We are now going to validate our form
function verification() {

}