# <a id="tema-1"></a>TEMA 1

## <a id="fundamentos-de-redes-y-comunicación"></a>FUNDAMENTOS DE REDES Y COMUNICACIÓN

Las redes de computadoras constituyen la infraestructura que permite interconectar dispositivos y transportar información entre sistemas. Su funcionamiento depende de la interacción coordinada entre dispositivos, medios de transmisión y protocolos que establecen las reglas necesarias para intercambiar información de manera interoperable.

Una red puede conectar unos pocos dispositivos en un entorno doméstico o integrar miles de sistemas distribuidos entre instalaciones empresariales, centros de datos y servicios en la nube. Aunque su escala y complejidad varían, todas deben resolver problemas relacionados con la representación de los datos, su transporte, el direccionamiento de los sistemas participantes y la entrega de la información a los servicios de destino (Figura 1.1).

![Figura 1.1](../assets/figuras/figura-1-01.svg)

### <a id="concepto-de-red-de-computadoras"></a>1.1 CONCEPTO DE RED DE COMPUTADORAS

La comunicación entre dispositivos informáticos permite intercambiar información, compartir recursos y acceder a servicios que no necesariamente se encuentran en el mismo equipo. Para hacerlo posible, los sistemas deben disponer de medios que transporten los datos y de reglas que regulen cómo se interpreta y se coordina el intercambio.

Desde una perspectiva técnica, una red de computadoras es un conjunto de dispositivos interconectados que intercambian información mediante enlaces y protocolos de comunicación. Estos dispositivos pueden incluir computadoras personales, servidores, impresoras, equipos de comunicaciones y sistemas especializados, entre otros.

![Figura 1.2](../assets/figuras/figura-1-02.svg)

La interconexión física o lógica no garantiza por sí sola una comunicación funcional. Los sistemas participantes deben utilizar tecnologías compatibles o mecanismos de interoperabilidad, disponer de una ruta de comunicación adecuada y aplicar las reglas necesarias para que la información pueda llegar a su destino y ser procesada correctamente (Figura 1.2).

Para empezar, una red puede entenderse a partir de tres componentes: dispositivos, medios de transmisión y protocolos. Es una simplificación útil para una primera mirada, aunque una descripción completa de la arquitectura de red también debe considerar el direccionamiento, la topología, los servicios, la administración y la seguridad. Los dispositivos originan, reciben, procesan o encaminan información.

Según su función, actúan como extremos de la comunicación o como elementos intermedios de la infraestructura.

Los medios y enlaces de transmisión, por su parte, proporcionan el soporte por el que circulan las señales; pueden ser cableado de cobre, fibra óptica o tecnologías inalámbricas, entre otros.

Los protocolos, a su vez, establecen las reglas para el intercambio de información. Estas reglas pueden definir el formato de los mensajes, el direccionamiento, la detección de errores, la coordinación de la comunicación y otras funciones necesarias para que los sistemas intercambien datos de manera compatible.

Estos componentes trabajan de forma coordinada. Los dispositivos procesan la información conforme a los protocolos implementados; los enlaces permiten transportar las señales; y los protocolos determinan cómo se construyen, interpretan y gestionan los datos intercambiados. La Tabla 1.1 resume los componentes de una red y sus funciones.

![Tabla 1.1. Componentes de una red.](../assets/figuras/tabla-1-01.svg)

Los dispositivos de una red pueden desempeñar funciones diferentes: los finales originan o reciben información para una aplicación o un servicio, mientras que los intermedios, como switches y routers, intervienen en el transporte del tráfico y procesan la información necesaria para realizar funciones de conmutación, encaminamiento u otras tareas de infraestructura.

Las características de los medios de transmisión también condicionan el funcionamiento de la red: su capacidad, alcance, susceptibilidad a interferencias y características físicas influyen en el rendimiento y en las condiciones de instalación.

Ahora bien, el comportamiento de una comunicación no depende solo del medio: también intervienen los protocolos, la configuración, la carga de tráfico y las capacidades de los equipos. La selección de los componentes debe responder a las condiciones de operación de la red.

