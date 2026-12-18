# <a id="tema-3"></a>TEMA 3

## <a id="componentes-de-una-red"></a>COMPONENTES DE UNA RED

El funcionamiento de una red de computadoras no se limita a la transmisión de datos a través de medios físicos: depende de la interacción coordinada de múltiples elementos que permiten generar, procesar, dirigir y entregar la información.

Desde una perspectiva estructural, los componentes de red se clasifican según su función dentro del proceso de comunicación, distinguiéndose entre dispositivos que generan o consumen información, dispositivos que la transportan o gestionan y los elementos físicos que permiten su interconexión. La Figura 3.1 presenta el mapa de las secciones del tema y la Tabla 3.1 resume la clasificación.

![Figura 3.1](../assets/figuras/figura-3-01.svg)

### <a id="dispositivos-finales"></a>3.1 DISPOSITIVOS FINALES

En toda red existen elementos cuya función principal consiste en actuar como origen o destino de la información. Estos dispositivos representan los extremos del proceso de comunicación y son utilizados directamente por usuarios o aplicaciones. Constituyen el propósito de la red: el intercambio de información entre entidades finales.

![Tabla 3.1. Clasificación de los componentes de red.](../assets/figuras/tabla-3-01.svg)

Los dispositivos finales abarcan equipos muy distintos entre sí: la Figura 3.2 los agrupa por tipo y la Tabla 3.1 sitúa cada categoría de componentes (finales, intermedios, interfaces e infraestructura) dentro del proceso de comunicación.

En el contexto de las arquitecturas *Zero Trust* (Tema 12), el término *endpoint* se emplea habitualmente para referirse a los dispositivos finales que solicitan acceso a los recursos, como ocurre en NIST SP 800-207 (*Zero Trust Architecture*) y en las guías *Zero Trust* de CISA.

#### <a id="características-principales"></a>Características principales

Un dispositivo final (también denominado *host* o sistema final) es cualquier equipo capaz de generar, enviar, recibir o procesar datos dentro de una red. Entre sus características principales se encuentran la capacidad para ejecutar aplicaciones de usuario, la generación y consumo de tráfico de red, la interacción directa con el usuario y la asociación a una o varias direcciones IP.

Conviene distinguir tres conceptos: **host** es el sistema que participa en la comunicación; **interfaz de red** es el punto lógico o físico mediante el cual ese sistema se conecta a un enlace o red; y **dirección IP** es un identificador lógico configurado en una interfaz para un ámbito y prefijo determinados. Un host puede tener varias interfaces y cada interfaz puede disponer de varias direcciones IPv4 o IPv6. Por ello, no es correcto afirmar que cada host posee necesariamente una única dirección IP. La dirección identifica una interfaz o punto de conexión lógico, no la identidad física permanente del equipo.

Estos dispositivos operan en los extremos del flujo de datos, encapsulando o desencapsulando la información conforme a los protocolos utilizados, y pueden operar con distintos sistemas operativos y pilas de protocolos.

La estandarización de TCP/IP facilita la interoperabilidad, independientemente del fabricante o de la plataforma.

![Figura 3.2](../assets/figuras/figura-3-02.svg)

Dentro de esta categoría se incluyen los siguientes tipos de equipos:

##### <a id="computadoras-personales-y-estaciones-de-trabajo"></a>Computadoras personales y estaciones de trabajo

Equipos de propósito general utilizados por los usuarios finales para acceder a los servicios de la red.

##### <a id="servidores"></a>Servidores

Sistemas dedicados a proporcionar servicios específicos, como almacenamiento de archivos, bases de datos, correo electrónico o aplicaciones web.

##### <a id="dispositivos-móviles"></a>Dispositivos móviles

Teléfonos inteligentes, tabletas y otros dispositivos portátiles que se conectan mediante redes inalámbricas.

##### <a id="impresoras-de-red"></a>Impresoras de red

Periféricos que reciben trabajos de impresión a través de la red.

##### <a id="dispositivos-iot"></a>Dispositivos IoT

Sensores, actuadores y dispositivos embebidos que intercambian datos con otros sistemas.

### <a id="dispositivos-intermedios"></a>3.2 DISPOSITIVOS INTERMEDIOS

