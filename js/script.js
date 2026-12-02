/*
 * Script principal - PetShop Patas do Sul
 * Funcoes temporais, filtro de produtos, carrinho, formulario de cadastro/agendamento e acessibilidade
 * Autor: Miqueias Miguel Lucas
 */

// Catalogo estruturado com 3 categorias e 3 produtos por categoria
const catalogoProdutos = [
    {
        id: 1,
        categoria: "acessorios",
        categoriaRotulo: "Acessórios",
        nome: "Cama Ortopédica Conforto Pet (Tamanho M)",
        descricao: "Espuma de alta densidade com capa removível e lavável. Ideal para cães de pequeno e médio porte.",
        preco: 149.90,
        imagem: "img/acessorio-cama.jpg",
        alt: "Cachorro descansando confortavelmente em uma cama acolchoada macia dentro de casa"
    },
    {
        id: 2,
        categoria: "acessorios",
        categoriaRotulo: "Acessórios",
        nome: "Roupa Térmica de Inverno em Soft",
        descricao: "Tecido macio e respirável que protege seu pet nos dias frios sem limitar os movimentos.",
        preco: 64.90,
        imagem: "img/acessorio-roupa.jpg",
        alt: "Cão de pequeno porte vestindo roupa confortável e estilosa em ambiente iluminado"
    },
    {
        id: 3,
        categoria: "acessorios",
        categoriaRotulo: "Acessórios",
        nome: "Kit Brinquedos Interativos Corda e Mordedor",
        descricao: "Conjunto resistente para gasto de energia e auxílio na higiene dental de cães ativos.",
        preco: 39.90,
        imagem: "img/acessorio-brinquedo.jpg",
        alt: "Cachorro alegre brincando com acessório interativo ao ar livre"
    },
    {
        id: 4,
        categoria: "racoes",
        categoriaRotulo: "Rações não perecíveis",
        nome: "Ração Seca Alta Nutrição Cães Adultos (10,1 kg)",
        descricao: "Alimento completo não perecível com proteínas selecionadas, ômega 3 e prebióticos.",
        preco: 189.90,
        imagem: "img/racao-caes.jpg",
        alt: "Tigela cheia de grãos secos de ração nutritiva para cães adultos"
    },
    {
        id: 5,
        categoria: "racoes",
        categoriaRotulo: "Rações não perecíveis",
        nome: "Ração Seca Gatos Castrados Salmão e Arroz (3 kg)",
        descricao: "Fórmula balanceada para controle de peso e saúde do trato urinário de felinos castrados.",
        preco: 84.50,
        imagem: "img/racao-gatos.jpg",
        alt: "Gato doméstico saudável olhando atentamente, representando a linha de ração para felinos castrados"
    },
    {
        id: 6,
        categoria: "racoes",
        categoriaRotulo: "Rações não perecíveis",
        nome: "Biscoito Assado Integral para Cães (500 g)",
        descricao: "Petisco seco crocante sem corantes artificiais, ideal para adestramento e recompensas diárias.",
        preco: 24.90,
        imagem: "img/racao-petisco.jpg",
        alt: "Biscoitos assados e petiscos crocantes secos para cães dispostos sobre superfície limpa"
    },
    {
        id: 7,
        categoria: "higiene",
        categoriaRotulo: "Higiene e limpeza",
        nome: "Tapete Higiênico Ultra Absorvente (30 unidades)",
        descricao: "Camada dupla com gel absorvente, neutralizador de odores e fitas adesivas nas pontas.",
        preco: 69.90,
        imagem: "img/higiene-tapete.jpg",
        alt: "Cachorro limpo e bem cuidado em ambiente doméstico higienizado"
    },
    {
        id: 8,
        categoria: "higiene",
        categoriaRotulo: "Higiene e limpeza",
        nome: "Fralda Descartável Higiênica para Cães (12 unidades)",
        descricao: "Ajuste anatômico com barreiras antivazamento, recomendada para filhotes, idosos e pós-operatório.",
        preco: 42.00,
        imagem: "img/higiene-fralda.jpg",
        alt: "Cão de pequeno porte limpo e tranquilo representando a linha de fraldas higiênicas"
    },
    {
        id: 9,
        categoria: "higiene",
        categoriaRotulo: "Higiene e limpeza",
        nome: "Shampoo Neutro Aveia e Camomila (500 ml)",
        descricao: "Fórmula suave dermatologicamente testada para peles sensíveis, garantindo brilho e maciez.",
        preco: 32.50,
        imagem: "img/higiene-shampoo.jpg",
        alt: "Cachorro de pelagem limpa e macia após cuidados de higiene com shampoo neutro"
    }
];