No basta con considerar la capacidad de transmisión: también deben evaluarse la disponibilidad requerida, el crecimiento previsto, las restricciones de seguridad y los recursos disponibles para su administración.

De ahí que una red deba entenderse como un sistema coordinado en el que la conectividad, el procesamiento y las reglas de comunicación contribuyen conjuntamente al intercambio de información.

Este es el punto de partida para analizar la evolución de las redes y las distintas formas en que sus componentes se organizan para transportar datos.

Según su alcance geográfico, las redes suelen clasificarse en *PAN* (área personal, de unos pocos metros, como Bluetooth), *LAN* (área local, dentro de un edificio o campus), *MAN* (área metropolitana, que cubre una ciudad) y *WAN* (área extensa, que interconecta redes de distintas regiones o países, como Internet). Según su organización física y lógica pueden adoptar topologías de bus, estrella, anillo, malla o árbol; en las LAN Ethernet actuales predomina la topología física en estrella, centrada en un *switch*.

### <a id="evolución-de-las-redes"></a>1.2 EVOLUCIÓN DE LAS REDES

La evolución de las redes de computadoras ha estado impulsada por la necesidad de aumentar la velocidad de transmisión, mejorar la confiabilidad de las comunicaciones, ampliar la cobertura y conectar un número creciente de dispositivos. Los primeros sistemas de comunicación entre computadoras se desarrollaron en entornos especializados, con recursos y posibilidades de interconexión limitados en comparación con los sistemas actuales.

Posteriormente, los avances en conmutación, transmisión digital, diseño de protocolos y estandarización permitieron construir redes interconectadas de mayor alcance y complejidad.

Uno de los antecedentes de las redes modernas fue ARPANET, una red financiada por la *Advanced Research Projects Agency* (ARPA) del Departamento de Defensa de Estados Unidos y puesta en operación en 1969.

ARPANET fue una de las redes pioneras en la aplicación de la conmutación de paquetes para interconectar sistemas informáticos. Su importancia histórica reside en su contribución al desarrollo de tecnologías y mecanismos de comunicación que influyeron en la evolución de Internet.

No obstante, ARPANET no es el origen de todas las tecnologías que conforman las redes actuales. A partir de estos antecedentes, pueden identificarse varios hitos en la evolución de las redes.

##### <a id="adopción-de-tcpip"></a>Adopción de TCP/IP

Durante las décadas de 1970 y 1980 se desarrolló y consolidó el conjunto de protocolos TCP/IP, diseñado para comunicar redes con características diferentes. Su arquitectura hizo posible la interconexión de sistemas heterogéneos mediante mecanismos comunes de direccionamiento y transporte de información.

El 1 de enero de 1983, ARPANET adoptó oficialmente TCP/IP. Este acontecimiento es uno de los hitos de la evolución de Internet, ya que consolidó una base común para la comunicación entre redes independientes.

La adopción de TCP/IP facilitó el crecimiento de las redes interconectadas y proporcionó una arquitectura sobre la que posteriormente se expandieron numerosos servicios y aplicaciones.

##### <a id="expansión-de-internet-y-de-la-world-wide-web"></a>Expansión de Internet y de la World Wide Web

Durante la década de 1990, Internet experimentó una rápida expansión más allá de los entornos académicos y de investigación. La aparición y popularización de la *World Wide Web* (WWW) facilitó el acceso a información y servicios mediante interfaces orientadas al usuario, apoyadas en tecnologías como HTTP, HTML y los navegadores web.

Conviene distinguir ambos conceptos. Internet es una infraestructura global de redes interconectadas que utiliza el conjunto de protocolos de Internet. La *World Wide Web* es un sistema de información y servicios que funciona sobre Internet.

Otros servicios, como el correo electrónico y diferentes mecanismos de transferencia de archivos, también utilizan Internet sin formar parte de la Web en sentido estricto. La expansión de estos servicios impulsó el crecimiento de las comunicaciones digitales y consolidó Internet como una infraestructura mundial para el intercambio de información (Figura 1.3).