A diferencia de los dispositivos finales, los dispositivos intermedios no generan ni consumen directamente datos de aplicación de los usuarios (aunque sí intercambian tráfico de control, como el de los protocolos de enrutamiento).

Su función es transportar, controlar y direccionar los datos; en última instancia, hacer posible que la información llegue del origen al destino a través de la infraestructura disponible, tomando decisiones de reenvío en cada salto de la red. La Figura 3.3 presenta los tipos de dispositivos intermedios que se describen a continuación.

Un dispositivo intermedio gestiona el tránsito de datos entre dispositivos y redes mediante funciones como el reenvío de tramas o paquetes, la selección de rutas, el filtrado y la segmentación lógica.

No todos los dispositivos intermedios realizan todas estas funciones, ni todos garantizan por sí mismos la entrega correcta de los datos.

Entre sus funciones están el reenvío entre segmentos de red, la selección de rutas mediante protocolos de enrutamiento, el filtrado según políticas de seguridad y la segmentación de dominios de difusión (*broadcast*) y de colisión.

También pueden realizar control de acceso y registro de eventos. Entre los dispositivos intermedios más representativos se encuentran:

![Figura 3.3](../assets/figuras/figura-3-03.svg)

##### <a id="switches-conmutadores"></a>Switches (conmutadores)

Operan principalmente en la capa de enlace de datos (capa 2) utilizando direcciones MAC.

Los *switches* multicapa (*multilayer switches*) incorporan funcionalidades de capa 3, permitiendo el enrutamiento entre VLAN sin necesidad de un *router* externo.

##### <a id="enrutadores-routers"></a>Enrutadores (routers)

Operan en la capa de red (capa 3) y dirigen paquetes entre redes diferentes mediante tablas de enrutamiento.

##### <a id="puntos-de-acceso-inalámbrico"></a>Puntos de acceso inalámbrico

Permiten la conexión de dispositivos finales a la red cableada mediante Wi-Fi, actuando como puentes entre el medio inalámbrico y el medio cableado.

##### <a id="firewalls"></a>Firewalls

Dispositivos de seguridad que inspeccionan y filtran el tráfico de acuerdo con reglas previamente definidas. Generalmente se ubican en los límites de la red.

##### <a id="balanceadores-de-carga"></a>Balanceadores de carga

Distribuyen el tráfico entre múltiples servidores para optimizar el rendimiento y la disponibilidad del servicio.

#### <a id="dispositivos-adicionales-en-redes-modernas"></a>Dispositivos adicionales en redes modernas

##### <a id="proxies-capa-7"></a>Proxies (capa 7)

Filtran y redirigen tráfico HTTP y HTTPS.

> Nota. Los dispositivos intermedios no son únicamente elementos de paso: también originan y consumen tráfico propio de control, gestión y telemetría (por ejemplo, protocolos de enrutamiento, SNMP o registros de eventos).

##### <a id="firewalls-de-aplicaciones-web"></a>Firewalls de aplicaciones web

Inspeccionan y filtran el tráfico utilizando reglas específicas para protocolos y aplicaciones web.

##### <a id="proxies-inversos"></a>Proxies inversos

Reciben las solicitudes de los clientes y las distribuyen entre múltiples servidores de *backend*.

##### <a id="balanceadores-de-carga-de-capa-4-y-capa-7"></a>Balanceadores de carga de capa 4 y capa 7

Distribuyen conexiones entre servidores utilizando información de transporte (TCP/UDP) o de aplicación (HTTP/HTTPS), según el nivel en el que operan.

> Switch multicapa. Aunque un switch multicapa puede realizar funciones de capa 3, el enrutamiento entre VLAN depende de la configuración, de las interfaces o SVI correspondientes y de las políticas aplicadas; la etiqueta «multicapa» no lo habilita por sí sola.

### <a id="interfaces-de-red-nic"></a>3.3 INTERFACES DE RED (NIC)

Para que un dispositivo pueda conectarse a un medio de transmisión y participar en una red, requiere un componente de *hardware* y *software* encargado de realizar la conversión entre los datos internos del sistema y las señales físicas del medio.

Este componente recibe el nombre de interfaz de red o NIC (*Network Interface Card*); actúa como intermediario entre el bus del sistema (por ejemplo, PCIe) y el medio físico (cable de par trenzado, fibra óptica o aire).

