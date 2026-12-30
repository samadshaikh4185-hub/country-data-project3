const matching = document.getElementById("matching");
const input = document.getElementById("input");
const countryName = document.getElementById("name");
const capital = document.getElementById("capital")
const language = document.getElementById("language");
const chart = document.getElementById("chart");
const sorting = document.querySelector(".sorting");
const err = document.getElementById("err");
const graphDiv = document.querySelector(".graph")

function displayCountries(countriesArray){
    sorting.innerHTML=""

    countriesArray.forEach((country)=>{
    const displayCountry = document.createElement("div");
    displayCountry.setAttribute("class","country-card")
    const flafImg = document.createElement("img")
    flafImg.src = country.flag;
    flafImg.alt = country.name
    displayCountry.innerHTML=`
    <h2>${country.name}</h2><br>
    <p>capital:${country.capital}</P>
    <p>languages: ${country.languages.join(", ")}</P>
    <p>population: ${country.population.toLocaleString()}</p>`
    displayCountry.prepend(flafImg)
    sorting.appendChild(displayCountry) 
    
    
       
})
}

function displayGraph(countriesArray){
    graphDiv.innerHTML="";
    if(countriesArray.length===0)return;
    const maxPopulation = Math.max(
        ...countriesArray.map(country => country.population)
    )
    countriesArray.forEach((country)=>{
        const displayG = document.createElement("div");
        displayG.setAttribute("class","graph-card")
        const graphName = document.createElement("h2");
        graphName.setAttribute("id","graphName")
        graphName.textContent=country.name
        let width = country.population / maxPopulation *100
        const graph = document.createElement("div")
        
        graph.style.backgroundColor="orange";
        graph.style.width = width+"%"
        const populationNumber = document.createElement("p");
        populationNumber.textContent=country.population.toLocaleString();

        displayG.appendChild(graphName)
        displayG.appendChild(graph)
        displayG.appendChild(populationNumber)
        graphDiv.appendChild(displayG)
    })
}

displayGraph(countries)
displayCountries(countries)

input.addEventListener("input",function(){
    err.textContent=""
    const searchValue = input.value.toLowerCase();
    
    const filteredCountries = countries.filter((country)=>{
        return(
            country.name.toLowerCase().includes(searchValue) ||
            country.capital?.toLowerCase().includes(searchValue) ||
            country.languages.some((language)=>
                language.toLowerCase().includes(searchValue)
            )

        );
    })
    if(filteredCountries.length===0){
        err.style.color="red"
        err.textContent="no countries found"

    }
    matching.textContent= `coutnries matching with [${searchValue}] are ${filteredCountries.length}`
    displayCountries(filteredCountries)
    displayGraph(filteredCountries)
})

countryName.addEventListener("click",function(){
    console.log("button clicked");
    
    const searchValue = input.value.toLowerCase();
    
    const filteredCountries = countries.filter((country)=>{
        return country.name.toLowerCase() === searchValue
    })
    if(filteredCountries.length === 0){
        err.style.color="red"
        err.textContent="no country found"
        return
    }
    matching.textContent= `coutnries matching with ${searchValue} are ${filteredCountries.length}`
    err.textContent=""
    displayCountries(filteredCountries)
    displayGraph(filteredCountries)
})

capital.addEventListener("click",function(){
    console.log("button clicked");
    
    const searchValue = input.value.toLowerCase();
    
    const filteredCountries = countries.filter((country)=>{
        return country.capital?.toLowerCase() === searchValue
    })
    if(filteredCountries.length === 0){
        err.style.color="red"
        err.textContent="no country found"
        return
    }
    matching.textContent= `coutnries matching with ${searchValue} are ${filteredCountries.length}`

    err.textContent=""
    displayCountries(filteredCountries)
    displayGraph(filteredCountries)
})


language.addEventListener("click",function(){
    console.log("button clicked");
    
    const searchValue = input.value.toLowerCase();
    
    const filteredCountries = countries.filter((country)=>{
         return country.languages.some((language)=>
                language.toLowerCase() === searchValue
                )
    })
    if(filteredCountries.length === 0){
        err.style.color="red"
        err.textContent="no country found"
        return
    }
    matching.textContent= `coutnries matching with ${searchValue} are ${filteredCountries.length}`

    err.textContent=""
    displayCountries(filteredCountries)
    displayGraph(filteredCountries)
})


chart.addEventListener("click",()=>{
    input.value=""
    matching.textContent=""
    const sorted = [...countries].sort((a,b)=>b.population-a.population)
    displayCountries(sorted)
    displayGraph(sorted)
})