##### <a id="redes-inalámbricas-y-móviles"></a>Redes inalámbricas y móviles

Durante las décadas de 1990 y 2000 se amplió la adopción de tecnologías inalámbricas, entre ellas Wi-Fi, basada en la familia de estándares IEEE 802.11, junto con la evolución de las redes celulares.

La conectividad inalámbrica permitió conectar dispositivos sin requerir un cable físico en cada tramo de acceso, lo que favoreció la movilidad de usuarios y equipos. Sin embargo, estas tecnologías no eliminaron la necesidad de infraestructura cableada: los puntos de acceso, las estaciones base y otros componentes suelen conectarse a redes de distribución y transporte mediante enlaces físicos o inalámbricos.

La expansión de estas tecnologías transformó el acceso a las redes y amplió los escenarios de conectividad en hogares, empresas, espacios públicos y dispositivos móviles.

![Figura 1.3](../assets/figuras/figura-1-03.svg)

##### <a id="virtualización-y-redes-definidas-por-software"></a>Virtualización y redes definidas por software

Durante la década de 2010 adquirieron mayor importancia la virtualización de redes y las redes definidas por **software** (**Software-Defined Networking, SDN**), especialmente en centros de datos y entornos con necesidades avanzadas de automatización y administración.

La virtualización crea representaciones lógicas de recursos de red que no dependen necesariamente de una correspondencia exclusiva con un dispositivo físico. Así, los recursos físicos pueden separarse de determinados servicios o configuraciones de red. **SDN** promueve una separación funcional entre el plano de control, responsable de determinar cómo debe tratarse el tráfico, y el plano de datos, encargado de aplicar las decisiones de reenvío.

Esta separación da lugar a mecanismos de administración y automatización más flexibles, aunque las implementaciones concretas varían y no todas utilizan una arquitectura idéntica. Ambos enfoques adaptan la infraestructura a las necesidades de las aplicaciones y simplifican determinadas tareas de administración.

##### <a id="tendencias-actuales"></a>Tendencias actuales

Las redes contemporáneas evolucionan hacia infraestructuras distribuidas, automatizadas y capaces de atender grandes cantidades de dispositivos y tráfico. Esta evolución responde al crecimiento de los servicios digitales, la movilidad, la distribución geográfica de las aplicaciones y la necesidad de mantener el rendimiento, la disponibilidad y la seguridad.

Entre las tendencias relevantes se encuentran la computación en la nube, el Internet de las cosas (IoT), la computación en el borde (*edge computing*), las redes celulares 5G y la automatización mediante herramientas de *software* y técnicas de inteligencia artificial.

Estas tendencias no forman una única etapa que sustituya por completo a las tecnologías anteriores. En las infraestructuras reales conviven redes tradicionales, virtualizadas, inalámbricas y basadas en servicios en la nube.

Entender sus fundamentos comunes permite analizar cómo se integran y qué limitaciones deben considerarse en cada entorno.

### <a id="arquitecturas-cliente-servidor-y-distribuidas"></a>1.3 ARQUITECTURAS CLIENTE-SERVIDOR Y DISTRIBUIDAS

Las redes permiten que los sistemas intercambien información, pero la forma en que se organizan las funciones de una aplicación determina cómo se solicitan los servicios, dónde se procesan los datos y cómo colaboran los componentes. Una de las más comunes es el modelo cliente-servidor; otras soluciones distribuyen el procesamiento, los datos o los servicios entre múltiples nodos.

Estas organizaciones no son necesariamente excluyentes, porque describen aspectos diferentes de un sistema: los roles de comunicación, la separación funcional y la distribución de recursos.

#### <a id="arquitectura-cliente-servidor"></a>Arquitectura cliente-servidor

El modelo cliente-servidor describe la relación funcional entre los componentes que solicitan servicios y aquellos que los proporcionan.

- Cliente: dispositivo o proceso que solicita un servicio, recurso u operación.
- Servidor: dispositivo o proceso que recibe solicitudes y proporciona el servicio correspondiente.

Los términos cliente y servidor describen roles dentro de una interacción, no necesariamente equipos físicos independientes. Un mismo sistema puede actuar como cliente en una comunicación y como servidor en otra.

