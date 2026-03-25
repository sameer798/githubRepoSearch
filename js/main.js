import {fetchRepo} from './api.js';
import { renderRepos } from './ui.js';
const inputSearch = document.querySelector('#searchInput');
// const searchBox = document.querySelector('.search-box')
const searchBtn = document.querySelector('#searchBtn');
const results = document.querySelector('#results');



async function handleSearch() {
     if(!inputSearch.value.trim()){
        console.dir(inputSearch)
        inputSearch.classList.add('input_error');
        searchBtn.classList.add('input_error')
        return
    }

 const result = await fetchRepo(inputSearch.value);
 console.log(result.items)
 renderRepos(results, result.items)
}


searchBtn.addEventListener('click', handleSearch);


inputSearch.addEventListener("input", (e) => {
     inputSearch.classList.remove('input_error');
        searchBtn.classList.remove('input_error')
    
  
});

inputSearch.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    handleSearch();
  }
});