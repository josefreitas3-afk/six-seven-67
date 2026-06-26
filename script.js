let listaFilmes = document.getElementById("filmes");
let listaFavoritos = document.getElementById("favoritos");
let botaoBuscar = document.getElementById("buscar");
let pesquisa = document.getElementById("pesquisa");
let loading = document.getElementById("loading");
let tema = document.getElementById("tema");


let filmes = [];
let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];


async function buscarFilmes() {
    loading.style.display = "block";
    listaFilmes.innerHTML = "";

    try {
        let resposta = await fetch("https://ghibliapi.vercel.app/films");
        filmes = await resposta.json();

        mostrarFilmes();
    } catch (erro) {
        listaFilmes.innerHTML = "<p>Erro ao carregar os filmes.</p>";
        console.log(erro);
    }

    loading.style.display = "none";
}


function mostrarFilmes() {
    listaFilmes.innerHTML = "";

    let texto = pesquisa.value.toLowerCase();

    for (let i = 0; i < filmes.length; i++) {
        let filme = filmes[i];

        if (filme.title.toLowerCase().includes(texto)) {
            let card = document.createElement("div");
            card.className = "card";

            card.innerHTML = `
                <img src="${filme.image}" alt="${filme.title}">
                <h3>${filme.title}</h3>
                <p><strong>Diretor:</strong> ${filme.director}</p>
                <p><strong>Lançamento:</strong> ${filme.release_date}</p>
                <button onclick="favoritar('${filme.id}')">Favoritar</button>
            `;

            listaFilmes.appendChild(card);
        }
    }
}


function favoritar(id) {
    let filme = filmes.find(function(f) {
        return f.id == id;
    });

    let existe = false;

    for (let i = 0; i < favoritos.length; i++) {
        if (favoritos[i].id == id) {
            existe = true;
        }
    }

    if (!existe) {
        favoritos.push(filme);

        localStorage.setItem(
            "favoritos",
            JSON.stringify(favoritos)
        );

        mostrarFavoritos();
    }
}


function mostrarFavoritos() {
    listaFavoritos.innerHTML = "";

    for (let i = 0; i < favoritos.length; i++) {
        let filme = favoritos[i];

        let card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <img src="${filme.image}" alt="${filme.title}">
            <h3>${filme.title}</h3>
            <button onclick="remover('${filme.id}')">Remover</button>
        `;

        listaFavoritos.appendChild(card);
    }
}


function remover(id) {

    let novaLista = [];

    for (let i = 0; i < favoritos.length; i++) {
        if (favoritos[i].id != id) {
            novaLista.push(favoritos[i]);
        }
    }

    favoritos = novaLista;

    localStorage.setItem(
        "favoritos",
        JSON.stringify(favoritos)
    );

    mostrarFavoritos();
}


botaoBuscar.addEventListener("click", function () {
    mostrarFilmes();
});


pesquisa.addEventListener("keyup", function () {
    mostrarFilmes();
});


tema.addEventListener("click", function () {
    document.body.classList.toggle("dark");
});


buscarFilmes();
mostrarFavoritos();