Una NIC implementa funciones de la capa física y de parte de la capa de enlace de datos, lo que permite que un equipo se conecte a un medio de transmisión específico.

La Figura 3.4 resume sus funciones principales: control de acceso al medio, gestión de tramas, conversión de datos digitales a señales e identificación única.

A continuación se describe cada una.

##### <a id="control-de-acceso-al-medio"></a>Control de acceso al medio

Implementa los mecanismos necesarios para regular el acceso al canal de comunicación. En Ethernet clásico se utilizaba CSMA/CD (*Carrier Sense Multiple Access with Collision Detection*), mientras que en redes inalámbricas se emplea CSMA/CA (*Carrier Sense Multiple Access with Collision Avoidance*). CSMA/CD es el mecanismo de acceso utilizado en Ethernet *half-duplex* y en medios compartidos, como 10BASE5 y 10BASE2, así como en enlaces 10BASE-T conectados a hubs.

Con la adopción generalizada de *switches* y enlaces *full-duplex*, cada puerto pasó a operar como un enlace punto a punto dedicado, lo que elimina las colisiones.

![Figura 3.4](../assets/figuras/figura-3-04.svg)

> **Nota.** Una dirección MAC no es un identificador inmutable: puede administrarse localmente por software.

CSMA/CD se considera obsoleto en las redes Ethernet modernas, porque los estándares de 10 Gb/s y superiores ya no definen operación *half-duplex*.

##### <a id="conversión-de-datos-digitales-a-señales"></a>Conversión de datos digitales a señales

Transforma los datos en formato binario en señales adecuadas para el medio de transmisión: señales eléctricas en Ethernet sobre cobre, señales ópticas en enlaces de fibra y señales de radiofrecuencia en redes inalámbricas.

##### <a id="gestión-de-tramas"></a>Gestión de tramas

Construye y procesa tramas conforme al formato definido por el protocolo de enlace correspondiente (Ethernet, IEEE 802.11, entre otros), incorporando elementos como:

- Dirección MAC de origen.
- Dirección MAC de destino.
- Información de control.
- Secuencia de verificación de errores (FCS/CRC).

##### <a id="identificación-única"></a>Identificación única

En Ethernet, las interfaces utilizan normalmente direcciones MAC de 48 bits. Una dirección puede estar asignada globalmente por un fabricante o administrada localmente por *software*; por ello, no debe suponerse que toda dirección MAC es inmutable ni que siempre identifica de manera inequívoca al fabricante.

Según el medio de operación, las interfaces de red se clasifican en:

##### <a id="interfaces-cableadas"></a>Interfaces cableadas

Basadas principalmente en Ethernet, utilizan conectores modulares 8P8C —comúnmente llamados RJ-45— para cableado de par trenzado, o módulos/transceptores conectados a puertos SFP/SFP+ para distintos tipos de enlace, incluida la fibra óptica.

Proporcionan velocidades desde 10 Mb/s hasta 100 Gb/s o superiores, dependiendo de la tecnología utilizada.

##### <a id="interfaces-inalámbricas"></a>Interfaces inalámbricas

Basadas en estándares como IEEE 802.11 (*Wi-Fi*), Bluetooth o tecnologías celulares como 4G y 5G.

Proporcionan movilidad y flexibilidad, aunque presentan una mayor variabilidad de rendimiento debido a interferencias, distancia y condiciones del entorno.

##### <a id="interfaces-especializadas"></a>Interfaces especializadas

Incluyen adaptadores diseñados para aplicaciones específicas, como enlaces de fibra óptica de larga distancia o interfaces utilizadas en redes industriales.

##### <a id="optimizaciones-de-nic-modernas"></a>Optimizaciones de NIC modernas

En redes de alto rendimiento (10 Gb/s o superiores), la capacidad de procesamiento de la CPU puede convertirse en un factor limitante, porque debe tratar de forma constante las cabeceras y demás operaciones de cada paquete.

Para aliviar esa carga, algunas NIC modernas incorporan mecanismos de descarga de procesamiento (*offloading*) que trasladan determinadas tareas desde la CPU hacia el *hardware* de red.

Linux permite administrarlos mediante herramientas como *ethtool*; por ejemplo, el siguiente comando muestra el estado de estas funciones en la interfaz eth0:

```bash
Networking@SecOpsMX:~$ ethtool -k eth0
```

