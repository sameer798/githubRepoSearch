import {fetchRepo} from './api.js';
const inputSearch = document.querySelector('#searchInput');
const searchBtn = document.querySelector('#searchBtn');
const results = document.querySelector('#results');



searchBtn.addEventListener('click', (e)=>{
 const result =  fetchRepo(inputSearch.value);
 console.log(result)
})