// Tabela de precos dos servicos e taxa de tele-busca
const tabelaServicos = {
    banho: { nome: "Banho Completo", preco: 55.00 },
    tosa: { nome: "Tosa Completa da Raça", preco: 80.00 },
    banho_tosa: { nome: "Combo Banho e Tosa", preco: 115.00 }
};

const TAXA_TELEBUSCA = 20.00;

// Estado em memoria da sacola e controles temporais
let sacolaItens = [];
let tamanhoFonteAtual = 16;
let temporizadorAviso = null;
let carrosselPausado = false;

// Formata valores numericos para o padrao monetario brasileiro
function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// Exibe um aviso temporario acessivel usando setTimeout
function mostrarAviso(mensagem) {
    const caixaAviso = document.getElementById("avisoTemporario");
    if (!caixaAviso) {
        return;
    }

    caixaAviso.textContent = mensagem;
    caixaAviso.classList.add("visivel");

    if (temporizadorAviso !== null) {
        clearTimeout(temporizadorAviso);
    }

    temporizadorAviso = setTimeout(function () {
        caixaAviso.classList.remove("visivel");
    }, 4500);
}

/* ==========================================================================
 * 1. Funcoes Temporais (setInterval, clearInterval, Date)
 * ========================================================================== */
function atualizarRelogioEStatusLoja() {
    const agora = new Date();
    const dia = String(agora.getDate()).padStart(2, "0");
    const mes = String(agora.getMonth() + 1).padStart(2, "0");
    const ano = agora.getFullYear();
    const hora = String(agora.getHours()).padStart(2, "0");
    const minuto = String(agora.getMinutes()).padStart(2, "0");
    const segundo = String(agora.getSeconds()).padStart(2, "0");

    const elementoDataHora = document.getElementById("relogioLoja");
    if (elementoDataHora) {
        elementoDataHora.textContent = dia + "/" + mes + "/" + ano + " às " + hora + ":" + minuto + ":" + segundo;
    }

    const diaSemana = agora.getDay(); // 0 = Domingo, 6 = Sabado
    const horaAtual = agora.getHours();
    const aberto = diaSemana >= 1 && diaSemana <= 6 && horaAtual >= 8 && horaAtual < 19;

    const elementoStatus = document.getElementById("statusFuncionamento");
    if (elementoStatus) {
        if (aberto) {
            elementoStatus.textContent = "Aberto agora (atendimento até 19h)";
            elementoStatus.className = "indicador-funcionamento indicador-aberto";
        } else {
            elementoStatus.textContent = "Fechado no momento (segunda a sábado, das 08h às 19h)";
            elementoStatus.className = "indicador-funcionamento indicador-fechado";
        }
    }
}

function iniciarContadorPromocional() {
    const elementoContador = document.getElementById("contadorOferta");
    if (!elementoContador) {
        return;
    }

    // Calcula o tempo restante ate as 23:59:59 do dia atual
    const intervaloOferta = setInterval(function () {
        const agora = new Date();
        const fimDoDia = new Date(
            agora.getFullYear(),
            agora.getMonth(),
            agora.getDate(),
            23, 59, 59
        );
        const diferencaSegundos = Math.floor((fimDoDia - agora) / 1000);

        if (diferencaSegundos <= 0) {
            elementoContador.textContent = "Oferta renovada!";
            clearInterval(intervaloOferta);
            return;
        }

        const horas = String(Math.floor(diferencaSegundos / 3600)).padStart(2, "0");
        const minutos = String(Math.floor((diferencaSegundos % 3600) / 60)).padStart(2, "0");
        const segundos = String(diferencaSegundos % 60).padStart(2, "0");

        elementoContador.textContent = horas + "h " + minutos + "m " + segundos + "s";
    }, 1000);
}

