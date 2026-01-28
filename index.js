const letters = [
    "A","B","C","D","E","F","G","H","I","J","K","L","M",
    "N","O","P","Q","R","S","T","U","V","W","X","Y","Z",
    "a","b","c","d","e","f","g","h","i","j","k","l","m",
    "n","o","p","q","r","s","t","u","v","w","x","y","z"
]

const numbers = ["0","1","2","3","4","5","6","7","8","9"]

const symbols = [
    "~","`","!","@","#","$","%","^","&","*","(",")",
    "_","-","+","=","{","[","}","]",",","|",":",";",
    "<",">",".","?","/"
]

const passwordOneEl = document.getElementById("password-one")
const passwordTwoEl = document.getElementById("password-two")
const generateBtn = document.getElementById("generate-btn")

const lengthSlider = document.getElementById("length-slider")
const lengthValue = document.getElementById("length-value")

const numbersToggle = document.getElementById("numbers-toggle")
const symbolsToggle = document.getElementById("symbols-toggle")

let includeNumbers = true
let includeSymbols = true

// Update length display
lengthValue.textContent = lengthSlider.value
lengthSlider.addEventListener("input", () => {
    lengthValue.textContent = lengthSlider.value
})

// Toggle buttons
numbersToggle.addEventListener("click", () => {
    includeNumbers = !includeNumbers
    numbersToggle.classList.toggle("active")
})

symbolsToggle.addEventListener("click", () => {
    includeSymbols = !includeSymbols
    symbolsToggle.classList.toggle("active")
})

// Generate password
function generatePassword() {
    let availableChars = [...letters]

    if (includeNumbers) {
        availableChars = availableChars.concat(numbers)
    }

    if (includeSymbols) {
        availableChars = availableChars.concat(symbols)
    }

    let password = ""
    for (let i = 0; i < lengthSlider.value; i++) {
        const randomIndex = Math.floor(Math.random() * availableChars.length)
        password += availableChars[randomIndex]
    }

    return password
}

// Generate button
generateBtn.addEventListener("click", () => {
    passwordOneEl.textContent = generatePassword()
    passwordTwoEl.textContent = generatePassword()
})

// Copy buttons
document.querySelectorAll(".copy-btn").forEach(button => {
    button.addEventListener("click", () => {
        const targetId = button.dataset.target
        const text = document.getElementById(targetId).textContent

        if (text) {
            navigator.clipboard.writeText(text)
            button.textContent = "Copied!"
            setTimeout(() => (button.textContent = "Copy"), 1000)
        }
    })
})




