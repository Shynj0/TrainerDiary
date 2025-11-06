document.querySelector("/buscar").addEventListener('submit', async)

function addPokemon(){
    
}

fetch("https://pokeapi.co/api/v2/pokemon/")
.then(sucesso => {
    if(!sucesso.ok){
        throw new Error("Erro na requisição:" + sucesso.status)
    }
    return sucesso.json();
})
.then(dado =>{
    console.log(dado)
})
.catch(erro => {
    console.log(erro.message)
})

