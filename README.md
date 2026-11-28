# Pokémon API Consumption

Aplicação web desenvolvida com JavaScript para consultar informações de Pokémon utilizando a [PokéAPI](https://pokeapi.co/).

O projeto permite que o usuário pesquise Pokémon pelo nome ou número de identificação (ID), recebendo informações dinamicamente na página.

## Funcionalidades

- Busca de Pokémon pelo nome ou ID.
- Exibição do nome e número de identificação do Pokémon.
- Listagem das habilidades (*Abilities*).
- Exibição da imagem do Pokémon.
- Validação de campos vazios.
- Tratamento de erros para Pokémon não encontrados e falhas nas requisições.

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- Fetch API
- Async/Await
- Manipulação do DOM

## API utilizada

Os dados são obtidos através da [PokéAPI](https://pokeapi.co/), uma API pública que disponibiliza informações sobre Pokémon.

**Endpoint utilizado:**

```text
https://pokeapi.co/api/v2/pokemon/{nome-ou-id}
```

## Como executar o projeto

1. Clone este repositório:

```bash
git clone https://github.com/viniciusSantosBarros/pokemon_api_consumption.git
```

2. Acesse a pasta do projeto:

```bash
cd pokemon_api_consumption
```

3. Abra o arquivo `index.html` no navegador.

4. Digite o nome ou ID de um Pokémon no campo de pesquisa e clique em **Consultar**.

## Estrutura do projeto

```text
pokemon_api_consumption/
│
├── index.html
├── api.js
└── README.md
```

## Objetivo do projeto

Este projeto foi desenvolvido com o objetivo de praticar e consolidar conhecimentos em JavaScript, especialmente no consumo de APIs, requisições HTTP, operações assíncronas e manipulação dinâmica do DOM.

---

Desenvolvido por [Vinicius Santos Barros](https://github.com/viniciusSantosBarros).