/* ==========================================================================
 * 2. Catalogo de Produtos, Filtros e Sacola de Compras
 * ========================================================================== */
function renderizarProdutos(categoriaSelecionada, termoBusca) {
    const grade = document.getElementById("gradeProdutos");
    if (!grade) {
        return;
    }

    const termoNormalizado = (termoBusca || "").trim().toLowerCase();
    const produtosFiltrados = catalogoProdutos.filter(function (produto) {
        const bateCategoria = categoriaSelecionada === "todos" || produto.categoria === categoriaSelecionada;
        const bateBusca = termoNormalizado === "" ||
            produto.nome.toLowerCase().includes(termoNormalizado) ||
            produto.descricao.toLowerCase().includes(termoNormalizado);
        return bateCategoria && bateBusca;
    });

    if (produtosFiltrados.length === 0) {
        grade.innerHTML = "<div class=\"col-12\"><p class=\"alert alert-warning\">Nenhum produto encontrado com os filtros selecionados.</p></div>";
        return;
    }

    let html = "";
    for (let i = 0; i < produtosFiltrados.length; i++) {
        const p = produtosFiltrados[i];
        html += `
            <div class="col-12 col-md-6 col-lg-4">
                <article class="card-produto">
                    <img src="${p.imagem}" alt="${p.alt}" width="600" height="420">
                    <div class="p-3 d-flex flex-column flex-grow-1">
                        <span class="etiqueta-categoria">${p.categoriaRotulo}</span>
                        <h3 class="h5 fw-bold mb-2">${p.nome}</h3>
                        <p class="text-secondary small flex-grow-1">${p.descricao}</p>
                        <div class="d-flex justify-content-between align-items-center mt-3 pt-2 border-top">
                            <span class="preco-produto">${formatarMoeda(p.preco)}</span>
                            <button type="button" class="btn btn-success btn-sm" onclick="adicionarASacola(${p.id})">
                                Adicionar à sacola
                            </button>
                        </div>
                    </div>
                </article>
            </div>
        `;
    }

    grade.innerHTML = html;
}

function configurarFiltrosProdutos() {
    const botoesFiltro = document.querySelectorAll(".btn-filtro");
    const campoBusca = document.getElementById("buscaProduto");
    let categoriaAtual = "todos";

    botoesFiltro.forEach(function (botao) {
        botao.addEventListener("click", function () {
            botoesFiltro.forEach(function (b) {
                b.classList.remove("ativo");
                b.setAttribute("aria-pressed", "false");
            });
            botao.classList.add("ativo");
            botao.setAttribute("aria-pressed", "true");
            categoriaAtual = botao.getAttribute("data-categoria");
            renderizarProdutos(categoriaAtual, campoBusca ? campoBusca.value : "");
        });
    });

    if (campoBusca) {
        campoBusca.addEventListener("input", function () {
            renderizarProdutos(categoriaAtual, campoBusca.value);
        });
    }
}

function adicionarASacola(idProduto) {
    const produto = catalogoProdutos.find(function (item) {
        return item.id === idProduto;
    });

    if (!produto) {
        return;
    }

    sacolaItens.push(produto);
    atualizarResumoSacola();
    mostrarAviso("Produto adicionado à sacola: " + produto.nome);
}

function limparSacola() {
    sacolaItens = [];
    atualizarResumoSacola();
    mostrarAviso("Sacola de produtos esvaziada.");
}

