let babble = undefined

let randomElement = (array) => {
    return array[Math.floor(Math.random() * array.length)];
}

let generateText = () => {
    const word1 = randomElement(babble.words1);
    const word2 = randomElement(babble.words2);
    const word3 = randomElement(babble.words3);
    return `${word1} ${word2} ${word3}!`;
}

window.generateN = n => {
    document.querySelector("#output").innerText = 
        Array.from({ length: n }, generateText).join("\n");
}

let loadBabble = _ => {
    fetch("./src/babble-data.json")
        .then(response => response.json())
        .then(v => babble = v)
        .then(_ => generateN(1))
}

document.addEventListener("DOMContentLoaded", loadBabble);
