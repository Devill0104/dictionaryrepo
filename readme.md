// this repo contains a very basic ui of form type where we have two input boxes for adding and searching the 
word in the dictionary, i have used the map data structure for two reasons that is it stores the word and its frequency in sorted
order and also the search implementation is easy as it gives results in O(1) time complexity

i havent used localstorage as this map approach felt a little easy for me. Also i have created a backend as well that 
serves the requests made to it

--- for the search functionality i have used the endpoint as /searchWord which expects a param as word and 
then searches for that word in the map if found it simply increases the frequency of the word if not then 
we get a response that this word does not exist in the dictionary.

--- for the add functinality i ahve use the api as /addWordToDictionary and when we send this request along side a 
word as the payload the backend receives the word and then searches for the word in the used map, if it exists then 
we get a response as the word already exist and if not then the word gets added successfully


fontend start command - npm run dev
backedn start command - node app.js


the github repo link - https://github.com/Devill0104/dictionaryrepo
Delivered stuff - backend for the app
                - apis working both from the postman and the web
                - github repo 

Not completed - the suggestion functionality , i could not make the suggestion functionality