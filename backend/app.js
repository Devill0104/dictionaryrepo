const express = require('express');
const app = express();
const port = 3000;
const cors = require('cors');

app.use(express.json());
app.use(cors());
//for testing the api
app.get("/test", (req, res) => {
    res.send("working");
})

const wordsList = new Map();
wordsList.set("apple", 1);

//for the add api
app.post("/addWordToDictionary", (req, res) => {
    const body = req.body;
    const newWord = body.word;

    console.log("wordlist earlier", wordsList);
    if (!wordsList.has(newWord)) {
        wordsList.set(newWord,1);
        console.log("wordlist after", wordsList);
        res.json({
            message: "the new word added was added",
            word: newWord,
            count: wordsList[newWord]
        })

    }
    else {
        console.log("this word already exists");
        res.json({
            message: "this word already exists"
        });
    }
})

//for the search api
app.post('/searchWord', (req, res) => {

    const body = req.body;
    const wordForSearch = body.word;

    if (wordsList[wordForSearch] > 0) {
        wordsList[wordForSearch]++;
        res.json({
            word: wordForSearch,
            count: wordsList[wordForSearch],
            message: "the word found successfully"
        });
        console.log("word is", wordForSearch);
        console.log("frequency count is ", wordsList[wordForSearch]);
    }

    else {
        console.log("word does not exist")
        res.json({
            message: "word does not exist"
        });
    }

})


app.post('/matchWords', (req, res) => {
    const word = req.body;
    const matchingWord = word.word;
    console.log("m", matchingWord);
    const listofWords = [];
    for (let [word, count] of wordsList) {
        if (word.startsWith(matchingWord)) {
            listofWords.push(word);
        }
    }
    res.json(listofWords);
});



//starting the app
app.listen(port, () => {
    console.log("app is listening");
})