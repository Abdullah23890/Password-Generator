function generatePassword() {
    const length = document.getElementById("length").value;
    const includeNumbers = document.getElementById("includeNumbers").checked;
    const includeSymbols = document.getElementById("includeSymbols").checked;
    const includeLowerCase = document.getElementById("includeLowerCase").checked;
    const includeUpperCase = document.getElementById("includeUpperCase").checked;

    const numbers = "0123456789";
    const symbols = "!@#$%^&*()_-+=<>?{}[]|";
    const lowerCase = "abcdefghijklmnopqrstuvwxyz";
    const upperCase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    
    let characters = '';
    if (includeNumbers) characters += numbers;
    if (includeSymbols) characters += symbols;
    if (includeLowerCase) characters += lowerCase;
    if (includeUpperCase) characters += upperCase;

    if (characters.length === 0) {
        alert("Please select at least one character type.");
        return;
    }

    let password = '';
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * characters.length);
        password += characters[randomIndex];
    }

    document.getElementById("password").textContent = password;
}
