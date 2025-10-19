// Variável global para armazenar os alunos
// Inicialmente, é um array de objetos em memória. 
let alunos = [];
let nextId = 1; // Usaremos um ID simples para facilitar a edição e exclusão

// 1. Função para adicionar ou editar um aluno
function salvarAluno(event) {
    event.preventDefault(); // Impede o recarregamento da página

    const id = document.getElementById('alunoId').value;
    const nome = document.getElementById('nome').value; // [cite: 9]
    const idade = parseInt(document.getElementById('idade').value); // [cite: 11]
    const curso = document.getElementById('curso').value; // [cite: 12]
    const notaFinal = parseFloat(document.getElementById('notaFinal').value); // [cite: 13]

    // Verifica se estamos editando ou cadastrando um novo
    if (id) {
        // Lógica de Edição
        const index = alunos.findIndex(aluno => aluno.id === parseInt(id));
        if (index !== -1) {
            alunos[index] = { id: parseInt(id), nome, idade, curso, notaFinal };
            console.log(`Aluno ${nome} editado!`); // [cite: 41] (Para o Exercício 3)
        }
        document.getElementById('alunoId').value = ''; // Limpa o ID de edição
        document.querySelector('button[type="submit"]').textContent = 'Cadastrar';
        document.getElementById('cancelarEdicao').style.display = 'none';
    } else {
        // Lógica de Cadastro (Adicionar os dados à lista )
        const novoAluno = {
            id: nextId++,
            nome,
            idade,
            curso,
            notaFinal
        };
        alunos.push(novoAluno);
        console.log(`Aluno ${nome} cadastrado!`); // [cite: 41] (Para o Exercício 3)
    }

    // Limpa o formulário após o cadastro/edição
    document.getElementById('alunoForm').reset();
    
    // Atualiza a tabela com os novos dados
    renderizarTabela();
}

// 2. Função para exibir os registros em uma tabela 
function renderizarTabela() {
    const tbody = document.querySelector('#alunosTable tbody');
    tbody.innerHTML = ''; // Limpa as linhas existentes

    alunos.forEach(aluno => {
        const row = tbody.insertRow();
        
        row.insertCell().textContent = aluno.id;
        row.insertCell().textContent = aluno.nome;
        row.insertCell().textContent = aluno.idade;
        row.insertCell().textContent = aluno.curso;
        row.insertCell().textContent = aluno.notaFinal;
        
        // Célula para os botões de ação (Editar e Excluir [cite: 16])
        const acoesCell = row.insertCell();
        
        // Botão de Editar [cite: 16]
        const editButton = document.createElement('button');
        editButton.textContent = 'Editar';
        // Aqui usamos onclick (conceito do Ex. 1 [cite: 21]), vamos refatorar no Ex. 3
        editButton.onclick = () => carregarParaEdicao(aluno.id);
        acoesCell.appendChild(editButton);
        
        // Botão de Excluir [cite: 16]
        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Excluir';
        // Aqui usamos onclick (conceito do Ex. 1 [cite: 21]), vamos refatorar no Ex. 3
        deleteButton.onclick = () => excluirAluno(aluno.id); // 
        acoesCell.appendChild(deleteButton);
    });
}

// 3. Função para carregar dados para edição 
function carregarParaEdicao(id) {
    const aluno = alunos.find(a => a.id === id);
    if (aluno) {
        // Preenche o formulário com os dados do aluno
        document.getElementById('alunoId').value = aluno.id;
        document.getElementById('nome').value = aluno.nome;
        document.getElementById('idade').value = aluno.idade;
        document.getElementById('curso').value = aluno.curso;
        document.getElementById('notaFinal').value = aluno.notaFinal;

        // Muda o texto do botão de submissão para "Salvar Edição"
        document.querySelector('button[type="submit"]').textContent = 'Salvar Edição';
        document.getElementById('cancelarEdicao').style.display = 'inline-block';
    }
}

// 4. Função para excluir um aluno 
function excluirAluno(id) {
    // Confirmação simples
    if (confirm('Tem certeza que deseja excluir este aluno?')) {
        // Cria um novo array excluindo o aluno com o ID correspondente
        alunos = alunos.filter(aluno => aluno.id !== id);
        
        // Atualiza a tabela
        renderizarTabela();
        console.log(`Aluno excluído!`); // [cite: 41] (Para o Exercício 3)
    }
}

// 5. Função para cancelar o modo de edição
function cancelarEdicao() {
    document.getElementById('alunoForm').reset();
    document.getElementById('alunoId').value = '';
    document.querySelector('button[type="submit"]').textContent = 'Cadastrar';
    document.getElementById('cancelarEdicao').style.display = 'none';
}

// Adiciona o evento de submissão ao formulário (conceito do Ex. 1 [cite: 21])
document.getElementById('alunoForm').addEventListener('submit', salvarAluno);

// Adiciona o evento de clique ao botão de cancelar edição
document.getElementById('cancelarEdicao').addEventListener('click', cancelarEdicao);

