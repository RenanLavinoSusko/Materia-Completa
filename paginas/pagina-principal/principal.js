//Desing
const design = [
  {cor1: '#F5C6F5', cor2: '#C8A2C8', cor3: '#A384A3', cor4: '#7A637A', imagem: '../../imagens/principal/principal_artes.jpg', nome: 'artes', descricao: 'Estuda as manifestações artísticas (artes visuais, música, teatro, dança) e sua evolução histórica. Pontos centrais: movimentos artísticos (Renascimento, Barroco, Impressionismo, Modernismo, Arte Contemporânea), arte brasileira (Semana de 22, Tarsila, Portinari) e a função social e cultural da arte.'},    
  {cor1: '#00F57A', cor2: '#00C864', cor3: '#00A352', cor4: '#007A3D', imagem: '../../imagens/principal/principal_biologia.jpg', nome: 'biologia', descricao: 'Estuda os seres vivos e suas relações. Temas principais: citologia, genética (Leis de Mendel), evolução, ecologia, fisiologia humana, botânica e microbiologia (vírus, bactérias, doenças).'},
  {cor1: '#F5EDDC', cor2: '#D1CABC', cor3: '#A8A397', cor4: '#7F7B73', imagem: '../../imagens/principal/principal_filosofia.jpg', nome: 'filosofia', descricao: 'Estuda questões fundamentais sobre conhecimento, ética, política e existência. Vai da Grécia Antiga (Sócrates, Platão, Aristóteles) até os modernos (Descartes, Kant) e contemporâneos (Nietzsche, Foucault), passando por ética, política e teoria do conhecimento.'},
  {cor1: '#F2003D', cor2: '#C90032', cor3: '#A10028', cor4: '#73001D', imagem: '../../imagens/principal/principal_fisica.jpg', nome: 'física', descricao: 'Estuda os fenômenos naturais e as leis que regem o universo. Temas principais: mecânica (movimentos e leis de Newton), termodinâmica, óptica, ondulatória (acústica), eletromagnetismo e introdução à física moderna.'},
  {cor1: '#FFA500', cor2: '#DB8F00', cor3: '#B37400', cor4: '#8A5A00', imagem: '../../imagens/principal/principal_geografia.jpg', nome: 'geografia', descricao: 'Estuda a relação entre sociedade e espaço. Temas principais: cartografia, geologia e relevo, clima, hidrografia, urbanização, globalização, geopolítica, questões ambientais e agropecuária.'},
  {cor1: '#FEEEC5', cor2: '#DBCEAB', cor3: '#B3A78B', cor4: '#8A816B', imagem: '../../imagens/principal/principal_historia.jpg', nome: 'história', descricao: 'Estuda o passado humano para entender o presente. Cobre História Geral (Antiguidade, Idade Média, Revoluções, Guerras Mundiais) e do Brasil (Colônia, Império, República, Ditadura Militar, redemocratização).'},
  {cor1: '#00FCF4', cor2: '#00CEC8', cor3: '#00ABA5', cor4: '#00827E', imagem: '../../imagens/principal/principal_ingles.jpg', nome: 'inglês', descricao: 'Foca em interpretação de textos e vocabulário. Temas principais: tempos verbais, preposições, conectivos, cognatos e falsos cognatos, e leitura de textos jornalísticos, charges e letras de música..'},
  {cor1: '#338AFF', cor2: '#2C78DB', cor3: '#2462B3', cor4: '#1C4B8A', imagem: '../../imagens/principal/principal_matematica.jpg', nome: 'matemática', descricao: 'Estuda números, formas, padrões e raciocínio lógico. Temas principais: aritmética, álgebra, funções, geometria plana e espacial, trigonometria, estatística, probabilidade e análise combinatória.'},
  {cor1: '#FF373E', cor2: '#DB3036', cor3: '#B3272C', cor4: '#8A1E22', imagem: '../../imagens/principal/principal_portugues.jpg', nome: 'português', descricao: 'Estuda a língua e a literatura. Temas principais: gramática (morfologia, sintaxe, concordância, regência, crase), interpretação de texto, gêneros textuais, figuras de linguagem e escolas literárias (Barroco ao Modernismo).'},
  {cor1: '#B70FFF', cor2: '#9D0DDB', cor3: '#800BB3', cor4: '#63088A', imagem: '../../imagens/principal/principal_quimica.jpg', nome: 'química', descricao: 'Estuda a composição, as propriedades e as transformações da matéria. Temas principais: atomística, tabela periódica, ligações químicas, estequiometria, soluções, termoquímica, cinética, equilíbrio, eletroquímica e química orgânica.'},
  {cor1: '#D2FCDE', cor2: '#AACEB5', cor3: '#8EAB97', cor4: '#6C8273', imagem: '../../imagens/principal/principal_redacao.jpg', nome: 'redação', descricao: 'Foca em produzir textos dissertativo-argumentativos. No modelo do ENEM, são cinco competências: norma culta, compreensão do tema, argumentação, coesão e proposta de intervenção detalhada (agente, ação, meio, finalidade e detalhamento).'},
  {cor1: '#FFF9B2', cor2: '#DBD69A', cor3: '#B3AE7D', cor4: '#8A8660', imagem: '../../imagens/principal/principal_sociologia.jpg', nome: 'sociologia', descricao: 'Estuda a sociedade e as relações sociais. Temas principais: os clássicos (Durkheim, Weber, Marx), cultura e identidade, desigualdade, movimentos sociais, trabalho, cidadania, violência e mudança social.'}    
];

