
# English Dictionary App (JavaScript)

The English Dictionary App is a web-based application that allows users to search for English words and instantly get their meaning, part of speech, example usage, antonyms, pronunciation audio, and a read more link, using a public RESTful API.

## 🚀 Features

- 🔍 Search any English word

- 📖 Displays word meaning

- 🧠 Shows part of speech

- 📝 Example sentence (if available)

- ❌ Displays "Not Found" when data is unavailable

- 🔊 Pronunciation audio support

- 🔗 External link to read more

- ⚠️ Proper error handling for invalid searches

- ⏳ Loading message while fetching data


## 🛠️ Technologies Used

- HTML5

- CSS3

- JavaScript (ES6+)

- RESTful API

- Fetch API

- Async / Await


## 🌐 API Reference
API Name: Free Dictionary API

Base URL: https://api.dictionaryapi.dev/

Endpoint: /api/v2/entries/en/{word}

Method: GET

Response Format: JSON

## 📂 Project Structure
```
DICTIONARY APP USING JAVASCRIPT
│
├── css
│   └── style.css          
│
├── img
│   ├── result_desktopScreen.png → Desktop view screenshot
│   └── result_mobileScreen.png  → Mobile view screenshot
│
├── js
│   └── script.js          
│
├── index.html             
│
└── README.md  

```
## ⚙️ How It Works

1. User enters a word in the input field

2. On form submit, a GET request is sent to the Dictionary API

3. API returns data in JSON format

4. JavaScript extracts:

- Word

- Meaning

- Example

- Part of speech

- Antonyms

- Audio pronunciation

5. Data is dynamically shown on the UI

6. If word is invalid, an error message is displayed

## 🧩 Code Highlights

- Uses async/await for API calls

- Uses try–catch for error handling

- DOM manipulation for dynamic UI updates

- Graceful fallback when data is missing

## 🎯 Learning Outcomes

- Working with RESTful APIs

- Handling JSON data

- JavaScript async programming

- Error handling & UI feedback

## 📸 Screenshots

### Desktop View : 
[Desktop Screenshot](img/result_desktopScreen.png)
### Mobile View
[Mobile Screenshot](img/result_mobileScreen.png)

## 🔮 Future Improvements

- Add synonyms list

- Improve UI design

- Add search history

- Dark mode support

## 👤 Author

Priti Kandalkar

Frontend Developer | JavaScript | React

🔗 Connect with me: [LinkedIn](www.linkedin.com/in/priti-kandalkar-6032b9213)

