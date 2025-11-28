const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

let elPassword = document.getElementById("password-el")
let elPassword2 = document.getElementById("password2-el")
let passwordLength = 8
let password = ""
let password2 = ""


function generatePassword() {
    for (let i = 0; i < passwordLength; i++) {
        let randomIndex = Math.floor(Math.random() * characters.length)
        password += characters[randomIndex]
    }
    for (let i = 0; i < passwordLength; i++) {
        let randomIndex = Math.floor(Math.random() * characters.length)
        password2 += characters[randomIndex]
    }
    elPassword.textContent = password
    elPassword2.textContent = password2
    password = ""
    password2 = ""
}

function copyPassword1() {
    const text = elPassword.textContent
    navigator.clipboard.writeText(text)
        .then(() => alert("Password 1 copied!"))
        .catch(err => console.error("Failed to copy:", err));
}

function copyPassword2() {
    const text = elPassword2.textContent
    navigator.clipboard.writeText(text)
        .then(() => alert("Password 2 copied!"))
        .catch(err => console.error("Failed to copy:", err));
}

