/**
 * Lógica Dinâmica Inteligente de Escolaridade - ConectaFuturo
 */
function tratarEscolaridade() {
    const selectEscolaridade = document.getElementById('escolaridade');
    if (!selectEscolaridade) return;

    const valor = selectEscolaridade.value;

    // Elementos dos Blocos
    const campoSuperior = document.getElementById('campo-superior');
    const campoSuperiorCompleto = document.getElementById('campo-superior-completo');
    const campoPos = document.getElementById('campo-pos');
    const campoTecnico = document.getElementById('campo-tecnico');
    const campoCursoLivre = document.getElementById('campo-curso-livre');

    // Labels Dinâmicos
    const labelAnoFimTecnico = document.getElementById('label-ano-fim-tecnico');

    // Oculta todos os blocos dinâmicos inicialmente
    const blocos = [campoSuperior, campoSuperiorCompleto, campoPos, campoTecnico, campoCursoLivre];
    blocos.forEach(b => {
        if (b) b.classList.add('hidden');
    });

    // Desativa a obrigatoriedade (required) de todos os inputs contidos nesses blocos
    const inputsDinamicos = document.querySelectorAll('.dynamic-group input, .dynamic-group select');
    inputsDinamicos.forEach(input => input.required = false);

    // 1. Superior Cursando
    if (valor === 'superior_cursando') {
        campoSuperior.classList.remove('hidden');
        document.getElementById('universidade').required = true;
        document.getElementById('curso_superior').required = true;
        document.getElementById('periodo').required = true;
    } 
    // 2. Superior Completo
    else if (valor === 'superior_completo') {
        campoSuperiorCompleto.classList.remove('hidden');
        document.getElementById('universidade_completo').required = true;
        document.getElementById('curso_superior_completo').required = true;
        document.getElementById('ano_fim_superior').required = true;
    }
    // 3. Pós-Graduação / Mestrado / Doutorado
    else if (valor === 'pos_graduacao') {
        campoPos.classList.remove('hidden');
        document.getElementById('tipo_pos').required = true;
        document.getElementById('instituicao_pos').required = true;
        document.getElementById('curso_pos').required = true;
        document.getElementById('ano_formacao_pos').required = true;
    }
    // 4. Técnico / Aprendizagem
    else if (valor === 'tecnico_cursando' || valor === 'tecnico_completo') {
        campoTecnico.classList.remove('hidden');
        document.getElementById('tipo_modalidade_tecnica').required = true;
        document.getElementById('instituicao_tecnica').required = true;
        document.getElementById('curso_tecnico').required = true;
        document.getElementById('ano_inicio').required = true;
        document.getElementById('ano_fim').required = true;

        if (valor === 'tecnico_completo') {
            labelAnoFimTecnico.textContent = 'Ano de Término *';
        } else {
            labelAnoFimTecnico.textContent = 'Ano de Término (Previsão) *';
        }
    }
    // 5. Cursos Livres / Capacitação
    else if (valor === 'curso_livre') {
        campoCursoLivre.classList.remove('hidden');
        document.getElementById('instituicao_curso_livre').required = true;
        document.getElementById('nome_curso_livre').required = true;
        document.getElementById('ano_fim_curso_livre').required = true;
    }
}

// Eventos e Submissão
document.addEventListener('DOMContentLoaded', () => {
    // Garante que a exibição dos campos esteja correta ao carregar a página
    tratarEscolaridade();

    const formVoluntario = document.getElementById('form-voluntario');
    
    if (formVoluntario) {
        formVoluntario.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Cadastro de voluntário realizado com sucesso!');
            formVoluntario.reset();
            tratarEscolaridade();
        });
    }
});
// Tratamento de envio do formulário da Escola
const formEscola = document.getElementById('form-escola');

if (formEscola) {
    formEscola.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Solicitação de parceria enviada com sucesso! Nossa equipe entrará em contato em breve.');
        formEscola.reset();
    });
}
// Tratamento de envio do formulário de Patrocínio
const formPatrocinio = document.getElementById('form-patrocinio');

if (formPatrocinio) {
    formPatrocinio.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Obrigado pelo interesse! Nossa equipe de parcerias corporativas entrará em contato em breve.');
        formPatrocinio.reset();
    });
}