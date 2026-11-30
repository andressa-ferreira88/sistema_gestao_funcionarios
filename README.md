
# Sistema de Gestão de Funcionários

Aplicação web desenvolvida para gerenciar os funcionários de uma startup de tecnologia, como parte de uma atividade acadêmica.

O sistema permite cadastrar, listar, editar e excluir funcionários, além de gerar relatórios dinâmicos utilizando métodos de array do JavaScript.

## Tecnologias utilizadas

- HTML5
- CSS3 e Bootstrap
- JavaScript
- Docker
- Nginx

## Funcionalidades

### Cadastro e listagem

- Cadastro de funcionários com nome, idade, cargo e salário.
- Exibição dos funcionários em uma tabela HTML.
- Validação dos campos obrigatórios.
- Bloqueio de valores negativos para idade e salário.

### Edição e exclusão

- Carregamento dos dados do funcionário no formulário para edição.
- Atualização dos dados cadastrados.
- Cancelamento da edição.
- Exclusão de funcionários da lista.

### Relatórios

Os relatórios são atualizados automaticamente após cadastros, edições e exclusões:

- Funcionários com salário maior que R$ 5.000,00.
- Média salarial dos funcionários.
- Cargos únicos, sem repetição.
- Nomes dos funcionários em letras maiúsculas.

## Conceitos aplicados

- Classe `Funcionario` com construtor, getters, setters e método `toString()`.
- Classe `FuncionarioController` para controlar as operações da interface.
- Armazenamento de objetos em um array.
- Manipulação dinâmica do DOM.
- Eventos de formulário e de clique.
- Funções anônimas e arrow functions.
- Métodos `find()`, `forEach()`, `filter()`, `map()` e `reduce()`.
- Uso de `Set` para gerar a lista de cargos sem repetição.

## Como executar com Docker

### Pré-requisitos

- Git instalado.
- Docker instalado e em execução. No Windows ou macOS, inicie o Docker Desktop.

### 1. Clonar o repositório

```bash
git clone https://github.com/andressa-ferreira88/sistema_gestao_funcionarios.git
```

### 2. Acessar a pasta do projeto

```bash
cd sistema_gestao_funcionarios
```

### 3. Construir a imagem

```bash
docker build -f dockerfile -t sistema-funcionarios .
```

O argumento `-f dockerfile` indica o arquivo de configuração Docker existente no repositório.

### 4. Iniciar o container

```bash
docker run --rm --name sistema-funcionarios -p 8080:80 sistema-funcionarios
```

### 5. Abrir no navegador

Acesse:

http://localhost:8080

O terminal permanecerá ocupado enquanto o container estiver em execução. Para encerrar, pressione `Ctrl+C`.

Se a porta 8080 estiver ocupada, utilize outra porta:

```bash
docker run --rm --name sistema-funcionarios -p 8081:80 sistema-funcionarios
```

Nesse caso, acesse http://localhost:8081.

## Execução direta no navegador

Para visualizar a aplicação sem iniciar o container:

1. Baixe ou clone o repositório.
2. Abra o arquivo `index.html` no navegador.

A aplicação utiliza arquivos estáticos e não depende de uma API ou banco de dados. Para cumprir a exigência da atividade relacionada ao Docker, utilize também a execução com container descrita acima.

## Como utilizar

1. Preencha nome, idade, cargo e salário.
2. Clique em **Cadastrar**.
3. Confira o funcionário na tabela e os relatórios atualizados.
4. Para alterar um cadastro, clique em **Editar**, modifique os campos e clique em **Salvar alterações**.
5. Para desistir de uma alteração, clique em **Cancelar edição**.
6. Para remover um funcionário, clique em **Excluir**.


| Arquivo ou pasta | Descrição |
|---|---|
| `index.html` | Formulário, tabela e áreas de relatórios. |
| `js/cadastro.js` | Classes, cadastro, edição, exclusão e relatórios. |
| `css/` | Arquivos de estilo do Bootstrap. |
| `js/` | Código da aplicação e bibliotecas da interface. |
| `img/` | Recursos gráficos da interface. |
| `dockerfile` | Configuração da imagem Nginx para servir a aplicação. |
| `README.md` | Documentação do projeto. |

## Autora

Andressa Ferreira 