function atualizarResumoSacola() {
    const lista = document.getElementById("listaSacola");
    const total = document.getElementById("totalSacola");
    const contador = document.getElementById("contadorSacola");

    if (!lista || !total || !contador) {
        return;
    }

    contador.textContent = String(sacolaItens.length);

    if (sacolaItens.length === 0) {
        lista.innerHTML = "<li class=\"text-secondary\">Nenhum produto selecionado até o momento.</li>";
        total.textContent = formatarMoeda(0);
        return;
    }

    let soma = 0;
    let itensHtml = "";
    for (let i = 0; i < sacolaItens.length; i++) {
        soma += sacolaItens[i].preco;
        itensHtml += "<li>" + sacolaItens[i].nome + " &mdash; <strong>" + formatarMoeda(sacolaItens[i].preco) + "</strong></li>";
    }

    lista.innerHTML = itensHtml;
    total.textContent = formatarMoeda(soma);
}

/* ==========================================================================
 * 3. Formulario de Cadastro (Cliente + Pet) e Agendamento de Servicos
 * ========================================================================== */
function selecionarServicoRapido(codigoServico, usarTelebusca) {
    const radioServico = document.querySelector("input[name='servico'][value='" + codigoServico + "']");
    if (radioServico) {
        radioServico.checked = true;
    }

    const modalidade = usarTelebusca ? "telebusca" : "local";
    const radioModalidade = document.querySelector("input[name='modalidade'][value='" + modalidade + "']");
    if (radioModalidade) {
        radioModalidade.checked = true;
    }

    atualizarValorEstimadoServico();
    atualizarProgressoFormulario();

    const secaoFormulario = document.getElementById("cadastro-agendamento");
    if (secaoFormulario) {
        secaoFormulario.scrollIntoView({ behavior: "smooth" });
    }
    mostrarAviso("Serviço selecionado no formulário de agendamento.");
}

function atualizarValorEstimadoServico() {
    const servicoMarcado = document.querySelector("input[name='servico']:checked");
    const modalidadeMarcada = document.querySelector("input[name='modalidade']:checked");
    const saidaValor = document.getElementById("valorEstimado");
    const avisoTelebusca = document.getElementById("avisoTelebusca");

    if (!servicoMarcado || !saidaValor) {
        return;
    }

    const dadosServico = tabelaServicos[servicoMarcado.value] || tabelaServicos.banho;
    let total = dadosServico.preco;
    let detalhe = dadosServico.nome + " (" + formatarMoeda(dadosServico.preco) + ")";

    if (modalidadeMarcada && modalidadeMarcada.value === "telebusca") {
        total += TAXA_TELEBUSCA;
        detalhe += " + Tele-busca (" + formatarMoeda(TAXA_TELEBUSCA) + ")";
        if (avisoTelebusca) {
            avisoTelebusca.classList.remove("d-none");
        }
    } else if (avisoTelebusca) {
        avisoTelebusca.classList.add("d-none");
    }

    saidaValor.textContent = formatarMoeda(total) + " — " + detalhe;
}

function atualizarProgressoFormulario() {
    const formulario = document.getElementById("formCadastroAgendamento");
    const barra = document.getElementById("progressoFormulario");
    const texto = document.getElementById("textoProgresso");

    if (!formulario || !barra || !texto) {
        return;
    }

    const camposObrigatorios = formulario.querySelectorAll("[required]");
    const gruposRadioVerificados = {};
    let totalItens = 0;
    let preenchidos = 0;

    camposObrigatorios.forEach(function (campo) {
        if (campo.type === "radio") {
            if (!gruposRadioVerificados[campo.name]) {
                gruposRadioVerificados[campo.name] = true;
                totalItens++;
                if (formulario.querySelector("input[name='" + campo.name + "']:checked")) {
                    preenchidos++;
                }
            }
        } else if (campo.type === "checkbox") {
            totalItens++;
            if (campo.checked) {
                preenchidos++;
            }
        } else {
            totalItens++;
            if (campo.value.trim() !== "") {
                preenchidos++;
            }
        }
    });

    const percentual = totalItens > 0 ? Math.round((preenchidos / totalItens) * 100) : 0;
    barra.value = percentual;
    texto.textContent = percentual + "% concluído";
}

function aplicarMascaraCpf(valor) {
    const numeros = valor.replace(/\D/g, "").slice(0, 11);
    return numeros
        .replace(/(\d{3})(\d)/, "$1.$2")
        .replace(/(\d{3})(\d)/, "$1.$2")
        .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
}

