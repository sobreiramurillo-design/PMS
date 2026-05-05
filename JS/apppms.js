const tabela = document.getElementById("listaReservas");
const reservas = JSON.parse(localStorage.getItem("reservas")) || [];

function gerarVoucher(){
    return String(reservas.length + 1).padStart(5, "0");
}

function atualizarTabela(){
    tabela.innerHTML = "";

    reservas.forEach(reserva => {
        const linha = document.createElement("tr");

        linha.innerHTML = `
            <td>${reserva.voucher}</td>
            <td>${reserva.nome}</td>
            <td>${reserva.checkin}</td>
            <td>${reserva.checkout}</td>
            <td>${reserva.pessoas}</td>
            <td>${reserva.canal}</td>
            <td>${reserva.valor}</td>
        `;

        tabela.appendChild(linha);
    });
}

const novaReservaBtn = document.querySelector("#novaReservaBtn");
const closeModalBtn = document.querySelector("#close-modal");
const modal = document.querySelector("#modal");
const fade = document.querySelector("#fade");

const toggleModal = () => {
    modal.classList.toggle("hide");
    fade.classList.toggle("hide");
};

[novaReservaBtn, closeModalBtn, fade].forEach((el) =>{
    el.addEventListener("click", () => toggleModal());
});

function adicionarReserva(dados){
    const novaReserva = {
        voucher: gerarVoucher(),
        ...dados
    };
    
    reservas.push(novaReserva);
    atualizarTabela();
    salvar();
}

const form = document.getElementById("formNovaReserva");

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const dados = {
    nome: document.getElementById("nome").value,
    checkin: document.getElementById("checkin").value,
    checkout: document.getElementById("checkout").value,
    pessoas: document.getElementById("pessoas").value,
    canal: document.getElementById("canal").value,
    valor: document.getElementById("valor").value,
    };

    adicionarReserva(dados);
    form.reset();

});

function salvar() {
    localStorage.setItem("reservas", JSON.stringify(reservas));
}