Asimismo, un servidor puede atender simultáneamente a múltiples clientes, de acuerdo con sus recursos y los mecanismos utilizados para gestionar las solicitudes (Figura 1.4).

Por ejemplo, cuando un navegador solicita una página web, actúa como cliente HTTP y se comunica con un servidor que procesa la solicitud y devuelve una respuesta.

![Figura 1.4](../assets/figuras/figura-1-04.svg)

Aunque la comunicación pueda involucrar otros servicios y dispositivos intermedios, la relación entre la solicitud y la respuesta corresponde al modelo cliente-servidor.

La distribución de las funciones de una aplicación puede organizarse mediante diferentes arquitecturas por capas.

##### <a id="arquitectura-de-dos-capas"></a>Arquitectura de dos capas

La arquitectura de dos capas, también denominada cliente-servidor tradicional en determinados contextos, organiza las funciones principales de una aplicación en dos niveles lógicos que interactúan directamente.

Una distribución habitual sitúa en el cliente la interfaz de usuario y parte de la lógica de la aplicación, mientras que el servidor administra los datos o proporciona servicios compartidos.

Sin embargo, el reparto de responsabilidades depende de la implementación: el término «dos capas» no garantiza que toda la lógica de negocio resida en un único nivel.

Este modelo puede resultar adecuado para aplicaciones de alcance limitado, sistemas de escritorio y determinados sistemas heredados.

Su conveniencia depende de factores como el número de clientes, la distribución de la lógica, los requisitos de seguridad, el mantenimiento y la dependencia de los servicios centrales (Figura 1.5).

![Figura 1.5](../assets/figuras/figura-1-05.svg)

##### <a id="arquitectura-de-tres-capas"></a>Arquitectura de tres capas

La arquitectura de tres capas separa las funciones principales de una aplicación en tres niveles lógicos:

- Capa de presentación: gestiona la interacción con el usuario o con el sistema que consume el servicio.
- Capa de lógica de negocio: procesa las operaciones de la aplicación y aplica sus reglas funcionales.
- Capa de datos: administra el almacenamiento y el acceso a la información.

La arquitectura lógica describe cómo se reparten las responsabilidades entre capas, mientras que la arquitectura de despliegue indica dónde se ejecuta cada una; la Figura 1.6 permite observar que ambas vistas no coinciden necesariamente.

Gracias a esta separación, las responsabilidades pueden desarrollarse, mantenerse y modificarse de manera diferenciada, y las funciones pueden distribuirse entre distintos sistemas cuando los requisitos de rendimiento, seguridad o administración lo justifican.

Las tres capas representan niveles funcionales; no implican la existencia de tres servidores físicos.

![Figura 1.6](../assets/figuras/figura-1-06.svg)

Pueden ejecutarse en una misma máquina, distribuirse entre varios equipos o implementarse mediante una combinación de componentes físicos y virtuales.

##### <a id="arquitectura-de-n-capas-lógica-y-despliegue"></a>Arquitectura de N capas (lógica y despliegue)

La arquitectura de N capas amplía el principio de separación funcional mediante la incorporación de niveles lógicos adicionales. Una aplicación puede distinguir, por ejemplo, presentación, servicios o API, lógica de negocio, integración y acceso a datos.

Este enfoque delimita responsabilidades y simplifica el mantenimiento y la evolución de los componentes. Sin embargo, aumentar el número de capas también puede introducir más comunicaciones entre componentes, dependencias operativas y complejidad de despliegue.

La separación adicional debe responder a necesidades concretas y no considerarse una mejora automática (Figura 1.7).

![Figura 1.7](../assets/figuras/figura-1-07.svg)

Conviene distinguir las capas lógicas de los componentes de infraestructura que las soportan. El balanceo de carga, la autenticación centralizada, las cachés, el almacenamiento y la supervisión pueden intervenir en la arquitectura sin constituir necesariamente un nivel funcional adicional.

#### <a id="arquitecturas-distribuidas"></a>Arquitecturas distribuidas