//Elementos HTML
    //Itens que vao girar
const roda = document.getElementById('roda');
let elementosgirando = document.querySelectorAll('#itens_que_rodam li');

    //Elementos de desing usados na função atualizar desing
const root= document.documentElement;
let materia = document.querySelector('#conteudo h2'); //titulo da materia que fica em destaque
let descricao = document.querySelector('#conteudo p'); //texto da materia em destaque

//Controle do giro
const vel = 0.02;
let angulodogiro = 0;
let itemdesing = -1; //Só permite a mudança no estilo da pagina quando aparce um elemento com valor numérico diferente
let animacao; //Controla o giro

/* ------------------
        FUNÇÕES
   ------------------ */
function giroautomatico() {
    angulodogiro = (angulodogiro + vel) % 360;
    atualizargiro(angulodogiro)
    animacao = requestAnimationFrame(giroautomatico);
};

function atualizargiro(angulo) {
    elementosgirando.forEach((elemento, indice) => {
        let giro = (angulo + indice * 30) % 360;
        elemento.style.transform = `rotate(${giro}deg) translate(var(--raio)) rotate(${-giro}deg) translate(-50%, -50%)`;
        if (giro >= 345 || giro <= 15) {
            if (itemdesing !== indice) {
                itemdesing = indice //iguala o Itemdesing ao Indice para nao mudar o estilo toda vez
            
            atualizardesing(indice)
            };
        }; 
    });
}

function atualizardesing(posicao) {
    //Porte css
    root.style.setProperty('--cor1', design[posicao].cor1);
    root.style.setProperty('--cor2', design[posicao].cor2);
    root.style.setProperty('--cor3', design[posicao].cor3);
    root.style.setProperty('--cor4', design[posicao].cor4);
    root.style.setProperty('--imagem-fundo', `url(${design[posicao].imagem})`);

    //Parte HTML
    materia.textContent = design[posicao].nome;
    descricao.textContent = design[posicao].descricao;
};

giroautomatico();

roda.addEventListener('wheel', (event) => {
    cancelAnimationFrame(animacao);
    event.preventDefault();
    console.log('Rodinha detectada:', event.deltaY);

    angulodogiro += event.deltaY * 0.02;
    angulodogiro = (angulodogiro % 360 + 360) % 360;

    atualizargiro(angulodogiro);
}, { passive: false });