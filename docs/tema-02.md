# <a id="tema-2"></a>TEMA 2

## <a id="transmisión-de-datos-y-capa-física"></a>TRANSMISIÓN DE DATOS Y CAPA FÍSICA

La transmisión de datos es el fundamento físico sobre el cual operan todas las redes de comunicación. Los bits y las unidades de datos de protocolo (PDU) estudiados en el Tema 1 son abstracciones lógicas hasta que se transportan a través de un medio físico. Para que esto ocurra, es necesario representarlos mediante señales capaces de propagarse desde un dispositivo transmisor hasta uno receptor.

Estos principios permiten comprender por qué una tecnología alcanza determinada velocidad, por qué la integridad de la información puede degradarse con la distancia y cómo se compensan los efectos del entorno (Figura 2.1).

![Figura 2.1](../assets/figuras/figura-2-01.svg)

### <a id="el-bit-como-unidad-mínima-de-información"></a>2.1 EL BIT COMO UNIDAD MÍNIMA DE INFORMACIÓN

Un bit (*binary digit*) es la unidad básica de información digital y solo puede adoptar uno de dos valores posibles: 0 o 1. Esta representación binaria constituye la base de los sistemas digitales y permite codificar información mediante secuencias de valores.

En los sistemas de comunicación, los bits se representan físicamente mediante variaciones de una magnitud, como niveles de voltaje o corriente, pulsos de luz o propiedades de una onda electromagnética.

**Un byte (B) equivale a 8 bits (b).** Es importante distinguir ambos símbolos: la letra b minúscula representa bits, mientras que la B mayúscula representa bytes. Véase la Figura 2.2.

![Figura 2.2](../assets/figuras/figura-2-02.svg)

Las velocidades de transmisión de las redes suelen expresarse en bits por segundo, mientras que el tamaño de los archivos y muchas velocidades de transferencia de las aplicaciones se expresan en bytes por segundo.

Por ejemplo, una conexión Gigabit Ethernet (1 Gb/s) equivale, mediante conversión directa, a un máximo teórico de 125 MB/s:

![Fórmula](../assets/figuras/100036BB000010740000040D10B48843.svg)

Esta equivalencia no significa que una aplicación alcance necesariamente esa velocidad. En una transferencia real intervienen encabezados, mecanismos de control, retransmisiones y otras sobrecargas que reducen el rendimiento útil.

El bit es la unidad básica de tres procesos fundamentales:

##### <a id="digitalización-de-la-información"></a>Digitalización de la información

Los textos, las imágenes, el audio y el video pueden representarse mediante secuencias de bits.

Para ello se utilizan procedimientos de codificación y, cuando corresponde, procesos de digitalización como el muestreo y la cuantificación de señales analógicas.

##### <a id="estandarización-de-la-transmisión"></a>Estandarización de la transmisión

Los protocolos y sistemas de comunicación procesan la información mediante flujos de bits, independientemente del contenido original.

Esta representación permite establecer mecanismos comunes para transmitir, recibir y procesar datos.

##### <a id="medición-del-rendimiento-de-la-red"></a>Medición del rendimiento de la red

Las velocidades de transmisión se expresan en bits por segundo (b/s) y sus múltiplos decimales:

- kb/s: 10 3 b/s.
- Mb/s: 10 6 b/s.
- Gb/s: 10 9 b/s.
- Tb/s: 10 12 b/s.

En el contexto de la capa física, el bit se materializa como una señal que puede ser eléctrica, óptica o electromagnética. La representación concreta depende del medio y de la tecnología utilizada.

### <a id="señales-digitales-y-analógicas"></a>2.2 SEÑALES DIGITALES Y ANALÓGICAS

Para que los bits puedan transmitirse a través de un medio, es necesario representarlos mediante fenómenos físicos que se propaguen en el espacio y el tiempo. Estas representaciones reciben el nombre de señales.

En los sistemas de comunicación se distinguen dos formas generales de representación: las señales digitales y las analógicas.

#### <a id="señal-digital"></a>Señal digital

Una señal digital representa la información mediante símbolos o estados discretos. En una transmisión binaria, el receptor debe distinguir entre los estados correspondientes a 0 y 1 mediante determinados umbrales de detección.

No todos los sistemas digitales representan un 1 mediante un nivel alto y un 0 mediante uno bajo. Por ejemplo, Ethernet 10BASE-T utiliza codificación Manchester, en la que el valor binario se determina mediante la dirección de una transición en la mitad del intervalo de bit. Este mecanismo se explica en la sección 2.3. Las principales características de las señales digitales son:

- Utilizan símbolos o estados discretos definidos mediante umbrales de decisión.
- Representan información mediante secuencias de valores binarios.
- Pueden tolerar determinadas perturbaciones mientras la señal recibida permanezca dentro de los márgenes de detección.
- Permiten recuperar y regenerar la información mediante circuitos digitales cuando la calidad de recepción es suficiente.
- Facilitan el procesamiento mediante circuitos lógicos y técnicas digitales de detección y corrección de errores.
- También pueden verse afectadas por el ruido, la atenuación y la distorsión. Si estas perturbaciones superan los márgenes de detección, pueden producirse errores.

#### <a id="señal-analógica"></a>Señal analógica

Una señal analógica representa la información mediante variaciones continuas de una magnitud física, como la amplitud, la frecuencia o la fase. Por ejemplo, la voz humana convertida en señal eléctrica por un micrófono produce una forma de onda que varía continuamente a lo largo del tiempo. Las principales características de las señales analógicas son:

- Presentan variaciones continuas dentro de los límites físicos del sistema.
- Representan fenómenos físicos, como la presión sonora, la temperatura o la intensidad luminosa.
- Son susceptibles al ruido, ya que las perturbaciones pueden modificar la forma de onda original.
- Experimentan degradación progresiva por efectos como la atenuación y la distorsión.
- Pueden amplificarse, aunque la amplificación también puede aumentar el ruido presente en la señal.

![Figura 2.3](../assets/figuras/figura-2-03.svg)

La Figura 2.3 contrapone ambas representaciones. Una misma información binaria puede transportarse mediante diferentes formas de señalización, dependiendo del sistema y del medio utilizado.

Aunque las redes modernas procesan internamente datos digitales, numerosos medios de transmisión emplean señales físicas cuyas propiedades varían de manera continua.

Esto ocurre, por ejemplo, en las comunicaciones inalámbricas, donde los bits se representan mediante cambios controlados en una onda electromagnética.

Véase la Tabla 2.1.

##### <a id="demodulación"></a>Demodulación

La demodulación recupera la información a partir de la señal recibida. Para ello, el receptor estima los símbolos transmitidos y los convierte en los datos correspondientes.

Incluso en medios guiados como la fibra óptica, los datos digitales se representan mediante pulsos de luz. Aunque estos pulsos representan información binaria, sus propiedades físicas corresponden a una señal óptica.

La distinción entre información digital y señal física depende, por tanto, del nivel de análisis: la información puede ser digital mientras que su representación física utiliza magnitudes que varían continuamente.

![Tabla 2.1. Comparación entre señales digitales y analógicas.](../assets/figuras/tabla-2-01.svg)

##### <a id="modulación"></a>Modulación

La modulación modifica una o varias propiedades de una señal portadora para representar la información que se desea transmitir.

Entre las propiedades que pueden modificarse se encuentran la amplitud, la frecuencia y la fase.

