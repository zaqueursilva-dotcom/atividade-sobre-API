function consultar() {

    const requisicao = new XMLHttpRequest();

    requisicao.open("GET", "https://jsonplaceholder.typicode.com/users/1");

    requisicao.onload = function () {

        const pessoa = JSON.parse(requisicao.responseText);

        document.getElementById("nome").textContent = pessoa.name;
        document.getElementById("usuario").textContent = pessoa.username;
        document.getElementById("email").textContent = pessoa.email;
        document.getElementById("telefone").textContent = pessoa.phone;
        document.getElementById("site").textContent = pessoa.website;

        document.getElementById("mensagem").textContent =
            "Profissional consultado!";
    };

    requisicao.send();
}