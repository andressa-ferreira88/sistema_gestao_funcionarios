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

    toString() {
        return `Nome: ${this.nome} | Idade: ${this.idade} | Cargo: ${this.cargo} | Salário: ${this.salario.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}`;
    }
}

class FuncionarioController {
    constructor() {
        this.funcionarios = [];
        this.formulario = document.getElementById("formCadastro");
        this.init();
    }

    init() {
        this.formulario.addEventListener("submit", (evento) => this.salvar(evento));
        for (const campo of ["nome", "cargo"]) {
            document.getElementById(campo).addEventListener("input", (evento) => {
                evento.target.setCustomValidity("");
            });
        }
        this.buscarFuncionarios();
    }

    salvar(evento) {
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
        const funcionario = new Funcionario(nome, idade, cargo, salario);

        this.funcionarios.push(funcionario);
        console.log("Funcionário cadastrado:", funcionario.toString());
        this.buscarFuncionarios();
        this.formulario.reset();
        document.getElementById("nome").focus();
    }

    buscarFuncionarios() {
        const lista = document.getElementById("listaFuncionarios");
        const status = document.getElementById("statusConsulta");
        lista.replaceChildren();

        this.funcionarios.forEach((funcionario) => {
            const linha = document.createElement("tr");
            for (const campo of ["nome", "idade", "cargo", "salario"]) {
                const celula = document.createElement("td");
                celula.textContent = campo === "salario"
                    ? funcionario.salario.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
                    : funcionario[campo];
                linha.appendChild(celula);
            }
            lista.appendChild(linha);
        });

        status.textContent = this.funcionarios.length === 0
            ? "Nenhum funcionário cadastrado nesta página."
            : `${this.funcionarios.length} funcionário(s) cadastrado(s).`;
    }
}

new FuncionarioController();