En muchos sistemas digitales, los datos se representan mediante símbolos modulados sobre una portadora. Sin embargo, no toda transmisión digital requiere una portadora sinusoidal independiente: también existen sistemas de transmisión en banda base.

### <a id="codificación-y-modulación-de-señales"></a>2.3 CODIFICACIÓN Y MODULACIÓN DE SEÑALES

La transmisión confiable de bits requiere transformar la secuencia binaria en una señal adecuada al medio físico. Este proceso comprende diferentes mecanismos.

La codificación establece cómo se representan los bits mediante símbolos o secuencias de señalización; la modulación determina cómo se asignan esos símbolos a las propiedades de una señal portadora cuando el sistema utiliza una portadora modulada.

#### <a id="bit-y-símbolo"></a>Bit y símbolo

Para comprender los mecanismos de transmisión digital es necesario diferenciar los conceptos de bit y símbolo.

Un bit es una unidad de información que puede adoptar el valor 0 o 1. Un símbolo es un estado identificable de una señal capaz de representar uno o varios bits, según la técnica de transmisión utilizada.

En los sistemas binarios más simples, cada símbolo representa un bit. Sin embargo, los sistemas modernos emplean técnicas que asocian varios bits a un mismo símbolo, lo que permite incrementar la cantidad de información transmitida sin aumentar proporcionalmente la tasa de símbolos.

La cantidad de símbolos transmitidos por segundo se denomina **tasa de símbolos** y se expresa en baudios (Bd). La tasa de bits y la tasa de símbolos solo coinciden cuando cada símbolo representa un bit.

Cuando se utilizan ![Fórmula](../assets/figuras/10002457000001B50000019208C7A5E9.svg) símbolos distinguibles, el número máximo de bits representables por símbolo es:

![Fórmula](../assets/figuras/10002FA000000876000002432FCAB331.svg)

Por ejemplo, una modulación 16-QAM utiliza 16 símbolos posibles y puede representar 4 bits por símbolo:

![Fórmula](../assets/figuras/10003170000008BD00000243899538E1.svg)

En condiciones ideales, la relación entre la tasa de bits y la tasa de símbolos es:

![Fórmula](../assets/figuras/1000341A00000B7E000002431F4E6098.svg)

Donde:

- ![Fórmula](../assets/figuras/1000263800000243000001D936425935.svg): tasa de bits, en bit/s.
- ![Fórmula](../assets/figuras/100026A40000021F000001D9427D281E.svg): tasa de símbolos, en baudios.
- ![Fórmula](../assets/figuras/10002457000001B5000001927870C07C.svg): número de símbolos posibles.

Esta relación no considera la redundancia de codificación ni las sobrecargas del sistema.

**Ejemplo con 16-QAM.** Si cada símbolo representa 4 bits (2⁴ = 16 estados) y el canal transmite 1 millón de símbolos por segundo (1 Mbaud), la tasa de bits ideal es:

*1 Mbaud × 4 bits/símbolo = 4 Mb/s*

Esta cifra es la tasa bruta ideal. La tasa de datos útil depende además de la codificación de canal, la corrección de errores y las sobrecargas de protocolo.

#### <a id="codificación-de-línea"></a>Codificación de línea

La codificación de línea transforma una secuencia de bits en una señal digital adecuada para su transmisión por un medio físico. Los esquemas de codificación se seleccionan de acuerdo con las características del medio y los requisitos de sincronización del sistema.

Uno de los principales desafíos de la transmisión digital consiste en mantener sincronizados los relojes del transmisor y del receptor. Si el receptor pierde la referencia temporal que determina el inicio y el final de cada bit, puede interpretar incorrectamente la información, incluso cuando la señal conserve suficiente potencia. Para resolver este problema, numerosos esquemas incorporan transiciones deliberadas que permiten al receptor recuperar la sincronización.

A continuación se describen tres mecanismos: NRZ, Manchester y 4B/5B.

##### <a id="nrz"></a>NRZ

En NRZ (*Non-Return-to-Zero*), el nivel de la señal no necesita regresar a un nivel de referencia entre bits consecutivos. En una variante binaria sencilla, un nivel representa el 1 y otro nivel representa el 0.

Sus principales ventajas son la simplicidad de implementación y un uso relativamente eficiente del ancho de banda.

Sin embargo, presenta una limitación: las secuencias largas de ceros o unos pueden generar una señal sin transiciones, lo que dificulta la recuperación del reloj por parte del receptor.

![Tabla 2.2. Comparación de esquemas de codificación de línea.](../assets/figuras/tabla-2-02.svg)

> **Codificación frente a modulación.** La codificación de línea representa bits mediante patrones de señalización (niveles o transiciones) en banda base. La modulación, en cambio, modifica propiedades de una portadora (amplitud, frecuencia o fase) para transmitir la información. Ambas no son equivalentes y su uso depende del sistema de transmisión.

##### <a id="b5b"></a>4B/5B

La codificación 4B/5B sustituye cada grupo de cuatro bits por una secuencia de cinco bits seleccionada de un conjunto diseñado para limitar las secuencias largas sin transiciones.

De esta manera, mejora las condiciones de sincronización sin utilizar el mismo mecanismo de transiciones obligatorias de Manchester.

Este esquema se utilizó en tecnologías como Fast Ethernet (100BASE-TX y 100BASE-FX) y FDDI. Debido a que 4B/5B limita las secuencias de ceros consecutivos, suele combinarse con otro esquema de señalización:

- NRZI en 100BASE-FX y FDDI.
- MLT-3 en 100BASE-TX.

La elección del esquema de codificación influye en el ancho de banda requerido, la sincronización y la eficiencia de la transmisión. Véase la Tabla 2.2.

##### <a id="manchester"></a>Manchester

En la codificación Manchester se produce una transición obligatoria en la mitad de cada intervalo de bit. La dirección de esa transición representa el valor binario. Según la convención de IEEE 802.3, una transición de bajo a alto representa un 1 y una transición de alto a bajo representa un 0.

La convención de G. E. Thomas utiliza la asignación inversa. Este mecanismo garantiza una transición en cada bit y facilita que el receptor recupere el reloj independientemente de la secuencia de datos transmitida.

Como contrapartida, requiere una tasa de elementos de señal superior a la de un esquema NRZ comparable. En una transmisión de 10 Mb/s con codificación Manchester, la tasa de elementos de señal es de 20 millones por segundo.

#### <a id="modulación-digital"></a>Modulación digital

La modulación permite transmitir información mediante la modificación controlada de las propiedades de una señal portadora.

Una señal portadora es una onda cuya amplitud, frecuencia o fase pueden modificarse para representar información. Las principales propiedades que pueden alterarse son:

- **Amplitud:** magnitud de la oscilación de la señal.
- **Frecuencia:** número de ciclos por segundo que realiza la onda.
- **Fase:** posición angular de la señal respecto de una referencia.

Al modificar una o varias de estas propiedades es posible representar información digital sobre una señal portadora.

##### <a id="ask"></a>ASK

La modulación ASK (*Amplitude Shift Keying*) representa la información mediante cambios en la amplitud de la señal portadora. En su forma binaria más sencilla, una amplitud elevada puede representar un 1 y una amplitud reducida o nula puede representar un 0.

Es una técnica sencilla de implementar, aunque es sensible al ruido y a las variaciones de amplitud del canal.

##### <a id="fsk"></a>FSK

La modulación FSK (*Frequency Shift Keying*) representa la información mediante cambios en la frecuencia de la señal portadora.