En una arquitectura distribuida, el procesamiento, los datos o los servicios se reparten entre múltiples nodos que se comunican mediante una red. Los nodos colaboran para proporcionar funciones que, desde la perspectiva del usuario, pueden presentarse como un único servicio.

La distribución puede responder a distintas necesidades: atender a usuarios situados en diferentes regiones, aumentar la capacidad de procesamiento, repartir la carga, mantener copias de los datos o reducir la dependencia de un único componente.

![Figura 1.8](../assets/figuras/figura-1-08.svg)

No obstante, distribuir funciones introduce desafíos relacionados con la latencia, las interrupciones de conectividad, los fallos parciales, la coordinación entre nodos y la consistencia de los datos. El comportamiento del sistema depende tanto de la lógica de la aplicación como de las condiciones de comunicación y de los mecanismos utilizados para gestionar estos problemas.

Una arquitectura distribuida puede emplear relaciones cliente-servidor, comunicación entre pares u otros mecanismos de interacción.

Cliente-servidor y distribuida no son, entonces, categorías mutuamente excluyentes: el primer enfoque describe los roles de una interacción; el segundo, cómo se reparten funciones o recursos entre varios nodos (Figura 1.8).

Un ejemplo de arquitectura distribuida es el modelo entre pares (*peer-to-peer*, P2P), en el que cada nodo actúa a la vez como cliente y como servidor y los recursos se comparten sin depender de un servidor central, como ocurre en BitTorrent.

Las funciones del sistema no dependen necesariamente de un único equipo. Diferentes nodos pueden colaborar para proporcionar servicios, procesar información, almacenar datos y realizar otras operaciones. La forma en que se reparten estas responsabilidades depende de los requisitos funcionales y operativos del sistema.

![Tabla 1.2. Comparación de arquitecturas de aplicación.](../assets/figuras/tabla-1-02.svg)

La elección de una arquitectura depende de factores como el número de usuarios, la distribución de los recursos, la disponibilidad requerida, la consistencia de los datos, la latencia, la escalabilidad y los costos de implementación y mantenimiento.

No existe una arquitectura óptima para todos los escenarios: la elección debe responder a las necesidades y restricciones del sistema. La Tabla 1.2 permite contrastar las arquitecturas descritas.

### <a id="flujo-de-datos"></a>1.4 FLUJO DE DATOS

El flujo de datos describe el recorrido que sigue la información desde un dispositivo de origen hasta un dispositivo de destino a través de una red. Durante este recorrido, los datos son procesados por los dispositivos finales, atraviesan dispositivos intermedios cuando corresponde y se transportan mediante diferentes medios físicos o inalámbricos. Este proceso no se limita a trasladar información de un punto a otro.

Los datos se procesan de acuerdo con las funciones definidas por los protocolos y la arquitectura de comunicación utilizada.

El recorrido concreto depende de la topología, las direcciones de origen y destino, las decisiones de encaminamiento y las tecnologías presentes en cada tramo.

En los dispositivos finales intervienen las funciones de comunicación necesarias para que la aplicación intercambie información mediante los protocolos utilizados.

![Figura 1.9](../assets/figuras/figura-1-09.svg)

Los dispositivos intermedios procesan la información necesaria para su función; por ejemplo, un *switch* Ethernet utiliza principalmente información de la capa de enlace para conmutar tramas, mientras que un *router* utiliza información de la capa de red para encaminar paquetes entre redes. Algunos dispositivos, como los *switches* multicapa, pueden realizar funciones de varias capas.

La comunicación puede establecerse en distintos sentidos según las características del medio y de los dispositivos participantes.

- Símplex: la comunicación se realiza en un único sentido.
- Semidúplex (half-duplex): ambos extremos pueden transmitir y recibir, pero no de manera simultánea por el mismo canal compartido.
- Dúplex completo (full-duplex): ambos extremos pueden transmitir y recibir simultáneamente.

La Figura 1.9 ilustra estas modalidades.

Estas modalidades describen el sentido de la transmisión; no deben confundirse con la velocidad, la capacidad o la confiabilidad del enlace. Su implementación depende de la tecnología y de las características del sistema de comunicación.

