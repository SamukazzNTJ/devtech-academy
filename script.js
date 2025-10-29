class Aluno {
    constructor(id, nome, idade, curso, notaFinal) {
        // Atributos
        this.id = id;
        this.nome = nome;
        this.idade = idade;
        this.curso = curso;
        this.notaFinal = notaFinal;
    }

    // Método para verificar se o aluno está aprovado (Requisito: notaFinal >= 7)
    isAprovado() {
        return this.notaFinal >= 7;
    }

    // Método para retornar os dados do aluno formatados
    toString() {
        return `${this.nome} (${this.idade} anos) - Curso: ${this.curso}, Nota: ${this.notaFinal}. ${this.isAprovado() ? 'APROVADO' : 'REPROVADO'}`;
    }
}
// =================================================================


// Variáveis globais para armazenamento e controle
let alunos = [];
let nextId = 1;
const resultadoRelatorio = document.getElementById('resultadoRelatorio');


// 1. FUNÇÃO SALVAR ALUNO (CADASTRO/EDIÇÃO)
function salvarAluno(event) {
    event.preventDefault(); // Impede o recarregamento da página

    const id = document.getElementById('alunoId').value;
    const nome = document.getElementById('nome').value;
    const idade = parseInt(document.getElementById('idade').value);
    const curso = document.getElementById('curso').value;
    const notaFinal = parseFloat(document.getElementById('notaFinal').value);

    if (id) {
        // Lógica de Edição (Uso de find)
        const alunoExistente = alunos.find(aluno => aluno.id === parseInt(id));
        if (alunoExistente) {
            alunoExistente.nome = nome;
            alunoExistente.idade = idade;
            alunoExistente.curso = curso;
            alunoExistente.notaFinal = notaFinal;
            alert(`Aluno ${nome} editado com sucesso!`); // Feedback (Ex. 3)
            console.log(alunoExistente.toString());
        }
        document.getElementById('alunoId').value = '';
        document.querySelector('button[type="submit"]').textContent = 'Cadastrar';
        document.getElementById('cancelarEdicao').style.display = 'none';
    } else {
        // Lógica de Cadastro (Criação de nova instância da Classe Aluno)
        const novoAluno = new Aluno(
            nextId++,
            nome,
            idade,
            curso,
            notaFinal
        );
        alunos.push(novoAluno);
        alert(`Aluno ${nome} cadastrado com sucesso!`); // Feedback (Ex. 3)
    }

    document.getElementById('alunoForm').reset();
    renderizarTabela(alunos);
}

// 2. FUNÇÃO RENDERIZAR TABELA
function renderizarTabela(listaDeAlunos) {
    const tbody = document.querySelector('#alunosTable tbody');
    tbody.innerHTML = '';

    const listaParaRenderizar = listaDeAlunos || alunos;

    // Uso de forEach com Arrow Function para iteração (Ex. 3)
    listaParaRenderizar.forEach(aluno => {
        const row = tbody.insertRow();
        
        // Adiciona classe para destaque (uso do método da classe Aluno)
        row.className = aluno.isAprovado() ? 'aprovado' : 'reprovado';
        
        row.insertCell().textContent = aluno.id;
        row.insertCell().textContent = aluno.nome;
        row.insertCell().textContent = aluno.idade;
        row.insertCell().textContent = aluno.curso;
        row.insertCell().textContent = aluno.notaFinal;
        
        const acoesCell = row.insertCell();
        
        // Botão de Editar
        const editButton = document.createElement('button');
        editButton.textContent = 'Editar';
        // Uso de addEventListener com função anônima (Ex. 3)
        editButton.addEventListener('click', function() {
            carregarParaEdicao(aluno.id);
        });
        acoesCell.appendChild(editButton);
        
        // Botão de Excluir
        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Excluir';
        // Uso de addEventListener com arrow function (Ex. 3)
        deleteButton.addEventListener('click', () => {
            excluirAluno(aluno.id);
        });
        acoesCell.appendChild(deleteButton);
    });
}

// 3. FUNÇÃO PARA CARREGAR DADOS PARA EDIÇÃO
function carregarParaEdicao(id) {
    const aluno = alunos.find(a => a.id === id);
    if (aluno) {
        document.getElementById('alunoId').value = aluno.id;
        document.getElementById('nome').value = aluno.nome;
        document.getElementById('idade').value = aluno.idade;
        document.getElementById('curso').value = aluno.curso;
        document.getElementById('notaFinal').value = aluno.notaFinal;

        document.querySelector('button[type="submit"]').textContent = 'Salvar Edição';
        document.getElementById('cancelarEdicao').style.display = 'inline-block';
    }
}

// 4. FUNÇÃO PARA EXCLUIR UM ALUNO
function excluirAluno(id) {
    if (confirm('Tem certeza que deseja excluir este aluno?')) {
        // Uso do filter com Arrow Function para manipulação de dados (Ex. 3/4)
        alunos = alunos.filter(aluno => aluno.id !== id);
        
        renderizarTabela(alunos);
        alert(`Aluno excluído com sucesso!`); // Feedback (Ex. 3)
        console.log(`Aluno excluído!`);
    }
}