// Inicializa a tabela ao carregar a página (vazia no começo)
document.addEventListener('DOMContentLoaded', renderizarTabela);

// ===========================================
// EXERCÍCIO 2: CLASSE ALUNO
// ===========================================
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

    // Método para retornar os dados do aluno formatados (Exemplo de uso)
    toString() {
        return `${this.nome} (${this.idade} anos) - Curso: ${this.curso}, Nota: ${this.notaFinal}. ${this.isAprovado() ? 'APROVADO' : 'REPROVADO'}`;
    }
}
// ===========================================


// Variável global para armazenar os alunos (agora instâncias da classe Aluno)
let alunos = [];
let nextId = 1;

// 1. Função para adicionar ou editar um aluno
function salvarAluno(event) {
    event.preventDefault();

    const id = document.getElementById('alunoId').value;
    const nome = document.getElementById('nome').value;
    const idade = parseInt(document.getElementById('idade').value);
    const curso = document.getElementById('curso').value;
    const notaFinal = parseFloat(document.getElementById('notaFinal').value);

    if (id) {
        // Lógica de Edição: Apenas atualiza as propriedades do objeto existente
        const alunoExistente = alunos.find(aluno => aluno.id === parseInt(id));
        if (alunoExistente) {
            alunoExistente.nome = nome;
            alunoExistente.idade = idade;
            alunoExistente.curso = curso;
            alunoExistente.notaFinal = notaFinal;
            console.log(`Aluno ${nome} editado!`);
            // Exemplo do método toString():
            console.log(alunoExistente.toString());
        }
        document.getElementById('alunoId').value = '';
        document.querySelector('button[type="submit"]').textContent = 'Cadastrar';
        document.getElementById('cancelarEdicao').style.display = 'none';
    } else {
        // Lógica de Cadastro: Cria uma nova INSTÂNCIA da classe Aluno
        const novoAluno = new Aluno(
            nextId++,
            nome,
            idade,
            curso,
            notaFinal
        );
        alunos.push(novoAluno);
        console.log(`Aluno ${nome} cadastrado!`);
        // Exemplo do método isAprovado():
        console.log(`Aprovado? ${novoAluno.isAprovado()}`);
    }

    // Limpa o formulário
    document.getElementById('alunoForm').reset();
    
    // Atualiza a tabela
    renderizarTabela(alunos); // Passamos o array completo por padrão
}

// 2. Função para exibir os registros em uma tabela (agora recebe o array a ser exibido)
function renderizarTabela(listaDeAlunos) {
    const tbody = document.querySelector('#alunosTable tbody');
    tbody.innerHTML = '';

    // Verifica se há uma lista específica, senão usa a global
    const listaParaRenderizar = listaDeAlunos || alunos;

    listaParaRenderizar.forEach(aluno => {
        const row = tbody.insertRow();
        
        // Adiciona uma classe para destacar aprovados/reprovados (usando o método da classe!)
        row.className = aluno.isAprovado() ? 'aprovado' : 'reprovado';
        
        row.insertCell().textContent = aluno.id;
        row.insertCell().textContent = aluno.nome;
        row.insertCell().textContent = aluno.idade;
        row.insertCell().textContent = aluno.curso;
        row.insertCell().textContent = aluno.notaFinal;
        
        // Célula para os botões de ação (Editar e Excluir)
        const acoesCell = row.insertCell();
        
        // Botão de Editar
        const editButton = document.createElement('button');
        editButton.textContent = 'Editar';
        editButton.onclick = () => carregarParaEdicao(aluno.id);
        acoesCell.appendChild(editButton);
        
        // Botão de Excluir
        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Excluir';
        deleteButton.onclick = () => excluirAluno(aluno.id);
        acoesCell.appendChild(deleteButton);
    });
}