Estas funciones mejoran el rendimiento efectivo (*throughput*) en redes con anchos de banda elevados.

En una NIC PCIe moderna, la transferencia de datos suele coordinarse mediante **DMA** (*Direct Memory Access*): el controlador prepara descriptores en memoria y la NIC lee o escribe datos sin que la CPU tenga que copiar cada byte individualmente. Las colas o anillos de transmisión y recepción contienen referencias a buffers y descriptores que describen los paquetes pendientes. La NIC puede notificar eventos mediante interrupciones; en Linux, NAPI combina interrupciones y sondeo para procesar lotes de paquetes y reducir la sobrecarga cuando el tráfico es elevado. En equipos con varias colas, **RSS** (*Receive Side Scaling*) distribuye flujos entre colas y núcleos de CPU para mejorar el paralelismo. La disponibilidad y los detalles dependen del hardware, del controlador y del sistema operativo.

Sin embargo, una configuración inadecuada o controladores defectuosos pueden provocar errores aparentes (por ejemplo, *checksums* incorrectos en las capturas de tráfico) o pérdidas de rendimiento.

A su vez, los fallos físicos en la interfaz o direcciones MAC duplicadas en un mismo segmento pueden impedir completamente la comunicación.

> **Al interpretar capturas.** Las funciones de *offloading* (como TSO, GSO, LRO o GRO) pueden hacer que una captura realizada en el propio equipo muestre segmentos o paquetes de tamaño distinto al que realmente circula por el medio. Por ejemplo, una captura tomada antes de que TSO fragmente un bloque grande puede mostrar un segmento TCP mayor que la MTU; la NIC lo dividirá posteriormente en tramas compatibles. De forma inversa, GRO puede agrupar paquetes recibidos antes de entregarlos a la pila de red. Para comprobar lo que realmente circula por el enlace, conviene capturar desde otro equipo o desde un punto externo, o desactivar temporalmente las funciones pertinentes con *ethtool* durante una prueba controlada. No deben interpretarse automáticamente como errores de red los tamaños o *checksums* observados en una captura local. Este aspecto se retoma en el Tema 13.

##### <a id="tso-gso"></a>TSO / GSO

Permiten que el sistema operativo entregue segmentos grandes y que estos se dividan en paquetes compatibles con el tamaño máximo de transmisión (MTU).

TSO (*TCP Segmentation Offload*) permite que una NIC compatible divida en segmentos TCP más pequeños un bloque grande entregado por el sistema operativo.

GSO (*Generic Segmentation Offload*) es un mecanismo genérico del *kernel* Linux que aplaza la segmentación en *software* hasta el punto más tardío posible; puede utilizarse con o sin descarga TSO de *hardware*.

##### <a id="checksum-offloading"></a>Checksum offloading

Permite que la NIC calcule los valores de verificación (*checksums*) en lugar de la CPU. La disponibilidad de esta función depende del soporte de la NIC y de su controlador.

##### <a id="lro-gro"></a>LRO / GRO

Agrupan múltiples paquetes pequeños en unidades mayores antes de entregarlos al sistema operativo, reduciendo la cantidad de operaciones necesarias para su procesamiento.

LRO lo hace en el *hardware* de la NIC y GRO en el *kernel*; como LRO puede alterar las cabeceras de los paquetes, suele desactivarse en equipos que enrutan o actúan como bridge, mientras que GRO está diseñado para preservarlas.

La NIC es el punto de intercambio entre el dispositivo y la infraestructura de red.

Las funciones y mecanismos de optimización de una NIC se ilustran en el **Anexo I**.

### <a id="unidad-máxima-de-transmisión"></a>3.4 UNIDAD MÁXIMA DE TRANSMISIÓN

La Unidad Máxima de Transmisión (*Maximum Transmission Unit*, MTU) define el tamaño máximo, expresado en bytes, que puede tener un paquete transmitido a través de un enlace de red sin requerir fragmentación.

En el caso de Ethernet con IP, se trata de la MTU de capa 3: el tamaño máximo del paquete IP que puede transportarse en la trama, sin contar la cabecera ni el FCS de la propia trama. Cada tecnología de enlace establece un tamaño máximo de transmisión determinado por sus características de funcionamiento. La relación entre VLAN, MTU, *jumbo frames* y fragmentación se muestra en la Figura 3.5.