function aplicarMascaraTelefone(valor) {
    const numeros = valor.replace(/\D/g, "").slice(0, 11);
    if (numeros.length <= 10) {
        return numeros
            .replace(/(\d{2})(\d)/, "($1) $2")
            .replace(/(\d{4})(\d)/, "$1-$2");
    }
    return numeros
        .replace(/(\d{2})(\d)/, "($1) $2")
        .replace(/(\d{5})(\d)/, "$1-$2");
}

function configurarDataMinimaAgendamento() {
    const campoData = document.getElementById("dataAgendamento");
    if (!campoData) {
        return;
    }
    const hoje = new Date();
    const ano = hoje.getFullYear();
    const mes = String(hoje.getMonth() + 1).padStart(2, "0");
    const dia = String(hoje.getDate()).padStart(2, "0");
    campoData.min = ano + "-" + mes + "-" + dia;
}

function carregarAgendamentosSalvos() {
    try {
        const salvo = localStorage.getItem("patasDoSul_agendamentos");
        return salvo ? JSON.parse(salvo) : [];
    } catch (erro) {
        return [];
    }
}

function salvarAgendamentos(lista) {
    try {
        localStorage.setItem("patasDoSul_agendamentos", JSON.stringify(lista));
    } catch (erro) {
        // Ignora caso o navegador bloqueie armazenamento local
    }
}

function removerAgendamento(protocolo) {
    const lista = carregarAgendamentosSalvos().filter(function (item) {
        return item.protocolo !== protocolo;
    });
    salvarAgendamentos(lista);
    renderizarAgendamentos();
    mostrarAviso("Agendamento " + protocolo + " cancelado.");
}

function renderizarAgendamentos() {
    const container = document.getElementById("listaAgendamentos");
    if (!container) {
        return;
    }

    const lista = carregarAgendamentosSalvos();
    if (lista.length === 0) {
        container.innerHTML = "<p class=\"text-secondary mb-0\">Nenhum agendamento registrado ainda neste navegador.</p>";
        return;
    }

    let html = "";
    for (let i = 0; i < lista.length; i++) {
        const ag = lista[i];
        html += `
            <div class="border rounded p-3 mb-2 bg-white">
                <div class="d-flex flex-wrap justify-content-between align-items-center gap-2">
                    <strong>Protocolo ${ag.protocolo}</strong>
                    <button type="button" class="btn btn-outline-danger btn-sm" onclick="removerAgendamento('${ag.protocolo}')">
                        Cancelar agendamento
                    </button>
                </div>
                <p class="mb-1 mt-2"><strong>Cliente:</strong> ${ag.clienteNome} (${ag.clienteTelefone})</p>
                <p class="mb-1"><strong>Pet:</strong> ${ag.petNome} &mdash; ${ag.petEspecie}, raça ${ag.petRaca} (${ag.petIdade} ano(s))</p>
                <p class="mb-1"><strong>Serviço:</strong> ${ag.servicoNome} | <strong>Modalidade:</strong> ${ag.modalidadeTexto}</p>
                <p class="mb-0"><strong>Data e horário:</strong> ${ag.dataFormatada} às ${ag.horario} | <strong>Valor estimado:</strong> ${ag.valorFormatado}</p>
            </div>
        `;
    }
    container.innerHTML = html;
}

