const conteudosFisica = {
    // FÍSICA A — CINEMÁTICA E ENERGIA
    GF: [
        {
            titulo: "grandezas físicas",
            texto: `Grandezas físicas são propriedades de fenômenos, corpos ou sistemas que podem ser medidas ou determinadas quantitativamente. A Física utiliza grandezas para descrever, comparar e prever fenômenos naturais.

Uma grandeza física pode ser expressa por um valor numérico acompanhado de uma unidade. Por exemplo, uma distância de $5\text{ m}$ representa uma medida de comprimento.

As grandezas podem ser classificadas como escalares ou vetoriais. Grandezas escalares são determinadas por valor numérico e unidade, enquanto grandezas vetoriais também exigem módulo, direção e sentido.

A padronização das unidades permite que medidas realizadas em diferentes locais e experimentos possam ser comparadas.`,
            tipo: "h2"
        },
        {
            titulo: "Sistema Internacional de Unidades",
            texto: `O Sistema Internacional de Unidades (SI) é um sistema padronizado utilizado para expressar grandezas físicas.

As sete grandezas fundamentais do SI são:

* Comprimento: metro ($\text{m}$).
* Massa: quilograma ($\text{kg}$).
* Tempo: segundo ($\text{s}$).
* Temperatura termodinâmica: kelvin ($\text{K}$).
* Corrente elétrica: ampere ($\text{A}$).
* Quantidade de substância: mol ($\text{mol}$).
* Intensidade luminosa: candela ($\text{cd}$).

Grandezas derivadas são obtidas a partir de combinações das grandezas fundamentais. Por exemplo, a velocidade média é expressa em metros por segundo ($\text{m/s}$):

$$v_m = \frac{\Delta x}{\Delta t}$$

Já a força é expressa em newtons ($\text{N}$), equivalente a $\text{kg}\cdot\text{m/s}^2$, e relaciona-se à massa e à aceleração pela segunda lei de Newton:

$$\vec{F}_R = m\,\vec{a}$$

O uso correto das unidades é fundamental para evitar erros em cálculos e interpretações físicas.`,
            tipo: "h3",
            imagem: ['../../imagens/fisica/fisica_a/grand_fisicas/grandezas_fundamentais_800px.jpg', '../../imagens/fisica/fisica_a/grand_fisicas/grandezas_fundamentais_600px.jpg', '../../imagens/fisica/fisica_a/grand_fisicas/grandezas_fundamentais_400px.jpg', '../../imagens/fisica/fisica_a/grand_fisicas/grandezas_fundamentais_200px.jpg', 'Infográfico das sete grandezas fundamentais do Sistema Internacional de Unidades (SI), apresentando nome, unidade, símbolo e instrumento de medição quando aplicável.']
        },
        {
            titulo: "Grandezas escalares e vetoriais",
            texto: `Grandezas escalares são descritas por um valor numérico e uma unidade, sem necessidade de direção e sentido. Exemplos incluem massa ($m$), temperatura ($T$), tempo ($\Delta t$), energia ($E$) e volume ($V$).

Grandezas vetoriais necessitam de módulo, direção e sentido para serem completamente descritas. Exemplos incluem deslocamento ($\Delta \vec{r}$), velocidade ($\vec{v}$), aceleração ($\vec{a}$) e força ($\vec{F}$).

Quando dois vetores perpendiculares $\vec{A}$ e $\vec{B}$ são somados, o módulo do vetor resultante $\vec{R}$ é dado pelo teorema de Pitágoras:

$$R = \sqrt{A^2 + B^2}$$

A distinção entre grandezas escalares e vetoriais é essencial para compreender movimentos e interações físicas.`,
            tipo: "h3"
        },
        {
            titulo: "Notação científica e ordem de grandeza",
            texto: `A notação científica permite representar números muito grandes ou muito pequenos de maneira compacta.

Um número pode ser escrito na forma:

$$N = a \cdot 10^n$$

em que $1 \le a < 10$ (em módulo, $1 \le |a| < 10$) e $n$ é um expoente inteiro.

Por exemplo, $3\,000\,000$ pode ser representado como $3 \cdot 10^6$, enquanto $0,000004$ pode ser representado como $4 \cdot 10^{-6}$.

A ordem de grandeza corresponde à potência de $10$ mais próxima do valor considerado. Para estimar a ordem de grandeza a partir da notação científica $a \cdot 10^n$, compara-se $a$ com $\sqrt{10} \approx 3,16$:

* Se $a \ge \sqrt{10}$, a ordem de grandeza é $10^{n+1}$.
* Se $a < \sqrt{10}$, a ordem de grandeza é $10^n$.

Essa estimativa ajuda a avaliar escalas físicas, como dimensões de átomos, distâncias astronômicas e velocidades.`,
            tipo: "h3"
        }
    ],

    FC: [
        {
            titulo: "fundamentos da cinemática",
            texto: `A Cinemática é a área da Mecânica que descreve os movimentos dos corpos sem investigar diretamente suas causas. Ela analisa posição, deslocamento, velocidade, aceleração e tempo.

Para estudar um movimento, é necessário estabelecer um referencial, que permite determinar posições e observar alterações ao longo do tempo.

O movimento e o repouso são relativos ao referencial escolhido. Um passageiro sentado em um ônibus está em repouso em relação ao ônibus, mas em movimento em relação à rua.

A Cinemática permite representar movimentos por meio de equações, tabelas, gráficos e modelos matemáticos.`,
            tipo: "h2"
        },
        {
            titulo: "Referencial, posição e trajetória",
            texto: `Referencial é o sistema utilizado para observar e descrever o movimento de um corpo. A posição de um objeto depende do referencial adotado.

Trajetória é o conjunto de posições ocupadas por um corpo durante seu movimento. Ela pode ser retilínea, circular ou curvilínea.

A trajetória observada pode variar de acordo com o referencial. Um objeto lançado dentro de um veículo em movimento pode apresentar trajetórias diferentes para um observador dentro do veículo e para outro localizado fora dele.

Em movimentos unidimensionais, a posição em um instante $t$ é frequentemente representada pela função horária da posição $x(t)$ em um eixo orientado.`,
            tipo: "h3"
        },
        {
            titulo: "Deslocamento e distância percorrida",
            texto: `Deslocamento corresponde à diferença entre a posição final e a posição inicial de um corpo.

Em um movimento unidimensional, o deslocamento escalar é dado por:

$$\Delta x = x - x_0$$

em que $x$ é a posição final e $x_0$ é a posição inicial. O deslocamento considera apenas as posições inicial e final, independentemente do caminho percorrido.

Distância percorrida ($d$) corresponde ao comprimento total da trajetória realizada, sendo uma grandeza escalar não negativa.

Um indivíduo que percorre $10\text{ m}$ para frente e retorna $10\text{ m}$ apresenta distância percorrida $d = 20\text{ m}$, mas deslocamento $\Delta x = 0\text{ m}$.

Essa distinção é importante para compreender velocidade média e movimento.`,
            tipo: "h3",
            imagem: ['../../imagens/fisica/fisica_a/fund_cinematica/automovel_movimento_800px.jpg', '../../imagens/fisica/fisica_a/fund_cinematica/automovel_movimento_600px.jpg', '../../imagens/fisica/fisica_a/fund_cinematica/automovel_movimento_400px.jpg', '../../imagens/fisica/fisica_a/fund_cinematica/automovel_movimento_200px.jpg', 'Ilustração de um móvel sobre uma trajetória retilínea, mostrando posição inicial, posição final, deslocamento, distância percorrida, referencial e sentido do movimento.']
        },
        {
            titulo: "Velocidade média",
            texto: `Velocidade média é a relação entre o deslocamento realizado e o intervalo de tempo correspondente:

$$v_m = \frac{\Delta x}{\Delta t} = \frac{x - x_0}{t - t_0}$$

Em movimentos unidimensionais, a velocidade média pode apresentar sinal positivo ou negativo, dependendo do sentido do deslocamento e do referencial.

O sinal indica a orientação do movimento em relação ao eixo escolhido, e não necessariamente se o corpo está acelerando ou freando.

A velocidade média não deve ser confundida com rapidez média, que utiliza a distância total percorrida dividida pelo intervalo de tempo:

$$v_{\text{rapidez}} = \frac{d}{\Delta t}$$

Para converter velocidades de $\text{km/h}$ para $\text{m/s}$, divide-se por $3,6$; de $\text{m/s}$ para $\text{km/h}$, multiplica-se por $3,6$:

$$1\text{ m/s} = 3,6\text{ km/h}$$`,
            tipo: "h3"
        },
        {
            titulo: "Aceleração média",
            texto: `A aceleração média representa a variação da velocidade em relação ao intervalo de tempo:

$$a_m = \frac{\Delta v}{\Delta t} = \frac{v - v_0}{t - t_0}$$

A aceleração é uma grandeza vetorial, expressa no SI em metros por segundo ao quadrado ($\text{m/s}^2$).

Um corpo apresenta aceleração quando sua velocidade varia em módulo, direção ou sentido.

Em movimentos retilíneos, o movimento é acelerado quando velocidade e aceleração têm o mesmo sinal ($v \cdot a > 0$), e retardado quando têm sinais opostos ($v \cdot a < 0$).`,
            tipo: "h3"
        },
        {
            titulo: "Gráficos da Cinemática",
            texto: `Os gráficos permitem representar visualmente o comportamento de grandezas físicas ao longo do tempo.

* No gráfico posição versus tempo ($x \times t$), a inclinação da reta (ou taxa de variação) corresponde à velocidade: $v = \frac{\Delta x}{\Delta t}$.
* No gráfico velocidade versus tempo ($v \times t$), a inclinação corresponde à aceleração ($a = \frac{\Delta v}{\Delta t}$) e a área sob a curva, considerando sinais, corresponde ao deslocamento: $\Delta x = \text{Área}_{v \times t}$.
* No gráfico aceleração versus tempo ($a \times t$), a área sob a curva, considerando sinais, corresponde à variação da velocidade: $\Delta v = \text{Área}_{a \times t}$.

A interpretação dos gráficos permite compreender movimentos sem depender exclusivamente de equações.`,
            tipo: "h3"
        }
    ],

    MU: [
        {
            titulo: "movimento uniforme",
            texto: `Movimento uniforme é aquele em que a velocidade permanece constante ao longo do tempo ($v = \text{constante}$). Em um movimento uniforme retilíneo, o corpo percorre deslocamentos iguais em intervalos de tempo iguais.

Como a velocidade permanece constante, a aceleração é nula:

$$a = 0$$

A posição varia linearmente com o tempo, permitindo representar o movimento por meio de uma equação horária simples.`,
            tipo: "h2"
        },
        {
            titulo: "Equação horária do movimento uniforme",
            texto: `A equação horária do movimento uniforme é:

$$x = x_0 + v\,t$$

(considerando $t_0 = 0$). Nessa expressão:

* $x$: posição no instante $t$.
* $x_0$: posição inicial.
* $v$: velocidade constante.
* $t$: tempo decorrido.

Se um objeto parte da posição $x_0 = 5\text{ m}$ com velocidade $v = 3\text{ m/s}$, após $t = 4\text{ s}$ sua posição será:

$$x = 5 + 3 \cdot 4 = 17\text{ m}$$`,
            tipo: "h3"
        },
        {
            titulo: "Movimento progressivo e retrógrado",
            texto: `Movimento progressivo ocorre quando a posição aumenta ao longo do tempo em relação ao eixo de referência, correspondendo a velocidade positiva ($v > 0$).

Movimento retrógrado ocorre quando a posição diminui ao longo do tempo, correspondendo a velocidade negativa ($v < 0$).

Essas classificações dependem da orientação do eixo escolhido.

Um movimento retrógrado não significa necessariamente que o corpo está freando; ele pode manter rapidez constante deslocando-se no sentido negativo do eixo.`,
            tipo: "h3"
        },
        {
            titulo: "Gráfico posição versus tempo",
            texto: `No movimento uniforme, o gráfico posição versus tempo ($x \times t$) é uma reta inclinada, descrita pela função do $1^\circ$ grau $x(t) = x_0 + v\,t$.

A inclinação da reta corresponde à velocidade do movimento:

* Reta crescente indica velocidade positiva ($v > 0$, movimento progressivo).
* Reta decrescente indica velocidade negativa ($v < 0$, movimento retrógrado).
* Reta horizontal indica posição constante ($v = 0$, repouso em relação ao referencial).

No gráfico velocidade versus tempo ($v \times t$), o movimento uniforme é representado por uma reta horizontal, e a área entre essa reta e o eixo do tempo vale $\Delta x = v \cdot \Delta t$.`,
            tipo: "h3",
            imagem: ['../../imagens/fisica/fisica_a/movim_unif/grafico_mu_800px.jpg', '../../imagens/fisica/fisica_a/movim_unif/grafico_mu_600px.jpg', '../../imagens/fisica/fisica_a/movim_unif/grafico_mu_400px.jpg', '../../imagens/fisica/fisica_a/movim_unif/grafico_mu_200px.jpg', 'Gráficos de posição versus tempo e velocidade versus tempo no movimento uniforme, mostrando uma reta crescente, uma reta decrescente e um caso de repouso, com eixos e unidades.']
        },
        {
            titulo: "Encontro e ultrapassagem",
            texto: `Encontro entre dois móveis $A$ e $B$ ocorre quando ambos ocupam a mesma posição no mesmo instante:

$$x_A(t) = x_B(t)$$

Para determinar o instante de encontro em movimentos uniformes, escreve-se a equação horária de cada móvel ($x_A = x_{0A} + v_A t$ e $x_B = x_{0B} + v_B t$) e igualam-se as posições.

Ultrapassagem ocorre quando um móvel alcança outro que se desloca na mesma direção. Quando dois corpos se movem na mesma reta com velocidades constantes $v_A$ e $v_B$, a velocidade relativa de aproximação ou afastamento tem módulo:

$$v_{\text{rel}} = |v_A - v_B|$$

Problemas de encontro e ultrapassagem são aplicações diretas da equação horária do movimento uniforme.`,
            tipo: "h3"
        }
    ],

    MUV: [
        {
            titulo: "movimento uniformemente variado",
            texto: `Movimento uniformemente variado (MUV) é aquele em que a aceleração escalar permanece constante ao longo do tempo ($a = \text{constante} \neq 0$).

Nesse movimento, a velocidade varia linearmente com o tempo, enquanto a posição varia de maneira quadrática em relação ao tempo.

O MUV pode apresentar aumento ou redução da rapidez, dependendo da relação entre os sinais de $v$ e $a$.

Esse modelo é utilizado para descrever veículos acelerando de forma constante e movimentos de queda quando a resistência do ar é desprezada.`,
            tipo: "h2"
        },
        {
            titulo: "Equação da velocidade",
            texto: `A equação da velocidade no movimento uniformemente variado (função horária da velocidade) é:

$$v = v_0 + a\,t$$

Nessa expressão:

* $v$: velocidade no instante $t$.
* $v_0$: velocidade inicial.
* $a$: aceleração constante.
* $t$: intervalo de tempo (para $t_0 = 0$).

O sinal da aceleração depende da orientação do eixo e não deve ser interpretado isoladamente como aumento ou redução da rapidez.`,
            tipo: "h3"
        },
        {
            titulo: "Equação horária da posição",
            texto: `A posição no movimento uniformemente variado pode ser calculada pela função horária da posição:

$$x = x_0 + v_0\,t + \frac{a\,t^2}{2}$$

A equação relaciona posição, tempo, velocidade inicial e aceleração constante.

O termo $\frac{1}{2}a\,t^2$ representa a contribuição da aceleração para a variação da posição.

A equação é utilizada quando se deseja determinar a posição em determinado instante a partir das condições iniciais e da aceleração.`,
            tipo: "h3"
        },
        {
            titulo: "Equação de Torricelli",
            texto: `A equação de Torricelli relaciona velocidade, velocidade inicial, aceleração e deslocamento, sem depender explicitamente do tempo:

$$v^2 = v_0^2 + 2\,a\,\Delta x$$

Essa equação é útil quando o intervalo de tempo não é informado ou não precisa ser determinado.

Ela é válida para movimentos com aceleração constante e exige atenção aos sinais de $a$ e $\Delta x$ conforme o referencial adotado.`,
            tipo: "h3"
        },
        {
            titulo: "Gráfico velocidade versus tempo",
            texto: `No movimento uniformemente variado, o gráfico velocidade versus tempo ($v \times t$) é uma reta inclinada, pois $v(t) = v_0 + a\,t$ é uma função do $1^\circ$ grau.

A inclinação da reta representa a aceleração:

$$a = \frac{\Delta v}{\Delta t}$$

A área sob o gráfico $v \times t$, considerando sinais, representa o deslocamento:

$$\Delta x = \text{Área}_{v \times t}$$

Já o gráfico posição versus tempo ($x \times t$) no MUV é uma parábola, com concavidade voltada para cima se $a > 0$ e para baixo se $a < 0$.`,
            tipo: "h3",
            imagem: ['../../imagens/fisica/fisica_a/movim_unifvari/grafico_muv_800px.jpg', '../../imagens/fisica/fisica_a/movim_unifvari/grafico_muv_600px.jpg', '../../imagens/fisica/fisica_a/movim_unifvari/grafico_muv_400px.jpg', '../../imagens/fisica/fisica_a/movim_unifvari/grafico_muv_200px.jpg', 'Gráficos de posição versus tempo, velocidade versus tempo e aceleração versus tempo no movimento uniformemente variado, destacando a relação entre inclinação, área e grandezas físicas.']
        },
        {
            titulo: "Queda livre e aceleração gravitacional",
            texto: `Queda livre é o movimento de um corpo submetido apenas à força gravitacional, desconsiderando a resistência do ar.

Próximo à superfície da Terra, o módulo da aceleração gravitacional é aproximadamente $g \approx 9,8\text{ m/s}^2$, sendo frequentemente adotado $g = 10\text{ m/s}^2$ em exercícios.

Com eixo vertical orientado para baixo e partindo do repouso ($v_0 = 0$, $y_0 = 0$) de uma altura $h$:

$$v = g\,t \qquad ; \qquad y = \frac{g\,t^2}{2} \qquad ; \qquad v^2 = 2\,g\,h$$

Quando a resistência do ar é desprezada, corpos de diferentes massas apresentam a mesma aceleração gravitacional nas mesmas condições.`,
            tipo: "h3"
        }
    ],

    CM: [
        {
            titulo: "composição de movimentos",
            texto: `Composição de movimentos ocorre quando o movimento de um corpo pode ser analisado considerando diferentes componentes ou movimentos simultâneos.

Em situações envolvendo duas ou mais dimensões, posição, velocidade e aceleração podem ser decompostas em componentes independentes.

A análise por componentes permite estudar movimentos complexos por meio de movimentos mais simples, geralmente organizados em eixos coordenados.

Esse método é utilizado em situações como deslocamento de barcos em rios, movimento de objetos em veículos e trajetória de projéteis.`,
            tipo: "h2"
        },
        {
            titulo: "Movimentos independentes",
            texto: `Em movimentos no plano $(x, y)$, as componentes ao longo de eixos perpendiculares podem ser tratadas separadamente quando o modelo físico permite:

$$\vec{r}(t) = x(t)\,\hat{i} + y(t)\,\hat{j}$$

O movimento ao longo de $x$ e o movimento ao longo de $y$ podem apresentar leis diferentes, mas ocorrem no mesmo intervalo de tempo $t$.

A composição dessas componentes permite reconstruir a posição e a trajetória do corpo em cada instante.`,
            tipo: "h3"
        },
        {
            titulo: "Composição de velocidades",
            texto: `A velocidade resultante em relação a um referencial fixo corresponde à soma vetorial das velocidades componentes:

$$\vec{v}_R = \vec{v}_1 + \vec{v}_2$$

Quando $\vec{v}_1$ e $\vec{v}_2$ são perpendiculares (por exemplo, barco atravessando um rio com velocidade $\vec{v}_{\text{barco}}$ e correnteza $\vec{v}_{\text{correnteza}}$), o módulo da velocidade resultante é:

$$v_R = \sqrt{v_1^2 + v_2^2}$$

Em ângulos quaisquer entre $\vec{v}_1$ e $\vec{v}_2$, utiliza-se a lei dos cossenos:

$$v_R = \sqrt{v_1^2 + v_2^2 + 2\,v_1\,v_2\cos\theta}$$`,
            tipo: "h3",
            imagem: ['../../imagens/fisica/fisica_a/comp_movim/vel_resultante_800px.jpg', '../../imagens/fisica/fisica_a/comp_movim/vel_resultante_600px.jpg', '../../imagens/fisica/fisica_a/comp_movim/vel_resultante_400px.jpg', '../../imagens/fisica/fisica_a/comp_movim/vel_resultante_200px.jpg', 'Ilustração de um barco atravessando um rio com correnteza, mostrando vetores de velocidade do barco, da correnteza e da velocidade resultante, com representação vetorial.']
        },
        {
            titulo: "Movimento relativo",
            texto: `Movimento relativo descreve o movimento de um corpo $A$ em relação a outro corpo ou referencial $B$.

Em um mesmo referencial inercial, a velocidade relativa de $A$ em relação a $B$ é dada por:

$$\vec{v}_{AB} = \vec{v}_A - \vec{v}_B$$

Em movimentos unidimensionais na mesma direção:

* Se $A$ e $B$ movem-se no mesmo sentido, o módulo da velocidade relativa é $|v_A - v_B|$.
* Se $A$ e $B$ movem-se em sentidos opostos, o módulo da velocidade relativa é $|v_A| + |v_B|$.

Definir claramente o referencial é indispensável para interpretar corretamente velocidades e trajetórias.`,
            tipo: "h3"
        }
    ],

    // FÍSICA A — LANÇAMENTOS E ENERGIA
    LH: [
        {
            titulo: "lançamento horizontal",
            texto: `Lançamento horizontal é o movimento de um corpo que inicialmente apresenta velocidade horizontal $v_0$ ($v_{0x} = v_0$, $v_{0y} = 0$) e passa a sofrer aceleração gravitacional vertical $\vec{g}$, desprezando a resistência do ar.

Esse movimento combina duas componentes simultâneas: movimento uniforme (MU) na horizontal e movimento uniformemente variado (MUV) na vertical.

A trajetória resultante é um arco de parábola, quando $\vec{g}$ é constante e a resistência do ar é desprezada.

O lançamento horizontal é um caso particular do movimento de projéteis.`,
            tipo: "h2"
        },
        {
            titulo: "Movimento horizontal",
            texto: `No lançamento horizontal, sem resistência do ar, a aceleração horizontal é nula ($a_x = 0$) e a velocidade horizontal permanece constante:

$$v_x = v_0$$

A posição horizontal no instante $t$ é dada pela equação do movimento uniforme:

$$x = x_0 + v_0\,t$$

A componente horizontal não depende diretamente da altura inicial, mas o deslocamento horizontal total depende do tempo de queda.`,
            tipo: "h3"
        },
        {
            titulo: "Movimento vertical",
            texto: `A componente vertical é um MUV sob ação da gravidade. Adotando o eixo vertical orientado para baixo com origem no ponto de lançamento ($y_0 = 0$) e velocidade vertical inicial nula ($v_{0y} = 0$):

$$v_y = g\,t \qquad ; \qquad y = \frac{g\,t^2}{2}$$

A partir de uma altura inicial $h$ acima do solo, a altura $y_{\text{solo}}$ em relação ao solo é:

$$y_{\text{solo}} = h - \frac{g\,t^2}{2}$$

O tempo de queda depende da altura $h$ e da aceleração gravitacional $g$, desconsiderando a resistência do ar.`,
            tipo: "h3"
        },
        {
            titulo: "Tempo de queda e alcance",
            texto: `O tempo de queda $t_q$ a partir de uma altura $h$ (com $v_{0y} = 0$) é obtido fazendo $y = h$ na equação vertical:

$$h = \frac{g\,t_q^2}{2} \implies t_q = \sqrt{\frac{2h}{g}}$$

O alcance horizontal $A$ (ou $\Delta x$) corresponde ao deslocamento horizontal durante o tempo de queda:

$$A = v_0\,t_q = v_0\sqrt{\frac{2h}{g}}$$

A combinação das equações horárias permite determinar a posição $(x, y)$ do corpo em qualquer instante do movimento.`,
            tipo: "h3",
            imagem: ['../../imagens/fisica/fisica_a/lanc_horiz/queda_horizontal_800px.jpg', '../../imagens/fisica/fisica_a/lanc_horiz/queda_horizontal_600px.jpg', '../../imagens/fisica/fisica_a/lanc_horiz/queda_horizontal_400px.jpg', '../../imagens/fisica/fisica_a/lanc_horiz/queda_horizontal_200px.jpg', 'Diagrama de lançamento horizontal de uma esfera a partir de uma altura, mostrando trajetória parabólica, componente horizontal constante da velocidade, queda vertical e aceleração da gravidade.']
        }
    ],

    LO: [
        {
            titulo: "lançamento oblíquo",
            texto: `Lançamento oblíquo é o movimento de um corpo lançado com velocidade inicial de módulo $v_0$ inclinada de um ângulo $\theta$ em relação à horizontal.

Desprezando a resistência do ar, o movimento é decomposto em MU na horizontal e MUV na vertical.

A componente horizontal da velocidade permanece constante, enquanto a componente vertical varia sob ação da gravidade.

A trajetória resultante é parabólica, quando $\vec{g}$ é constante e a resistência do ar é desprezada.`,
            tipo: "h2"
        },
        {
            titulo: "Decomposição da velocidade inicial",
            texto: `A velocidade inicial $\vec{v}_0$ é decomposta em duas componentes perpendiculares:

$$v_{0x} = v_0 \cos\theta$$

$$v_{0y} = v_0 \operatorname{sen}\theta$$

em que $\theta$ é o ângulo de lançamento em relação à horizontal.

A decomposição permite analisar separadamente o comportamento horizontal e o comportamento vertical do projétil.`,
            tipo: "h3"
        },
        {
            titulo: "Movimento horizontal",
            texto: `Sem resistência do ar, a componente horizontal da velocidade mantém-se constante ($v_x = v_0 \cos\theta$), caracterizando um movimento uniforme.

A posição horizontal no instante $t$ é dada por:

$$x = x_0 + (v_0 \cos\theta)\,t$$

O deslocamento horizontal depende do tempo de voo e da componente horizontal da velocidade inicial.`,
            tipo: "h3"
        },
        {
            titulo: "Movimento vertical",
            texto: `A componente vertical é um MUV sob ação da gravidade. Com eixo vertical orientado para cima e origem na altura inicial $y_0 = 0$:

$$v_y = v_0 \operatorname{sen}\theta - g\,t$$

$$y = (v_0 \operatorname{sen}\theta)\,t - \frac{g\,t^2}{2}$$

Na subida, $v_y$ diminui até anular-se no ponto mais alto; na descida, torna-se negativa, indicando sentido para baixo.`,
            tipo: "h3"
        },
        {
            titulo: "Altura máxima",
            texto: `A altura máxima $H_{\text{máx}}$ é atingida quando a componente vertical da velocidade se anula ($v_y = 0$).

O instante de subida $t_s$ até a altura máxima é:

$$0 = v_0 \operatorname{sen}\theta - g\,t_s \implies t_s = \frac{v_0 \operatorname{sen}\theta}{g}$$

Aplicando a equação de Torricelli na vertical ($0^2 = (v_0 \operatorname{sen}\theta)^2 - 2\,g\,H_{\text{máx}}$), obtém-se:

$$H_{\text{máx}} = \frac{(v_0 \operatorname{sen}\theta)^2}{2g}$$

O movimento horizontal prossegue normalmente enquanto o corpo atinge a altura máxima.`,
            tipo: "h3"
        },
        {
            titulo: "Alcance e tempo de voo",
            texto: `Quando o lançamento e a chegada ocorrem no mesmo nível horizontal ($y = 0$, com $y_0 = 0$), o tempo total de voo $t_v$ é o dobro do tempo de subida:

$$t_v = 2\,t_s = \frac{2\,v_0 \operatorname{sen}\theta}{g}$$

O alcance horizontal máximo nesse mesmo nível é:

$$A = v_{0x}\,t_v = (v_0 \cos\theta)\frac{2\,v_0 \operatorname{sen}\theta}{g} = \frac{v_0^2 \operatorname{sen}(2\theta)}{g}$$

Para um mesmo módulo de velocidade inicial $v_0$ em terreno plano, o alcance é máximo quando $\theta = 45^\circ$ ($\operatorname{sen} 90^\circ = 1$), e ângulos complementares (como $30^\circ$ e $60^\circ$) produzem o mesmo alcance.`,
            tipo: "h3",
            imagem: ['../../imagens/fisica/fisica_a/lanc_obliquio/lanc_obliq_800px.jpg', '../../imagens/fisica/fisica_a/lanc_obliquio/lanc_obliq_600px.jpg', '../../imagens/fisica/fisica_a/lanc_obliquio/lanc_obliq_400px.jpg', '../../imagens/fisica/fisica_a/lanc_obliquio/lanc_obliq_200px.jpg', 'Diagrama de lançamento oblíquo de um projétil, mostrando ângulo de lançamento, componentes horizontal e vertical da velocidade inicial, trajetória parabólica, altura máxima e alcance horizontal.']
        }
    ],

    TE: [
        {
            titulo: "trabalho e energia",
            texto: `Trabalho e energia são conceitos fundamentais da Mecânica utilizados para analisar transformações e transferências de energia associadas aos movimentos e às interações.

Trabalho mecânico está relacionado à transferência de energia realizada por uma força quando ocorre deslocamento.

Energia é uma grandeza física associada à capacidade de realizar trabalho ou produzir transformações em um sistema.

O estudo do trabalho permite relacionar forças, deslocamentos e variações de energia na resolução de problemas mecânicos.`,
            tipo: "h2"
        },
        {
            titulo: "Trabalho de uma força constante",
            texto: `O trabalho realizado por uma força constante $\vec{F}$ ao longo de um deslocamento retilíneo de módulo $d$ é dado por:

$$\tau = F \cdot d \cdot \cos\theta$$

(também representado por $W = F\,d\cos\theta$). Nessa expressão:

* $F$: módulo da força ($\text{N}$).
* $d$: módulo do deslocamento ($\text{m}$).
* $\theta$: ângulo entre a direção da força e a direção do deslocamento.

No SI, a unidade de trabalho é o joule ($\text{J}$), com $1\text{ J} = 1\text{ N}\cdot\text{m}$.`,
            tipo: "h3",
            imagem: ['../../imagens/fisica/fisica_a/trab_energia/trabalho_800px.jpg', '../../imagens/fisica/fisica_a/trab_energia/trabalho_600px.jpg', '../../imagens/fisica/fisica_a/trab_energia/trabalho_400px.jpg', '../../imagens/fisica/fisica_a/trab_energia/trabalho_200px.jpg', 'Ilustração de uma força aplicada sobre uma caixa em diferentes ângulos em relação ao deslocamento, destacando força, deslocamento, ângulo e trabalho realizado.']
        },
        {
            titulo: "Trabalho positivo, negativo e nulo",
            texto: `O sinal do trabalho depende do ângulo $\theta$ entre a força e o deslocamento:

* Trabalho motor (positivo): $0^\circ \le \theta < 90^\circ \implies \cos\theta > 0 \implies \tau > 0$ (a força favorece o movimento).
* Trabalho resistente (negativo): $90^\circ < \theta \le 180^\circ \implies \cos\theta < 0 \implies \tau < 0$ (a força opõe-se ao movimento, como o atrito cinético).
* Trabalho nulo: $\theta = 90^\circ \implies \cos 90^\circ = 0 \implies \tau = 0$, ou quando $d = 0$.

Em um movimento circular uniforme, a força centrípeta é perpendicular ao deslocamento instantâneo ($\theta = 90^\circ$), realizando trabalho nulo.`,
            tipo: "h3"
        },
        {
            titulo: "Trabalho em gráficos de força",
            texto: `Quando uma força varia ao longo do deslocamento, o trabalho realizado entre duas posições pode ser obtido a partir do gráfico força versus posição ($F \times x$).

O trabalho numérico corresponde à área sob a curva entre as posições inicial e final:

$$\tau = \text{Área}_{F \times x}$$

Áreas acima do eixo do deslocamento correspondem a trabalho positivo, e áreas abaixo do eixo correspondem a trabalho negativo.`,
            tipo: "h3"
        },
        {
            titulo: "Teorema do Trabalho e Energia Cinética",
            texto: `O Teorema do Trabalho e Energia Cinética (TTEC) estabelece que o trabalho da força resultante sobre um corpo é igual à variação de sua energia cinética:

$$\tau_R = \Delta E_c = E_{c,\text{final}} - E_{c,\text{inicial}}$$

Como $E_c = \frac{1}{2}m\,v^2$, o teorema também pode ser escrito como:

$$\tau_R = \frac{1}{2}m\,v^2 - \frac{1}{2}m\,v_0^2$$

Se $\tau_R > 0$, a energia cinética aumenta; se $\tau_R < 0$, a energia cinética diminui; se $\tau_R = 0$, a energia cinética permanece constante.`,
            tipo: "h3"
        }
    ],

    EC: [
        {
            titulo: "energia cinética",
            texto: `Energia cinética ($E_c$) é a energia associada ao movimento de um corpo em relação a um referencial.

Ela depende da massa $m$ e do quadrado do módulo da velocidade $v$, sendo uma grandeza escalar medida em joules ($\text{J}$):

$$E_c = \frac{m\,v^2}{2}$$

A energia cinética cresce linearmente com a massa e quadraticamente com a velocidade: se a velocidade dobra e a massa é mantida, a energia cinética quadruplica ($2^2 = 4$).

No modelo clássico, a energia cinética é sempre maior ou igual a zero ($E_c \ge 0$).`,
            tipo: "h2"
        },
        {
            titulo: "Energia cinética translacional",
            texto: `A energia cinética translacional corresponde à energia associada ao deslocamento de um corpo ou partícula com velocidade de módulo $v$ em um referencial:

$$E_c = \frac{1}{2}m\,v^2$$

Quando a velocidade varia de $v_0$ para $v$, a variação da energia cinética é:

$$\Delta E_c = \frac{1}{2}m\,v^2 - \frac{1}{2}m\,v_0^2$$

Corpos com maior massa ou maior velocidade possuem maior energia cinética para um mesmo referencial.`,
            tipo: "h3",
            imagem: ['../../imagens/fisica/fisica_a/eng_cine/variacao_cinetica_800px.jpg', '../../imagens/fisica/fisica_a/eng_cine/variacao_cinetica_600px.jpg', '../../imagens/fisica/fisica_a/eng_cine/variacao_cinetica_400px.jpg', '../../imagens/fisica/fisica_a/eng_cine/variacao_cinetica_200px.jpg', 'Comparação entre dois objetos em movimento com diferentes massas e velocidades, ilustrando a variação de energia cinética.']
        },
        {
            titulo: "Relação entre energia cinética e trabalho",
            texto: `A variação da energia cinética de um corpo está diretamente ligada ao trabalho resultante realizado sobre ele:

$$\Delta E_c = \tau_R$$

Em uma frenagem horizontal por força de atrito constante $f_{at}$ ao longo de uma distância $d$ até parar ($v = 0$):

$$-\,f_{at}\,d = 0 - \frac{m\,v_0^2}{2} \implies f_{at}\,d = \frac{m\,v_0^2}{2}$$

Essa relação permite calcular distâncias de parada, velocidades finais ou forças médias sem depender do tempo.`,
            tipo: "h3"
        }
    ]
};

catalogo.Fisica = conteudosFisica;