#### <a id="recorrido-de-los-datos"></a>Recorrido de los datos

En una comunicación convencional basada en TCP/IP, el flujo de información desde el dispositivo emisor hasta el receptor puede describirse mediante las siguientes etapas generales:

![Figura 1.10](../assets/figuras/figura-1-10.svg)

- Generación de los datos: una aplicación produce la información que desea transmitir, como una solicitud, un mensaje o el contenido de un archivo.
- Procesamiento en la capa de transporte: según el protocolo utilizado, los datos se organizan en segmentos TCP o datagramas UDP. TCP proporciona un flujo de bytes confiable y ordenado mientras la conexión pueda mantenerse operativa, e incorpora mecanismos de control de flujo y retransmisión. UDP proporciona un servicio basado en datagramas sin garantizar por sí mismo la entrega, la ausencia de duplicados ni el orden de recepción.
- Direccionamiento IP: la capa de Internet incorpora la información necesaria para encaminar los paquetes, incluidas las direcciones IP de origen y destino.
- Encapsulación en la capa de enlace: el paquete IP se incorpora a una trama adaptada a la tecnología del enlace, como Ethernet o Wi-Fi.

<!-- -->

- Transmisión mediante el medio: la interfaz de red transmite la información mediante señales eléctricas, ópticas o de radiofrecuencia, según la tecnología utilizada.
- Procesamiento en los dispositivos intermedios: los equipos de infraestructura examinan la información necesaria para realizar sus funciones de conmutación, encaminamiento u otro procesamiento.
- Recepción y entrega en el destino: el sistema receptor procesa la información mediante los protocolos correspondientes hasta entregarla a la aplicación destinataria, siempre que se cumplan las condiciones necesarias para su recepción y procesamiento.

Esta secuencia es un modelo general, no un recorrido único (Figura 1.10).

![Tabla 1.3. Comparación de TCP y UDP.](../assets/figuras/tabla-1-03.svg)

Así, no todas las aplicaciones utilizan TCP, no todas las comunicaciones atraviesan los mismos dispositivos y no todos los equipos intermedios procesan las mismas capas. La Tabla 1.3 contrasta TCP y UDP, las dos opciones de transporte más habituales en esta secuencia. Por ejemplo, HTTP/3 utiliza QUIC sobre UDP, con funciones de transporte confiable por flujo y protección criptográfica que no proporciona UDP por sí mismo.

Cuando el origen y el destino se encuentran en la misma subred IP, el emisor determina que puede entregar el paquete directamente al destino mediante el enlace local. En Ethernet, esto requiere conocer la dirección MAC correspondiente al destinatario.

En el sistema operativo, la aplicación utiliza una interfaz de programación de sockets para solicitar la comunicación. Un socket representa un extremo de comunicación y se asocia, según el protocolo, con una dirección local y un puerto. En TCP, una conexión queda identificada por los extremos de origen y destino —direcciones IP y puertos— junto con el protocolo; por ello, varios procesos pueden utilizar simultáneamente un mismo equipo y comunicarse con distintos servicios. El servidor suele escuchar en un puerto conocido, mientras que el cliente utiliza normalmente un puerto efímero asignado por el sistema operativo. UDP también utiliza puertos para la demultiplexación, pero no establece una conexión equivalente al estado de TCP.

En IPv4, esa información puede obtenerse mediante el protocolo ARP; en IPv6, mediante *Neighbor Discovery*. Cuando el destino se encuentra en otra red IP, el emisor normalmente envía el paquete al *router* predeterminado.

La trama local se dirige a la interfaz del *router* que debe recibirla, mientras que el paquete IP contiene las direcciones de origen y destino correspondientes a la comunicación.

![Tabla 1.4. Direccionamiento y mecanismos de resolución.](../assets/figuras/tabla-1-04.svg)

Para ello, el emisor necesita resolver la dirección de enlace del siguiente salto, no la dirección MAC del destino remoto. A medida que el paquete atraviesa *routers*, la trama recibida se procesa y se construye una nueva trama para el siguiente enlace.