En su forma binaria, una frecuencia representa el bit 0 y otra frecuencia distinta representa el bit 1. Su comportamiento frente al ruido depende de la separación entre frecuencias, el ancho de banda disponible y el tipo de detector utilizado.

##### <a id="psk"></a>PSK

La modulación PSK (*Phase Shift Keying*) transmite información mediante cambios en la fase de la señal portadora. Por ejemplo, en BPSK pueden utilizarse dos estados de fase separados 180 grados para representar los valores binarios. En QPSK se utilizan cuatro estados de fase, por lo que cada símbolo puede representar dos bits.

#### <a id="qam"></a>QAM

La modulación QAM (*Quadrature Amplitude Modulation*) combina variaciones de amplitud y fase para representar múltiples bits por símbolo. Algunos ejemplos son:

- 16-QAM: 4 bits por símbolo.
- 64-QAM: 6 bits por símbolo.
- 256-QAM: 8 bits por símbolo.
- 1024-QAM: 10 bits por símbolo.
- 4096-QAM: 12 bits por símbolo.

![Tabla 2.3. Características de las técnicas de modulación.](../assets/figuras/tabla-2-03.svg)

Los órdenes superiores permiten aumentar la eficiencia espectral, pero requieren mejores condiciones de señal porque los símbolos quedan más próximos entre sí y son más sensibles al ruido y a la distorsión.

QAM se utiliza en numerosas tecnologías de comunicación. Wi-Fi 6 puede emplear hasta 1024-QAM y Wi-Fi 7 puede utilizar hasta 4096-QAM, siempre que los equipos y las condiciones del canal lo permitan. Véase la Tabla 2.3.

La utilización de una modulación de orden superior no es permanente: los sistemas adaptativos seleccionan el esquema que mejor se ajusta a las condiciones de recepción.

#### <a id="ofdm-y-ofdma"></a>OFDM y OFDMA

OFDM (*Orthogonal Frequency-Division Multiplexing*) es una técnica de transmisión multiportadora que divide un canal en numerosas subportadoras ortogonales y distribuye los datos entre ellas. Las subportadoras pueden utilizar esquemas de modulación como QPSK o QAM, adaptados a las condiciones del canal.

Una de sus principales ventajas es su capacidad para manejar la propagación multicamino y el desvanecimiento selectivo. Para ello, los sistemas OFDM utilizan mecanismos como los intervalos de guarda y el prefijo cíclico.

OFDM no elimina todas las interferencias ni todos los efectos del canal. Su desempeño depende de la sincronización, la planificación de frecuencias y los mecanismos de corrección de errores.

OFDMA (*Orthogonal Frequency-Division Multiple Access*) amplía este principio al permitir asignar grupos de subportadoras o unidades de recursos a distintos usuarios.

Estas técnicas se utilizan en tecnologías como Wi-Fi moderno, LTE (OFDMA en el enlace descendente; el ascendente emplea SC-FDMA) y 5G.

#### <a id="multiplexación"></a>Multiplexación

Además de definir cómo se representan los datos sobre una señal, los sistemas de comunicación deben permitir que varias transmisiones compartan un mismo medio físico.

La multiplexación combina varios flujos de información sobre un canal de transmisión con el objetivo de aprovechar mejor los recursos disponibles.

Las principales técnicas son las siguientes.

![Figura 2.4](../assets/figuras/figura-2-04.svg)

##### <a id="tdm"></a>TDM

La multiplexación por división de tiempo (TDM, *Time-Division Multiplexing*) divide el acceso al medio en intervalos temporales. Cada comunicación utiliza el canal durante el período que tiene asignado.

Se utiliza en sistemas telefónicos digitales y diversas redes de transporte.

##### <a id="fdm"></a>FDM

La multiplexación por división de frecuencia (FDM, *Frequency-Division Multiplexing*) divide el espectro disponible en bandas de frecuencia independientes.

Cada señal ocupa una banda distinta, lo que permite que varias transmisiones coexistan sobre un mismo medio físico. Se ha utilizado en radio, televisión y sistemas de cable coaxial. Véase la Figura 2.4.

##### <a id="cdma"></a>CDMA

CDMA (*Code-Division Multiple Access*) es una técnica de acceso múltiple utilizada en sistemas celulares 3G, como W-CDMA (UMTS) y CDMA2000.

Permite que varios usuarios compartan el mismo rango de frecuencias y se distingan mediante códigos o secuencias de expansión.

La ortogonalidad depende de la familia de códigos y de las condiciones de sincronización. No todos los códigos utilizados son necesariamente ortogonales.

##### <a id="wdm"></a>WDM

La multiplexación por división de longitud de onda (WDM, *Wavelength-Division Multiplexing*) se utiliza en fibra óptica para transportar varias señales simultáneamente mediante diferentes longitudes de onda de luz dentro de una misma fibra.

La codificación, la modulación y la multiplexación son mecanismos complementarios que permiten representar la información, adaptarla al canal y compartir los recursos de transmisión.

Las técnicas de multiplexación comparten un mismo recurso de transmisión mediante mecanismos diferentes: **tiempo** (TDM), **frecuencia** (FDM), **códigos** (CDMA) o **longitudes de onda** (WDM). La elección depende de la arquitectura del sistema y del medio utilizado.

### <a id="ruido-y-degradación-de-la-señal"></a>2.4 RUIDO Y DEGRADACIÓN DE LA SEÑAL

Durante la transmisión, la señal original puede verse afectada por perturbaciones que modifican sus características y dificultan su correcta interpretación en el receptor.

Estas perturbaciones se agrupan bajo los conceptos de ruido e interferencia, mientras que otros efectos, como la atenuación y la dispersión, alteran la potencia o la forma de la señal.

Su impacto puede evaluarse mediante la relación señal a ruido (SNR, *Signal-to-Noise Ratio*), expresada habitualmente en decibelios (dB).

La SNR compara la potencia de la señal con la potencia del ruido:

![Fórmula](../assets/figuras/10003E780000109700000430A4C11D77.svg)

Donde:

- ![Fórmula](../assets/figuras/100026690000021F000001D97A715A24.svg): potencia de la señal.
- ![Fórmula](../assets/figuras/100025BE0000021F000001D929191F11.svg): potencia del ruido.

Una SNR más alta suele facilitar la detección de los símbolos transmitidos. Sin embargo, el resultado también depende de la modulación, la codificación, el ancho de banda y las características del receptor.

La tasa de error de bit (BER, *Bit Error Rate*) representa la proporción de bits recibidos incorrectamente respecto del total de bits evaluados.

Una SNR insuficiente puede incrementar la BER, pero no existe un umbral universal aplicable a todos los sistemas. Véase la Tabla 2.4. Una SNR insuficiente puede producir una tasa de error incompatible con el funcionamiento normal de una aplicación.

![Tabla 2.4. Relación entre la calidad del canal y la modulación.](../assets/figuras/tabla-2-04.svg)

El resultado depende de la modulación, la codificación y los mecanismos de corrección de errores. Los principales efectos que degradan una señal durante la transmisión se representan en la Figura 2.5.

##### <a id="ruido-impulsivo"></a>Ruido impulsivo

Se manifiesta como picos de energía de corta duración provocados por descargas eléctricas, el encendido de motores u otras fuentes de interferencia electromagnética. Puede ocasionar errores aislados o ráfagas de errores en la transmisión de bits.

##### <a id="distorsión"></a>Distorsión

Consiste en la alteración de la forma original de la señal. Puede producirse por las características del medio de transmisión, la respuesta desigual ante distintas frecuencias, las no linealidades de los equipos o la propagación multicamino en enlaces inalámbricos.

