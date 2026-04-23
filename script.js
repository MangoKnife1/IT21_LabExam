document.querySelector(".btn-encrypt").addEventListener("click", encrypt);
document.querySelector(".btn-decrypt").addEventListener("click", decrypt);
document.querySelector(".btn-clear").addEventListener("click", clearText);

function encrypt() {
    let name = document.getElementById("name").value;
    let year = document.getElementById("year").value;
    let course = document.getElementById("course").value;
    let shift = parseInt(document.getElementById("shift").value);

    let combined = name + " | " + year + " | " + course;
    document.getElementById("inputText").value = combined;

    let result = caesarCipher(combined, shift);
    document.getElementById("outputText").value = result;
}

function decrypt() {
    let name = document.getElementById("name").value;
    let year = document.getElementById("year").value;
    let course = document.getElementById("course").value;
    let shift = parseInt(document.getElementById("shift").value);

    let combined = name + " | " + year + " | " + course;
    document.getElementById("inputText").value = combined;

    let result = decryptcaesarCipher(combined, shift);
    document.getElementById("outputText").value = result;
}

function clearText() {
    document.getElementById("name").value = "";
    document.getElementById("year").value = "";
    document.getElementById("course").value = "";
    document.getElementById("shift").value = "";
    document.getElementById("inputText").value = "";
    document.getElementById("outputText").value = "";
}

function caesarCipher(text, shift) {
    return text.split("").map(char => {
        if (char.match(/[a-z]/i)) {
            let code = char.charCodeAt(0);
            let base = code >= 65 && code <= 90 ? 65 : 97;
            return String.fromCharCode((code - base + shift + 26) % 26 + base);
        }
        return char;
    }).join("");

    
}

function decryptcaesarCipher(text, shift) {
    return caesarCipher(text, -shift);

}