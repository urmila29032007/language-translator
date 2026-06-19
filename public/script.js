async function translateText() {

    const text = document.getElementById("inputText").value;
    const source = document.getElementById("source").value;
    const target = document.getElementById("target").value;

    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${source}|${target}`;

    const response = await fetch(url);
    const data = await response.json();

    document.getElementById("outputText").value =
        data.responseData.translatedText;
}