La distorsión puede dificultar la identificación de los símbolos recibidos.

##### <a id="interferencia-y-diafonía"></a>Interferencia y diafonía

La interferencia se produce cuando señales no deseadas afectan la comunicación.

En medios guiados, una forma específica de interferencia es la diafonía (*crosstalk*), que ocurre cuando una señal de un circuito o conductor se acopla a otro circuito cercano.

En los medios inalámbricos, la interferencia puede proceder de otros transmisores que comparten o utilizan frecuencias próximas.

##### <a id="ruido-térmico"></a>Ruido térmico

El ruido térmico se origina por la agitación térmica de los portadores de carga presentes en los conductores y componentes electrónicos.

En los modelos habituales se aproxima como ruido blanco dentro de una banda determinada, es decir, con una densidad espectral de potencia aproximadamente uniforme en ese intervalo.

Está presente en los sistemas electrónicos y constituye una limitación física de la recepción.

##### <a id="atenuación"></a>Atenuación

La atenuación consiste en la pérdida gradual de potencia de la señal a medida que se propaga por el medio de transmisión. Depende de la distancia, la frecuencia, el material y las condiciones de instalación.

Según la tecnología empleada, puede compensarse mediante amplificadores, repetidores o regeneradores. En los sistemas digitales, los regeneradores pueden reconstruir la señal cuando la información recibida todavía puede recuperarse correctamente.

##### <a id="dispersión"></a>Dispersión

La dispersión consiste en el ensanchamiento de los pulsos durante la propagación porque sus componentes llegan con retardos distintos.

Limita la tasa de símbolos y la distancia alcanzable.

Puede presentarse, por ejemplo, en la fibra óptica mediante dispersión modal y cromática, y en enlaces inalámbricos por la propagación multicamino.

> **Distorsión y dispersión. **La distorsión es la alteración de la forma de la señal, causada por una respuesta desigual del medio a distintas frecuencias o por comportamientos no lineales. La propagación por múltiples trayectorias (multicamino) puede contribuir a esta alteración en medios inalámbricos. La dispersión, tratada en este mismo apartado, es un fenómeno específico en el que los componentes de la señal se propagan a velocidades diferentes y el pulso se ensancha.

##### <a id="precisiones-sobre-degradación-y-regeneración"></a>Precisiones sobre degradación y regeneración

**Ejemplo de BER.** Si en una transmisión de 1 000 000 de bits se detectan 100 bits erróneos, la tasa de error de bit es:

*BER = 100 / 1 000 000 = 10⁻⁴*

Este valor es una medición observada bajo condiciones específicas de canal, equipo y momento; no constituye una característica fija del medio.

La **relación señal-ruido (SNR)** compara la potencia de la señal útil con la potencia del ruido. En escala lineal se expresa como una razón de potencias; en decibelios se calcula como SNR(dB) = 10 log₁₀(Pseñal/Pruido). Una SNR mayor suele facilitar la detección correcta de los símbolos, aunque el resultado depende de la modulación, la codificación, el ancho de banda y las características del receptor. La **tasa de error de bit (BER)** expresa la proporción de bits recibidos incorrectamente respecto del total evaluado. No existe una correspondencia única entre SNR y BER para todos los sistemas: cada modulación y esquema de codificación presenta una curva de desempeño distinta.

Por ejemplo, una modulación de orden elevado puede transportar más bits por símbolo, pero suele requerir una SNR mayor para mantener una BER determinada. Si la calidad del canal disminuye, el sistema puede necesitar una modulación más robusta, una tasa de codificación diferente o retransmisiones, lo que reduce la tasa útil.

![Figura 2.5](../assets/figuras/figura-2-05.svg)

> **Amplificador y regenerador.** Un amplificador aumenta la amplitud de la señal, pero también amplifica el ruido que esta haya acumulado. Un regenerador digital, en cambio, busca recuperar y reconstruir la representación de los datos para retransmitirla limpia, siempre que las condiciones de la señal recibida lo permitan.

### <a id="ancho-de-banda-y-capacidad-de-transmisión"></a>2.5 ANCHO DE BANDA Y CAPACIDAD DE TRANSMISIÓN

El ancho de banda es uno de los conceptos centrales en redes de computadoras y, al mismo tiempo, uno de los más propensos a interpretaciones erróneas.

Dependiendo del contexto, puede referirse a una característica física del medio de transmisión o utilizarse de manera informal para describir la capacidad de transferir información.

Para evitar ambigüedades, es necesario distinguir entre ancho de banda analógico, capacidad de canal y rendimiento real.

#### <a id="ancho-de-banda-analógico-hz"></a>Ancho de banda analógico (Hz)

El ancho de banda de un canal representa el intervalo de frecuencias que puede transportar bajo determinadas condiciones.

Se calcula como la diferencia entre la frecuencia máxima y la frecuencia mínima:

![Fórmula](../assets/figuras/100030F0000009FA000001D9CE76A240.svg)

Donde:

- ![Fórmula](../assets/figuras/100024B90000016F00000192C65D2F4E.svg): ancho de banda, expresado en hertz (Hz).
- ![Fórmula](../assets/figuras/100029AE0000035D000001D981D6A69E.svg): frecuencia máxima.
- ![Fórmula](../assets/figuras/1000292200000316000001D906C2CCDC.svg): frecuencia mínima.

Por ejemplo, un canal capaz de transportar señales entre 100 MHz y 120 MHz posee un ancho de banda de 20 MHz.

Un mayor ancho de banda puede permitir transportar más información, pero la capacidad alcanzable también depende de la relación señal a ruido, la modulación, la codificación y las limitaciones de implementación.

##### <a id="capacidad-de-canal-bs"></a>Capacidad de canal (b/s)

La capacidad de canal representa la tasa máxima teórica de información que puede transmitirse a través de un medio bajo determinadas condiciones.

Se expresa en bits por segundo (b/s) y depende, entre otros factores, del ancho de banda disponible y de la calidad de la señal. No debe confundirse con la velocidad nominal de una interfaz ni con el rendimiento útil que observa una aplicación.

> **Precisión terminológica.** El ancho de banda físico de un canal se expresa en hertz (Hz), mientras que la capacidad o velocidad de transferencia se expresa en bits por segundo (bit/s). El uso informal de «ancho de banda» como sinónimo de velocidad no vuelve equivalentes ambas magnitudes.

#### <a id="teorema-de-shannon-hartley"></a>Teorema de Shannon-Hartley

El teorema de Shannon-Hartley establece un límite teórico para la capacidad de un canal con ancho de banda y relación señal a ruido determinados. Su expresión es:

![Fórmula](../assets/figuras/100037A700000DF900000243661381D9.svg)

Donde:

- ![Fórmula](../assets/figuras/100024890000016F00000192969D59F0.svg): capacidad teórica del canal, en bit/s.
- ![Fórmula](../assets/figuras/100024B90000016F000001925ACDEE58.svg): ancho de banda, en Hz.
- ![Fórmula](../assets/figuras/100027CB000003A30000019216DCEC51.svg): relación señal a ruido en escala lineal.

![Figura 2.6](../assets/figuras/figura-2-06.svg)

Si la SNR está expresada en decibelios, debe convertirse a escala lineal:

![Fórmula](../assets/figuras/10003A5500000ECD0000021FF6A5645A.svg)

Por ejemplo, un canal de 20 MHz con una SNR de 30 dB tiene una SNR lineal de 1000:

![Fórmula](../assets/figuras/10003941000017580000024301C9CBE2.svg)

![Fórmula](../assets/figuras/1000338300000B5B00000192C1EF4203.svg)

El resultado representa una capacidad teórica bajo las condiciones del modelo. No constituye una velocidad garantizada para una red real. Como la capacidad crece de forma logarítmica con la SNR, aumentar únicamente la potencia de transmisión produce rendimientos decrecientes. Para incrementar la capacidad también puede ser necesario ampliar el ancho de banda o reducir el ruido.

##### <a id="capacidad-teórica-y-rendimiento-real"></a>Capacidad teórica y rendimiento real

El rendimiento observado en una red real suele ser inferior a la capacidad teórica. Entre los factores que reducen la velocidad efectiva se encuentran:

- La sobrecarga de los encabezados y otros campos de los protocolos.
- Las retransmisiones provocadas por errores.
- La congestión de la red.
- Las interferencias y la degradación del medio.
- Las limitaciones del hardware y del software.
- Los mecanismos de control y administración de la comunicación.

Por ello, dos enlaces con la misma capacidad nominal pueden ofrecer rendimientos reales diferentes.

**Ejercicio propuesto. **Un canal tiene un ancho de banda de 10 MHz y una relación señal-ruido (SNR) de 20 dB.

Convertir la SNR: SNR = 10^(20/10) = 100.

Aplicar Shannon-Hartley: C = B · log₂(1 + SNR) = 10 × 10⁶ · log₂(101) ≈ 66.6 Mb/s.

Interpretar: es un límite teórico para el canal; el rendimiento observado suele ser menor por codificación práctica, sobrecarga de protocolos, interferencia y otras condiciones.

#### <a id="criterio-de-nyquist-para-la-señalización-digital"></a>Criterio de Nyquist para la señalización digital

El criterio de Nyquist para un canal ideal limitado en banda y sin ruido establece que la tasa máxima de símbolos sin interferencia entre símbolos, bajo las condiciones del modelo, es 2B baudios, donde B es el ancho de banda en hertz. Si se utilizan L niveles de señal distinguibles, el límite ideal de tasa binaria puede expresarse como Rb ≤ 2B · log₂(L). Esta relación supone una señalización ideal y no incorpora ruido, redundancia de codificación, restricciones de implementación ni sobrecargas. No debe confundirse con una velocidad garantizada de una tecnología real.

#### <a id="teorema-de-muestreo-de-nyquist-shannon"></a>Teorema de muestreo de Nyquist-Shannon

El teorema de muestreo trata un problema distinto: la conversión de una señal analógica limitada en banda a una secuencia de muestras. Para reconstruir idealmente una señal cuya frecuencia máxima es fmax, la frecuencia de muestreo debe ser superior a 2fmax; en la práctica se utilizan filtros antialiasing y márgenes de implementación.

En telefonía digital PCM tradicional, el canal de voz se limita aproximadamente a la banda de 300 a 3400 Hz y se muestrea a 8000 muestras por segundo. Con 8 bits por muestra se obtiene una tasa de 64 kbit/s: 8000 muestras/s × 8 bit/muestra = 64 000 bit/s. Los 8 kHz de muestreo no significan que la banda de voz llegue a 4 kHz; corresponden a una frecuencia de muestreo elegida para representar la banda telefónica filtrada.

**Distinción esencial:** el criterio de Nyquist para señalización relaciona ancho de banda y tasa de símbolos; el teorema de muestreo relaciona el contenido frecuencial de una señal analógica y la frecuencia con la que se toman sus muestras. Shannon-Hartley, por su parte, establece un límite de capacidad para un canal con ruido y SNR determinados.

#### <a id="rendimiento"></a>Rendimiento

El *throughput* es la tasa de datos transferidos efectivamente durante un intervalo de tiempo. Su valor depende del punto de medición y de qué información se contabilice. El *goodput* es la tasa de datos útiles entregados a la aplicación, excluyendo la sobrecarga de los protocolos y, normalmente, las retransmisiones. Ambos valores suelen ser inferiores a la tasa nominal del enlace.

Por ejemplo, una interfaz Gigabit Ethernet tiene una velocidad nominal de 1 Gb/s, pero el rendimiento efectivo que observa una aplicación suele ser inferior debido a los encabezados, los mecanismos de control y otras condiciones de la red.

#### <a id="latencia"></a>Latencia

La latencia es el tiempo que tarda un paquete en viajar desde el origen hasta el destino. Cuando se mide en un solo sentido se denomina latencia unidireccional.

El tiempo de ida y vuelta se conoce como RTT (*Round-Trip Time*). Se expresa habitualmente en milisegundos (ms) y permite evaluar la capacidad de respuesta de una red.

La latencia total puede incluir los siguientes componentes:

##### <a id="retardo-de-cola"></a>Retardo de cola

Es el tiempo durante el cual un paquete permanece esperando en los búferes de un dispositivo debido a la congestión o a la saturación de recursos.

##### <a id="retardo-de-procesamiento"></a>Retardo de procesamiento

Es el tiempo empleado por dispositivos como *switches*, *routers* o sistemas finales para analizar y reenviar la información.

##### <a id="retardo-de-propagación"></a>Retardo de propagación

Es el tiempo necesario para que la señal recorra físicamente el medio de transmisión. Depende de la distancia y de la velocidad de propagación de la señal en el medio.

##### <a id="retardo-de-transmisión"></a>Retardo de transmisión

Es el tiempo requerido para colocar todos los bits de una trama o paquete sobre el medio de transmisión. Depende del tamaño de los datos y de la tasa de transmisión del enlace. Véase la Tabla 2.5.

![Tabla 2.5. Comparación cualitativa de la latencia según el medio de comunicación.](../assets/figuras/tabla-2-05.svg)

> **Aplicaciones interactivas. **En una videollamada, la latencia afecta la rapidez de respuesta entre los participantes, mientras que la variación de la latencia (jitter) afecta la continuidad del audio y el video. Ninguna métrica por sí sola determina la calidad percibida: deben interpretarse en conjunto con la pérdida de paquetes y el ancho de banda disponible.

#### <a id="jitter"></a>Jitter

El *jitter* representa la variación de la latencia entre paquetes consecutivos.

Aunque una red presente una latencia promedio aceptable, las fluctuaciones marcadas en los tiempos de entrega pueden afectar negativamente a determinadas aplicaciones.

Este fenómeno afecta especialmente a los servicios en tiempo real, como:

- Voz sobre IP (VoIP).
- Videoconferencias.
- Transmisión multimedia en directo.
- Sistemas de control remoto.

Por ejemplo, si algunos paquetes llegan con retrasos considerablemente mayores que otros, la reproducción de audio o video puede presentar interrupciones, cortes o pérdida de sincronización.

La capacidad real de un enlace depende de numerosos factores físicos y operativos, entre los que destacan el tipo de medio, el nivel de ruido e interferencias, la distancia recorrida por la señal y la calidad de los equipos de transmisión y recepción.

El rendimiento efectivo no equivale a la velocidad nominal anunciada por la tecnología. Los límites teóricos de capacidad y su relación con el rendimiento y la latencia se ilustran en la Figura 2.6.

### <a id="medios-de-transmisión-guiados"></a>2.6 MEDIOS DE TRANSMISIÓN GUIADOS

Los medios de transmisión guiados, también denominados medios confinados, utilizan un conductor físico para transportar la señal desde el origen hasta el destino.