Como consecuencia, las direcciones MAC de la trama pueden cambiar entre enlaces, mientras que las direcciones IP de origen y destino normalmente se mantienen durante el encaminamiento, salvo que intervengan mecanismos como la traducción de direcciones de red (NAT), túneles u otras funciones que modifiquen determinados campos.

En IPv4, el campo TTL se reduce durante el encaminamiento y el *router* actualiza el *checksum* de la cabecera correspondiente. En IPv6 se utiliza el campo *Hop Limit*, que cumple una función equivalente para limitar el número de saltos que puede recorrer un paquete. IPv6 no dispone de un *checksum* de cabecera equivalente al de IPv4.

Conviene distinguir la comunicación extremo a extremo del transporte por cada enlace: están relacionadas, pero no son lo mismo. Las direcciones IP identifican los extremos de la comunicación, mientras que las direcciones MAC se utilizan para la entrega de tramas dentro del enlace correspondiente.

Cuando el destino se encuentra en la misma subred, la trama se dirige a la interfaz del destinatario; cuando se encuentra en otra red, se dirige a la interfaz del siguiente salto; la Tabla 1.4 relaciona cada identificador con el mecanismo que lo resuelve.

#### <a id="modelos-de-comunicación"></a>Modelos de comunicación

Los modelos OSI y TCP/IP permiten organizar conceptualmente las funciones que intervienen en una comunicación.

El modelo OSI distingue siete capas, mientras que los modelos TCP/IP agrupan esas funciones en un número menor de niveles, según la representación utilizada.

Estos modelos ayudan a identificar responsabilidades y relaciones entre protocolos, pero no implican que cada dispositivo implemente siempre una separación física o un proceso independiente por cada capa.

La correspondencia entre los modelos OSI y TCP/IP (Figura 1.11) permite relacionar las funciones de aplicación, transporte, direccionamiento, enlace y transmisión, sin asumir una equivalencia rígida entre todas las capas de ambos modelos. La figura emplea la versión de cinco capas del modelo TCP/IP, una representación híbrida de uso didáctico; el modelo definido en el RFC 1122 tiene cuatro capas (enlace, internet, transporte y aplicación).

![Figura 1.11](../assets/figuras/figura-1-11.svg)

### <a id="encapsulación"></a>1.5 ENCAPSULACIÓN

La encapsulación es el proceso mediante el cual cada capa de un modelo de comunicación incorpora la información de control necesaria para cumplir su función. Esta información puede incluir direcciones, identificadores de servicio, números de secuencia y mecanismos de detección de errores, entre otros.

En el dispositivo emisor, los datos generados por una aplicación pasan por las funciones de comunicación correspondientes.

Cada protocolo procesa la información recibida del nivel superior y añade, cuando corresponde, sus propios campos de control. El resultado es una unidad de datos de protocolo (PDU) que se entrega al protocolo inferior.

Para describir esta relación se utilizan dos términos complementarios. La **SDU** (*Service Data Unit*) es la unidad de datos que una capa recibe de la capa superior a través de la interfaz de servicio; la **PDU** (*Protocol Data Unit*) es la unidad que esa capa construye para comunicarse con su entidad equivalente, incorporando su información de control. En el caso habitual, la SDU se convierte en la carga útil de la PDU, aunque la forma exacta depende del protocolo y puede incluir segmentación, agregación o transformaciones adicionales. Una PDU suele contener una cabecera y, en algunos protocolos, también un tráiler; no todas las capas ni todos los protocolos utilizan ambos.

![Tabla 1.5. Modelo TCP/IP de cinco capas.](../assets/figuras/tabla-1-05.svg)

Las PDU reciben nombres diferentes según el protocolo y el modelo utilizado. En una comunicación convencional basada en TCP/IP pueden distinguirse los datos de aplicación, el segmento TCP o datagrama UDP, el paquete IP y la trama de enlace.

No todos los protocolos utilizan la misma estructura ni los mismos nombres para sus PDU. La Tabla 1.5 resume la función, la PDU y los protocolos de ejemplo de cada capa del modelo TCP/IP.

