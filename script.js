const btn = document.querySelector(".add-item-btn");
const input = document.querySelector("#item");
const listaItens = document.querySelector(".lista-itens");

btn.addEventListener("click", () => {
  if (input.value.trim() === "") return;

  // Criar a div que agrupa tudo
  const itemDiv = document.createElement("div");
  itemDiv.classList.add("item");

  const checkBox = document.createElement("input");
  checkBox.type = "checkbox";

  const texto = document.createElement("p");
  texto.textContent = input.value;

  const botaoLixeira = document.createElement("button");
  botaoLixeira.textContent = "🗑️";

  // Remove apenas este item
  botaoLixeira.addEventListener("click", () => {
    listaItens.removeChild(itemDiv);
  });

  // Adiciona os elementos à div do item
  itemDiv.appendChild(checkBox);
  itemDiv.appendChild(texto);
  itemDiv.appendChild(botaoLixeira);

  // Adiciona o item à lista
  listaItens.appendChild(itemDiv);

  // Limpa o campo
  input.value = "";
});