La señal se propaga a través de un medio material, lo que permite controlar mejor sus condiciones de transmisión y reducir su exposición a determinadas interferencias externas.

![Figura 2.7](../assets/figuras/figura-2-07.svg)

Los principales medios guiados son:

- Cable de par trenzado.
- Cable coaxial.
- Fibra óptica.

La Figura 2.7 compara la construcción interna de estos medios. La disposición de los conductores y del blindaje, así como el uso de luz en lugar de corriente eléctrica, explica sus diferencias de capacidad, alcance y sensibilidad a las interferencias.

#### <a id="fibra-óptica"></a>Fibra óptica

La fibra óptica transmite datos mediante pulsos de luz que se propagan a través de un núcleo de vidrio o plástico. La luz se mantiene confinada en el núcleo mediante reflexión interna total, gracias a un revestimiento que posee un índice de refracción menor. Véase la Tabla 2.7.

Existen dos tipos principales:

##### <a id="fibra-monomodo"></a>Fibra monomodo

Permite la propagación de un único modo de luz y se utiliza en enlaces de larga distancia.

Puede alcanzar varias decenas de kilómetros, según el tipo de fibra, los transceptores, la longitud de onda y la potencia óptica disponible. Se emplea en redes de operadores, interconexión de edificios y redes metropolitanas.

![Tabla 2.8. Comparación entre fibra monomodo y multimodo.](../assets/figuras/tabla-2-08.svg)

Entre las principales ventajas de la fibra óptica se encuentran:

- Gran capacidad de transmisión.
- Baja atenuación.
- Inmunidad a interferencias electromagnéticas.
- Posibilidad de cubrir distancias superiores a las habituales en cobre.

La distancia máxima sin regeneración depende del tipo de fibra, la velocidad, la longitud de onda, la potencia óptica y los transceptores. En enlaces extensos pueden requerirse amplificadores o regeneradores.

##### <a id="fibra-multimodo"></a>Fibra multimodo

Permite la propagación de varios modos de luz a través del núcleo. Se utiliza principalmente en redes de campus y centros de datos, donde las distancias suelen ser cortas o medias.

El alcance depende de la categoría de fibra, la longitud de onda, la velocidad y el transceptor utilizado.

Como referencia, 10GBASE-SR alcanza hasta 300 m sobre fibra OM3 y 400 m sobre OM4.

![Tabla 2.7. Comparación de medios de transmisión guiados.](../assets/figuras/tabla-2-07.svg)

Las distancias de tecnologías anteriores, como 100BASE-FX, corresponden a especificaciones diferentes y no deben extrapolarse directamente a velocidades actuales. Véase la Tabla 2.8.

#### <a id="cable-coaxial"></a>Cable coaxial

El cable coaxial está compuesto por un conductor central de cobre rodeado por una capa aislante, una malla conductora y una cubierta exterior.

La malla actúa como blindaje y ayuda a reducir la influencia de interferencias externas. Este medio se utilizó en redes Ethernet antiguas, como 10BASE2 y 10BASE5.

Aunque actualmente su uso en redes LAN es limitado, continúa empleándose en redes de televisión por cable y enlaces de telecomunicaciones.

#### <a id="cable-de-par-trenzado"></a>Cable de par trenzado

El cable de par trenzado está formado por dos conductores de cobre aislados y entrelazados entre sí para reducir la interferencia electromagnética y la diafonía. Es uno de los medios más utilizados en redes de área local (LAN) debido a su bajo costo, facilidad de instalación y amplia disponibilidad.

Entre sus principales limitaciones se encuentran el alcance máximo establecido por la categoría y la susceptibilidad a interferencias cuando la instalación o el entorno no cumplen las condiciones requeridas.

Existen diferentes tipos de cableado de par trenzado:

##### <a id="utp-unshielded-twisted-pair"></a>UTP (Unshielded Twisted Pair)

Es un cable de pares trenzados sin blindaje adicional. Se utiliza habitualmente en oficinas, hogares y redes de área local.

Entre las categorías más conocidas se encuentran:

- **Cat5e:** admite 1 Gb/s hasta 100 m en condiciones de canal compatibles.
- **Cat6:** admite 1 Gb/s hasta 100 m y puede admitir 10GBASE-T en tramos de hasta 55 m, según las condiciones del canal.
- **Cat6A:** admite 10GBASE-T hasta 100 m.
- **Cat7 y Cat7A:** pertenecen al marco ISO/IEC 11801 y utilizan cableado apantallado. No son categorías reconocidas por ANSI/TIA-568.
- **Cat8:** está diseñado para canales de hasta 30 m y admite 25GBASE-T o 40GBASE-T, según la clase, el cableado y los equipos.

![Tabla 2.6. Categorías de cableado UTP.](../assets/figuras/tabla-2-06.svg)

> **Sobre el apantallamiento.** El apantallamiento no garantiza por sí solo la eliminación de interferencias; su efectividad depende del cable, la instalación, las terminaciones, la puesta a tierra y las condiciones eléctricas del entorno.

##### <a id="cableado-apantallado"></a>Cableado apantallado

Incorpora una o más capas conductoras para reducir el acoplamiento de interferencias electromagnéticas. La designación debe especificar si el blindaje rodea el conjunto de pares, cada par individual o ambos.

El término STP se utiliza de manera variable y puede resultar ambiguo si no se acompaña de una clasificación precisa. Algunas configuraciones son:

- **F/UTP:** incorpora una lámina conductora que rodea el conjunto de pares, mientras que los pares individuales no tienen blindaje propio.
- **S/FTP:** combina una lámina de blindaje alrededor de cada par con una pantalla trenzada exterior.

La eficacia del apantallamiento depende también de la continuidad, la terminación y la puesta a tierra del sistema. Véase la Tabla 2.6.

#### <a id="parámetros-de-selección-e-instalación-de-medios-guiados"></a>Parámetros de selección e instalación de medios guiados

La comparación de medios no debe limitarse a su velocidad nominal. Para seleccionar e instalar un enlace se verifican, como mínimo, la categoría o tipo de medio, la longitud del canal, la atenuación, la pérdida de retorno, la diafonía, la inmunidad a interferencias, los conectores y la compatibilidad de los transceptores. En fibra también deben comprobarse el tipo de fibra (monomodo o multimodo), la longitud de onda, el presupuesto óptico y la compatibilidad entre los módulos de ambos extremos. En cobre deben respetarse la longitud máxima del canal y las prácticas de terminación y puesta a tierra aplicables. Los valores concretos dependen del estándar Ethernet, la categoría del cable, el tipo de fibra y el transceptor utilizado; no deben extrapolarse límites de una tecnología a otra.

### <a id="medios-de-transmisión-no-guiados"></a>2.7 MEDIOS DE TRANSMISIÓN NO GUIADOS

Los medios de transmisión no guiados, también denominados medios inalámbricos, transmiten señales electromagnéticas a través del espacio sin necesidad de un conductor físico.

Ofrecen movilidad y flexibilidad, aunque su rendimiento puede variar según las interferencias, los obstáculos, la distancia y las condiciones del entorno. Entre sus características generales se encuentran:

- Proporcionan movilidad y flexibilidad, permitiendo la conexión desde diferentes ubicaciones dentro del área de cobertura.
- Presentan susceptibilidad a interferencias, ya que la señal puede degradarse por emisiones externas, reflexiones o absorción atmosférica.
- Su utilización está sujeta a la regulación del espectro radioeléctrico y de la potencia de transmisión.
- El alcance y la calidad de la comunicación dependen de la frecuencia, la potencia, las antenas y las condiciones de propagación.