// 3. Função para carregar dados para edição
function carregarParaEdicao(id) {
    const aluno = alunos.find(a => a.id === id); // O 'aluno' é uma instância de Aluno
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

// 4. Função para excluir um aluno
function excluirAluno(id) {
    if (confirm('Tem certeza que deseja excluir este aluno?')) {
        alunos = alunos.filter(aluno => aluno.id !== id);
        renderizarTabela(alunos);
        console.log(`Aluno excluído!`);
    }
}

// 5. Função para cancelar o modo de edição
function cancelarEdicao() {
    document.getElementById('alunoForm').reset();
    document.getElementById('alunoId').value = '';
    document.querySelector('button[type="submit"]').textContent = 'Cadastrar';
    document.getElementById('cancelarEdicao').style.display = 'none';
}

// Adiciona os eventos
document.getElementById('alunoForm').addEventListener('submit', salvarAluno);
document.getElementById('cancelarEdicao').addEventListener('click', cancelarEdicao);
document.addEventListener('DOMContentLoaded', () => renderizarTabela(alunos));

// ... (Código do Exercício 3: Classe Aluno, Variáveis, Funções salvarAluno, carregarParaEdicao, excluirAluno, cancelarEdicao)
// ... (Mantenha todo o código anterior, vamos apenas adicionar novas funções e event listeners no final)

// Variável para a área de exibição dos relatórios
const resultadoRelatorio = document.getElementById('resultadoRelatorio');

// 1. Listar alunos aprovados (Requisito: notaFinal >= 7) [cite: 51]
function listarAprovados() {
    // Uso do método ARRAY.filter [cite: 57]
    // Utiliza o método isAprovado() da classe Aluno [cite: 29]
    const aprovados = alunos.filter(aluno => aluno.isAprovado()); 
    
    // Atualiza a tabela com apenas os aprovados (renderização dinâmica) [cite: 59]
    renderizarTabela(aprovados);

    // Cria a saída do relatório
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

// 2. Calcular e exibir a média das notas finais [cite: 52]
function calcularMediaNotas() {
    if (alunos.length === 0) {
        resultadoRelatorio.innerHTML = '<p>Não há alunos cadastrados para calcular a média.</p>';
        return;
    }

    // Uso do método ARRAY.reduce [cite: 57]
    const somaNotas = alunos.reduce((total, aluno) => total + aluno.notaFinal, 0);
    const media = somaNotas / alunos.length;

    // Atualiza o resultado
    resultadoRelatorio.innerHTML = `<h3>Média das Notas Finais</h3><p>Média: **${media.toFixed(2)}**</p>`;
    // Garante que a tabela principal está visível
    renderizarTabela(alunos); 
}

// 3. Calcular e exibir a média das idades [cite: 53]
function calcularMediaIdades() {
    if (alunos.length === 0) {
        resultadoRelatorio.innerHTML = '<p>Não há alunos cadastrados para calcular a média.</p>';
        return;
    }

    // Uso do método ARRAY.reduce [cite: 57]
    const somaIdades = alunos.reduce((total, aluno) => total + aluno.idade, 0);
    const media = somaIdades / alunos.length;

    // Atualiza o resultado
    resultadoRelatorio.innerHTML = `<h3>Média das Idades</h3><p>Média: **${media.toFixed(1)}** anos</p>`;
    // Garante que a tabela principal está visível
    renderizarTabela(alunos);
}

// 4. Listar os nomes dos alunos em ordem alfabética [cite: 54]
function listarNomesOrdemAlfabetica() {
    // 1. Uso do ARRAY.map para pegar apenas os nomes
    // 2. Uso do ARRAY.sort [cite: 57]
    const nomesOrdenados = alunos
        .map(aluno => aluno.nome)
        .sort((a, b) => a.localeCompare(b)); // Usando localeCompare para ordenação correta

    // Atualiza o resultado
    resultadoRelatorio.innerHTML = `<h3>Nomes dos Alunos (Ordem Alfabética)</h3><ol><li>${nomesOrdenados.join('</li><li>')}</li></ol>`;
    // Garante que a tabela principal está visível
    renderizarTabela(alunos);
}

// 5. Mostrar a quantidade de alunos por curso [cite: 55]
function mostrarAlunosPorCurso() {
    // Uso do ARRAY.reduce para agrupar e contar
    const contagemCursos = alunos.reduce((contagem, aluno) => {
        // Se o curso já existe, incrementa. Senão, inicia a contagem em 1.
        contagem[aluno.curso] = (contagem[aluno.curso] || 0) + 1;
        return contagem;
    }, {}); // O valor inicial do reduce é um objeto vazio {}

    let output = '<h3>Quantidade de Alunos por Curso</h3><ul>';
    
    // Itera sobre o objeto de contagem (uso de for...in ou Object.keys)
    for (const curso in contagemCursos) {
        output += `<li>${curso}: ${contagemCursos[curso]} alunos</li>`;
    }
    output += '</ul>';

    resultadoRelatorio.innerHTML = output;
    // Garante que a tabela principal está visível
    renderizarTabela(alunos);
}

// Função auxiliar para limpar a área de relatório e restaurar a tabela
function limparRelatorio() {
    resultadoRelatorio.innerHTML = '<p>Os resultados dos relatórios aparecerão aqui.</p>';
    renderizarTabela(alunos);
}

// ===========================================
// VINCULANDO EVENTOS DOS RELATÓRIOS
// ===========================================

// Uso de addEventListener com Arrow Functions
document.getElementById('listarAprovados').addEventListener('click', listarAprovados);
document.getElementById('calcularMediaNotas').addEventListener('click', calcularMediaNotas);
document.getElementById('calcularMediaIdades').addEventListener('click', calcularMediaIdades);
document.getElementById('listarNomesOrdemAlfabetica').addEventListener('click', listarNomesOrdemAlfabetica);
document.getElementById('mostrarAlunosPorCurso').addEventListener('click', mostrarAlunosPorCurso);
document.getElementById('limparRelatorio').addEventListener('click', limparRelatorio);

// ===========================================
// FIM DO SCRIPT.JS (APÓS CONEXÕES ANTERIORES)
// ===========================================