![Figura 3.5](../assets/figuras/figura-3-05.svg)

Entre los valores más utilizados se encuentran los siguientes:

##### <a id="pppoe-utilizado-en-conexiones-dsl"></a>PPPoE (utilizado en conexiones DSL)

Utiliza una MTU de 1492 bytes, debido a que incorpora una sobrecarga adicional de 8 bytes correspondiente a la encapsulación PPPoE.

##### <a id="ethernet"></a>Ethernet

Utiliza normalmente una MTU de 1500 bytes para paquetes IP. Este valor no incluye la cabecera Ethernet de 14 bytes ni el campo de verificación de errores FCS (*Frame Check* *Sequence*) de 4 bytes. Es el tamaño estándar empleado en la mayoría de redes LAN basadas en Ethernet.

##### <a id="mensajes-icmp-para-descubrimiento-de-mtu"></a>Mensajes ICMP para descubrimiento de MTU

Cuando la fragmentación no está permitida (indicador *Don’t Fragment*, DF, en IPv4) o no es posible (IPv6), el dispositivo intermedio descarta el paquete e informa al emisor, mediante un mensaje ICMP, para que reduzca el tamaño de los paquetes.

En IPv4 se utiliza el mensaje ICMPv4 Tipo 3, Código 4: *Destination Unreachable*, *Fragmentation Needed and Don’t Fragment was Set*. En IPv6 se utiliza el mensaje ICMPv6 Tipo 2, Código 0: *Packet Too Big*.

Estos mecanismos sustentan *Path MTU Discovery* (PMTUD), cuyo objetivo es determinar dinámicamente el tamaño máximo de paquete permitido a lo largo de una ruta.

Los estándares relacionados incluyen:

- RFC 1191: *Path MTU Discovery* para IPv4.
- RFC 8201: *Path MTU Discovery* para IPv6.
- RFC 4821: mecanismo *Packetization Layer Path MTU Discovery* (PLPMTUD) para datagramas IPv4 e IPv6.
- RFC 8899: *Datagram Packetization Layer PMTUD* (DPLPMTUD), que actualiza y amplía los mecanismos de PLPMTUD.

##### <a id="capa-de-enlace"></a>Capa de enlace

En la capa de enlace, el tratamiento de una trama que supera el tamaño admitido depende de la tecnología: muchas interfaces descartan las tramas demasiado grandes.

Una configuración incorrecta de la MTU puede provocar pérdida de paquetes, disminución del rendimiento y fallos de conectividad difíciles de diagnosticar.

Por ejemplo, establecer una MTU superior a la soportada por un enlace cuyo valor real es de 1500 bytes puede ocasionar que determinados paquetes sean descartados.

En una red Ethernet convencional:

- MTU: 1500 bytes.
- Cabecera IPv4: 20 bytes.
- Cabecera TCP: 20 bytes.
- MSS resultante habitual: 1460 bytes.

En redes basadas en TCP, este problema se mitiga mediante el anuncio del MSS (*Maximum Segment Size*) durante el establecimiento de la conexión (opción TCP incluida en los segmentos SYN).

El MSS anunciado por un extremo indica la cantidad máxima de datos de segmento TCP (sin incluir las cabeceras IP y TCP) que declara poder recibir. El valor habitual de 1460 bytes se obtiene con una MTU IP de 1500 bytes y cabeceras IPv4 y TCP de 20 bytes cada una, sin opciones.

Conviene notar que el MSS no garantiza por sí solo que el segmento atraviese toda la ruta sin exceder la MTU de algún enlace intermedio; para detectar o evitar ese problema se utilizan mecanismos como PMTUD o PLPMTUD.

#### <a id="ejemplo-de-diagnóstico-de-un-problema-de-mtu"></a>Ejemplo de diagnóstico de un problema de MTU

Supóngase que dos equipos pueden completar el establecimiento TCP y transferir datos pequeños, pero determinadas páginas o transferencias se quedan detenidas cuando se intercambian bloques grandes. Una posible causa es que un enlace intermedio tenga una MTU inferior a la que supone el emisor y que los mensajes ICMP necesarios para PMTUD estén filtrados. El paquete grande se descarta, el emisor no recibe la indicación de reducir su tamaño y la comunicación queda parcialmente bloqueada.

