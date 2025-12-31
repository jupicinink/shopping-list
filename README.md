# 🛒 Shopping List

Projeto simples de **Lista de Compras** desenvolvido com **HTML, CSS e JavaScript**, utilizando **ES Modules** para organização e boas práticas de código.

---

## ✨ Visão Geral

A aplicação permite criar e gerenciar uma lista de compras de forma prática e intuitiva.

### Funcionalidades
- ➕ Adicionar itens à lista  
- ✅ Marcar itens como concluídos  
- 🗑️ Remover itens  
- 📅 Exibir data/dia da semana nos itens  
- 📭 Mensagem automática quando a lista estiver vazia  

---

## 🗂️ Estrutura do Projeto

shopping-list/
│
├── index.html          # Página principal do app
├── styles.css          # Estilos da aplicação
├── index.js            # Ponto de entrada (importa os módulos)
│
├── scripts/
│   ├── criarItemLista.js        # Criação dos itens da lista
│   ├── verificarListaVazia.js   # Controle da mensagem de lista vazia
│   └── gerarDiaDaSemana.js      # Utilitário de data
│
└── img/
    ├── bag.png
    ├── edit.svg
    └── delete.svg

## 🚀 Como Executar o Projeto (Linux)

⚠️ **Importante:** o projeto utiliza **ES Modules**, portanto não funciona abrindo o HTML diretamente.  
É necessário rodar em um servidor HTTP.

### Passo a passo:

1. Abra o terminal na pasta do projeto:

 "/home/cpd10/Documentos/JuliaWorkplace/Cursos_Julia/shopping list"

 Inicie um servidor HTTP:

python3 -m http.server 8000
Acesse no navegador:

http://localhost:8000

## 🧠 Como Usar

- Digite o nome do item no campo de texto  
- Clique em **"Save item"**  
- O item será adicionado à lista  

Você pode:
- ✔️ Marcar como concluído  
- 🗑️ Excluir o item  

---

## 🛠️ Tecnologias Utilizadas

- HTML5  
- CSS3  
- JavaScript (ES Modules)  
- Google Fonts (fontes externas)

---

## 📌 Observações

- Não há dependências externas além das fontes do Google Fonts  
- Projeto ideal para estudos de:
  - Manipulação do DOM  
  - Modularização em JavaScript  
  - Organização de projetos frontend  

---

## 🤝 Contribuições

Contribuições são bem-vindas!  
Sinta-se à vontade para abrir uma **issue** ou enviar um **pull request** 🚀