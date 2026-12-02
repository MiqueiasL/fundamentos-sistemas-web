# PetShop Patas do Sul — Fundamentos de Sistemas Web (Fase 2)

## Identificação
- **Estudante:** Miquéias Miguel Lucas
- **Disciplina:** Fundamentos de Sistemas Web (2º Semestre / 2026)
- **Curso:** Análise e Desenvolvimento de Sistemas — PUCRS Online
- **Docentes:** Profª. Andréa Aparecida Konzen e Prof. Anderson Terroso

---

## Links de Acesso
- **Repositório no GitHub:** [https://github.com/MiqueiasL/fundamentos-sistemas-web](https://github.com/MiqueiasL/fundamentos-sistemas-web)
- **Site Publicado (GitHub Pages):** [https://miqueiasl.github.io/fundamentos-sistemas-web/](https://miqueiasl.github.io/fundamentos-sistemas-web/)
- **Página de Ajuda Online:** [https://miqueiasl.github.io/fundamentos-sistemas-web/ajuda.html](https://miqueiasl.github.io/fundamentos-sistemas-web/ajuda.html)
- **Repositório da Fase 1 (HTML5 puro):** [https://github.com/MiqueiasL/petshop-patas-do-sul-fase1](https://github.com/MiqueiasL/petshop-patas-do-sul-fase1)
- **Site Publicado da Fase 1 (GitHub Pages):** [https://miqueiasl.github.io/petshop-patas-do-sul-fase1/](https://miqueiasl.github.io/petshop-patas-do-sul-fase1/)

---

## Ajustes Realizados em Relação à Fase 1

Conforme orientação do feedback da Fase 1 e os requisitos da Fase 2, foram executados os seguintes ajustes estruturais e funcionais antes da publicação:

1. **Adequação integral ao domínio do Petshop:** o conteúdo inicial da Fase 1 foi completamente reestruturado para o sistema web **PetShop Patas do Sul**, incorporando o catálogo de produtos dividido nas **3 categorias obrigatórias** (Acessórios, Rações não perecíveis e Produtos de higiene e limpeza), com **3 produtos por categoria** (total de 9 produtos com imagem, descrição e valor), além dos serviços de **Banho e Tosa** com e sem **tele-busca**.
2. **Organização modular em diretórios (`css/`, `js/`, `img/`):** o projeto foi reorganizado em arquivos separados seguindo as boas práticas apresentadas nas Aulas 7 e 9, incluindo cópia local do **Bootstrap 5.3.3** (`css/bootstrap.min.css` e `js/bootstrap.bundle.min.js`) e imagens locais em `img/` para evitar falhas de carregamento externo.
3. **Estilização com CSS3 e Bootstrap + Carrossel de Imagens:** inclusão de layout responsivo em grid Bootstrap, cabeçalho, tabela comparativa semântica (`<caption>`, `<thead>`, `<tbody>`, `<tfoot>`), carrossel interativo de destaques com controle de pausa e folha de estilos customizada (`css/estilo.css`).
4. **Dinamismo com JavaScript e Funções Temporais:** implementação de relógio e indicador de funcionamento da loja em tempo real (`new Date()` + `setInterval`), contador regressivo de oferta diária (`setInterval` + `clearInterval`), avisos temporários acessíveis (`setTimeout`), filtro dinâmico por categoria, busca por texto e sacola de produtos com cálculo automático.
5. **Formulário de Cadastro (Cliente + Pet) e Agendamento com Calendário:** formulário estruturado em três `<fieldset>` com `<legend>`, `<label>`, barra de progresso `<progress>` e `<output>`, contemplando dados completos do cliente (nome, CPF com máscara, data de nascimento, sexo, telefone, e-mail e endereço), dados do pet (nome, espécie, raça, idade, porte, nível de adaptação via `range` e cuidados especiais via `checkbox`), escolha do serviço (banho, tosa ou combo), modalidade (entrega no local ou tele-busca), seleção de data em calendário (`input type="date"`) e horário, além de gravação e listagem dos agendamentos no navegador (`localStorage`).
6. **Acessibilidade para Deficientes Visuais e Leitores de Tela (Aula 10):** aplicação de audiodescrição detalhada em todos os atributos `alt` das imagens, barra superior com atalhos de teclado (*Pular para o conteúdo principal*), modo de **Alto Contraste**, ajuste de tamanho da fonte (`A-`, `A`, `A+`), leitura em voz alta em português (`speechSynthesis`), foco visível, separação semântica entre links (`<a>`) e botões (`<button>`), ausência de textos em caixa alta artificial e interface 100% em português.
7. **Arquivo de Ajuda:** criação da página dedicada `ajuda.html` (acessível pelo menu e rodapé) descrevendo todas as funcionalidades do sistema.

---

## Estrutura do Repositório

```text
fundamentos-sistemas-web/
├── index.html                  # Página principal do PetShop Patas do Sul
├── ajuda.html                  # Página de ajuda e guia de funcionalidades
├── css/
│   ├── bootstrap.min.css       # Framework Bootstrap 5.3.3 local
│   └── estilo.css              # Folha de estilos customizada e modo alto contraste
├── js/
│   ├── bootstrap.bundle.min.js # Scripts do Bootstrap 5.3.3 (Carrossel)
│   └── script.js               # Lógica JavaScript (funções temporais, filtros, formulário, acessibilidade)
├── img/                        # Imagens locais do carrossel e dos 9 produtos
└── README.md                   # Documentação do projeto e histórico de ajustes
```

---

## Como Executar Localmente

1. Clone o repositório:
   ```bash
   git clone https://github.com/MiqueiasL/fundamentos-sistemas-web.git
   ```
2. Acesse a pasta do projeto:
   ```bash
   cd fundamentos-sistemas-web
   ```
3. Abra o arquivo `index.html` diretamente no navegador (Microsoft Edge, Google Chrome ou Firefox).