El diagnóstico debe comprobar, en orden, la MTU configurada en las interfaces, la MTU de los enlaces intermedios conocidos, la negociación MSS de TCP, la recepción de ICMPv4 *Fragmentation Needed* o ICMPv6 *Packet Too Big* y la posibilidad de realizar pruebas con tamaños de paquete controlados. En IPv4 pueden utilizarse pruebas con DF activado; en IPv6 deben respetarse las reglas de fragmentación en el origen y los mensajes *Packet Too Big*. Un fallo selectivo con paquetes grandes orienta hacia MTU/PMTUD, pero debe confirmarse mediante capturas y pruebas, ya que también puede deberse a filtrado, pérdida o problemas de ruta.

##### <a id="redes-con-vlan-ieee-802.1q"></a>Redes con VLAN (IEEE 802.1Q)

La etiqueta VLAN añade 4 bytes adicionales a la trama Ethernet. Aunque esta modificación incrementa el tamaño de la trama, muchos dispositivos mantienen una MTU IP efectiva de 1500 bytes mediante soporte para tramas ligeramente mayores.

![Tabla 3.2. Mecanismos relacionados con el tamaño de transmisión.](../assets/figuras/tabla-3-02.svg)

##### <a id="fragmentación-del-paquete-ip"></a>Fragmentación del paquete IP

En IPv4, un *router* puede fragmentar un paquete si el bit DF (*Don’t Fragment*) no está activado y la fragmentación está permitida. Aunque este mecanismo permite la transmisión, introduce sobrecarga adicional; los fragmentos se vuelven a ensamblar en el destino, no en cada *router* intermedio. En IPv6, los *routers* no fragmentan los paquetes: solo el nodo de origen puede hacerlo (RFC 8200).

##### <a id="enlaces-con-jumbo-frames"></a>Enlaces con jumbo frames

Permiten utilizar MTU superiores, generalmente de 9000 bytes o más.

Son habituales en centros de datos debido a que reducen la sobrecarga asociada a las cabeceras y mejoran la eficiencia en transferencias de grandes volúmenes de información.

La MTU importa porque los dispositivos de red, especialmente los *routers*, deben determinar qué acción realizar cuando un paquete supera el tamaño permitido por el enlace de salida.

Cuando un paquete excede la MTU disponible, el dispositivo puede fragmentarlo o, si la fragmentación no está permitida, descartarlo y avisar al emisor: Véase la Tabla 3.2.

### <a id="infraestructura-física"></a>3.5 INFRAESTRUCTURA FÍSICA

La comunicación en una red requiere una infraestructura física que permita la interconexión de todos sus componentes. Esta infraestructura está conformada por los elementos tangibles que soportan la transmisión de datos, más allá de los dispositivos activos encargados del procesamiento y direccionamiento de la información. La Figura 3.6 resume sus componentes.

![Figura 3.6](../assets/figuras/figura-3-06.svg)

Aunque con frecuencia se la considera un elemento secundario frente a los equipos activos, de ella depende el funcionamiento de toda la red. Su diseño e implementación determinan la confiabilidad, el rendimiento máximo alcanzable, la escalabilidad y la facilidad de mantenimiento de la red.

##### <a id="cables-de-red"></a>Cables de red

Incluyen medios de transmisión como:

- Par trenzado en categorías 5e, 6, 6A y 8 (ANSI/TIA-568), o en clases F y FA (ISO/IEC 11801).
- Fibra óptica monomodo y multimodo.
- Cable coaxial en aplicaciones específicas o heredadas.

La selección depende de la distancia, el ancho de banda, el entorno de instalación y las interferencias presentes.

##### <a id="conectores-y-terminaciones"></a>Conectores y terminaciones

Permiten la unión física entre los medios de transmisión y los dispositivos de red; los principales tipos incluyen:

- Conectores modulares 8P8C, denominados habitualmente RJ-45, para cableado de par trenzado.
- LC, SC y MPO para enlaces de fibra óptica.

Estos elementos deben cumplir especificaciones técnicas relacionadas con atenuación, pérdida de inserción y diafonía para garantizar la calidad de la transmisión.

##### <a id="racks-y-gabinetes"></a>Racks y gabinetes

Son estructuras normalizadas, generalmente de 19 pulgadas de ancho, utilizadas para alojar dispositivos activos de red, paneles de parcheo, sistemas de alimentación y otros elementos de infraestructura. Proporcionan organización, protección física y facilidad de mantenimiento.

