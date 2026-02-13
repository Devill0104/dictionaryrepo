import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import axios from 'axios';
import { use } from 'react';

function App() {
  const [count, setCount] = useState(0);
  const [isSearched, setIsSearched] = useState(false);
  const [isNewWord, setIsNewWord] = useState(false);
  const [searchWord, setSearchWord] = useState("");
  const [addWord, setAddWord] = useState("");
  const [matchWords, setMatchWords] = useState([]);
  // useEffect(()=>{
  //   axios.get('http://localhost:3000/test');
  //   console.log("test effect is run")
  // }, [])
  const handleAdd = (e) => {
    e.preventDefault();
    setIsNewWord(true);
    axios.post("http://localhost:3000/addWordToDictionary", { word: addWord })
    console.log("word", addWord);
    setTimeout(() => {
      setIsNewWord(false);
    }, 3000);
  }

  const handleSearch = (e) => {
    e.preventDefault();
    axios.post('http://localhost:3000/searchWord', { word: searchWord }).then(
      (response) => {
        setIsSearched(true);
        setTimeout(() => {
          setIsSearched(false);
        }, 3000)
      }
    )
  }

  const handleWhileTyping = async (value) => {
    setSearchWord(value);
    try {
      const res = await axios.post(
        "http://localhost:3000/matchWords",
        { word: value }
      );

      setMatchWords(res.data);
    } catch (e) {
      console.error("the occured error is", e);
    }
  };


  return (
    <>
      <div>
        <form onSubmit={handleSearch}>
          <input type='text' value={searchWord}
            onChange={(e) => handleWhileTyping(e.target.value)}
            placeholder='enter your words to search' />
          <button type='submit'>Search</button>
        </form>
        {matchWords.length > 0 && (
          <div style={{height: "200px"}}>
            {matchWords.map((word, idx) => (
              <div
                key={idx}
                onClick={() => {
                  setSearchWord(word);
                  setMatchWords([]);
                }}
              >
                {word}
              </div>
            ))}
          </div>
        )}


        <form onSubmit={handleAdd}>
          <input type='text' placeholder='enter your words to add'
            value={addWord} onChange={(e) => setAddWord(e.target.value)} />
          <button type='submit'>Add this word</button>
        </form>
        {isNewWord && <div>
          <p>
            the newly added word is {addWord}
          </p>
        </div>
        }
      </div>
    </>
  )
}

export default App
