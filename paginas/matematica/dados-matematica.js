const conteudosMatematica = {
    CN: [
        {
            titulo: "conjuntos e conjuntos numéricos",
            texto: `Os conjuntos são agrupamentos de elementos que possuem alguma característica em comum. Na Matemática, são utilizados para organizar, classificar e relacionar números, objetos e outros elementos.

Um conjunto pode ser representado por letras maiúsculas, como A, B e C, e seus elementos são escritos entre chaves.

Exemplo:
\\(A = \\{1, 2, 3, 4\\}\\)

A relação de pertencimento indica se um elemento faz parte de um conjunto:
\\(2 \\in A\\) (2 pertence a A).
\\(5 \\notin A\\) (5 não pertence a A).

Os conjuntos numéricos organizam os números de acordo com suas propriedades e características.`,
            tipo: "h2"
        },
        {
            titulo: "Representação e Relações Entre Conjuntos",
            texto: `Os conjuntos podem ser representados por extensão, por compreensão ou por diagramas.

Por extensão:
\\(A = \\{1, 2, 3, 4, 5\\}\\)

Por compreensão:
\\(A = \\{x \\in \\mathbb{N} \\mid 1 \\leq x \\leq 5\\}\\)

A inclusão indica que todos os elementos de um conjunto pertencem a outro:
\\(A \\subseteq B\\)

A igualdade de conjuntos ocorre quando eles possuem exatamente os mesmos elementos:
\\(A = B\\)

O conjunto vazio é representado por:
\\(\\varnothing\\)

Ele não possui elementos.`,
            tipo: "h3"
        },
        {
            titulo: "Operações Entre Conjuntos",
            texto: `A união reúne os elementos que pertencem a pelo menos um dos conjuntos:
\\(A \\cup B\\)

A interseção reúne os elementos que pertencem simultaneamente aos dois conjuntos:
\\(A \\cap B\\)

A diferença reúne os elementos que pertencem a A, mas não a B:
\\(A - B\\)

O complementar representa os elementos que pertencem ao conjunto universo, mas não ao conjunto considerado:
\\(A^c\\)

Exemplo:
\\(A = \\{1,2,3\\}\\)
\\(B = \\{3,4,5\\}\\)

União:
\\(A \\cup B = \\{1,2,3,4,5\\}\\)

Interseção:
\\(A \\cap B = \\{3\\}\\)

Diferença:
\\(A - B = \\{1,2\\}\\)`,
            tipo: "h3"
        },
        {
            titulo: "Conjunto dos Números Naturais",
            texto: `Os números naturais são utilizados principalmente para contar elementos e representar quantidades inteiras não negativas.

\\(\\mathbb{N} = \\{0,1,2,3,4,\\ldots\\}\\)

Em algumas convenções, o conjunto dos naturais positivos é representado por:
\\(\\mathbb{N}^{*} = \\{1,2,3,4,\\ldots\\}\\)

Os naturais são fechados para adição e multiplicação, mas a subtração nem sempre produz um número natural.`,
            tipo: "h3"
        },
        {
            titulo: "Conjunto dos Números Inteiros",
            texto: `Os números inteiros incluem os naturais, seus opostos negativos e o zero.

\\(\\mathbb{Z} = \\{\\ldots,-3,-2,-1,0,1,2,3,\\ldots\\}\\)

Exemplos de números inteiros:
\\(-5, -2, 0, 4, 10\\)

A subtração entre inteiros sempre resulta em um inteiro, assim como a adição e a multiplicação. Entretanto, a divisão nem sempre resulta em um número inteiro.`,
            tipo: "h3"
        },
        {
            titulo: "Conjunto dos Números Racionais",
            texto: `Os números racionais são aqueles que podem ser representados por uma fração de dois números inteiros, com denominador diferente de zero.

\\(\\mathbb{Q} = \\left\\{\\frac{a}{b} \\mid a,b \\in \\mathbb{Z},\\ b \\neq 0\\right\\}\\)

Exemplos:
\\(\\frac{1}{2}\\), \\(-\\frac{3}{4}\\), \\(5\\), \\(0\\), \\(1,25\\)

Os racionais podem apresentar:
Frações.
Decimais finitos.
Decimais periódicos.

Exemplo de decimal periódico:
\\(0,333\\ldots = \\frac{1}{3}\\)

Todo número inteiro também é racional, pois pode ser escrito como uma fração de denominador 1.`,
            tipo: "h3"
        },
        {
            titulo: "Conjunto dos Números Irracionais",
            texto: `Os números irracionais não podem ser representados como uma fração de dois números inteiros. Sua representação decimal é infinita e não periódica.

Exemplos:
\\(\\pi\\)
\\(\\sqrt{2}\\)
\\(\\sqrt{3}\\)
\\(\\sqrt{5}\\)
\\(e\\)

O número \\(\\sqrt{2}\\), por exemplo, possui uma representação decimal infinita que não apresenta repetição periódica.

Os irracionais não pertencem ao conjunto dos racionais.`,
            tipo: "h3"
        },
        {
            titulo: "Conjunto dos Números Reais",
            texto: `O conjunto dos números reais reúne os números racionais e irracionais. Ele representa todos os números que podem ser localizados na reta numérica.

\\(\\mathbb{R} = \\mathbb{Q} \\cup \\mathbb{I}\\)

A relação entre os principais conjuntos numéricos é:

\\(\\mathbb{N} \\subseteq \\mathbb{Z}\\)

\\(\\mathbb{Z} \\subseteq \\mathbb{Q}\\)

\\(\\mathbb{Q} \\subseteq \\mathbb{R}\\)

\\(\\mathbb{I} \\subseteq \\mathbb{R}\\)

Os números reais permitem representar quantidades, medidas, intervalos, soluções de equações e diversas situações matemáticas.`,
            tipo: "h3"
        }
    ],

    RF: [
        {
            titulo: "relações e funções",
            texto: `Uma relação matemática estabelece uma associação entre elementos de dois conjuntos. As relações podem ser representadas por pares ordenados, tabelas, diagramas, gráficos ou expressões algébricas.

Uma função é um tipo específico de relação em que cada elemento do domínio está associado a exatamente um elemento do contradomínio.

Uma função pode ser representada por:
\\(f: A \\rightarrow B\\)

Essa representação indica que a função f associa elementos do conjunto A aos elementos do conjunto B.`,
            tipo: "h2"
        },
        {
            titulo: "Pares Ordenados e Produto Cartesiano",
            texto: `Um par ordenado é formado por dois elementos apresentados em uma ordem específica:
\\((x,y)\\)

O produto cartesiano entre dois conjuntos A e B é formado por todos os pares ordenados em que o primeiro elemento pertence a A e o segundo pertence a B.

\\(A \\times B = \\{(x,y) \\mid x \\in A, y \\in B\\}\\)

Exemplo:
\\(A = \\{1,2\\}\\)
\\(B = \\{3,4\\}\\)

\\(A \\times B = \\{(1,3),(1,4),(2,3),(2,4)\\}\\)

A ordem dos elementos importa: \\((1,3)\\) e \\((3,1)\\) são pares diferentes.`,
            tipo: "h3"
        },
        {
            titulo: "Relações Matemáticas",
            texto: `Uma relação entre dois conjuntos pode ser formada por pares ordenados pertencentes ao produto cartesiano.

\\(R \\subseteq A \\times B\\)

Exemplo:
\\(R = \\{(1,2),(2,4),(3,6)\\}\\)

Essa relação associa cada elemento do primeiro conjunto a um elemento do segundo.

Uma relação pode associar um mesmo elemento do domínio a mais de um elemento, o que não é permitido em uma função.`,
            tipo: "h3"
        },
        {
            titulo: "Definição de Função",
            texto: `Uma função é uma relação em que cada elemento do domínio possui exatamente uma imagem.

Exemplo:
\\(f(x) = 2x\\)

Para cada valor de x, existe um único resultado.

\\(f(1) = 2\\)
\\(f(2) = 4\\)
\\(f(3) = 6\\)

Se um elemento do domínio possuir duas imagens diferentes, a relação não será uma função.`,
            tipo: "h3"
        },
        {
            titulo: "Domínio, Contradomínio e Imagem",
            texto: `Domínio: conjunto dos valores de entrada que podem ser utilizados na função.

Contradomínio: conjunto de valores possíveis estabelecido na definição da função.

Imagem: conjunto dos valores efetivamente obtidos pela função.

\\(f: A \\rightarrow B\\)

\\(\\operatorname{Im}(f) \\subseteq B\\)

Exemplo:
\\(f(x) = x^2\\), com domínio \\(A = \\{-2,-1,0,1,2\\}\\).

\\(f(-2) = 4\\)
\\(f(-1) = 1\\)
\\(f(0) = 0\\)
\\(f(1) = 1\\)
\\(f(2) = 4\\)

A imagem é:
\\(\\operatorname{Im}(f) = \\{0,1,4\\}\\)`,
            tipo: "h3"
        },
        {
            titulo: "Representação Gráfica de Funções",
            texto: `O gráfico de uma função é formado pelos pontos que representam os pares ordenados \\((x,f(x))\\).

O eixo horizontal é denominado eixo x ou eixo das abscissas.
O eixo vertical é denominado eixo y ou eixo das ordenadas.

Um gráfico representa uma função quando cada valor de x está associado a apenas um valor de y.

O teste da reta vertical pode ser utilizado para verificar essa propriedade: se uma reta vertical interceptar o gráfico em mais de um ponto, o gráfico não representa uma função de x.`,
            tipo: "h3"
        },
        {
            titulo: "Valor de Uma Função",
            texto: `O valor de uma função é obtido substituindo a variável x por um número.

Exemplo:
\\(f(x) = 3x + 2\\)

Calculando \\(f(4)\\):

\\(f(4) = 3 \\cdot 4 + 2\\)

\\(f(4) = 12 + 2\\)

\\(f(4) = 14\\)

O resultado representa a imagem do número 4 pela função.`,
            tipo: "h3"
        }
    ],

    FF: [
        {
            titulo: "função constante e função afim",
            texto: `As funções constante e afim são modelos matemáticos utilizados para representar relações entre variáveis.

A função constante apresenta o mesmo resultado para qualquer valor de x dentro do domínio.

A função afim possui uma expressão algébrica do primeiro grau e pode representar relações em que uma quantidade varia proporcionalmente a outra, acrescida ou não de um valor inicial.`,
            tipo: "h2"
        },
        {
            titulo: "Função Constante",
            texto: `Uma função constante é definida por:

\\(f(x) = c\\)

Em que c é um número real constante.

Exemplo:
\\(f(x) = 4\\)

Independentemente do valor de x, a função sempre retorna 4.

\\(f(0) = 4\\)
\\(f(2) = 4\\)
\\(f(-5) = 4\\)

Seu gráfico é uma reta horizontal, paralela ao eixo x, quando c é diferente de zero.`,
            tipo: "h3"
        },
        {
            titulo: "Função Afim",
            texto: `A função afim é definida por:

\\(f(x) = ax + b\\)

Em que:
a representa o coeficiente angular.
b representa o coeficiente linear.

Exemplo:
\\(f(x) = 2x + 3\\)

\\(f(1) = 2 \\cdot 1 + 3 = 5\\)

\\(f(4) = 2 \\cdot 4 + 3 = 11\\)

O gráfico de uma função afim é uma reta.`,
            tipo: "h3"
        },
        {
            titulo: "Coeficiente Angular e Linear",
            texto: `O coeficiente angular a indica a inclinação da reta e está relacionado à taxa de variação da função.

O coeficiente linear b representa o valor da função quando x é igual a zero.

\\(f(0) = b\\)

Exemplo:
\\(f(x) = 3x - 2\\)

Coeficiente angular:
\\(a = 3\\)

Coeficiente linear:
\\(b = -2\\)

A reta intercepta o eixo y no ponto \\((0,-2)\\).`,
            tipo: "h3"
        },
        {
            titulo: "Crescimento e Decrescimento",
            texto: `O comportamento de uma função afim depende do coeficiente angular.

Se:
\\(a > 0\\), a função é crescente.

\\(a < 0\\), a função é decrescente.

\\(a = 0\\), a função é constante.

Exemplos:

\\(f(x) = 2x + 1\\): crescente.

\\(f(x) = -3x + 4\\): decrescente.

\\(f(x) = 5\\): constante.`,
            tipo: "h3"
        },
        {
            titulo: "Raiz da Função Afim",
            texto: `A raiz da função é o valor de x para o qual a função resulta em zero.

\\(f(x) = ax + b\\)

Para determinar a raiz:

\\(ax + b = 0\\)

\\(x = -\\frac{b}{a}\\), para \\(a \\neq 0\\).

Exemplo:
\\(f(x) = 2x - 6\\)

\\(2x - 6 = 0\\)

\\(2x = 6\\)

\\(x = 3\\)

O gráfico intercepta o eixo x no ponto \\((3,0)\\).`,
            tipo: "h3"
        },
        {
            titulo: "Construção do Gráfico",
            texto: `Para construir o gráfico de uma função afim, podem ser calculados dois ou mais pontos.

Exemplo:
\\(f(x) = x + 2\\)

Para \\(x = 0\\):
\\(f(0) = 2\\)

Para \\(x = 2\\):
\\(f(2) = 4\\)

Pontos:
\\((0,2)\\)
\\((2,4)\\)

Ao localizar os pontos no plano cartesiano e conectá-los, obtém-se a reta correspondente à função.`,
            tipo: "h3"
        }
    ],

    FQ: [
        {
            titulo: "função quadrática",
            texto: `A função quadrática é uma função polinomial de segundo grau. Ela é utilizada para representar relações matemáticas que envolvem uma variável elevada ao quadrado.

Sua forma geral é:

\\(f(x) = ax^2 + bx + c\\)

Em que:
\\(a \\neq 0\\)
\\(a\\), \\(b\\) e \\(c\\) são números reais.

O gráfico de uma função quadrática é uma parábola.`,
            tipo: "h2"
        },
        {
            titulo: "Coeficientes da Função Quadrática",
            texto: `Na expressão:

\\(f(x) = ax^2 + bx + c\\)

a é o coeficiente quadrático.
b é o coeficiente linear do termo em x.
c é o termo constante.

O coeficiente a determina a concavidade da parábola.

Se \\(a > 0\\), a parábola tem concavidade voltada para cima.

Se \\(a < 0\\), a parábola tem concavidade voltada para baixo.

O valor c indica o ponto em que o gráfico intercepta o eixo y:
\\((0,c)\\)`,
            tipo: "h3"
        },
        {
            titulo: "Discriminante e Raízes",
            texto: `O discriminante, representado pela letra grega delta, é utilizado para determinar a quantidade de raízes reais de uma função quadrática.

\\(\\Delta = b^2 - 4ac\\)

A fórmula de Bhaskara permite calcular as raízes:

\\(x = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}\\)

Se \\(\\Delta > 0\\), existem duas raízes reais distintas.

Se \\(\\Delta = 0\\), existe uma raiz real dupla.

Se \\(\\Delta < 0\\), não existem raízes reais.

Exemplo:
\\(f(x) = x^2 - 5x + 6\\)

\\(a = 1\\), \\(b = -5\\), \\(c = 6\\)

\\(\\Delta = (-5)^2 - 4 \\cdot 1 \\cdot 6\\)

\\(\\Delta = 25 - 24 = 1\\)

\\(x = \\frac{5 \\pm 1}{2}\\)

\\(x_1 = 3\\), \\(x_2 = 2\\)`,
            tipo: "h3"
        },
        {
            titulo: "Vértice da Parábola",
            texto: `O vértice representa o ponto de máximo ou mínimo da parábola.

As coordenadas do vértice são:

\\(x_v = -\\frac{b}{2a}\\)

\\(y_v = -\\frac{\\Delta}{4a}\\)

Ou:
\\(y_v = f(x_v)\\)

Exemplo:
\\(f(x) = x^2 - 4x + 3\\)

\\(x_v = -\\frac{-4}{2 \\cdot 1} = 2\\)

\\(y_v = f(2) = 4 - 8 + 3 = -1\\)

Vértice:
\\(V = (2,-1)\\)

Como \\(a > 0\\), o vértice representa o ponto de mínimo.`,
            tipo: "h3"
        },
        {
            titulo: "Eixo de Simetria",
            texto: `O eixo de simetria é uma reta vertical que divide a parábola em duas partes simétricas.

Sua expressão é:

\\(x = -\\frac{b}{2a}\\)

O eixo de simetria passa pelo vértice da parábola e permite compreender a distribuição das raízes e o comportamento do gráfico.`,
            tipo: "h3"
        },
        {
            titulo: "Construção e Análise do Gráfico",
            texto: `A construção do gráfico pode utilizar as raízes, o vértice, o eixo de simetria e a concavidade.

Elementos importantes:
Raízes.
Vértice.
Eixo de simetria.
Concavidade.
Intercepto no eixo y.

Exemplo:
\\(f(x) = x^2 - 4x + 3\\)

Raízes:
\\(x_1 = 1\\)
\\(x_2 = 3\\)

Vértice:
\\(V = (2,-1)\\)

Intercepto no eixo y:
\\((0,3)\\)

Esses pontos ajudam a representar e interpretar a parábola.`,
            tipo: "h3"
        }
    ],

    CF: [
        {
            titulo: "complemento de funções",
            texto: `O estudo complementar das funções envolve propriedades, classificações e formas de analisar o comportamento de diferentes modelos matemáticos.

Essas propriedades permitem compreender a relação entre domínio, imagem, gráficos, valores, variações e operações entre funções.`,
            tipo: "h2"
        },
        {
            titulo: "Função Injetora",
            texto: `Uma função é injetora quando elementos diferentes do domínio produzem imagens diferentes.

Formalmente:

\\(f(x_1) = f(x_2) \\Rightarrow x_1 = x_2\\)

Exemplo:
\\(f(x) = 2x\\)

Se:
\\(f(1) = 2\\)
\\(f(2) = 4\\)

Os elementos diferentes possuem imagens diferentes.

Uma função injetora não repete valores de imagem para entradas distintas.`,
            tipo: "h3"
        },
        {
            titulo: "Função Sobrejetora",
            texto: `Uma função é sobrejetora quando todos os elementos do contradomínio são atingidos por pelo menos um elemento do domínio.

\\(\\operatorname{Im}(f) = B\\)

Isso significa que a imagem da função é igual ao contradomínio.

A classificação depende da definição dos conjuntos de domínio e contradomínio.`,
            tipo: "h3"
        },
        {
            titulo: "Função Bijetora",
            texto: `Uma função é bijetora quando é simultaneamente injetora e sobrejetora.

Cada elemento do domínio está associado a um elemento do contradomínio, e todos os elementos do contradomínio são atingidos, sem repetição de imagens entre entradas diferentes.

As funções bijetoras permitem definir inversas que também são funções.`,
            tipo: "h3"
        },
        {
            titulo: "Função Inversa",
            texto: `A função inversa desfaz a operação realizada pela função original.

Se:
\\(f(x) = y\\)

A inversa relaciona:
\\(f^{-1}(y) = x\\)

Exemplo:
\\(f(x) = 2x + 4\\)

\\(y = 2x + 4\\)

Isolando x:
\\(x = \\frac{y - 4}{2}\\)

Trocando x e y:
\\(f^{-1}(x) = \\frac{x - 4}{2}\\)

A inversa existe como função quando a função original é bijetora, considerando os conjuntos definidos.`,
            tipo: "h3"
        },
        {
            titulo: "Composição de Funções",
            texto: `A composição de funções consiste em aplicar uma função sobre o resultado de outra.

\\((f \\circ g)(x) = f(g(x))\\)

Exemplo:
\\(f(x) = 2x + 1\\)

\\(g(x) = x^2\\)

\\((f \\circ g)(x) = f(x^2)\\)

\\((f \\circ g)(x) = 2x^2 + 1\\)

A ordem da composição importa, pois geralmente:

\\((f \\circ g)(x) \\neq (g \\circ f)(x)\\)`,
            tipo: "h3"
        },
        {
            titulo: "Interpretação e Comparação de Funções",
            texto: `As funções podem ser comparadas por seus gráficos, expressões algébricas, tabelas e propriedades.

É possível analisar:
Domínio.
Imagem.
Raízes.
Crescimento e decrescimento.
Valores máximos e mínimos.
Interseções entre gráficos.
Comportamento em determinados intervalos.

Essas análises ajudam a compreender e utilizar funções em problemas matemáticos e situações reais.`,
            tipo: "h3"
        }
    ],

    FM: [
        {
            titulo: "função modular",
            texto: `A função modular utiliza o módulo, que representa a distância de um número até o zero na reta numérica.

O módulo de um número real é definido por:

\\[|x| = \\begin{cases} x, & x \\geq 0 \\\\ -x, & x < 0 \\end{cases}\\]

O módulo nunca apresenta resultado negativo.

Exemplos:
\\(|5| = 5\\)
\\(|-5| = 5\\)
\\(|0| = 0\\)`,
            tipo: "h2"
        },
        {
            titulo: "Propriedades do Módulo",
            texto: `O módulo representa uma distância e, por isso, é sempre não negativo.

\\(|x| \\geq 0\\)

\\(|x| = 0 \\Leftrightarrow x = 0\\)

\\(|-x| = |x|\\)

\\(|a \\cdot b| = |a| \\cdot |b|\\)

\\(|a+b| \\leq |a| + |b|\\)

Essas propriedades são utilizadas em cálculos, equações e desigualdades envolvendo módulos.`,
            tipo: "h3"
        },
        {
            titulo: "Função Modular",
            texto: `A função modular mais simples é:

\\(f(x) = |x|\\)

Sua representação por partes é:

\\[f(x) = \\begin{cases} x, & x \\geq 0 \\\\ -x, & x < 0 \\end{cases}\\]

Para valores positivos ou iguais a zero, o módulo mantém o valor.

Para valores negativos, o módulo transforma o valor em seu oposto positivo.

Seu gráfico apresenta formato de V, com vértice na origem.`,
            tipo: "h3"
        },
        {
            titulo: "Gráficos de Funções Modulares",
            texto: `O gráfico de:

\\(f(x) = |x|\\)

possui vértice em:
\\((0,0)\\)

A função:
\\(f(x) = |x| + 2\\)

desloca o gráfico duas unidades para cima.

A função:
\\(f(x) = |x - 3|\\)

desloca o gráfico três unidades para a direita.

A função:
\\(f(x) = -|x|\\)

inverte o gráfico verticalmente, formando um V voltado para baixo.`,
            tipo: "h3"
        },
        {
            titulo: "Equações Modulares",
            texto: `Uma equação modular envolve expressões com módulo.

Exemplo:
\\(|x| = 5\\)

Existem dois casos:

\\(x = 5\\)

ou

\\(x = -5\\)

Portanto:
\\(x \\in \\{-5,5\\}\\)

Outro exemplo:
\\(|x - 2| = 4\\)

\\(x - 2 = 4\\) ou \\(x - 2 = -4\\)

\\(x = 6\\) ou \\(x = -2\\)`,
            tipo: "h3"
        },
        {
            titulo: "Inequações Modulares",
            texto: `As inequações modulares envolvem desigualdades com valores absolutos.

Para \\(a > 0\\):

\\(|x| < a \\Leftrightarrow -a < x < a\\)

\\(|x| > a \\Leftrightarrow x < -a \\text{ ou } x > a\\)

Exemplo:
\\(|x| < 3\\)

\\(-3 < x < 3\\)

A interpretação depende da distância entre x e zero.`,
            tipo: "h3"
        }
    ],

    FE: [
        {
            titulo: "função exponencial",
            texto: `A função exponencial é uma função em que a variável aparece no expoente.

Sua forma básica é:

\\(f(x) = a^x\\)

Em que:
\\(a > 0\\)
\\(a \\neq 1\\)

A função exponencial é utilizada para representar crescimento e decrescimento de quantidades, como populações, juros, fenômenos físicos e processos de evolução.`,
            tipo: "h2"
        },
        {
            titulo: "Potenciação e Propriedades",
            texto: `A potenciação representa a multiplicação repetida de uma base por ela mesma.

\\(a^n\\)

Principais propriedades:

\\(a^m \\cdot a^n = a^{m+n}\\)

\\(\\frac{a^m}{a^n} = a^{m-n}\\), para \\(a \\neq 0\\)

\\((a^m)^n = a^{mn}\\)

\\(a^0 = 1\\), para \\(a \\neq 0\\)

\\(a^{-n} = \\frac{1}{a^n}\\)

Essas propriedades permitem simplificar e resolver expressões exponenciais.`,
            tipo: "h3"
        },
        {
            titulo: "Crescimento e Decrescimento",
            texto: `O comportamento da função exponencial depende da base.

Se:
\\(a > 1\\), a função é crescente.

Se:
\\(0 < a < 1\\), a função é decrescente.

Exemplos:

\\(f(x) = 2^x\\): crescente.

\\(f(x) = \\left(\\frac{1}{2}\\right)^x\\): decrescente.

A base determina o comportamento da função em relação ao aumento de x.`,
            tipo: "h3"
        },
        {
            titulo: "Gráfico da Função Exponencial",
            texto: `O gráfico da função:

\\(f(x) = a^x\\)

possui algumas características:

Domínio:
\\(D = \\mathbb{R}\\)

Imagem:
\\(\\operatorname{Im}(f) = (0,+\\infty)\\)

Intercepta o eixo y em:
\\((0,1)\\)

Não intercepta o eixo x.

A reta:
\\(y = 0\\)

é uma assíntota horizontal.

O gráfico permanece acima do eixo x para qualquer base válida.`,
            tipo: "h3"
        },
        {
            titulo: "Equações Exponenciais",
            texto: `As equações exponenciais possuem a incógnita no expoente.

Exemplo:
\\(2^x = 8\\)

Como:
\\(8 = 2^3\\)

Então:
\\(2^x = 2^3\\)

\\(x = 3\\)

Quando as bases são iguais e válidas, os expoentes podem ser igualados.

Outro exemplo:
\\(3^{x+1} = 27\\)

\\(3^{x+1} = 3^3\\)

\\(x + 1 = 3\\)

\\(x = 2\\)`,
            tipo: "h3"
        },
        {
            titulo: "Aplicações da Função Exponencial",
            texto: `As funções exponenciais podem modelar situações em que uma quantidade cresce ou diminui proporcionalmente ao valor existente.

Modelo geral:
\\(f(t) = C \\cdot a^t\\)

C representa a quantidade inicial.
a representa o fator de crescimento ou decrescimento.
t representa o tempo ou outra variável.

Quando \\(a > 1\\), ocorre crescimento exponencial.

Quando \\(0 < a < 1\\), ocorre decrescimento exponencial.

Exemplos de aplicação:
Crescimento populacional em modelos simplificados.
Juros compostos.
Decaimento de determinadas substâncias.
Evolução de determinadas quantidades.`,
            tipo: "h3"
        }
    ],

    Log: [
        {
            titulo: "logaritmo",
            texto: `O logaritmo é uma operação matemática que determina o expoente ao qual uma base deve ser elevada para obter determinado número.

A definição é:

\\(\\log_a b = x \\Leftrightarrow a^x = b\\)

Em que:
\\(a > 0\\)
\\(a \\neq 1\\)
\\(b > 0\\)

Exemplo:
\\(\\log_2 8 = 3\\)

Isso ocorre porque:
\\(2^3 = 8\\)`,
            tipo: "h2"
        },
        {
            titulo: "Definição e Elementos",
            texto: `Em:

\\(\\log_a b = x\\)

a é a base.
b é o logaritmando.
x é o resultado ou logaritmo.

A definição exige:

\\(a > 0\\)

\\(a \\neq 1\\)

\\(b > 0\\)

Essas condições garantem que a expressão logarítmica esteja definida nos números reais.`,
            tipo: "h3"
        },
        {
            titulo: "Logaritmos Comuns",
            texto: `Os logaritmos podem apresentar diferentes bases.

Logaritmo decimal:
\\(\\log_{10} x\\)

Logaritmo natural:
\\(\\ln x = \\log_e x\\)

Logaritmo de base 2:
\\(\\log_2 x\\)

Quando a base 10 é omitida em determinadas convenções, utiliza-se:
\\(\\log x = \\log_{10} x\\)

A base e é um número irracional aproximadamente igual a 2,71828.`,
            tipo: "h3"
        },
        {
            titulo: "Propriedades dos Logaritmos",
            texto: `Logaritmo do produto:

\\(\\log_a(xy) = \\log_a x + \\log_a y\\)

Logaritmo do quociente:

\\(\\log_a\\left(\\frac{x}{y}\\right) = \\log_a x - \\log_a y\\)

Logaritmo de uma potência:

\\(\\log_a(x^n) = n\\log_a x\\)

Logaritmo da base:

\\(\\log_a a = 1\\)

Logaritmo de 1:

\\(\\log_a 1 = 0\\)

Essas propriedades permitem simplificar expressões e resolver equações.`,
            tipo: "h3"
        },
        {
            titulo: "Mudança de Base",
            texto: `A mudança de base permite representar um logaritmo utilizando outra base.

\\(\\log_a b = \\frac{\\log_c b}{\\log_c a}\\)

Em particular:

\\(\\log_a b = \\frac{\\log b}{\\log a}\\)

Exemplo:
\\(\\log_2 8\\)

\\(\\log_2 8 = \\frac{\\log 8}{\\log 2}\\)

O resultado é:
\\(3\\)`,
            tipo: "h3"
        },
        {
            titulo: "Equações Logarítmicas",
            texto: `As equações logarítmicas possuem logaritmos com incógnitas.

Exemplo:
\\(\\log_2 x = 3\\)

Pela definição:

\\(2^3 = x\\)

\\(x = 8\\)

Outro exemplo:

\\(\\log_3(x+1) = 2\\)

\\(3^2 = x + 1\\)

\\(9 = x + 1\\)

\\(x = 8\\)

É necessário verificar se os valores encontrados satisfazem as condições de existência dos logaritmos.`,
            tipo: "h3"
        }
    ],

    FL: [
        {
            titulo: "função logarítmica",
            texto: `A função logarítmica é definida por:

\\(f(x) = \\log_a x\\)

Em que:
\\(a > 0\\)
\\(a \\neq 1\\)

Ela representa uma relação entre a variável x e seu logaritmo em determinada base.

A função logarítmica é a inversa da função exponencial de mesma base e é utilizada em escalas, cálculos, modelagem e resolução de problemas.`,
            tipo: "h2"
        },
        {
            titulo: "Domínio e Imagem",
            texto: `A função:

\\(f(x) = \\log_a x\\)

possui domínio:

\\(D = (0,+\\infty)\\)

Sua imagem é:

\\(\\operatorname{Im}(f) = \\mathbb{R}\\)

O logaritmo só está definido nos números reais quando o logaritmando é positivo.

A função pode assumir qualquer valor real como resultado.`,
            tipo: "h3"
        },
        {
            titulo: "Crescimento e Decrescimento",
            texto: `O comportamento da função logarítmica depende da base.

Se:
\\(a > 1\\), a função é crescente.

Se:
\\(0 < a < 1\\), a função é decrescente.

Exemplos:

\\(f(x) = \\log_2 x\\): crescente.

\\(f(x) = \\log_{\\frac{1}{2}} x\\): decrescente.

O comportamento é inverso ao da função exponencial de mesma base.`,
            tipo: "h3"
        },
        {
            titulo: "Gráfico da Função Logarítmica",
            texto: `O gráfico da função:

\\(f(x) = \\log_a x\\)

possui características importantes:

Domínio:
\\((0,+\\infty)\\)

Imagem:
\\(\\mathbb{R}\\)

Intercepta o eixo x em:
\\((1,0)\\)

Não intercepta o eixo y.

A reta:
\\(x = 0\\)

é uma assíntota vertical.

O gráfico passa pelo ponto \\((1,0)\\), pois:

\\(\\log_a 1 = 0\\)`,
            tipo: "h3"
        },
        {
            titulo: "Relação com a Função Exponencial",
            texto: `A função logarítmica é inversa da função exponencial.

Se:
\\(f(x) = a^x\\)

Sua inversa é:
\\(f^{-1}(x) = \\log_a x\\)

A relação entre ambas é:

\\(\\log_a b = x \\Leftrightarrow a^x = b\\)

Os gráficos das duas funções são simétricos em relação à reta:

\\(y = x\\)`,
            tipo: "h3"
        },
        {
            titulo: "Aplicações dos Logaritmos",
            texto: `Os logaritmos são utilizados para representar, comparar e analisar grandezas que variam em escalas específicas ou que apresentam relações exponenciais.

Aplicações:
Escala Richter, em modelos históricos de magnitude sísmica.
Decibéis, na medição de níveis sonoros.
pH, em modelos de concentração de íons.
Crescimento e decaimento exponencial.
Análise de tempo em determinados processos.

Essas aplicações permitem transformar relações exponenciais em relações logarítmicas, facilitando cálculos e interpretações.`,
            tipo: "h3"
        }
    ],

    RPG: [
        {
            titulo: "razões, proporções e grandezas",
            texto: `Razões, proporções e grandezas são conceitos utilizados para comparar valores, compreender relações entre quantidades e resolver problemas matemáticos.

Esses conceitos aparecem em escalas, mapas, receitas, velocidades, medidas, porcentagens e diversas situações cotidianas.`,
            tipo: "h2"
        },
        {
            titulo: "Razão",
            texto: `A razão é a comparação entre duas quantidades por meio de uma divisão.

\\(\\frac{a}{b}\\), com \\(b \\neq 0\\).

Exemplo:
Uma turma possui 20 estudantes e 10 estudantes de outra turma.

A razão entre 20 e 10 é:

\\(\\frac{20}{10} = 2\\)

A razão indica que a primeira quantidade é duas vezes a segunda.

A comparação depende da ordem em que os valores são apresentados.`,
            tipo: "h3"
        },
        {
            titulo: "Proporção",
            texto: `Uma proporção é uma igualdade entre duas razões.

\\(\\frac{a}{b} = \\frac{c}{d}\\)

Uma propriedade importante é a multiplicação cruzada:

\\(a \\cdot d = b \\cdot c\\)

Exemplo:

\\(\\frac{2}{3} = \\frac{4}{6}\\)

\\(2 \\cdot 6 = 3 \\cdot 4\\)

\\(12 = 12\\)

Essa propriedade pode ser utilizada para encontrar valores desconhecidos em proporções.`,
            tipo: "h3"
        },
        {
            titulo: "Grandezas",
            texto: `Grandezas são propriedades que podem ser medidas ou quantificadas.

Exemplos:
Comprimento.
Massa.
Tempo.
Temperatura.
Velocidade.
Área.
Volume.

Uma grandeza pode ser relacionada a outra, e essas relações podem ser proporcionais ou não proporcionais.`,
            tipo: "h3"
        },
        {
            titulo: "Grandezas Diretamente Proporcionais",
            texto: `Duas grandezas são diretamente proporcionais quando, mantendo a relação proporcional, o aumento ou diminuição de uma provoca uma variação proporcional da outra.

\\(y = kx\\)

k representa a constante de proporcionalidade.

Exemplo:
Se 2 cadernos custam R$ 20,00, considerando preço unitário constante, 4 cadernos custam R$ 40,00.

A razão entre os valores correspondentes permanece constante.`,
            tipo: "h3"
        },
        {
            titulo: "Grandezas Inversamente Proporcionais",
            texto: `Duas grandezas são inversamente proporcionais quando o produto entre seus valores correspondentes permanece constante.

\\(xy = k\\)

Ou:

\\(y = \\frac{k}{x}\\)

Exemplo:
Em um modelo simplificado de trabalho, mantendo a quantidade de trabalho e a produtividade constante, quanto maior o número de trabalhadores, menor pode ser o tempo necessário para concluir o trabalho.

A relação inversa depende das condições estabelecidas no problema.`,
            tipo: "h3"
        },
        {
            titulo: "Regra de Três",
            texto: `A regra de três é utilizada para encontrar um valor desconhecido em uma relação proporcional.

Regra de três simples direta:

\\(\\frac{a}{b} = \\frac{c}{x}\\)

Exemplo:
3 produtos custam R$ 15,00. Quanto custam 5 produtos, considerando preço unitário constante?

\\(\\frac{3}{15} = \\frac{5}{x}\\)

\\(3x = 75\\)

\\(x = 25\\)

O resultado é R$ 25,00.

A regra de três inversa exige a identificação de grandezas inversamente proporcionais antes de montar o cálculo.`,
            tipo: "h3"
        }
    ],

    TR: [
        {
            titulo: "triângulos retângulos",
            texto: `O triângulo retângulo é um triângulo que possui um ângulo interno de 90 graus.

Ele apresenta dois catetos, que formam o ângulo reto, e uma hipotenusa, que é o lado oposto ao ângulo reto.

Os triângulos retângulos são fundamentais para o estudo da geometria, trigonometria, distâncias, áreas e relações entre lados.`,
            tipo: "h2"
        },
        {
            titulo: "Elementos do Triângulo Retângulo",
            texto: `Em um triângulo retângulo:

Catetos: lados que formam o ângulo de 90 graus.

Hipotenusa: lado oposto ao ângulo reto e maior lado do triângulo.

Ângulos agudos: os outros dois ângulos, cuja soma é 90 graus.

\\(\\alpha + \\beta = 90^\\circ\\)

A identificação dos lados é importante para utilizar corretamente as relações matemáticas.`,
            tipo: "h3"
        },
        {
            titulo: "Teorema de Pitágoras",
            texto: `O Teorema de Pitágoras estabelece que, em um triângulo retângulo, o quadrado da hipotenusa é igual à soma dos quadrados dos catetos.

\\(a^2 = b^2 + c^2\\)

Em que a representa a hipotenusa.

Exemplo:
Catetos de 3 e 4.

\\(a^2 = 3^2 + 4^2\\)

\\(a^2 = 9 + 16\\)

\\(a^2 = 25\\)

\\(a = 5\\)

A hipotenusa mede 5 unidades.`,
            tipo: "h3"
        },
        {
            titulo: "Aplicações do Teorema de Pitágoras",
            texto: `O teorema pode ser utilizado para determinar distâncias, comprimentos e medidas desconhecidas em triângulos retângulos.

Exemplo:
Um triângulo possui catetos de 6 e 8.

\\(a^2 = 6^2 + 8^2\\)

\\(a^2 = 36 + 64\\)

\\(a^2 = 100\\)

\\(a = 10\\)

O teorema também pode ser utilizado em diagonais de retângulos, distâncias no plano cartesiano e problemas geométricos.`,
            tipo: "h3"
        },
        {
            titulo: "Triângulos Pitagóricos",
            texto: `Triângulos pitagóricos são triângulos retângulos cujos lados apresentam medidas inteiras e satisfazem o Teorema de Pitágoras.

Exemplos:

\\((3,4,5)\\)

\\((5,12,13)\\)

\\((8,15,17)\\)

\\((7,24,25)\\)

Essas combinações podem facilitar cálculos, mas o teorema também funciona com medidas não inteiras.`,
            tipo: "h3"
        },
        {
            titulo: "Diagonal de Figuras",
            texto: `O Teorema de Pitágoras pode ser aplicado para calcular diagonais.

Diagonal de um retângulo:

\\(d^2 = a^2 + b^2\\)

\\(d = \\sqrt{a^2 + b^2}\\)

Exemplo:
Retângulo com lados 6 e 8.

\\(d = \\sqrt{6^2 + 8^2}\\)

\\(d = \\sqrt{36 + 64}\\)

\\(d = \\sqrt{100}\\)

\\(d = 10\\)`,
            tipo: "h3"
        }
    ],

    RT: [
        {
            titulo: "relações trigonométricas",
            texto: `As relações trigonométricas estabelecem associações entre os ângulos e os lados de triângulos, especialmente triângulos retângulos.

As principais relações são seno, cosseno e tangente.

Elas permitem determinar medidas desconhecidas de lados e ângulos e são utilizadas em geometria, física, engenharia e diversas aplicações.`,
            tipo: "h2"
        },
        {
            titulo: "Seno",
            texto: `O seno de um ângulo agudo em um triângulo retângulo é a razão entre o cateto oposto e a hipotenusa.

\\(\\sin(\\theta) = \\frac{\\text{cateto oposto}}{\\text{hipotenusa}}\\)

Exemplo:
Cateto oposto = 3.
Hipotenusa = 5.

\\(\\sin(\\theta) = \\frac{3}{5}\\)

O seno relaciona o ângulo ao cateto oposto e à hipotenusa.`,
            tipo: "h3"
        },
        {
            titulo: "Cosseno",
            texto: `O cosseno de um ângulo agudo é a razão entre o cateto adjacente e a hipotenusa.

\\(\\cos(\\theta) = \\frac{\\text{cateto adjacente}}{\\text{hipotenusa}}\\)

Exemplo:
Cateto adjacente = 4.
Hipotenusa = 5.

\\(\\cos(\\theta) = \\frac{4}{5}\\)`,
            tipo: "h3"
        },
        {
            titulo: "Tangente",
            texto: `A tangente de um ângulo agudo é a razão entre o cateto oposto e o cateto adjacente.

\\(\\tan(\\theta) = \\frac{\\text{cateto oposto}}{\\text{cateto adjacente}}\\)

Exemplo:
Cateto oposto = 3.
Cateto adjacente = 4.

\\(\\tan(\\theta) = \\frac{3}{4}\\)

A tangente também pode ser obtida pela relação:

\\(\\tan(\\theta) = \\frac{\\sin(\\theta)}{\\cos(\\theta)}\\)`,
            tipo: "h3"
        },
        {
            titulo: "Ângulos Notáveis",
            texto: `Os ângulos de 30°, 45° e 60° são frequentemente utilizados na trigonometria.

\\(\\sin(30^\\circ) = \\frac{1}{2}\\)

\\(\\cos(30^\\circ) = \\frac{\\sqrt{3}}{2}\\)

\\(\\tan(30^\\circ) = \\frac{\\sqrt{3}}{3}\\)

\\(\\sin(45^\\circ) = \\frac{\\sqrt{2}}{2}\\)

\\(\\cos(45^\\circ) = \\frac{\\sqrt{2}}{2}\\)

\\(\\tan(45^\\circ) = 1\\)

\\(\\sin(60^\\circ) = \\frac{\\sqrt{3}}{2}\\)

\\(\\cos(60^\\circ) = \\frac{1}{2}\\)

\\(\\tan(60^\\circ) = \\sqrt{3}\\)

Esses valores são obtidos a partir de triângulos retângulos especiais.`,
            tipo: "h3"
        },
        {
            titulo: "Aplicações Trigonométricas",
            texto: `As relações trigonométricas permitem calcular alturas, distâncias e ângulos.

Exemplo:
Uma pessoa observa o topo de um prédio formando um ângulo de 30° com o solo. Se a distância horizontal até o prédio é de 20 metros, considerando o terreno nivelado e desprezando a altura do observador:

\\(\\tan(30^\\circ) = \\frac{h}{20}\\)

\\(h = 20 \\cdot \\tan(30^\\circ)\\)

\\(h = 20 \\cdot \\frac{\\sqrt{3}}{3}\\)

\\(h \\approx 11,55\\)

A altura estimada é de aproximadamente 11,55 metros.`,
            tipo: "h3"
        }
    ],

    QN: [
        {
            titulo: "quadriláteros notáveis",
            texto: `Quadriláteros são polígonos formados por quatro lados, quatro vértices e quatro ângulos internos.

A soma dos ângulos internos de qualquer quadrilátero é:

\\(360^\\circ\\)

Os quadriláteros notáveis são figuras que apresentam propriedades específicas relacionadas aos lados, ângulos, diagonais e paralelismo.`,
            tipo: "h2"
        },
        {
            titulo: "Paralelogramo",
            texto: `O paralelogramo é um quadrilátero em que os lados opostos são paralelos.

Características:
Lados opostos paralelos.
Lados opostos de mesma medida.
Ângulos opostos iguais.
Diagonais que se bissetam.

A soma dos ângulos consecutivos é 180°.

\\(\\alpha + \\beta = 180^\\circ\\)

Área:

\\(A = b \\cdot h\\)`,
            tipo: "h3"
        },
        {
            titulo: "Retângulo",
            texto: `O retângulo é um quadrilátero com quatro ângulos retos.

\\(\\alpha = \\beta = \\gamma = \\delta = 90^\\circ\\)

Características:
Lados opostos paralelos.
Lados opostos de mesma medida.
Quatro ângulos de 90°.
Diagonais de mesma medida que se bissetam.

Área:

\\(A = b \\cdot h\\)

Diagonal:

\\(d = \\sqrt{b^2 + h^2}\\)`,
            tipo: "h3"
        },
        {
            titulo: "Quadrado",
            texto: `O quadrado é um quadrilátero com quatro lados iguais e quatro ângulos retos.

Características:
Todos os lados possuem a mesma medida.
Todos os ângulos são de 90°.
Diagonais de mesma medida.
Diagonais perpendiculares.
Diagonais que se bissetam.

Área:

\\(A = l^2\\)

Perímetro:

\\(P = 4l\\)

Diagonal:

\\(d = l\\sqrt{2}\\)`,
            tipo: "h3"
        },
        {
            titulo: "Losango",
            texto: `O losango é um quadrilátero com quatro lados de mesma medida.

Características:
Todos os lados são iguais.
Lados opostos paralelos.
Diagonais perpendiculares.
Diagonais que se bissetam.
Diagonais que dividem os ângulos internos em partes iguais.

Área:

\\(A = \\frac{D \\cdot d}{2}\\)

Em que D e d representam as diagonais.`,
            tipo: "h3"
        },
        {
            titulo: "Trapézio",
            texto: `O trapézio é um quadrilátero que possui pelo menos um par de lados paralelos, chamados bases, conforme a convenção adotada.

A base maior é representada por B.
A base menor é representada por b.
A altura é representada por h.

Área:

\\(A = \\frac{(B+b)h}{2}\\)

Existem diferentes tipos de trapézios, como o trapézio retângulo, isósceles e escaleno, dependendo das características dos lados e ângulos.`,
            tipo: "h3"
        },
        {
            titulo: "Propriedades das Diagonais",
            texto: `As diagonais dos quadriláteros apresentam diferentes propriedades.

Quadrado:
Diagonais iguais, perpendiculares e que se bissetam.

Retângulo:
Diagonais iguais e que se bissetam.

Losango:
Diagonais perpendiculares e que se bissetam.

Paralelogramo:
Diagonais que se bissetam.

Trapézio isósceles:
Diagonais de mesma medida.

Essas propriedades permitem identificar figuras e resolver problemas geométricos.`,
            tipo: "h3"
        }
    ],

    CP: [
        {
            titulo: "circunferência e polígonos",
            texto: `A circunferência é uma curva fechada formada por pontos que estão à mesma distância de um ponto central.

O círculo é a região plana limitada pela circunferência.

Polígonos são figuras planas fechadas formadas por segmentos de reta.

O estudo dessas figuras envolve perímetros, áreas, ângulos, lados, diagonais e relações geométricas.`,
            tipo: "h2"
        },
        {
            titulo: "Elementos da Circunferência",
            texto: `Centro: ponto equidistante de todos os pontos da circunferência.

Raio: segmento que liga o centro a um ponto da circunferência.

Diâmetro: segmento que passa pelo centro e liga dois pontos da circunferência.

\\(d = 2r\\)

Corda: segmento que liga dois pontos da circunferência.

Arco: parte da circunferência entre dois pontos.

A relação entre o diâmetro e o raio é fundamental para calcular medidas.`,
            tipo: "h3"
        },
        {
            titulo: "Comprimento da Circunferência",
            texto: `O comprimento da circunferência é calculado pela fórmula:

\\(C = 2\\pi r\\)

Ou:

\\(C = \\pi d\\)

Exemplo:
\\(r = 3\\)

\\(C = 2\\pi \\cdot 3\\)

\\(C = 6\\pi\\)

Utilizando:
\\(\\pi \\approx 3,14\\)

\\(C \\approx 18,84\\)`,
            tipo: "h3"
        },
        {
            titulo: "Área do Círculo",
            texto: `A área do círculo é calculada utilizando o raio.

\\(A = \\pi r^2\\)

Exemplo:
\\(r = 4\\)

\\(A = \\pi \\cdot 4^2\\)

\\(A = 16\\pi\\)

Utilizando:
\\(\\pi \\approx 3,14\\)

\\(A \\approx 50,24\\)`,
            tipo: "h3"
        },
        {
            titulo: "Polígonos",
            texto: `Os polígonos são figuras planas formadas por segmentos de reta que se conectam formando uma região fechada.

Triângulo: 3 lados.
Quadrilátero: 4 lados.
Pentágono: 5 lados.
Hexágono: 6 lados.
Heptágono: 7 lados.
Octógono: 8 lados.
Decágono: 10 lados.

Os polígonos podem ser classificados como convexos ou não convexos e, dependendo de suas propriedades, regulares ou irregulares.`,
            tipo: "h3"
        },
        {
            titulo: "Soma dos Ângulos Internos",
            texto: `A soma dos ângulos internos de um polígono convexo de n lados é:

\\(S = (n-2) \\cdot 180^\\circ\\)

Exemplo:
Hexágono:
\\(n = 6\\)

\\(S = (6-2) \\cdot 180^\\circ\\)

\\(S = 4 \\cdot 180^\\circ\\)

\\(S = 720^\\circ\\)

Em polígonos regulares, os ângulos internos possuem a mesma medida.`,
            tipo: "h3"
        },
        {
            titulo: "Polígonos Regulares",
            texto: `Um polígono regular possui todos os lados de mesma medida e todos os ângulos internos iguais.

A medida de cada ângulo interno de um polígono regular é:

\\(\\alpha = \\frac{(n-2) \\cdot 180^\\circ}{n}\\)

A soma dos ângulos externos, considerando um ângulo externo em cada vértice, é:

\\(360^\\circ\\)

A medida de cada ângulo externo de um polígono regular é:

\\(\\beta = \\frac{360^\\circ}{n}\\)`,
            tipo: "h3"
        },
        {
            titulo: "Diagonais dos Polígonos",
            texto: `Diagonal é um segmento que liga dois vértices não consecutivos de um polígono.

A quantidade de diagonais de um polígono convexo de n lados é:

\\(D = \\frac{n(n-3)}{2}\\)

Exemplo:
Pentágono:
\\(n = 5\\)

\\(D = \\frac{5(5-3)}{2}\\)

\\(D = \\frac{10}{2}\\)

\\(D = 5\\)

Um pentágono possui cinco diagonais.`,
            tipo: "h3"
        }
    ],

    AFP: [
        {
            titulo: "área das principais figuras planas",
            texto: `A área representa a medida da superfície ocupada por uma figura plana.

Ela pode ser calculada utilizando fórmulas específicas, dependendo do formato geométrico.

As unidades de área são expressas em unidades quadradas, como \\(m^2\\), \\(cm^2\\) e \\(km^2\\).`,
            tipo: "h2"
        },
        {
            titulo: "Área do Quadrado",
            texto: `O quadrado possui quatro lados iguais.

\\(A = l^2\\)

Exemplo:
\\(l = 5\\)

\\(A = 5^2\\)

\\(A = 25\\)

A área é 25 unidades quadradas.`,
            tipo: "h3"
        },
        {
            titulo: "Área do Retângulo",
            texto: `O retângulo possui lados opostos iguais e quatro ângulos retos.

\\(A = b \\cdot h\\)

Exemplo:
\\(b = 8\\)
\\(h = 3\\)

\\(A = 8 \\cdot 3\\)

\\(A = 24\\)`,
            tipo: "h3"
        },
        {
            titulo: "Área do Triângulo",
            texto: `A área do triângulo é calculada utilizando a base e a altura.

\\(A = \\frac{b \\cdot h}{2}\\)

Exemplo:
\\(b = 10\\)
\\(h = 6\\)

\\(A = \\frac{10 \\cdot 6}{2}\\)

\\(A = 30\\)

A altura deve ser perpendicular à base considerada.`,
            tipo: "h3"
        },
        {
            titulo: "Área do Paralelogramo",
            texto: `A área do paralelogramo é calculada utilizando a base e a altura perpendicular.

\\(A = b \\cdot h\\)

Exemplo:
\\(b = 7\\)
\\(h = 4\\)

\\(A = 7 \\cdot 4\\)

\\(A = 28\\)`,
            tipo: "h3"
        },
        {
            titulo: "Área do Trapézio",
            texto: `O trapézio possui duas bases paralelas.

\\(A = \\frac{(B+b)h}{2}\\)

Exemplo:
\\(B = 10\\)
\\(b = 6\\)
\\(h = 4\\)

\\(A = \\frac{(10+6)4}{2}\\)

\\(A = \\frac{64}{2}\\)

\\(A = 32\\)`,
            tipo: "h3"
        },
        {
            titulo: "Área do Losango",
            texto: `O losango possui diagonais que se cruzam perpendicularmente.

\\(A = \\frac{D \\cdot d}{2}\\)

Exemplo:
\\(D = 8\\)
\\(d = 6\\)

\\(A = \\frac{8 \\cdot 6}{2}\\)

\\(A = 24\\)`,
            tipo: "h3"
        },
        {
            titulo: "Área do Círculo",
            texto: `A área do círculo é calculada utilizando o raio.

\\(A = \\pi r^2\\)

Exemplo:
\\(r = 3\\)

\\(A = \\pi \\cdot 3^2\\)

\\(A = 9\\pi\\)

Utilizando:
\\(\\pi \\approx 3,14\\)

\\(A \\approx 28,26\\)`,
            tipo: "h3"
        },
        {
            titulo: "Área de Polígonos Regulares",
            texto: `A área de um polígono regular pode ser calculada utilizando o perímetro e o apótema.

\\(A = \\frac{P \\cdot a}{2}\\)

P representa o perímetro.
a representa o apótema.

O apótema é o segmento que liga o centro do polígono ao ponto médio de um lado, perpendicularmente ao lado.

Exemplo:
\\(P = 20\\)
\\(a = 3\\)

\\(A = \\frac{20 \\cdot 3}{2}\\)

\\(A = 30\\)`,
            tipo: "h3"
        }
    ],

    TGL: [
        {
            titulo: "transformações geométricas e ladrilhamento",
            texto: `Transformações geométricas são operações que modificam a posição, orientação ou forma de figuras no plano, de acordo com determinadas regras.

Algumas transformações preservam distâncias e ângulos, enquanto outras podem alterar dimensões.

O ladrilhamento é a organização de figuras geométricas que cobrem uma superfície sem sobreposições e sem espaços vazios.`,
            tipo: "h2"
        },
        {
            titulo: "Translação",
            texto: `A translação desloca uma figura de uma posição para outra sem alterar sua forma, orientação ou tamanho.

Cada ponto da figura é deslocado pelo mesmo vetor.

\\((x,y) \\rightarrow (x+a,y+b)\\)

a representa o deslocamento horizontal.
b representa o deslocamento vertical.

A translação preserva distâncias, ângulos, área e forma.`,
            tipo: "h3"
        },
        {
            titulo: "Rotação",
            texto: `A rotação consiste em girar uma figura em torno de um ponto, denominado centro de rotação.

A transformação depende:
Do centro de rotação.
Do ângulo.
Do sentido de rotação.

A rotação preserva distâncias, ângulos, área e forma.

Exemplos de rotações:
\\(90^\\circ\\)
\\(180^\\circ\\)
\\(270^\\circ\\)`,
            tipo: "h3"
        },
        {
            titulo: "Reflexão",
            texto: `A reflexão consiste em espelhar uma figura em relação a uma reta, denominada eixo de reflexão.

Os pontos refletidos apresentam a mesma distância do eixo que seus pontos originais, em lados opostos.

A reflexão preserva distâncias, ângulos, área e forma, mas pode alterar a orientação da figura.`,
            tipo: "h3"
        },
        {
            titulo: "Homotetia",
            texto: `A homotetia é uma transformação que amplia ou reduz uma figura utilizando um centro e um fator de escala.

\\((x,y) \\rightarrow (kx,ky)\\)

k representa o fator de escala, considerando uma homotetia com centro na origem.

Se:
\\(k > 1\\), ocorre ampliação.

Se:
\\(0 < k < 1\\), ocorre redução.

Se:
\\(k = 1\\), a figura mantém as dimensões.

A homotetia preserva a forma e os ângulos, mas altera as dimensões.`,
            tipo: "h3"
        },
        {
            titulo: "Ladrilhamento",
            texto: `Ladrilhamento é a cobertura de uma superfície utilizando figuras geométricas sem sobreposição e sem deixar espaços vazios.

Pode utilizar:
Triângulos.
Quadrados.
Retângulos.
Hexágonos.
Outros polígonos.

Os ladrilhamentos podem apresentar padrões regulares, semirregulares ou outros arranjos.

Um ladrilhamento regular utiliza polígonos regulares congruentes e, em cada vértice, o mesmo arranjo de polígonos.`,
            tipo: "h3"
        },
        {
            titulo: "Ângulos e Ladrilhamento",
            texto: `Para que polígonos se encontrem ao redor de um vértice sem espaços ou sobreposições, a soma dos ângulos que se encontram nesse ponto deve ser:

\\(360^\\circ\\)

Exemplo:
Três hexágonos regulares (cada ângulo interno mede \\(120^\\circ\\)) podem se encontrar ao redor de um vértice formando um ladrilhamento regular, pois:

\\(3 \\cdot 120^\\circ = 360^\\circ\\)

Já pentágonos regulares (ângulo interno de \\(108^\\circ\\)) não formam ladrilhamento regular sozinhos, pois \\(3 \\cdot 108^\\circ = 324^\\circ < 360^\\circ\\) e \\(4 \\cdot 108^\\circ = 432^\\circ > 360^\\circ\\).

O estudo dos ângulos permite verificar quais combinações de polígonos podem formar padrões.`,
            tipo: "h3"
        }
    ],

    SPA: [
        {
            titulo: "sequências e progressão aritmética",
            texto: `Sequências são listas ordenadas de números que seguem determinada regra ou padrão.

Uma progressão aritmética (PA) é uma sequência em que a diferença entre dois termos consecutivos é constante.

Essa diferença constante é denominada razão da PA.`,
            tipo: "h2"
        },
        {
            titulo: "Sequências Numéricas",
            texto: `Uma sequência numérica apresenta números organizados em determinada ordem.

Exemplo:
\\(2,4,6,8,10,\\ldots\\)

Outro exemplo:
\\(1,4,9,16,25,\\ldots\\)

As sequências podem seguir diferentes padrões, como crescimento constante, multiplicação, potências, alternância ou outras relações.

Cada termo pode ser representado por:
\\(a_n\\)

Em que n indica sua posição.`,
            tipo: "h3"
        },
        {
            titulo: "Definição de Progressão Aritmética",
            texto: `Uma PA é uma sequência em que a diferença entre termos consecutivos é constante.

\\(r = a_{n+1} - a_n\\)

Exemplo:
\\(3,7,11,15,19,\\ldots\\)

A razão é:
\\(r = 7 - 3 = 4\\)

Cada termo é obtido adicionando 4 ao termo anterior.`,
            tipo: "h3"
        },
        {
            titulo: "Termo Geral da PA",
            texto: `O termo geral de uma PA permite calcular qualquer termo da sequência sem precisar determinar todos os anteriores.

\\(a_n = a_1 + (n-1)r\\)

\\(a_n\\) representa o termo desejado.
\\(a_1\\) representa o primeiro termo.
n representa a posição.
r representa a razão.

Exemplo:
\\(a_1 = 2\\)
\\(r = 3\\)
\\(n = 8\\)

\\(a_8 = 2 + (8-1)3\\)

\\(a_8 = 2 + 21\\)

\\(a_8 = 23\\)`,
            tipo: "h3"
        },
        {
            titulo: "Classificação das PAs",
            texto: `Uma PA pode ser classificada de acordo com sua razão.

PA crescente:
\\(r > 0\\)

PA decrescente:
\\(r < 0\\)

PA constante:
\\(r = 0\\)

Exemplos:

Crescente:
\\(2,5,8,11,\\ldots\\)

Decrescente:
\\(10,7,4,1,\\ldots\\)

Constante:
\\(4,4,4,4,\\ldots\\)`,
            tipo: "h3"
        },
        {
            titulo: "Soma dos Termos da PA",
            texto: `A soma dos primeiros n termos de uma PA pode ser calculada utilizando:

\\(S_n = \\frac{n(a_1+a_n)}{2}\\)

Em que:
n representa a quantidade de termos.
\\(a_1\\) representa o primeiro termo.
\\(a_n\\) representa o último termo.

Exemplo:
\\(2,4,6,8,10\\)

\\(n = 5\\)
\\(a_1 = 2\\)
\\(a_n = 10\\)

\\(S_5 = \\frac{5(2+10)}{2}\\)

\\(S_5 = \\frac{60}{2}\\)

\\(S_5 = 30\\)`,
            tipo: "h3"
        },
        {
            titulo: "Aplicações da PA",
            texto: `As progressões aritméticas podem representar situações em que uma quantidade aumenta ou diminui por um valor constante.

Exemplos:
Aumento fixo de uma produção.
Sequências de números.
Distribuição de objetos em padrões.
Economias com depósitos fixos, desconsiderando rendimentos.
Organização de estruturas em etapas.

A identificação da razão permite determinar termos e somas de sequências.`,
            tipo: "h3"
        }
    ],

    PG: [
        {
            titulo: "progressão geométrica",
            texto: `A progressão geométrica (PG) é uma sequência numérica em que a razão entre termos consecutivos é constante.

Essa razão é denominada razão da PG e representa o fator multiplicativo utilizado para obter o próximo termo.`,
            tipo: "h2"
        },
        {
            titulo: "Definição de PG",
            texto: `Uma PG apresenta uma razão constante entre termos consecutivos, considerando os casos em que essa razão pode ser definida.

\\(q = \\frac{a_{n+1}}{a_n}\\)

Exemplo:
\\(2,6,18,54,\\ldots\\)

\\(q = \\frac{6}{2} = 3\\)

Cada termo é obtido multiplicando o anterior por 3.`,
            tipo: "h3"
        },
        {
            titulo: "Termo Geral da PG",
            texto: `O termo geral permite calcular qualquer termo da progressão geométrica.

\\(a_n = a_1 \\cdot q^{n-1}\\)

\\(a_n\\) representa o termo desejado.
\\(a_1\\) representa o primeiro termo.
q representa a razão.
n representa a posição.

Exemplo:
\\(a_1 = 2\\)
\\(q = 3\\)
\\(n = 5\\)

\\(a_5 = 2 \\cdot 3^{5-1}\\)

\\(a_5 = 2 \\cdot 81\\)

\\(a_5 = 162\\)`,
            tipo: "h3"
        },
        {
            titulo: "Classificação das PGs",
            texto: `As PGs podem apresentar diferentes comportamentos, dependendo da razão q e do sinal do primeiro termo \\(a_1\\).

PG crescente:
Ocorre, por exemplo, quando \\(a_1 > 0\\) e \\(q > 1\\), ou quando \\(a_1 < 0\\) e \\(0 < q < 1\\).

PG decrescente:
Ocorre, por exemplo, quando \\(a_1 > 0\\) e \\(0 < q < 1\\), ou quando \\(a_1 < 0\\) e \\(q > 1\\).

PG alternante:
Ocorre quando \\(q < 0\\) (com \\(a_1 \\neq 0\\)), fazendo os sinais dos termos alternarem.

PG constante:
Ocorre quando \\(q = 1\\) ou quando todos os termos são iguais a zero (\\(a_1 = 0\\) ou \\(q = 0\\) a partir do segundo termo).`,
            tipo: "h3"
        },
        {
            titulo: "Soma dos Termos da PG",
            texto: `A soma dos primeiros n termos de uma PG com razão diferente de 1 é:

\\(S_n = \\frac{a_1(q^n-1)}{q-1}\\)

Ou:

\\(S_n = \\frac{a_1(1-q^n)}{1-q}\\)

As duas fórmulas são equivalentes, para \\(q \\neq 1\\).

Exemplo:
\\(2,4,8,16\\)

\\(a_1 = 2\\)
\\(q = 2\\)
\\(n = 4\\)

\\(S_4 = \\frac{2(2^4-1)}{2-1}\\)

\\(S_4 = 2(16-1)\\)

\\(S_4 = 30\\)`,
            tipo: "h3"
        },
        {
            titulo: "PG Infinita",
            texto: `Uma PG infinita pode apresentar uma soma finita quando sua razão possui módulo menor que 1.

\\(|q| < 1\\)

Nesse caso:

\\(S = \\frac{a_1}{1-q}\\)

Exemplo:
\\(1,\\frac{1}{2},\\frac{1}{4},\\frac{1}{8},\\ldots\\)

\\(a_1 = 1\\)

\\(q = \\frac{1}{2}\\)

\\(S = \\frac{1}{1-\\frac{1}{2}}\\)

\\(S = 2\\)

A soma representa o limite das somas parciais dessa sequência.`,
            tipo: "h3"
        },
        {
            titulo: "Aplicações da PG",
            texto: `As progressões geométricas podem representar situações em que uma quantidade varia por um fator multiplicativo constante.

Exemplos:
Crescimento exponencial.
Decaimento de quantidades.
Juros compostos.
Multiplicação de populações em modelos simplificados.
Sequências de medidas e padrões.

A razão permite compreender o comportamento multiplicativo da sequência.`,
            tipo: "h3"
        }
    ],

    MF: [
        {
            titulo: "matemática financeira",
            texto: `A Matemática Financeira estuda relações envolvendo dinheiro, taxas, tempo, juros, descontos, pagamentos e investimentos.

Ela permite analisar operações financeiras, comparar alternativas, compreender o valor do dinheiro ao longo do tempo e realizar cálculos relacionados a empréstimos, aplicações e compras.`,
            tipo: "h2"
        },
        {
            titulo: "Porcentagem",
            texto: `A porcentagem representa uma quantidade em relação a 100.

\\(p\\% = \\frac{p}{100}\\)

Exemplo:
20% de 150.

\\(\\frac{20}{100} \\cdot 150\\)

\\(0,2 \\cdot 150\\)

\\(30\\)

Portanto, 20% de 150 é 30.

A porcentagem pode ser utilizada para calcular descontos, aumentos, impostos, taxas e outras relações financeiras.`,
            tipo: "h3"
        },
        {
            titulo: "Aumentos e Descontos Percentuais",
            texto: `Um aumento percentual pode ser calculado multiplicando o valor inicial por um fator de aumento.

\\(V_f = V_i(1+p)\\)

p representa a porcentagem na forma decimal.

Exemplo:
Aumento de 10%.

\\(V_f = V_i \\cdot 1,10\\)

Um desconto percentual pode ser calculado utilizando:

\\(V_f = V_i(1-p)\\)

Exemplo:
Desconto de 20%.

\\(V_f = V_i \\cdot 0,80\\)

Os fatores multiplicativos permitem calcular aumentos e descontos de maneira direta.`,
            tipo: "h3"
        },
        {
            titulo: "Juros Simples",
            texto: `Nos juros simples, os juros são calculados sempre sobre o capital inicial.

\\(J = C \\cdot i \\cdot t\\)

J representa os juros.
C representa o capital.
i representa a taxa.
t representa o tempo.

O montante é:

\\(M = C + J\\)

Ou:

\\(M = C(1+it)\\)

Exemplo:
\\(C = 1000\\)
\\(i = 0,05\\)
\\(t = 3\\)

\\(J = 1000 \\cdot 0,05 \\cdot 3\\)

\\(J = 150\\)

\\(M = 1000 + 150\\)

\\(M = 1150\\)

O montante é R$ 1.150,00, considerando taxa de 5% por período e três períodos.`,
            tipo: "h3"
        },
        {
            titulo: "Juros Compostos",
            texto: `Nos juros compostos, os juros são incorporados ao montante, e os cálculos seguintes utilizam o valor acumulado.

\\(M = C(1+i)^t\\)

M representa o montante.
C representa o capital inicial.
i representa a taxa por período.
t representa a quantidade de períodos.

Os juros são:

\\(J = M - C\\)

Exemplo:
\\(C = 1000\\)
\\(i = 0,10\\)
\\(t = 2\\)

\\(M = 1000(1+0,10)^2\\)

\\(M = 1000(1,1)^2\\)

\\(M = 1000 \\cdot 1,21\\)

\\(M = 1210\\)

Os juros acumulados são:
\\(J = 1210 - 1000 = 210\\)`,
            tipo: "h3"
        },
        {
            titulo: "Taxas e Períodos",
            texto: `A taxa de juros e o período devem estar compatíveis.

Uma taxa mensal deve ser utilizada com períodos mensais, enquanto uma taxa anual deve ser utilizada com períodos anuais, quando o modelo não realiza conversão.

Exemplos:
1% ao mês.
12% ao ano.
0,5% ao dia.

Para utilizar uma taxa em determinada fórmula, é necessário verificar a unidade temporal e o período correspondente.

Taxas proporcionais e taxas equivalentes não são necessariamente iguais, especialmente em juros compostos.`,
            tipo: "h3"
        },
        {
            titulo: "Taxas Proporcionais",
            texto: `Taxas proporcionais são taxas que mantêm uma relação proporcional em períodos diferentes, especialmente no modelo de juros simples.

Exemplo:
Uma taxa de 2% ao mês corresponde a uma taxa proporcional de 24% ao ano no modelo de juros simples.

\\(i_a = 12 \\cdot i_m\\)

Essa relação não representa necessariamente uma taxa equivalente em juros compostos.`,
            tipo: "h3"
        },
        {
            titulo: "Taxas Equivalentes",
            texto: `Taxas equivalentes em juros compostos produzem o mesmo montante ao longo de períodos equivalentes.

\\((1+i_1)^{t_1} = (1+i_2)^{t_2}\\)

Exemplo:
Uma taxa mensal equivalente a determinada taxa anual deve satisfazer:

\\((1+i_m)^{12} = 1+i_a\\)

Portanto:

\\(i_m = (1+i_a)^{\\frac{1}{12}} - 1\\)

A conversão depende da capitalização e dos períodos considerados.`,
            tipo: "h3"
        },
        {
            titulo: "Valor Presente e Valor Futuro",
            texto: `Valor presente representa o valor de uma quantia em determinado momento anterior ao recebimento ou pagamento.

Valor futuro representa o valor acumulado em um momento posterior.

Em juros compostos:

\\(M = C(1+i)^t\\)

Para determinar o capital inicial:

\\(C = \\frac{M}{(1+i)^t}\\)

Exemplo:
\\(M = 1210\\)
\\(i = 0,10\\)
\\(t = 2\\)

\\(C = \\frac{1210}{(1,1)^2}\\)

\\(C = \\frac{1210}{1,21}\\)

\\(C = 1000\\)

O capital inicial é R$ 1.000,00.`,
            tipo: "h3"
        },
        {
            titulo: "Aplicações da Matemática Financeira",
            texto: `A Matemática Financeira permite analisar diferentes situações envolvendo dinheiro.

Exemplos:
Compras parceladas.
Empréstimos.
Financiamentos.
Investimentos.
Descontos.
Aumentos de preços.
Inflação.
Planejamento de gastos.

É importante comparar taxas, períodos, custos totais e condições de pagamento, em vez de analisar apenas o valor de cada parcela.`,
            tipo: "h3"
        }
    ],

    PR: [
        {
            titulo: "potenciação e radiciação",
            texto: `A potenciação e a radiciação são operações matemáticas relacionadas. A potenciação representa a multiplicação de fatores iguais, enquanto a radiciação é a operação inversa, utilizada para encontrar um número que, elevado a determinado expoente, resulta em outro valor. Esses conceitos são fundamentais para simplificar expressões numéricas e algébricas.`,
            tipo: "h2"
        },
        {
            titulo: "Potenciação",
            texto: `A potenciação é uma operação que representa a multiplicação repetida de um mesmo número. Ela é formada por uma base e um expoente.

\\[a^n = \\underbrace{a \\cdot a \\cdot \\ldots \\cdot a}_{n\\text{ fatores}}\\]

Na expressão, a é a base e n é o expoente. Por exemplo:

\\[2^3 = 2 \\cdot 2 \\cdot 2 = 8\\]

Propriedades da potenciação:

Produto de potências de mesma base: conserva-se a base e somam-se os expoentes.
\\[a^m \\cdot a^n = a^{m+n}\\]

Divisão de potências de mesma base: conserva-se a base e subtraem-se os expoentes.
\\[\\frac{a^m}{a^n}=a^{m-n}\\]

Potência de potência: multiplicam-se os expoentes.
\\[(a^m)^n=a^{m\\cdot n}\\]

Potência de um produto: o expoente é aplicado a cada fator.
\\[(a\\cdot b)^n=a^n\\cdot b^n\\]

Potência de um quociente: o expoente é aplicado ao numerador e ao denominador.
\\[\\left(\\frac{a}{b}\\right)^n=\\frac{a^n}{b^n}\\]

Expoente zero: todo número não nulo elevado a zero é igual a 1.
\\[a^0=1\\]

Expoente negativo: inverte-se a base e torna-se o expoente positivo.
\\[a^{-n}=\\frac{1}{a^n}\\]

Expoente fracionário: representa uma raiz.
\\[a^{\\frac{m}{n}}=\\sqrt[n]{a^m}\\]

Essas propriedades permitem simplificar cálculos e expressões sem precisar desenvolver todas as multiplicações.`,
            tipo: "h3"
        },
        {
            titulo: "Radiciação",
            texto: `A radiciação é a operação inversa da potenciação. Ela consiste em encontrar um número que, elevado a determinado expoente, resulta no radicando.

\\[\\sqrt[n]{a}=b \\iff b^n=a\\]

Na expressão, n é o índice da raiz, a é o radicando e b é a raiz. Quando o índice não aparece, considera-se que ele é igual a 2, ou seja, uma raiz quadrada.

Exemplos:

\\[\\sqrt{25}=5 \\quad \\text{pois } 5^2=25\\]

\\[\\sqrt[3]{27}=3 \\quad \\text{pois } 3^3=27\\]

Propriedades da radiciação:

Produto de raízes de mesmo índice:
\\[\\sqrt[n]{a}\\cdot\\sqrt[n]{b}=\\sqrt[n]{a\\cdot b}\\]

Divisão de raízes de mesmo índice:
\\[\\frac{\\sqrt[n]{a}}{\\sqrt[n]{b}}=\\sqrt[n]{\\frac{a}{b}}\\]

Raiz de uma potência:
\\[\\sqrt[n]{a^n}=a\\]

Essa última igualdade depende das condições dos números envolvidos. Para índice par, no conjunto dos reais, o resultado é o valor absoluto de a.

Raiz de outra raiz:
\\[\\sqrt[m]{\\sqrt[n]{a}}=\\sqrt[mn]{a}\\]

É importante lembrar que, no conjunto dos números reais, raízes de índice par não admitem radicandos negativos.`,
            tipo: "h3"
        },
        {
            titulo: "Simplificação de Radicais",
            texto: `Simplificar um radical significa reescrevê-lo de uma maneira mais simples, retirando do radicando os fatores que formam potências perfeitas do índice da raiz.

Por exemplo:

\\[\\sqrt{72}=\\sqrt{36\\cdot2}\\]

\\[\\sqrt{72}=\\sqrt{36}\\cdot\\sqrt{2}=6\\sqrt{2}\\]

Também é possível realizar operações com radicais:

Adição e subtração: somente radicais semelhantes podem ser somados ou subtraídos diretamente.
\\[3\\sqrt{2}+5\\sqrt{2}=8\\sqrt{2}\\]

Multiplicação: multiplicam-se os radicandos quando os índices são iguais.
\\[\\sqrt{3}\\cdot\\sqrt{6}=\\sqrt{18}=3\\sqrt{2}\\]

Divisão: dividem-se os radicandos quando os índices são iguais e o denominador não é zero.
\\[\\frac{\\sqrt{12}}{\\sqrt{3}}=\\sqrt{4}=2\\]`,
            tipo: "h3"
        }
    ],

    PNF: [
        {
            titulo: "produtos notáveis e fatoração",
            texto: `Produtos notáveis e fatoração são ferramentas da álgebra que facilitam a resolução e a simplificação de expressões. Os produtos notáveis apresentam padrões de multiplicação entre expressões algébricas, enquanto a fatoração transforma uma soma ou diferença em um produto de fatores.`,
            tipo: "h2"
        },
        {
            titulo: "Quadrado da Soma de Dois Termos",
            texto: `O quadrado da soma de dois termos é o produto de uma expressão por ela mesma. Seu desenvolvimento resulta no quadrado do primeiro termo, mais duas vezes o produto dos termos, mais o quadrado do segundo termo.

\\[(a+b)^2=a^2+2ab+b^2\\]

Exemplo:

\\[(x+3)^2\\]

\\(=x^2+2\\cdot x\\cdot3+3^2\\)

\\(=x^2+6x+9\\)

É importante não esquecer o termo do meio, que corresponde ao dobro do produto dos dois termos.`,
            tipo: "h3"
        },
        {
            titulo: "Quadrado da Diferença de Dois Termos",
            texto: `O quadrado da diferença segue uma estrutura semelhante ao quadrado da soma, mas o termo do meio é negativo.

\\[(a-b)^2=a^2-2ab+b^2\\]

Exemplo:

\\[(x-4)^2\\]

\\(=x^2-2\\cdot x\\cdot4+4^2\\)

\\(=x^2-8x+16\\)

O último termo continua positivo, pois é o quadrado do segundo termo.`,
            tipo: "h3"
        },
        {
            titulo: "Produto da Soma Pela Diferença",
            texto: `O produto da soma pela diferença acontece quando duas expressões possuem os mesmos termos, mas com sinais opostos entre eles. O resultado é a diferença entre os quadrados dos termos.

\\[(a+b)(a-b)=a^2-b^2\\]

Exemplo:

\\[(x+5)(x-5)=x^2-25\\]

Esse produto notável é conhecido como diferença de dois quadrados e permite simplificar multiplicações algébricas.`,
            tipo: "h3"
        },
        {
            titulo: "Cubo da Soma e da Diferença",
            texto: `Os produtos notáveis também podem envolver o cubo de uma soma ou de uma diferença.

Cubo da soma:
\\[(a+b)^3=a^3+3a^2b+3ab^2+b^3\\]

Cubo da diferença:
\\[(a-b)^3=a^3-3a^2b+3ab^2-b^3\\]

Exemplo:

\\[(x+2)^3=x^3+6x^2+12x+8\\]

Essas fórmulas permitem desenvolver expressões cúbicas sem realizar toda a multiplicação manualmente.`,
            tipo: "h3"
        },
        {
            titulo: "Fator Comum em Evidência",
            texto: `A fatoração é o processo de transformar uma expressão algébrica em um produto de fatores. Um dos métodos mais simples é colocar o fator comum em evidência.

Para isso, identificamos o número, a variável ou a expressão que aparece em todos os termos e a colocamos fora dos parênteses.

Exemplo:

\\(6x+12=6(x+2)\\)

Outro exemplo:

\\(3x^2+9x=3x(x+3)\\)

A propriedade distributiva permite conferir o resultado, multiplicando novamente o fator externo pelos termos internos.`,
            tipo: "h3"
        },
        {
            titulo: "Fatoração por Agrupamento",
            texto: `A fatoração por agrupamento é utilizada quando uma expressão possui quatro ou mais termos que podem ser separados em grupos. O objetivo é encontrar fatores comuns em cada grupo e, depois, identificar um fator comum entre os resultados.

Exemplo:

\\(ax+ay+bx+by\\)

Agrupando os termos:

\\((ax+ay)+(bx+by)\\)

Colocando os fatores comuns em evidência:

\\(a(x+y)+b(x+y)\\)

Colocando o fator comum final em evidência:

\\((a+b)(x+y)\\)

Esse método é especialmente útil em expressões que não apresentam um único fator comum em todos os termos.`,
            tipo: "h3"
        },
        {
            titulo: "Fatoração Pela Diferença de Dois Quadrados",
            texto: `A diferença de dois quadrados é uma expressão formada pela subtração de dois termos que são quadrados perfeitos. Ela pode ser fatorada como o produto da soma pela diferença de suas raízes.

\\(a^2-b^2=(a+b)(a-b)\\)

Exemplo:

\\(x^2-49=(x+7)(x-7)\\)

Esse método não se aplica diretamente à soma de dois quadrados, pois a expressão \\(a^2+b^2\\) não possui a mesma fatoração no conjunto dos números reais.`,
            tipo: "h3"
        },
        {
            titulo: "Trinômio Quadrado Perfeito",
            texto: `Um trinômio quadrado perfeito é uma expressão com três termos que resulta do desenvolvimento do quadrado da soma ou da diferença de dois termos.

As formas principais são:

\\(a^2+2ab+b^2=(a+b)^2\\)

\\(a^2-2ab+b^2=(a-b)^2\\)

Exemplo:

\\(x^2+10x+25\\)

Como \\(25=5^2\\) e \\(10x=2\\cdot x\\cdot5\\), temos:

\\(x^2+10x+25=(x+5)^2\\)

Para reconhecer um trinômio quadrado perfeito, verifique se o primeiro e o último termos são quadrados perfeitos e se o termo central corresponde ao dobro do produto de suas raízes.`,
            tipo: "h3"
        }
    ],

    IE: [
        {
            titulo: "introdução à estatística",
            texto: `A Estatística é a área da Matemática responsável por coletar, organizar, analisar e interpretar dados. Ela permite transformar informações em conhecimento, facilitando a compreensão de situações e a tomada de decisões. Seus conceitos aparecem em pesquisas, notícias, esportes, economia e diversas outras áreas.`,
            tipo: "h2"
        },
        {
            titulo: "Conceitos Fundamentais",
            texto: `Para compreender uma pesquisa estatística, é necessário conhecer alguns conceitos básicos.

População: conjunto completo de indivíduos ou elementos que possuem uma característica em comum e são estudados.
Amostra: parte da população selecionada para representar o conjunto total.
Indivíduo: cada elemento que faz parte da população ou da amostra.
Variável estatística: característica observada ou medida em cada indivíduo.
Dado: informação obtida durante a pesquisa.

Por exemplo, em uma pesquisa sobre os hábitos de leitura dos estudantes de uma escola, todos os estudantes formam a população. Se apenas 100 forem entrevistados, esses estudantes constituem a amostra.`,
            tipo: "h3"
        },
        {
            titulo: "Tipos de Variáveis",
            texto: `As variáveis estatísticas são classificadas de acordo com o tipo de informação que representam.

Variáveis qualitativas: representam características ou categorias, e não quantidades numéricas.
Nominais: não possuem uma ordem natural, como cor dos olhos e nacionalidade.
Ordinais: possuem uma ordem ou classificação, como nível de satisfação (baixo, médio e alto).

Variáveis quantitativas: representam valores numéricos.
Discretas: assumem valores contáveis, geralmente inteiros, como quantidade de irmãos.
Contínuas: podem assumir qualquer valor dentro de um intervalo, como altura, massa e temperatura.

Identificar o tipo de variável é importante para escolher a maneira adequada de organizar e analisar os dados.`,
            tipo: "h3"
        },
        {
            titulo: "Coleta e Organização de Dados",
            texto: `A coleta de dados é a etapa em que as informações necessárias para uma pesquisa são obtidas. Ela pode acontecer por meio de questionários, entrevistas, observações, experimentos ou consulta a registros existentes.

Depois da coleta, os dados precisam ser organizados para facilitar sua interpretação. Uma das formas mais comuns é utilizar tabelas de frequência.

A frequência absoluta indica quantas vezes determinado valor ou categoria aparece. Já a frequência relativa representa a proporção desse valor em relação ao total.

\\[f_r=\\frac{f_a}{N}\\]

Em que \\(f_r\\) é a frequência relativa, \\(f_a\\) é a frequência absoluta e N é o número total de observações.

Para transformar a frequência relativa em porcentagem:

\\[f_r(\\%)=\\frac{f_a}{N}\\cdot100\\]

Essas informações permitem identificar quais valores aparecem com maior ou menor frequência.`,
            tipo: "h3"
        },
        {
            titulo: "Tabelas Estatísticas",
            texto: `As tabelas estatísticas organizam os dados em linhas e colunas, permitindo comparar informações de maneira clara.

Uma tabela de frequência pode apresentar:

Valor ou categoria: informação pesquisada.
Frequência absoluta: quantidade de ocorrências.
Frequência relativa: proporção em relação ao total.
Frequência acumulada: soma das frequências até determinado valor ou categoria, quando existe uma ordem adequada.

Por exemplo, em uma pesquisa com 20 estudantes sobre o meio de transporte utilizado para chegar à escola, uma tabela pode mostrar quantos utilizam ônibus, carro, bicicleta ou vão a pé.

Uma tabela bem organizada deve apresentar título, identificação das informações e, quando necessário, a fonte dos dados.`,
            tipo: "h3"
        },
        {
            titulo: "Gráficos Estatísticos",
            texto: `Os gráficos são representações visuais utilizadas para apresentar e comparar dados. Eles facilitam a identificação de padrões, diferenças e tendências.

Gráfico de barras: utiliza barras retangulares para comparar categorias ou valores.
Gráfico de colunas: semelhante ao gráfico de barras, mas apresenta as barras na posição vertical.
Gráfico de setores: representa as partes de um total por meio de setores de um círculo. É especialmente útil para visualizar porcentagens.
Gráfico de linhas: utiliza pontos conectados por segmentos de reta, sendo adequado para observar mudanças ao longo do tempo.
Histograma: utiliza retângulos encostados para representar a distribuição de dados quantitativos agrupados em intervalos.

A escolha do gráfico depende do tipo de informação e do objetivo da análise. Um gráfico deve apresentar título, identificação dos eixos ou categorias e escala adequada.`,
            tipo: "h3"
        }
    ],

    Est: [
        {
            titulo: "estatística",
            texto: `A Estatística permite analisar conjuntos de dados por meio de medidas numéricas e representações gráficas. Nesta etapa, são aprofundadas as medidas de tendência central, as medidas de dispersão e a interpretação de informações estatísticas. Esses recursos ajudam a resumir conjuntos de dados e compreender como seus valores estão distribuídos.`,
            tipo: "h2"
        },
        {
            titulo: "Média Aritmética",
            texto: `A média aritmética é uma medida de tendência central que representa um valor de equilíbrio de um conjunto de dados. Para calculá-la, somam-se todos os valores e divide-se o resultado pela quantidade de elementos.

\\[\\bar{x}=\\frac{x_1+x_2+\\ldots+x_n}{n}\\]

Exemplo: considere as notas 6, 7, 8 e 9.

\\[\\bar{x}=\\frac{6+7+8+9}{4}=7,5\\]

Quando os dados possuem frequências diferentes, utiliza-se a média ponderada, multiplicando cada valor por sua frequência e dividindo pela soma das frequências.

\\[\\bar{x}=\\frac{x_1f_1+x_2f_2+\\ldots+x_nf_n}{f_1+f_2+\\ldots+f_n}\\]

A média é sensível a valores muito altos ou muito baixos, que podem alterar significativamente o resultado.`,
            tipo: "h3"
        },
        {
            titulo: "Mediana",
            texto: `A mediana é o valor que ocupa a posição central de um conjunto de dados organizado em ordem crescente ou decrescente. Ela divide os dados em duas partes: metade dos valores fica abaixo dela e metade fica acima.

Para encontrar a mediana:

Quando a quantidade de dados é ímpar, a mediana é o valor central.
Quando a quantidade de dados é par, a mediana é a média aritmética dos dois valores centrais.

Exemplo com quantidade ímpar:

\\[3,\\ 5,\\ 7,\\ 9,\\ 11\\]

A mediana é 7.

Exemplo com quantidade par:

\\[2,\\ 4,\\ 6,\\ 8\\]

\\[Md=\\frac{4+6}{2}=5\\]

A mediana é menos afetada por valores extremos do que a média.`,
            tipo: "h3"
        },
        {
            titulo: "Moda",
            texto: `A moda é o valor que aparece com maior frequência em um conjunto de dados. Diferentemente da média e da mediana, ela identifica o elemento mais recorrente.

Exemplo:

\\[2,\\ 3,\\ 3,\\ 5,\\ 7,\\ 3,\\ 8\\]

A moda é 3, pois esse valor aparece três vezes.

Um conjunto pode apresentar:

Amodal: nenhum valor se repete mais do que os outros.
Unimodal: possui uma única moda.
Bimodal: possui duas modas.
Multimodal: possui três ou mais modas.

A moda pode ser utilizada tanto em dados numéricos quanto em dados qualitativos, como a categoria de produto mais escolhida em uma pesquisa.`,
            tipo: "h3"
        },
        {
            titulo: "Amplitude",
            texto: `A amplitude é uma medida de dispersão que indica a diferença entre o maior e o menor valor de um conjunto de dados.

\\[A=x_{\\text{máximo}}-x_{\\text{mínimo}}\\]

Exemplo:

\\[4,\\ 6,\\ 8,\\ 10,\\ 15\\]

\\[A=15-4=11\\]

A amplitude fornece uma visão simples da variação dos dados, mas considera apenas os valores extremos, ignorando como os demais elementos estão distribuídos.`,
            tipo: "h3"
        },
        {
            titulo: "Variância",
            texto: `A variância é uma medida de dispersão que indica o quanto os valores de um conjunto se afastam da média. Quanto maior a variância, maior tende a ser a dispersão dos dados em relação à média.

Para uma população com N elementos, a variância populacional é calculada por:

\\[\\sigma^2=\\frac{\\sum_{i=1}^{N}(x_i-\\mu)^2}{N}\\]

Em que \\(x_i\\) representa cada valor e \\(\\mu\\) representa a média populacional.

Para uma amostra com n elementos, a variância amostral é:

\\[s^2=\\frac{\\sum_{i=1}^{n}(x_i-\\bar{x})^2}{n-1}\\]

A diferença entre as fórmulas está no denominador: na população utiliza-se N, enquanto na fórmula amostral usual utiliza-se n - 1.

A variância é expressa em unidades ao quadrado, o que torna o desvio padrão uma medida complementar mais fácil de interpretar.`,
            tipo: "h3"
        },
        {
            titulo: "Desvio Padrão",
            texto: `O desvio padrão é uma medida de dispersão que representa o afastamento típico dos valores em relação à média. Ele corresponde à raiz quadrada da variância.

Para uma população:

\\[\\sigma=\\sqrt{\\sigma^2}\\]

Para uma amostra:

\\[s=\\sqrt{s^2}\\]

Quanto menor o desvio padrão, mais próximos os valores tendem a estar da média. Quanto maior, mais espalhados os dados costumam estar.

Por exemplo, dois grupos podem apresentar a mesma média, mas desvios padrões diferentes. Isso significa que, apesar de possuírem o mesmo valor médio, a distribuição dos resultados pode ser bastante diferente.`,
            tipo: "h3"
        },
        {
            titulo: "Interpretação de Dados e Gráficos",
            texto: `A interpretação estatística consiste em analisar informações para identificar padrões, comparar resultados e elaborar conclusões fundamentadas.

Ao interpretar uma tabela ou um gráfico, é importante observar:

O título e o assunto representado.
A fonte e o período em que os dados foram coletados.
As unidades de medida e a escala utilizada.
Os maiores e menores valores.
As diferenças entre categorias.
As tendências e possíveis valores atípicos.

Também é necessário ter cuidado com gráficos que utilizam escalas inadequadas ou apresentam apenas parte das informações, pois podem transmitir uma impressão equivocada dos dados.

Uma conclusão estatística deve considerar o contexto da pesquisa e as limitações da amostra. Uma amostra pequena ou pouco representativa não permite generalizações seguras sobre toda a população.`,
            tipo: "h3"
        }
    ]
};

catalogo.Matematica = conteudosMatematica;

catalogo.Matematica = conteudosMatematica