##### <a id="canalizaciones-y-sistemas-de-cableado-estructurado"></a>Canalizaciones y sistemas de cableado estructurado

Incluyen tuberías, bandejas, ductos y otros elementos destinados a proteger y organizar el tendido de cables. Su correcta implementación evita daños físicos, reduce interferencias y facilita futuras ampliaciones de la infraestructura.

##### <a id="paneles-de-parcheo-patch-panels"></a>Paneles de parcheo (patch panels)

Son estructuras utilizadas para centralizar las terminaciones del cableado horizontal y simplificar la administración de las conexiones mediante latiguillos (*patch cords*); permiten reorganizar la infraestructura sin modificar el tendido permanente del cableado.

##### <a id="factores-de-diseño"></a>Factores de diseño

El diseño de una infraestructura física debe considerar múltiples factores técnicos y operativos.

Entre los principales se encuentran:

##### <a id="capacidad-requerida"></a>Capacidad requerida

La infraestructura debe dimensionarse considerando las necesidades actuales y futuras de ancho de banda. Por ejemplo, la instalación de cableado categoría 6A permite soportar velocidades de hasta 10 Gb/s en determinadas condiciones.

##### <a id="distancia-de-transmisión"></a>Distancia de transmisión

La distancia máxima depende del estándar Ethernet utilizado, el tipo de medio de transmisión y las características del enlace.

##### <a id="interferencia-electromagnética"></a>Interferencia electromagnética

En ambientes industriales o zonas con presencia de motores y equipos eléctricos, puede ser necesario utilizar fibra óptica o cableado blindado en lugar de UTP para reducir los efectos de las interferencias electromagnéticas.

##### <a id="escalabilidad-y-mantenimiento"></a>Escalabilidad y mantenimiento

El cableado estructurado debe permitir la incorporación de nuevos dispositivos, modificaciones de distribución y tareas de mantenimiento sin requerir reemplazar completamente la infraestructura existente.

#### <a id="estándares-de-cableado-estructurado"></a>Estándares de cableado estructurado

Los principales estándares utilizados en instalaciones de cableado estructurado incluyen:

- ANSI/TIA-568 (anteriormente TIA/EIA-568): norma de cableado estructurado para edificios comerciales que, entre otros aspectos, define el cableado de par trenzado y la terminación de conectores RJ-45.
- T568A y T568B: son los dos esquemas de terminación (asignación de colores a los pares) reconocidos por ANSI/TIA-568. La norma admite ambos; la selección debe ajustarse a las especificaciones del proyecto y a la instalación existente. En un cable directo se utiliza el mismo esquema en ambos extremos; la combinación de esquemas distintos produce un cable cruzado.
- ANSI/TIA-942: estándar para infraestructura de centros de datos que define cuatro niveles de rating (Rated-1 a Rated-4). Sus niveles describen objetivos de redundancia y mantenibilidad que guardan similitudes conceptuales con los niveles Tier del Uptime Institute, pero no deben considerarse equivalentes ni intercambiables.
- ISO/IEC 11801: estándar internacional para sistemas genéricos de cableado estructurado.

Una infraestructura deficiente, causada por cables con terminaciones incorrectas, etiquetado inadecuado, ausencia de holgura técnica o incumplimiento de estándares, puede provocar fallos intermitentes, errores de trama, negociación incorrecta de velocidad y desconexiones recurrentes.

### <a id="comunicación-en-la-red"></a>3.6 COMUNICACIÓN EN LA RED

El proceso de comunicación en una red no depende de un único elemento, sino de la interacción coordinada entre todos los componentes descritos anteriormente; cada dispositivo desempeña una función específica que, en conjunto, permite la transmisión efectiva de datos desde un origen hasta un destino.

La comunicación en red surge de la interacción entre dispositivos finales, dispositivos intermedios, interfaces de red e infraestructura física; la correcta integración de estos elementos permite establecer canales de comunicación.

#### <a id="flujo-de-comunicación-en-una-red-de-datos"></a>Flujo de comunicación en una red de datos

##### <a id="generación-de-datos-en-el-dispositivo-final"></a>1. Generación de datos en el dispositivo final

Una aplicación ejecutándose en un dispositivo final, como una estación de trabajo, genera los datos que serán transmitidos a través de la red.