// 5. FUNÇÃO PARA CANCELAR O MODO DE EDIÇÃO
function cancelarEdicao() {
    document.getElementById('alunoForm').reset();
    document.getElementById('alunoId').value = '';
    document.querySelector('button[type="submit"]').textContent = 'Cadastrar';
    document.getElementById('cancelarEdicao').style.display = 'none';
}


// 1. Listar alunos aprovados
function listarAprovados() {
    // Uso do método ARRAY.filter e do método da classe Aluno (isAprovado)
    const aprovados = alunos.filter(aluno => aluno.isAprovado()); 
    
    // Atualiza a tabela com apenas os aprovados
    renderizarTabela(aprovados);

    let output = `<h3>Alunos Aprovados (${aprovados.length} alunos)</h3>`;
    
    if (aprovados.length > 0) {
        // Uso do ARRAY.map para formatar a lista
        const nomesAprovados = aprovados.map(aluno => aluno.nome);
        output += `<p>Nomes: ${nomesAprovados.join(', ')}</p>`;
    } else {
        output += '<p>Nenhum aluno aprovado com nota >= 7.</p>';
    }

    resultadoRelatorio.innerHTML = output;
}

// 2. Calcular e exibir a média das notas finais
function calcularMediaNotas() {
    if (alunos.length === 0) {
        resultadoRelatorio.innerHTML = '<p>Não há alunos cadastrados para calcular a média.</p>';
        return;
    }

    // Uso do método ARRAY.reduce para somar as notas
    const somaNotas = alunos.reduce((total, aluno) => total + aluno.notaFinal, 0);
    const media = somaNotas / alunos.length;

    resultadoRelatorio.innerHTML = `<h3>Média das Notas Finais</h3><p>Média: **${media.toFixed(2)}**</p>`;
    renderizarTabela(alunos); 
}

// 3. Calcular e exibir a média das idades
function calcularMediaIdades() {
    if (alunos.length === 0) {
        resultadoRelatorio.innerHTML = '<p>Não há alunos cadastrados para calcular a média.</p>';
        return;
    }

    // Uso do método ARRAY.reduce para somar as idades
    const somaIdades = alunos.reduce((total, aluno) => total + aluno.idade, 0);
    const media = somaIdades / alunos.length;

    resultadoRelatorio.innerHTML = `<h3>Média das Idades</h3><p>Média: **${media.toFixed(1)}** anos</p>`;
    renderizarTabela(alunos);
}

// 4. Listar os nomes dos alunos em ordem alfabética
function listarNomesOrdemAlfabetica() {
    // Uso de ARRAY.map e ARRAY.sort
    const nomesOrdenados = alunos
        .map(aluno => aluno.nome)
        .sort((a, b) => a.localeCompare(b));

    resultadoRelatorio.innerHTML = `<h3>Nomes dos Alunos (Ordem Alfabética)</h3><ol><li>${nomesOrdenados.join('</li><li>')}</li></ol>`;
    renderizarTabela(alunos);
}

// 5. Mostrar a quantidade de alunos por curso
function mostrarAlunosPorCurso() {
    // Uso do ARRAY.reduce para agrupar e contar
    const contagemCursos = alunos.reduce((contagem, aluno) => {
        contagem[aluno.curso] = (contagem[aluno.curso] || 0) + 1;
        return contagem;
    }, {});

    let output = '<h3>Quantidade de Alunos por Curso</h3><ul>';
    
    for (const curso in contagemCursos) {
        output += `<li>${curso}: ${contagemCursos[curso]} alunos</li>`;
    }
    output += '</ul>';

    resultadoRelatorio.innerHTML = output;
    renderizarTabela(alunos);
}

// Função auxiliar para limpar a área de relatório
function limparRelatorio() {
    resultadoRelatorio.innerHTML = '<p>Os resultados dos relatórios aparecerão aqui.</p>';
    renderizarTabela(alunos); // Restaura a tabela principal
}


// =================================================================
// VINCULAÇÃO DE EVENTOS (USO DE addEventListener - EXERCÍCIO 3)
// =================================================================

// Eventos do Formulário
document.getElementById('alunoForm').addEventListener('submit', salvarAluno);
document.getElementById('cancelarEdicao').addEventListener('click', cancelarEdicao);

// Eventos dos Relatórios
document.getElementById('listarAprovados').addEventListener('click', listarAprovados);
document.getElementById('calcularMediaNotas').addEventListener('click', calcularMediaNotas);
document.getElementById('calcularMediaIdades').addEventListener('click', calcularMediaIdades);
document.getElementById('listarNomesOrdemAlfabetica').addEventListener('click', listarNomesOrdemAlfabetica);
document.getElementById('mostrarAlunosPorCurso').addEventListener('click', mostrarAlunosPorCurso);
document.getElementById('limparRelatorio').addEventListener('click', limparRelatorio);

// Inicializa a tabela ao carregar a página (Usando arrow function - Ex. 3)
document.addEventListener('DOMContentLoaded', () => renderizarTabela(alunos));