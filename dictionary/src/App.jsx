import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import axios from 'axios';

function App() {
  const [count, setCount] = useState(0);
  const [isSearched, setIsSearched] = useState(false);
  const [isNewWord, setIsNewWord] = useState(false);
  const [searchWord, setSearchWord] = useState("");
  const [addWord, setAddWord] = useState("");
  // useEffect(()=>{
  //   axios.get('http://localhost:3000/test');
  //   console.log("test effect is run")
  // }, [])
  const handleAdd = (e)=>{
    e.preventDefault();
    setIsNewWord(true);
    axios.post("http://localhost:3000/addWordToDictionary", {word:addWord})
    console.log("word", addWord);
    setTimeout(() => {
      setIsNewWord(false);
    }, 3000);
  }

  const handleSearch=(e)=>{
    e.preventDefault();
    axios.post('http://localhost:3000/searchWord', {word: searchWord}).then(
      (response)=>{
      setIsSearched(true);
      setTimeout(() => {
        setIsSearched(false);
      }, 3000)
  }
  )
  }

  return (
    <>
     <div>
      <form onSubmit={handleSearch}>
        <input type='text' value={searchWord} 
          onChange={(e)=> setSearchWord(e.target.value)} 
          placeholder='enter your words to search'/>
        <button type='submit'>Search</button>
      </form>
      {isSearched && <div>
        <p>
          the requested word for searh {searchWord}
        </p>
      </div>
      }

      <form onSubmit={handleAdd}>
        <input type='text' placeholder='enter your words to add' 
        value={addWord} onChange={(e)=> setAddWord(e.target.value)}/>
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