Los principales medios y tecnologías no guiados son los siguientes.

#### <a id="tecnologías-inalámbricas-para-iot"></a>Tecnologías inalámbricas para IoT

Además de las tecnologías inalámbricas de uso general, existen soluciones diseñadas para aplicaciones del Internet de las cosas (IoT).

##### <a id="lorawan"></a>LoRaWAN

LoRaWAN utiliza bandas de frecuencia sub-GHz que varían según la región. Entre las más conocidas se encuentran 868 MHz en Europa y 915 MHz en América. Ofrece un consumo energético reducido y puede alcanzar distancias de varios kilómetros.

En condiciones favorables y con línea de vista, el alcance puede llegar aproximadamente a 15 km. Se utiliza en sensores, medición remota y dispositivos que transmiten pequeñas cantidades de información.

##### <a id="zigbee"></a>Zigbee

Zigbee opera principalmente en la banda de 2.4 GHz y está diseñado para redes inalámbricas de bajo consumo.

Su alcance aproximado puede situarse entre 10 y 100 metros, dependiendo del entorno, la potencia y la configuración de la red. Se utiliza en automatización, sensores y dispositivos domésticos inteligentes.

##### <a id="nb-iot"></a>NB-IoT

NB-IoT (*Narrowband Internet of Things*) es una tecnología de comunicación celular diseñada para dispositivos del Internet de las cosas.

Utiliza bandas celulares licenciadas y permite conectar dispositivos que requieren bajo consumo energético y transmisión de cantidades reducidas de datos.

#### <a id="infrarrojo"></a>Infrarrojo

El infrarrojo comprende frecuencias aproximadas entre 300 GHz y 400 THz. Se emplea en comunicaciones ópticas de corto alcance. Algunas aplicaciones requieren línea de vista directa y no permiten atravesar obstáculos opacos, como las paredes.

#### <a id="radiofrecuencia"></a>Radiofrecuencia

La radiofrecuencia comprende, de forma general, el intervalo de 3 kHz a 300 GHz. Dentro de este rango existen bandas ISM (*Industrial, Scientific and Medical*) destinadas a aplicaciones industriales, científicas y médicas.

Algunas de estas bandas pueden utilizarse sin licencia individual, pero están sujetas a restricciones de potencia y emisión. En redes de computadoras se emplean, entre otras, las siguientes bandas:

- **2.4 GHz:** Wi-Fi, Bluetooth y Zigbee.
- **5 GHz:** Wi-Fi y aplicaciones de radar.
- **6 GHz:** Wi-Fi 6E y Wi-Fi 7, en regiones donde se encuentra habilitada.
- **28 GHz y 39 GHz:** aplicaciones de redes 5G de ondas milimétricas.

La disponibilidad y las condiciones de uso dependen de la regulación de cada país.

![Tabla 2.9. Comparación de tecnologías inalámbricas para IoT.](../assets/figuras/tabla-2-09.svg)

#### <a id="microondas"></a>Microondas

Las microondas son un subconjunto de la radiofrecuencia, normalmente comprendido entre 1 GHz y 300 GHz. Los enlaces de microondas suelen requerir línea de vista entre el transmisor y el receptor, aunque las condiciones concretas dependen de la frecuencia, las antenas y el diseño del enlace.

Pueden establecer comunicaciones a varias decenas de kilómetros y se utilizan, entre otras aplicaciones, en enlaces de retorno (*backhaul*) de operadores de telecomunicaciones. Véase la Tabla 2.9.

### <a id="espectro-electromagnético"></a>2.8 ESPECTRO ELECTROMAGNÉTICO

El espectro electromagnético comprende el conjunto de frecuencias de la radiación electromagnética. Solo una parte de este espectro se utiliza habitualmente en las comunicaciones inalámbricas.

Dentro de ese conjunto, las frecuencias de radio y microondas tienen especial importancia para las redes de computadoras. El espectro es un recurso limitado y compartido, por lo que su utilización está regulada.

Existen bandas con licencia, como las utilizadas por numerosos sistemas de telefonía celular, y bandas de uso libre o compartido, entre ellas determinadas bandas ISM (*Industrial, Scientific and Medical*).

Las bandas de uso libre no están exentas de regulación: también están sujetas a límites de potencia, emisiones y condiciones técnicas. Las bandas infrarroja y visible se emplean en determinados sistemas de comunicación óptica.

![Figura 2.8](../assets/figuras/figura-2-08.svg)

Otras regiones del espectro, como la ultravioleta, tienen aplicaciones específicas.

En redes de computadoras, las frecuencias más utilizadas pertenecen a las bandas de radiofrecuencia y microondas. Véase la Tabla 2.10.

##### <a id="frecuencias-bajas-3-khz30-mhz-vlf-lf-mf-y-hf"></a>Frecuencias bajas (3 kHz–30 MHz; VLF, LF, MF y HF)

Estas frecuencias ofrecen un mayor alcance en determinadas condiciones de propagación y pueden proporcionar una mejor capacidad para sortear algunos obstáculos. Sin embargo, suelen disponer de un ancho de banda limitado para las aplicaciones de comunicación de datos de alta velocidad.

Se utilizan, entre otras aplicaciones, en radiodifusión AM y comunicaciones marítimas.

##### <a id="frecuencias-medias-30-mhz3-ghz-vhf-y-uhf"></a>Frecuencias medias (30 MHz–3 GHz; VHF y UHF)

Proporcionan un equilibrio entre alcance y capacidad de transmisión. En este intervalo se encuentran bandas utilizadas por tecnologías como Wi-Fi, Bluetooth y Zigbee, incluida la banda de 2.4 GHz.

##### <a id="frecuencias-altas-3-ghz30-ghz-shf"></a>Frecuencias altas (3 GHz–30 GHz; SHF)

Permiten utilizar mayores anchos de banda, aunque generalmente presentan una mayor sensibilidad a los obstáculos y a las condiciones de propagación.

Se emplean en tecnologías como Wi-Fi de 5 GHz, enlaces satelitales y sistemas de radar.

##### <a id="ondas-milimétricas-30-ghz300-ghz-ehf"></a>Ondas milimétricas (30 GHz–300 GHz; EHF)

Ofrecen la posibilidad de utilizar anchos de banda muy elevados, pero suelen presentar un alcance reducido y una capacidad de penetración limitada frente a obstáculos.

Se utilizan en tecnologías como 5G mmWave y WiGig, que opera alrededor de 60 GHz.

![Tabla 2.10. Denominaciones de las bandas de radiofrecuencia.](../assets/figuras/tabla-2-10.svg)

En el contexto de 5G, el término *mmWave* también se aplica por extensión a bandas desde aproximadamente 24 GHz, como las de 28 y 39 GHz. La distribución del espectro electromagnético y sus principales rangos de frecuencia se representa en la Figura 2.8.

En esta sección se presenta la clasificación general del espectro; el análisis específico de las bandas de 2.4, 5 y 6 GHz utilizadas por Wi-Fi se desarrolla en la sección 2.9.

### <a id="frecuencias-de-operación"></a>2.9 FRECUENCIAS DE OPERACIÓN

Las redes inalámbricas de área local (WLAN), basadas en los estándares IEEE 802.11 (Wi-Fi), operan principalmente en las bandas de 2.4 GHz y 5 GHz. En los países que la habilitan, también utilizan la banda de 6 GHz.