function configurarFormulario() {
    const formulario = document.getElementById("formCadastroAgendamento");
    if (!formulario) {
        return;
    }

    const campoCpf = document.getElementById("clienteCpf");
    if (campoCpf) {
        campoCpf.addEventListener("input", function () {
            campoCpf.value = aplicarMascaraCpf(campoCpf.value);
        });
    }

    const campoTelefone = document.getElementById("clienteTelefone");
    if (campoTelefone) {
        campoTelefone.addEventListener("input", function () {
            campoTelefone.value = aplicarMascaraTelefone(campoTelefone.value);
        });
    }

    const campoDocilidade = document.getElementById("petDocilidade");
    const saidaDocilidade = document.getElementById("saidaDocilidade");
    if (campoDocilidade && saidaDocilidade) {
        const niveis = ["", "1 - Muito agitado", "2 - Agitado", "3 - Moderado", "4 - Tranquilo", "5 - Muito dócil"];
        campoDocilidade.addEventListener("input", function () {
            saidaDocilidade.textContent = niveis[Number(campoDocilidade.value)] || campoDocilidade.value;
        });
    }

    formulario.addEventListener("input", atualizarProgressoFormulario);
    formulario.addEventListener("change", function () {
        atualizarValorEstimadoServico();
        atualizarProgressoFormulario();
    });

    formulario.addEventListener("reset", function () {
        setTimeout(function () {
            atualizarValorEstimadoServico();
            atualizarProgressoFormulario();
            mostrarAviso("Campos do formulário limpos.");
        }, 50);
    });

    formulario.addEventListener("submit", function (evento) {
        evento.preventDefault();

        const dataSelecionada = document.getElementById("dataAgendamento").value;
        if (dataSelecionada) {
            const partes = dataSelecionada.split("-");
            const objetoData = new Date(Number(partes[0]), Number(partes[1]) - 1, Number(partes[2]));
            if (objetoData.getDay() === 0) {
                mostrarAviso("Não realizamos atendimentos aos domingos. Escolha uma data entre segunda e sábado.");
                document.getElementById("dataAgendamento").focus();
                return;
            }
        }

        const servicoValor = formulario.querySelector("input[name='servico']:checked").value;
        const modalidadeValor = formulario.querySelector("input[name='modalidade']:checked").value;
        const especieValor = formulario.querySelector("input[name='petEspecie']:checked").value;
        const dadosServico = tabelaServicos[servicoValor];
        const precoFinal = dadosServico.preco + (modalidadeValor === "telebusca" ? TAXA_TELEBUSCA : 0);

        const partesData = dataSelecionada.split("-");
        const dataFormatada = partesData[2] + "/" + partesData[1] + "/" + partesData[0];
        const numeroProtocolo = "PS-" + String(Date.now()).slice(-6);

        const novoAgendamento = {
            protocolo: numeroProtocolo,
            clienteNome: document.getElementById("clienteNome").value.trim(),
            clienteTelefone: document.getElementById("clienteTelefone").value.trim(),
            petNome: document.getElementById("petNome").value.trim(),
            petEspecie: especieValor,
            petRaca: document.getElementById("petRaca").value.trim(),
            petIdade: document.getElementById("petIdade").value,
            servicoNome: dadosServico.nome,
            modalidadeTexto: modalidadeValor === "telebusca" ? "Tele-busca no endereço cadastrado" : "Entrega do pet no local",
            dataFormatada: dataFormatada,
            horario: document.getElementById("horarioAgendamento").value,
            valorFormatado: formatarMoeda(precoFinal)
        };

        const lista = carregarAgendamentosSalvos();
        lista.unshift(novoAgendamento);
        salvarAgendamentos(lista);
        renderizarAgendamentos();

        const caixaConfirmacao = document.getElementById("confirmacaoAgendamento");
        if (caixaConfirmacao) {
            caixaConfirmacao.classList.remove("d-none");
            caixaConfirmacao.innerHTML = `
                <h4 class="h6 fw-bold mb-1">Agendamento confirmado com sucesso!</h4>
                <p class="mb-0">
                    Protocolo <strong>${novoAgendamento.protocolo}</strong> registrado para
                    <strong>${novoAgendamento.petNome}</strong> (${novoAgendamento.servicoNome},
                    ${novoAgendamento.modalidadeTexto}) em <strong>${novoAgendamento.dataFormatada} às ${novoAgendamento.horario}</strong>.
                    Valor estimado: <strong>${novoAgendamento.valorFormatado}</strong>.
                </p>
            `;
            caixaConfirmacao.focus();
        }

        mostrarAviso("Cadastro e agendamento confirmados! Protocolo: " + numeroProtocolo);
    });
}

/* ==========================================================================
 * 4. Recursos de Acessibilidade (Alto Contraste, Fonte, Audiodescricao e Carrossel)
 * ========================================================================== */