El sistema operativo entrega esta información a la pila de protocolos de comunicación, basada generalmente en el modelo TCP/IP o, con fines académicos, en el modelo OSI.

En este proceso se realiza el encapsulamiento progresivo de la información en segmentos, paquetes y tramas, de acuerdo con la capa correspondiente.

##### <a id="encapsulamiento-y-transmisión-física"></a>2. Encapsulamiento y transmisión física

La interfaz de red (NIC) del dispositivo origen recibe la información preparada por las capas superiores y genera la trama correspondiente mediante el protocolo de enlace de datos.

Posteriormente, la NIC convierte la información en señales y las transmite por el medio: eléctricas en cobre, ópticas en fibra o de radiofrecuencia en el aire.

##### <a id="propagación-por-la-infraestructura-física"></a>3. Propagación por la infraestructura física

Las señales recorren la infraestructura de red compuesta por elementos como cables, conectores, paneles de parcheo, sistemas de distribución, entre otros componentes de cableado estructurado.

Durante este recorrido alcanzan los dispositivos intermedios encargados de procesar y reenviar la información; en las redes LAN, el primero suele ser un *switch* (Figura 3.7).

##### <a id="conmutación-o-reenvío-en-el-dispositivo-intermedio"></a>4. Conmutación o reenvío en el dispositivo intermedio

El dispositivo intermedio recibe la señal, la interpreta y extrae la información necesaria para determinar su destino.

Un *switch* analiza la dirección MAC de destino y consulta su tabla de direcciones MAC para reenviar la trama solo por el puerto correspondiente; si la dirección de destino aún no figura en la tabla (unicast desconocido), la inunda por todos los puertos de la VLAN, excepto el de entrada, hasta aprender dónde se encuentra.

Conviene conocer también los dispositivos heredados. El repetidor y el *hub* (concentrador) regeneran la señal y la retransmiten por todos sus puertos en la capa física, por lo que forman un único dominio de colisión; el *bridge* (puente), antecesor del *switch*, filtra tramas por dirección MAC en la capa de enlace. En el acceso de banda ancha, el módem o el ONT convierten la señal del medio del proveedor (cable coaxial, DSL o fibra) en Ethernet para la red del cliente.

Un *router* analiza la dirección IP de destino, consulta su tabla de enrutamiento y determina el siguiente salto hacia la red destino.

El dispositivo intermedio transmite nuevamente la información por la interfaz adecuada hacia el siguiente nodo de la trayectoria.

![Figura 3.7](../assets/figuras/figura-3-07.svg)

##### <a id="repetición-de-saltos-intermedios"></a>5. Repetición de saltos intermedios

El proceso realizado por los dispositivos intermedios se repite en cada punto de la ruta hasta que la información alcanza el último dispositivo de red antes del destino final.

Cada salto puede implicar operaciones de análisis, procesamiento, filtrado y reenvío, dependiendo del tipo de dispositivo y de las políticas configuradas.

##### <a id="entrega-al-dispositivo-destino"></a>6. Entrega al dispositivo destino

El dispositivo receptor obtiene la señal mediante su interfaz de red (NIC), posteriormente ejecuta el proceso de desencapsulación, eliminando progresivamente la información de control correspondiente a cada capa (cabeceras de enlace, de red y de transporte).

Finalmente, los datos originales son entregados al proceso o aplicación correspondiente.

Los componentes de red no operan de forma aislada: el comportamiento del conjunto depende de cómo se combinan sus funciones.

Al diseñar o diagnosticar una infraestructura conviene, por tanto, identificar primero qué componente cumple cada función y en qué punto del recorrido de los datos puede fallar.

**Ejemplo integrador.** Un usuario en una estación de trabajo abre una página web. La aplicación genera los datos, la pila de protocolos los encapsula (Tema 1) y la NIC construye la trama y la transmite por el cable.

El *switch* de acceso reenvía la trama por el puerto asociado a la MAC del *gateway* (Tema 5); el *router* consulta su tabla de enrutamiento y reenvía el paquete hacia el siguiente salto (Tema 6).

Cada enlace de la ruta aplica su propia MTU y su propio encabezado de capa 2. Al llegar al servidor de destino, la NIC receptora entrega la trama y se desencapsula hasta la aplicación.