#### <a id="proceso-de-encapsulación"></a>Proceso de encapsulación

En una comunicación que utiliza TCP/IP sobre Ethernet, el proceso puede describirse mediante las siguientes etapas:

- Aplicación: genera los datos que se desean transmitir.
- Transporte: TCP incorpora la información de su cabecera y produce un segmento; si se utiliza UDP, se genera un datagrama UDP.
- Internet: IP añade la información de direccionamiento y otros campos de su cabecera para formar un paquete IP.
- Enlace: Ethernet incorpora la información necesaria para transportar el paquete por el enlace y forma una trama.
- Capa física: la interfaz representa la información como señales que se transmiten mediante el medio correspondiente.

![Figura 1.12](../assets/figuras/figura-1-12.svg)

En cada etapa, la unidad de datos procedente del nivel superior se convierte en la carga útil del protocolo inferior, adoptando las reglas que establece dicho protocolo (Figura 1.12). La secuencia puede visualizarse como datos de aplicación → segmento TCP o datagrama UDP → paquete IP → trama Ethernet. Esta representación describe el caso común, no una regla universal: los túneles, las opciones de protocolo, la fragmentación, la agregación y las tecnologías de enlace pueden modificar la estructura o el número de unidades observadas.

La trama Ethernet, por ejemplo, transporta el paquete IP como carga útil; no sustituye las funciones de direccionamiento y encaminamiento de IP.

Cuando se emplean protocolos seguros, la secuencia de procesamiento puede incluir funciones adicionales.

![Figura 1.13](../assets/figuras/figura-1-13.svg)

En una conexión HTTPS que utiliza HTTP/1.1 o HTTP/2, los datos HTTP se procesan mediante TLS antes de entregarse a TCP, que proporciona el transporte. La Tabla 1.6 resume las funciones de la información de control añadida en cada capa.

![Tabla 1.6. Funciones de la información de control durante la comunicación.](../assets/figuras/tabla-1-06.svg)

En ese caso, TLS protege la comunicación mediante mecanismos criptográficos y utiliza su propio formato de registros. HTTP/3 utiliza una arquitectura diferente: se basa en QUIC, que funciona sobre UDP e integra funciones de transporte y protección criptográfica basadas en TLS 1.3. QUIC proporciona mecanismos de transporte confiable por flujo, control de congestión y otras funciones que no ofrece UDP por sí mismo (Figura 1.13).

La secuencia depende de la versión de HTTP, de modo que HTTPS no siempre transporta los datos directamente sobre TCP. El proceso de encapsulación también puede involucrar protocolos de túnel, VPN y otros mecanismos que incorporan información adicional. En consecuencia, el número y el orden de las cabeceras dependen de la arquitectura concreta; no son idénticos en todas las comunicaciones.

La encapsulación mantiene separadas las responsabilidades de cada capa sin que ninguna conozca los detalles internos de las demás.

#### <a id="desencapsulación"></a>Desencapsulación

Cuando la información llega al dispositivo de destino, se realiza el proceso complementario, denominado desencapsulación. En este proceso, cada protocolo procesa la información que le corresponde y entrega la carga útil al nivel superior cuando se cumplen las condiciones necesarias.

![Figura 1.14](../assets/figuras/figura-1-14.svg)

En una comunicación basada en Ethernet, IP y TCP, la interfaz recibe la trama y la capa de enlace procesa sus campos antes de entregar el paquete IP al protocolo correspondiente. IP examina la información de red y, si el paquete está destinado al sistema y cumple las condiciones de procesamiento, entrega la carga útil al protocolo de transporte. TCP procesa su información de control, reconstruye el flujo de bytes según corresponda y entrega la información a la aplicación destinataria.

La desencapsulación no se limita a retirar cabeceras (Figura 1.14). Cada protocolo debe procesar los campos pertinentes y puede validar la información, detectar errores, descartar datos no válidos o aplicar otros mecanismos definidos por su funcionamiento. Finalmente, los datos quedan disponibles para la aplicación receptora.
