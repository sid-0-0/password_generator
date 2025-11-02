const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];


function generatePassword(){
    let random_index = Math.floor(Math.random() * (characters.length))
    let random_char = characters[random_index]
    let password = " "
    
    for(let i=1; i<=15; i++){
        let random_index = Math.floor(Math.random() * (characters.length))
        let random_char = characters[random_index]
        password += random_char
    }
    
    return password
}

let pass1 = document.getElementById("pass-el1")
let pass2 = document.getElementById("pass-el2")
let messageEl= document.getElementById("message-el")

function passwordOne(){
    pass1.textContent = ""
    pass1.textContent += generatePassword()
    
}
function passwordTwo(){
    pass2.textContent = ""
    pass2.textContent += generatePassword()
    
}

function buttonPress(){

    passwordOne()
    passwordTwo()
}


function copyPasswordOne(){
    navigator.clipboard.writeText(pass1.textContent)
    messageEl.textContent = "Password 1 copied!"
}

function copyPasswordTwo(){
     navigator.clipboard.writeText(pass2.textContent)
     messageEl.textContent = "Password 2 copied!"
}