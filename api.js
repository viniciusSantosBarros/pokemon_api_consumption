/* Função Assíncrona */
async function consultarPokemon(event){

    /* Previni recarregamento de página */
    event.preventDefault()

    /* Captura valor input */
    const inputValue = document.getElementById("inputValue").value.trim()

    /* Limpa os retornos */
    
    document.getElementById("erro").textContent = ""
    document.getElementById("identificador").textContent = ""
    document.getElementById("nome").textContent = ""
    document.getElementById("habilidades").textContent = ""
    document.getElementById("imagem").textContent = ""
    document.getElementById("resultadoInput").textContent = ""

    if (inputValue) {

        /* Tratamento de erros */
        try {
            
            /* Requisição HTTP */
            const response = await fetch (`https://pokeapi.co/api/v2/pokemon/${inputValue}`)
            
            /* Verificação retorno HTTP */
            console.log(response.ok)
            console.log(response.status)

            if (!response.ok) {

                if (response.status === 404) {
                    throw new Error ("Pokémon não localizado")
                } else {
                    throw new Error ("Erro de requisição: " + response.status)
                }
            }

            /* Leitura e interpretação JSON */
            const data = await response.json()

            /* Identificador */
            const id = data.id
            document.getElementById("identificador").textContent = `ID: ${id}`

            /* Nome */
            const name = data.name
            document.getElementById("nome").textContent = `Nome: ${name}`

            /* Habilidades */
            const abilities = data.abilities.map(pokemon => {
                return pokemon.ability.name
            })

            document.getElementById("habilidades").textContent = `Habilidades: ${abilities.join(", ")}`

            /* Imagem */
            const picture = data.sprites.other.home.front_default
            console.log(picture)

            if (picture) {

                const imagem = document.getElementById("imagem")

                const tagImagem = document.createElement("img")
                tagImagem.src = picture

                imagem.appendChild(tagImagem)

            } else {
                document.getElementById("imagem").textContent = `O pokémon ${name} não possui foto`
            }

        } catch (error) {
            document.getElementById("erro").textContent = error.message
        }

    } else {
        document.getElementById("resultadoInput").textContent = `Digite um nome ou ID válido`
    }
}