Cada banda presenta ventajas, limitaciones y condiciones de uso diferentes. La selección depende de factores como el alcance requerido, la velocidad, la congestión, los obstáculos y la compatibilidad de los dispositivos. Las características de las bandas Wi-Fi de 2.4, 5 y 6 GHz se comparan en la Figura 2.9 y en la Tabla 2.11.

![Figura 2.9](../assets/figuras/figura-2-09.svg)

#### <a id="banda-de-2.4-ghz"></a>Banda de 2.4 GHz

- **Rango de frecuencias:** de 2.400 a 2.4835 GHz, sujeto a regulación de cada país.
- **Ventajas:** proporciona generalmente mayor alcance y mejor penetración a través de paredes y otros obstáculos que las bandas de frecuencias superiores.
- **Desventajas:** puede presentar un nivel elevado de congestión debido a la coexistencia de numerosas redes Wi-Fi y tecnologías como Bluetooth y otros dispositivos inalámbricos.

#### <a id="banda-de-5-ghz"></a>Banda de 5 GHz

- **Rango de frecuencias:** de 5.150 a 5.850 GHz, distribuido en distintas subbandas según la regulación regional.
- **Ventajas:** puede ofrecer más canales y anchos de canal de 20, 40, 80 y 160 MHz, según la subbanda, el país y los equipos compatibles.
- **Disponibilidad:** las subbandas y los canales disponibles pueden variar según la regulación vigente en cada país. Algunos canales están sujetos a mecanismos de selección dinámica de frecuencia (DFS).

![Tabla 2.11. Comparación orientativa de las bandas Wi-Fi.](../assets/figuras/tabla-2-11.svg)

#### <a id="banda-de-6-ghz"></a>Banda de 6 GHz

- **Rango de frecuencias:** de 5.925 a 7.125 GHz en las regiones que habilitan todo ese intervalo. El rango exacto disponible depende del país.
- **Ventajas:** puede proporcionar espectro adicional, canales más amplios y menor congestión en entornos compatibles.
- **Desventajas:** generalmente ofrece menor alcance y penetración que las bandas de 2.4 y 5 GHz.
- **Compatibilidad:** requiere dispositivos compatibles con Wi-Fi 6E o Wi-Fi 7 y autorización de uso en la región.

Wi-Fi 6E amplía el funcionamiento de Wi-Fi 6 a la banda de 6 GHz. Wi-Fi 7 también puede utilizar esta banda y admite canales de hasta 320 MHz, cuando la regulación y los dispositivos lo permiten.

La selección de una banda no depende exclusivamente de su frecuencia. También deben considerarse la potencia permitida, el ancho de canal, las interferencias, la distancia y las capacidades de los dispositivos.

Los rangos indicados son referencias generales y no deben interpretarse como una autorización de uso universal. La disponibilidad efectiva de cada subbanda debe comprobarse en la regulación aplicable al país correspondiente.

### <a id="cálculo-básico-de-tiempos-de-transmisión"></a>2.10 CÁLCULO BÁSICO DE TIEMPOS DE TRANSMISIÓN

El tiempo de transmisión es el intervalo necesario para colocar una cantidad determinada de bits sobre un enlace a una tasa de transmisión constante. Se calcula dividiendo el tamaño de los datos, expresado en bits, entre la velocidad de transmisión, expresada en bits por segundo.

La fórmula básica es:

![Fórmula](../assets/figuras/100028CB000004300000040D6733EAF3.svg)

Donde:

- ![Fórmula](../assets/figuras/100023F30000014C00000192B68D7396.svg): tiempo de transmisión, en segundos.
- ![Fórmula](../assets/figuras/1000243500000192000001928D9BB78E.svg): tamaño de los datos, en bits.
- ![Fórmula](../assets/figuras/1000248F0000019200000192F5C9E415.svg): tasa de transmisión, en bits por segundo.

También puede expresarse de la siguiente manera:

![Fórmula](../assets/figuras/100056F900002DF20000047764884386.svg)

El cálculo representa el **retardo de transmisión**: el tiempo necesario para colocar todos los bits de la unidad considerada sobre un enlace. No incluye necesariamente encabezados que no se hayan contabilizado, pausas entre tramas, retransmisiones ni otras sobrecargas.

Para estimar el retardo de extremo a extremo también deben considerarse el retardo de propagación, el procesamiento y la espera en cola de cada dispositivo. En una ruta con varios enlaces, los retardos se acumulan; además, el comportamiento depende de si se analiza un único paquete o una transferencia continua de paquetes. Por tanto, el tiempo de transmisión de un archivo calculado como tamaño/tasa no equivale por sí solo al tiempo total que percibe una aplicación.

![Figura 2.10](../assets/figuras/figura-2-10.svg)

Tampoco equivale a la latencia total, que puede incluir retardos de transmisión, propagación, procesamiento y espera en cola. En la Figura 2.10 se representa este principio.

Si el tamaño de los datos está expresado en bytes, debe convertirse primero a bits:

![Fórmula](../assets/figuras/10002AF600000688000001929FFA60A1.svg)

Por ejemplo, transferir un archivo de 100 MB a una velocidad de 100 Mb/s requiere:

1.  Convertir el tamaño del archivo a megabits:

![Fórmula](../assets/figuras/10002F5600000D6C0000019205C7447B.svg)

![Fórmula](../assets/figuras/1000328A00000A410000040D3EDF0054.svg)

1.  Dividir el tamaño entre la velocidad de transmisión:

![Fórmula](../assets/figuras/1000295F000004BE00000192A7206858.svg)

Por tanto, el tiempo ideal de transmisión es de 8 segundos, sin considerar sobrecargas ni otras condiciones del enlace.

#### <a id="conversión-de-unidades"></a>Conversión de unidades

Para realizar cálculos de transmisión es necesario distinguir entre los prefijos decimales y los prefijos binarios.

Los prefijos decimales del Sistema Internacional (SI) se utilizan habitualmente para expresar las velocidades de transmisión y las capacidades anunciadas por los fabricantes. Los prefijos binarios establecidos en IEC 80000-13 se emplean para cantidades basadas en potencias de 2, como ocurre con determinadas capacidades de memoria.

La norma distingue las siguientes equivalencias: Véase la Tabla 2.12.

Conviene verificar el sistema de unidades antes de realizar cualquier cálculo o comparar capacidades expresadas con unidades diferentes.

El cálculo del tiempo de transmisión permite estimar el rendimiento de un enlace, dimensionar redes de comunicación y evaluar el efecto de la velocidad disponible sobre la transferencia de información.

![Tabla 2.12. Prefijos decimales y binarios.](../assets/figuras/tabla-2-12.svg)

Sin embargo, debe considerarse como una estimación ideal. El tiempo real puede aumentar debido a la latencia, la congestión, los encabezados, las retransmisiones y otras condiciones del sistema.

Por ello, estos cálculos son útiles para comprender los límites de una conexión y realizar estimaciones, pero no deben interpretarse como predicciones exactas del tiempo que tardará una aplicación en completar una transferencia.

**Ejercicio de transmisión:** Se desea transferir un archivo de **750 MB** por un enlace de **250 Mb/s**.

**Convertir a bits:** 750 MB × 8 = 6 000 Mb.

**Tiempo ideal:** 6 000 Mb ÷ 250 Mb/s = **24 s**.

**Interpretar:** el tiempo real será mayor. Influyen la sobrecarga de cabeceras, las retransmisiones, la latencia, el control de congestión, la carga del enlace y las limitaciones de los equipos de origen y destino.