function alternarAltoContraste() {
    const ativo = document.body.classList.toggle("alto-contraste");
    const botao = document.getElementById("btnAltoContraste");
    if (botao) {
        botao.setAttribute("aria-pressed", ativo ? "true" : "false");
    }
    try {
        localStorage.setItem("patasDoSul_altoContraste", ativo ? "1" : "0");
    } catch (erro) {
        // Ignora erro de storage
    }
    mostrarAviso(ativo ? "Modo de alto contraste ativado." : "Modo de alto contraste desativado.");
}

function alterarTamanhoFonte(delta) {
    if (delta === 0) {
        tamanhoFonteAtual = 16;
    } else {
        tamanhoFonteAtual = Math.min(22, Math.max(13, tamanhoFonteAtual + delta));
    }
    document.documentElement.style.setProperty("--tamanho-fonte-base", tamanhoFonteAtual + "px");
    mostrarAviso("Tamanho da fonte ajustado para " + tamanhoFonteAtual + " pixels.");
}

function lerResumoEmVozAlta() {
    if (!("speechSynthesis" in window)) {
        mostrarAviso("Seu navegador não oferece suporte à leitura de voz nativa.");
        return;
    }

    if (window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
        mostrarAviso("Leitura em voz alta interrompida.");
        return;
    }

    const texto = "Bem-vindo ao PetShop Patas do Sul. Oferecemos catálogo online com três categorias de produtos: acessórios, rações não perecíveis e produtos de higiene e limpeza. Também disponibilizamos agendamento de banho e tosa, com opção de tele-busca ou entrega do pet no local. Utilize o menu superior ou os atalhos de teclado para navegar pelas seções.";
    const fala = new SpeechSynthesisUtterance(texto);
    fala.lang = "pt-BR";
    fala.rate = 1.0;
    window.speechSynthesis.speak(fala);
    mostrarAviso("Iniciando leitura em voz alta do resumo da página. Clique novamente para pausar.");
}

function alternarPausaCarrossel() {
    const elementoCarrossel = document.getElementById("carrosselDestaques");
    const botaoPausa = document.getElementById("btnPausarCarrossel");
    if (!elementoCarrossel || typeof bootstrap === "undefined") {
        return;
    }

    const instancia = bootstrap.Carousel.getOrCreateInstance(elementoCarrossel);
    if (carrosselPausado) {
        instancia.cycle();
        carrosselPausado = false;
        if (botaoPausa) {
            botaoPausa.textContent = "Pausar carrossel";
            botaoPausa.setAttribute("aria-pressed", "false");
        }
        mostrarAviso("Rotação automática do carrossel retomada.");
    } else {
        instancia.pause();
        carrosselPausado = true;
        if (botaoPausa) {
            botaoPausa.textContent = "Retomar carrossel";
            botaoPausa.setAttribute("aria-pressed", "true");
        }
        mostrarAviso("Rotação automática do carrossel pausada.");
    }
}

/* ==========================================================================
 * 5. Inicializacao Geral da Aplicacao
 * ========================================================================== */
document.addEventListener("DOMContentLoaded", function () {
    // Restaura preferencia de alto contraste, se salva anteriormente
    try {
        if (localStorage.getItem("patasDoSul_altoContraste") === "1") {
            document.body.classList.add("alto-contraste");
            const botaoContraste = document.getElementById("btnAltoContraste");
            if (botaoContraste) {
                botaoContraste.setAttribute("aria-pressed", "true");
            }
        }
    } catch (erro) {
        // Ignora erro de storage
    }

    // Inicia funcoes temporais
    atualizarRelogioEStatusLoja();
    setInterval(atualizarRelogioEStatusLoja, 1000);
    iniciarContadorPromocional();

    // Renderiza catalogo e configura interacoes
    renderizarProdutos("todos", "");
    configurarFiltrosProdutos();
    atualizarResumoSacola();

    // Configura formulario e historico de agendamentos
    configurarDataMinimaAgendamento();
    configurarFormulario();
    atualizarValorEstimadoServico();
    atualizarProgressoFormulario();
    renderizarAgendamentos();
});
