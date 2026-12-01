# 🎂 Formulário de Encomendas

Página para agendar encomendas de uma confeitaria. O cliente preenche nome, e-mail, telefone e observações, e ao enviar vê um resumo dos dados em uma tabela, com a opção de voltar e fazer outro pedido.

**🔗 [Ver demonstração online](https://inglid-sandeski.github.io/formulario-encomendas/)**

| Formulário | Resumo do pedido |
| --- | --- |
| ![Formulário de encomenda](docs/formulario.jpg) | ![Tabela com os dados enviados](docs/dados-enviados.jpg) |

## ✨ Funcionalidades

* Campos obrigatórios com validação nativa do HTML (`required`, `type="email"` e `type="tel"`).
* Troca entre formulário e tabela sem recarregar a página.
* Os dados digitados são inseridos com `textContent`, o que impede que um texto com HTML ou scripts seja executado na página (proteção contra XSS).
* Espaços extras no começo e no fim dos campos são removidos antes de exibir.
* Botão **Voltar** que limpa o formulário para um novo pedido.

## 🛠️ Tecnologias

* HTML5
* CSS3 (transições e layout com Flexbox)
* JavaScript (manipulação do DOM e eventos)

## 📂 Estrutura

```text
├── index.html   # formulário e tabela de resumo
├── main.css     # estilos
├── main.js      # envio do formulário e exibição dos dados
├── bolo.jpeg    # imagem de fundo
└── docs/        # imagens usadas neste README
```

## ▶️ Como rodar

Não precisa instalar nada: abra o `index.html` no navegador ou acesse a [demonstração online](https://inglid-sandeski.github.io/formulario-encomendas/).

## 🔭 Próximos passos

* Enviar os pedidos para um back-end ou para uma planilha, em vez de só exibi-los na tela.
* Adicionar campos de data de entrega e sabor, com máscara para o telefone.
* Deixar o layout mais confortável em telas de celular.

## 👩‍💻 Autora

**Inglid Sandeski**, estudante de Sistemas de Informação na UNEMAT.
[Portfólio](https://inglid-sandeski.github.io) · [LinkedIn](https://www.linkedin.com/in/inglid-sandeski-1077861ba/) · [GitHub](https://github.com/inglid-sandeski)
