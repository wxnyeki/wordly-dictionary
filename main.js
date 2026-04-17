const input = document.getElementById("wordInput")
const searchBtn = document.getElementById("searchBtn")
const clearBtn = document.getElementById("clear")
const translateBtn = document.getElementById("translate")
const output = document.querySelector(".output")
const savedWordsDiv = document.querySelector(".recent-words")

let savedWords = JSON.parse(localStorage.getItem("words")) || []

function displaySaved() {
    savedWordsDiv.innerHTML = '<h2 style="text-align: left; text-decoration: underline;font-size: smaller;">saved-words</h2>'
    savedWords.forEach(word => {
        const p = document.createElement("p")
        p.textContent = word
        savedWordsDiv.appendChild(p)
    })
}

displaySaved()

searchBtn.addEventListener("click", () => {
    const word = input.value.trim()

    if (word === "") {
        output.innerHTML = "<p>input word</p>"
        return
    }

    fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`)
    .then(res => res.json())
    .then(data => {
        if (data.title) {
            output.innerHTML = "<p>word not found</p>"
            return
        }

        const definition = data[0].meanings[0].definitions[0].definition
        output.innerHTML = `<h1 style="text-decoration: underline;font-size: smaller;">definition</h1><p>${definition}</p>`

        if (!savedWords.includes(word)) {
            savedWords.push(word)
            localStorage.setItem("words", JSON.stringify(savedWords))
            displaySaved()
        }

        input.value = ""
    })
})

clearBtn.addEventListener("click", () => {
    savedWords = []
    localStorage.removeItem("words")
    displaySaved()
    output.innerHTML = '<h1 style="text-decoration: underline;font-size: smaller;">definition</h1>'
    input.value = ""
})

translateBtn.addEventListener("click", () => {
    output.innerHTML = "<p>translation feature coming soon</p>"
})