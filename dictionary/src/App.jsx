import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import axios from 'axios';

function App() {
  const [count, setCount] = useState(0)
  const [searchWord, setSearchWord] = useState("");
  const [addWord, setAddWord] = useState("");
  // useEffect(()=>{
  //   axios.get('http://localhost:3000/test');
  //   console.log("test effect is run")
  // }, [])
  const handleAdd = ()=>{
    axios.post("http://localhost:3000/addWordToDictionary", {word:addWord})
    console.log("word", addWord);
  }

  const handleSearch=()=>{
    axios.post('http://localhost:3000/searchWord', {word: searchWord})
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


      <form onSubmit={handleAdd}>
        <input type='text' placeholder='enter your words to add' 
        value={addWord} onChange={(e)=> setAddWord(e.target.value)}/>
        <button type='submit'>Add this word</button>
      </form>
     </div>
    </>
  )
}

export default App
