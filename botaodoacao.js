const doacao = document.getElementById('doacao');
const caminhoImagens = new URL('imagens/', document.currentScript.src);
const main_div = document.getElementsByTagName('main')[0];

// Cria a estrutura do modal uma única vez
const div = document.createElement('div');
div.id = 'donate';

const botao_fecha = document.createElement('button');
botao_fecha.id = 'fecha_doacao';
botao_fecha.innerText = 'x';

const h2 = document.createElement('h2');
h2.innerText = 'colabore com nosso projeto com uma doação';

const imagem = document.createElement('img');
imagem.src = new URL('pix_renan.jpeg', caminhoImagens);
imagem.alt = 'QRCode pix';

const p = document.createElement('p');
let pix = '00020126360014br.gov.bcb.pix0114+55419967583165204000053039865802BR5916LR202502281146026009Sao Paulo610901227-20062240520daqr22945865630573396304D483'
p.innerText = pix;

const copia = document.createElement('button');
copia.id = 'copiar';
const img_copia = document.createElement('img');
img_copia.src = new URL('botao_copiar.png', caminhoImagens);
img_copia.alt = 'Copiar código Pix';
copia.appendChild(img_copia);

// Monta a div
div.appendChild(botao_fecha);
div.appendChild(h2);
div.appendChild(imagem);
div.appendChild(p);
div.appendChild(copia);

function abridoacao() {
    if (!main_div.contains(div)) {
        main_div.appendChild(div);
    }
}

function fechardoacao() {
    if (main_div.contains(div)) {
        main_div.removeChild(div);
    }
}

async function copiarpix() {
  try {
    // Método moderno (funciona na maioria dos celulares e PCs via HTTPS)
    await navigator.clipboard.writeText(pix);
    alert("Copiado!");
  } catch (err) {
    // Plano B para HTTP ou navegadores antigos
    const text = document.createElement('textarea')
    text.value = pix
    document.body.appendChild(text);

    text.select();
    text.setSelectionRange(0, 99999); // Necessário para funcionar bem no celular (iOS/Android)
    let copiado = document.execCommand("copy");
    text.remove()

    if (copiado) {
        alert("Copiado!");
    } else {
        alert('Falha ao copiar')
    }
    
  }
}

doacao.addEventListener('click', abridoacao);
botao_fecha.addEventListener('click', fechardoacao);
copia.addEventListener('click', copiarpix);