class Funcionario {
    constructor(nome, idade, cargo, salario) {
        this.nome = nome;
        this.idade = idade;
        this.cargo = cargo;
        this.salario = salario;
    }

    get nome() {
        return this._nome;
    }

    set nome(nome) {
        this._nome = nome;
    }

    get idade() {
        return this._idade;
    }

    set idade(idade) {
        this._idade = idade;
    }

    get cargo() {
        return this._cargo;
    }

    set cargo(cargo) {
        this._cargo = cargo;
    }

    get salario() {
        return this._salario;
    }

    set salario(salario) {
        this._salario = salario;
    }

    atualizar = (nome, idade, cargo, salario) => {
        this.nome = nome;
        this.idade = idade;
        this.cargo = cargo;
        this.salario = salario;
    };

    toString() {
        return `Nome: ${this.nome} | Idade: ${this.idade} | Cargo: ${this.cargo} | Salário: ${this.salario.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}`;
    }
}

class FuncionarioController {
    constructor() {
        this.funcionarios = [];
        this.indiceEdicao = null;
        this.formulario = document.getElementById("formCadastro");
        this.init();
    }

    init() {
        // Tradicional: function (evento) { controller.salvar(evento); }
        // Equivalente com arrow function: (evento) => controller.salvar(evento)
        // Aqui, a arrow function preserva o this do controlador.
        this.formulario.addEventListener("submit", (evento) => this.salvar(evento));
        document.getElementById("btnCancelarEdicao").onclick = () => this.cancelarEdicao();
        for (const campo of ["nome", "cargo"]) {
            document.getElementById(campo).addEventListener("input", (evento) => {
                evento.target.setCustomValidity("");
            });
        }
        this.buscarFuncionarios();
    }

    salvar = (evento) => {
        evento.preventDefault();

        for (const campo of ["nome", "cargo"]) {
            const entrada = document.getElementById(campo);
            entrada.setCustomValidity(entrada.value.trim() ? "" : "Preencha este campo.");
        }
        if (!this.formulario.reportValidity()) {
            return;
        }

        const nome = document.getElementById("nome").value.trim();
        const idade = document.getElementById("idade").valueAsNumber;
        const cargo = document.getElementById("cargo").value.trim();
        const salario = document.getElementById("salario").valueAsNumber;
        if (this.indiceEdicao === null) {
            const funcionario = new Funcionario(nome, idade, cargo, salario);
            this.funcionarios.push(funcionario);
            console.log("Funcionário cadastrado:", funcionario.toString());
        } else {
            const funcionario = this.buscarFuncionario(this.indiceEdicao);
            funcionario.atualizar(nome, idade, cargo, salario);
            console.log("Funcionário atualizado:", funcionario.toString());
        }
        this.buscarFuncionarios();
        this.cancelarEdicao();
        document.getElementById("nome").focus();
    };

    buscarFuncionario = (indice) => this.funcionarios.find((funcionario, posicao) => posicao === indice);

    buscarFuncionarios = () => {
        const lista = document.getElementById("listaFuncionarios");
        const status = document.getElementById("statusConsulta");
        lista.replaceChildren();

        this.funcionarios.forEach((funcionario, indice) => {
            const linha = document.createElement("tr");
            for (const campo of ["nome", "idade", "cargo", "salario"]) {
                const celula = document.createElement("td");
                celula.textContent = campo === "salario"
                    ? funcionario.salario.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
                    : funcionario[campo];
                linha.appendChild(celula);
            }
            const acoes = document.createElement("td");
            const grupo = document.createElement("div");
            grupo.className = "d-flex gap-2";
            for (const acao of ["Editar", "Excluir"]) {
                const botao = document.createElement("button");
                botao.type = "button";
                botao.textContent = acao;
                botao.className = acao === "Editar"
                    ? "btn btn-outline-primary btn-sm" : "btn btn-outline-danger btn-sm";
                botao.setAttribute("aria-label", `${acao} ${funcionario.nome}`);
                botao.onclick = () => {
                    if (acao === "Editar") {
                        this.editar(indice);
                    } else {
                        this.excluir(indice);
                    }
                };
                grupo.appendChild(botao);
            }
            acoes.appendChild(grupo);
            linha.appendChild(acoes);
            lista.appendChild(linha);
        });

        status.textContent = this.funcionarios.length === 0
            ? "Nenhum funcionário cadastrado nesta página."
            : `${this.funcionarios.length} funcionário(s) cadastrado(s).`;
        this.atualizarRelatorios();
    };

    atualizarRelatorios = () => {
        const salariosAltos = this.funcionarios
            .filter((funcionario) => funcionario.salario > 5000)
            .map((funcionario) => `${funcionario.nome} — ${funcionario.salario.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}`);
        this.preencherLista("salariosAcima5000", salariosAltos);

        const somaSalarios = this.funcionarios.reduce((soma, funcionario) => soma + funcionario.salario, 0);
        document.getElementById("mediaSalarial").textContent = this.funcionarios.length === 0
            ? "Nenhum funcionário para calcular a média."
            : (somaSalarios / this.funcionarios.length).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

        const cargos = [...new Set(this.funcionarios.map((funcionario) => funcionario.cargo))];
        this.preencherLista("cargosUnicos", cargos);

        const nomes = this.funcionarios.map((funcionario) => funcionario.nome.toLocaleUpperCase("pt-BR"));
        this.preencherLista("nomesMaiusculos", nomes);
    };

    preencherLista = (id, itens) => {
        const lista = document.getElementById(id);
        lista.replaceChildren();
        const textos = itens.length === 0 ? ["Nenhum funcionário para exibir."] : itens;
        textos.forEach((texto) => {
            const item = document.createElement("li");
            item.textContent = texto;
            lista.appendChild(item);
        });
    };

    editar = (indice) => {
        const funcionario = this.buscarFuncionario(indice);
        this.indiceEdicao = indice;
        for (const campo of ["nome", "idade", "cargo", "salario"]) {
            const entrada = document.getElementById(campo);
            entrada.value = funcionario[campo];
            entrada.setCustomValidity("");
        }
        document.getElementById("btnCadastrar").textContent = "Salvar alterações";
        document.getElementById("btnCancelarEdicao").hidden = false;
        document.getElementById("nome").focus();
    };

    excluir = (indice) => {
        this.funcionarios = this.funcionarios.filter((funcionario, posicao) => posicao !== indice);
        if (this.indiceEdicao === indice) {
            this.cancelarEdicao();
        } else if (this.indiceEdicao !== null && indice < this.indiceEdicao) {
            this.indiceEdicao--;
        }
        this.buscarFuncionarios();
    };

    cancelarEdicao = () => {
        this.indiceEdicao = null;
        this.formulario.reset();
        for (const campo of ["nome", "cargo"]) {
            document.getElementById(campo).setCustomValidity("");
        }
        document.getElementById("btnCadastrar").textContent = "Cadastrar";
        document.getElementById("btnCancelarEdicao").hidden = true;
    };
}

new FuncionarioController();
