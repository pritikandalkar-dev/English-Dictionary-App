const form = document.querySelector('form')
const resultDiv = document.querySelector('.result')

form.addEventListener('submit', (e) => {
    e.preventDefault();
    getWordInfo(form.elements[0].value)
    
});

const getWordInfo = async (word) => {
    try {
      resultDiv.innerHTML = "Fetching Data...";
      const response = await fetch(
        `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`
      );
      const data = await response.json();
      console.log(data);
        let definitions = data[0].meanings[0].definitions[0];
        let definitionText = "Not Found"
        let exampleText = "Not Found"
        let synonymsText = "Not Found"
        let antonymsText = "Not Found"

    
        for (const meaning of data[0].meanings) {

                // synonyms
                if (synonymsText === "Not Found" && meaning.synonyms && meaning.synonyms.length > 0) {
                  synonymsText = meaning.synonyms.join(", ");
                }

                // Antonyms
                if (antonymsText === "Not Found" && meaning.antonyms && meaning.antonyms.length > 0) {
                  antonymsText = meaning.antonyms.join(", ");
                }

                for (const def of meaning.definitions) {
                    
                    // Definition
                    if (definitionText === "Not Found" && def.definition) {
                        definitionText = def.definition
                    }

                    // Example
                    if (exampleText === "Not Found" && def.example) {
                        exampleText = def.example
                    }

                }
            
            if (definitionText !== "Not Found" && exampleText !== "Not Found" && synonymsText !== "Not Found" && antonymsText !== "Not Found") {
            break
            }
            
        }
            
      resultDiv.innerHTML = `
        <h2>Word: ${data[0].word}</h2>
        <p><strong>Definition:</strong> ${definitionText}</p>
        <p><strong>Example:</strong> ${exampleText}</p>
        <p><strong>Synonyms:</strong> ${synonymsText}</p>
        <p><strong>Antonyms:</strong> ${antonymsText}</p>
        `;

      // Adding Audio for better experience
      const audioUrl = data[0].phonetics.find((item) => item.audio)?.audio;

      resultDiv.innerHTML += `<div><audio src="${audioUrl}" controls></audio></div>`;

      // Adding Read more button
      resultDiv.innerHTML += `<div><a href="${data[0].sourceUrls}" target="_blank">Read More</a></div>`;
    } catch (error) {
        resultDiv.innerHTML = `<p>Sorry, the word could not be found</p>` 
    }
}