# <a id="glosario"></a>GLOSARIO

##### <a id="acl-access-control-list"></a>ACL (ACCESS CONTROL LIST)

Conjunto ordenado de reglas que determina qué tráfico de red es permitido o denegado, aplicado en *routers*, *switches* o *firewalls*. Filtra por dirección IP, puerto, protocolo y otros campos.

##### <a id="alta-disponibilidad-ha"></a>ALTA DISPONIBILIDAD (HA)

Capacidad de un sistema de red para permanecer operativo minimizando el tiempo de inactividad, mediante redundancia y mecanismos de conmutación automática ante fallos.

##### <a id="ancho-de-banda"></a>ANCHO DE BANDA

En comunicaciones analógicas, rango de frecuencias que ocupa o puede transmitir un canal, expresado en hercios (Hz). En redes digitales, el término suele emplearse informalmente para referirse a la capacidad de transmisión de un enlace, expresada en bits por segundo (bit/s), aunque no equivale estrictamente al rendimiento efectivo.

##### <a id="arpanet"></a>ARPANET

Red experimental desarrollada a finales de la década de 1960 y durante las siguientes décadas, precursora de Internet y uno de los primeros proyectos en demostrar la conmutación de paquetes en una red de alcance amplio.

##### <a id="backbone"></a>BACKBONE

Infraestructura principal que interconecta redes o segmentos y suele ofrecer una capacidad de transmisión elevada. Constituye la columna vertebral de una red empresarial, WAN o de un proveedor de servicios; sus prestaciones dependen de su diseño y tecnología.

##### <a id="bgp-border-gateway-protocol"></a>BGP (BORDER GATEWAY PROTOCOL)

Protocolo de enrutamiento exterior (EGP) que intercambia rutas entre sistemas autónomos (AS) mediante políticas configurables, fundamental para el funcionamiento de Internet.

##### <a id="bit"></a>BIT

Unidad mínima de información digital, que solo puede adoptar dos estados lógicos: 0 o 1. Base de toda codificación y transmisión en redes.

##### <a id="cidr-classless-inter-domain-routing"></a>CIDR (CLASSLESS INTER-DOMAIN ROUTING)

Método de asignación de direcciones IP que elimina las clases fijas (A, B, C) permitiendo prefijos de red de longitud variable (notación /X) y agregación de rutas.

##### <a id="codificación"></a>CODIFICACIÓN

Proceso de representar o transformar información en un formato determinado. En la transmisión digital, los esquemas de codificación de línea (p. ej., Manchester o NRZ) representan bits mediante patrones de señal; sus propiedades, como sincronización o detección de ciertas anomalías, dependen del esquema empleado.

##### <a id="dhcp-dynamic-host-configuration-protocol"></a>DHCP (DYNAMIC HOST CONFIGURATION PROTOCOL)

Protocolo cliente-servidor que asigna automáticamente direcciones IP, máscara, *gateway* y otros parámetros de configuración a dispositivos finales en una red.

##### <a id="dmz-demilitarized-zone"></a>DMZ (DEMILITARIZED ZONE)

Segmento o zona de red diseñada para alojar servicios accesibles desde redes externas y aplicar controles que separen esos servicios de otras áreas de la infraestructura. Su grado de aislamiento depende de la arquitectura y las políticas implementadas.

##### <a id="dns-domain-name-system"></a>DNS (DOMAIN NAME SYSTEM)

Sistema jerárquico y distribuido que traduce nombres de dominio legibles por humanos en direcciones IP (y viceversa), así como otros registros de servicio.

##### <a id="dominio-de-broadcast-1"></a>DOMINIO DE BROADCAST

Conjunto de interfaces y dispositivos dentro del alcance de difusión de capa 2: una trama *broadcast* se propaga por ese dominio, salvo que algún mecanismo la limite. Las VLAN se utilizan habitualmente para separar dominios de broadcast.

##### <a id="encapsulación-1"></a>ENCAPSULACIÓN

Proceso por el cual una capa de protocolo añade información de control, como encabezados y, en algunos casos, tráileres, a los datos recibidos de la capa superior. Esta información puede incluir direccionamiento, control o detección de errores, según el protocolo.

##### <a id="firewall-1"></a>FIREWALL

Sistema de seguridad que monitorea y filtra el tráfico de red entrante y saliente basándose en reglas predefinidas, pudiendo ser *stateful*, *proxy* o de nueva generación (NGFW).

##### <a id="gateway-1"></a>GATEWAY

Término que designa un dispositivo o sistema que conecta redes o permite alcanzar otro sistema o servicio. En una red IP, *default gateway* (puerta de enlace predeterminada) es la dirección del router a la que un host envía los paquetes destinados a redes que no conoce mediante rutas más específicas.

##### <a id="gre-generic-routing-encapsulation"></a>GRE (GENERIC ROUTING ENCAPSULATION)

Protocolo de tunelización que encapsula paquetes de cualquier protocolo de red dentro de paquetes IP, sin cifrado nativo, usado para transportar tráfico *multicast* o protocolos no IP.

##### <a id="igmp-internet-group-management-protocol"></a>IGMP (INTERNET GROUP MANAGEMENT PROTOCOL)

Protocolo que gestiona la pertenencia de dispositivos a grupos de *multicast* en redes IPv4, permitiendo a los *routers* reenviar tráfico solo a las redes con receptores interesados.

##### <a id="igmp-snooping-1"></a>IGMP SNOOPING

Funcionalidad de switches de capa 2 que examina mensajes IGMP para gestionar la distribución de tráfico *multicast* hacia puertos asociados con receptores, reduciendo la inundación de tráfico. Su comportamiento depende de la implementación y configuración.

##### <a id="ipsec-ip-security"></a>IPSEC (IP SECURITY)

Conjunto de protocolos que proporciona autenticación, integridad y cifrado a nivel de paquete IP (capa 3), operando en modo transporte o túnel, base de muchas VPN.

##### <a id="ipv4"></a>IPv4

Protocolo de Internet que utiliza direcciones de 32 bits (4 294 967 296 combinaciones posibles). La división entre prefijo de red y parte de host depende de la máscara o longitud de prefijo; su espacio de direcciones limitado es uno de los motivos del despliegue de IPv6.

##### <a id="ipv6"></a>IPv6

Protocolo de Internet que utiliza direcciones de 128 bits, proporcionando un espacio de direccionamiento muy amplio. Incluye mecanismos como SLAAC y un encabezado base simplificado respecto de IPv4; IPsec está definido para IPv6, pero su uso no es obligatorio.

##### <a id="latencia-1"></a>LATENCIA

Tiempo que tarda la información en recorrer un trayecto de red. La latencia de un paquete puede incluir retardos de propagación, transmisión, cola y procesamiento; las mediciones de ida y vuelta (RTT) abarcan el recorrido hacia el destino y el retorno.

##### <a id="microsegmentación-2"></a>MICROSEGMENTACIÓN

Técnica de seguridad que aísla cargas de trabajo individuales (máquinas virtuales, contenedores) mediante políticas granulares de comunicación, limitando movimientos laterales.

##### <a id="modelo-jerárquico-de-red"></a>MODELO JERÁRQUICO (DE RED)

Modelo de diseño que organiza una red empresarial en capas de acceso, distribución y núcleo (*core*). Es una arquitectura de referencia común, aunque no todos los diseños requieren implementar las tres capas por separado.

##### <a id="modulación-1"></a>MODULACIÓN

Proceso de variar una o más propiedades de una señal portadora (como amplitud, frecuencia o fase) de acuerdo con una señal de información, para transmitirla por un canal. Se utiliza en sistemas analógicos y digitales, incluidos sistemas inalámbricos.

##### <a id="mpls-multiprotocol-label-switching"></a>MPLS (MULTIPROTOCOL LABEL SWITCHING)

Tecnología de transporte y reenvío de paquetes basada en etiquetas, utilizada en redes de operadores y empresariales para implementar mecanismos como ingeniería de tráfico y VPN. Sus beneficios de rendimiento dependen del diseño y la implementación.

##### <a id="mss-maximum-segment-size"></a>MSS (MAXIMUM SEGMENT SIZE)

Cantidad máxima de datos (sin contar los encabezados TCP e IP) que un extremo TCP indica que puede recibir en un segmento. Se anuncia normalmente mediante la opción MSS en los segmentos SYN y ayuda a evitar que los segmentos TCP excedan el tamaño de paquete permitido en el trayecto.

##### <a id="mtu-maximum-transmission-unit"></a>MTU (MAXIMUM TRANSMISSION UNIT)

Tamaño máximo, en bytes, de la unidad de datos que puede transportar un enlace o interfaz en una transmisión, según la tecnología y configuración. En Ethernet convencional, el MTU de IP suele ser de 1500 bytes.

##### <a id="nat-pat"></a>NAT / PAT

NAT traduce direcciones IP entre espacios de direccionamiento. PAT (traducción de direcciones y puertos, también llamada NAT con sobrecarga) permite que varios dispositivos compartan una dirección IP, diferenciando las sesiones mediante puertos u otros identificadores de transporte.

##### <a id="nic-network-interface-card"></a>NIC (NETWORK INTERFACE CARD)

Interfaz que permite a un dispositivo conectarse a una red y transmitir o recibir datos mediante el medio correspondiente. En redes Ethernet o Wi-Fi suele utilizar una dirección MAC, que no necesariamente es permanente ni universalmente única en todos los contextos.

##### <a id="openvpn-1"></a>OPENVPN

Implementación de VPN de código abierto que utiliza TLS para el canal de control y mecanismos criptográficos configurables para proteger el tráfico, y puede operar sobre UDP o TCP. Las opciones criptográficas dependen de la versión y configuración.

##### <a id="ospf-open-shortest-path-first"></a>OSPF (OPEN SHORTEST PATH FIRST)

Protocolo de enrutamiento IGP de estado de enlace que calcula la ruta más corta mediante el algoritmo de Dijkstra, con convergencia rápida y soporte de áreas jerárquicas.

##### <a id="peering-1"></a>PEERING

Acuerdo entre redes independientes (sistemas autónomos) para intercambiar tráfico directamente, sin pasar por un intermediario de tránsito, reduciendo costos y latencia.

##### <a id="redundancia-2"></a>REDUNDANCIA

Incorporación de componentes, enlaces o servicios alternativos para reducir el impacto de fallos y mejorar la disponibilidad. La redundancia no elimina por sí sola los puntos únicos de fallo ni garantiza continuidad; requiere diseño, configuración, pruebas y operación adecuados.

##### <a id="rstp-rapid-spanning-tree-protocol"></a>RSTP (RAPID SPANNING TREE PROTOCOL)

Evolución de STP que reduce drásticamente los tiempos de convergencia (segundos o milisegundos) mediante *handshake* explícito y nuevos roles de puerto.

##### <a id="sase-secure-access-service-edge"></a>SASE (SECURE ACCESS SERVICE EDGE)

Modelo arquitectónico que combina capacidades de conectividad WAN y servicios de seguridad, como SD-WAN, FWaaS, SWG, CASB y ZTNA. Estas funciones pueden integrarse o consumirse mediante servicios distribuidos, frecuentemente en la nube, según la solución.

##### <a id="sd-wan-software-defined-wide-area-network"></a>SD-WAN (SOFTWARE-DEFINED WIDE AREA NETWORK)

Arquitectura WAN definida por *software* que abstrae los enlaces de transporte (MPLS, Internet, LTE) y permite enrutamiento dinámico basado en políticas y rendimiento de aplicaciones.

##### <a id="segmentación-corporativa-1"></a>SEGMENTACIÓN CORPORATIVA

División de la red empresarial en dominios lógicos (VLANs, subredes, VRF) para aislar tráfico, mejorar seguridad y limitar dominios de *broadcast*.

##### <a id="siem-security-information-and-event-management"></a>SIEM (SECURITY INFORMATION AND EVENT MANAGEMENT)

Plataforma que recopila, correlaciona y analiza eventos y *logs* de seguridad en tiempo real, facilitando la detección de incidentes y el cumplimiento normativo.

##### <a id="slaac-stateless-address-autoconfiguration"></a>SLAAC (STATELESS ADDRESS AUTOCONFIGURATION)

Mecanismo de IPv6 que permite a un host configurar direcciones a partir de prefijos anunciados por routers y de un identificador de interfaz, sin requerir un servidor DHCPv6 para la asignación de la dirección. La longitud y generación del identificador dependen del método y la configuración.

##### <a id="stp-spanning-tree-protocol"></a>STP (SPANNING TREE PROTOCOL)

Protocolo de capa 2 que evita bucles en redes conmutadas deshabilitando lógicamente enlaces redundantes, garantizando una topología activa libre de bucles.

##### <a id="subnetting"></a>SUBNETTING

Técnica de dividir una red IP en subredes más pequeñas tomando prestados bits de la porción de *host*, optimizando el espacio de direcciones y reduciendo dominios de *broadcast*.

##### <a id="switching"></a>SWITCHING

Proceso de reenvío de tramas en redes locales basado en direcciones MAC, utilizando una tabla de conmutación que aprende dinámicamente la ubicación de los dispositivos.

##### <a id="tcp-transmission-control-protocol"></a>TCP (TRANSMISSION CONTROL PROTOCOL)

Protocolo de transporte orientado a conexión que proporciona entrega ordenada y fiable de un flujo de bytes mediante números de secuencia, acuses de recibo y retransmisiones, e incorpora mecanismos de control de flujo y congestión.

##### <a id="throughput"></a>THROUGHPUT

Tasa efectiva de transferencia de datos alcanzada durante una medición o transmisión, normalmente expresada en bits por segundo o bytes por segundo. Puede ser menor que la capacidad nominal debido a sobrecarga de protocolos, congestión, pérdidas, retransmisiones y otros factores; las colisiones no son una causa general en todas las tecnologías de red.

##### <a id="tls-transport-layer-security"></a>TLS (TRANSPORT LAYER SECURITY)

Protocolo criptográfico que proporciona confidencialidad, integridad y autenticación para comunicaciones en Internet (HTTPS, SMTPS, etc.), sucesor de SSL.

##### <a id="traceroute-1"></a>TRACEROUTE

Herramienta de diagnóstico que intenta identificar los saltos de la ruta hacia un destino mediante sondas con valores TTL (IPv4) o Hop Limit (IPv6). Los resultados dependen de las respuestas de los dispositivos intermedios y pueden no mostrar todos los saltos.

##### <a id="trunking-802.1q"></a>TRUNKING (802.1Q)

Técnica que permite transportar múltiples VLANs a través de un solo enlace físico, mediante la inserción de una etiqueta (*tag*) en las tramas Ethernet.

##### <a id="udp-user-datagram-protocol"></a>UDP (USER DATAGRAM PROTOCOL)

Protocolo de capa de transporte no orientado a conexión que no garantiza entrega, orden ni control de flujo. Su encabezado reducido y la ausencia de mecanismos de retransmisión integrados pueden resultar útiles en aplicaciones que implementan sus propios mecanismos o toleran pérdidas, como ciertos servicios de VoIP, *streaming* y DNS.

##### <a id="vlan-virtual-local-area-network"></a>VLAN (VIRTUAL LOCAL AREA NETWORK)

Segmentación lógica de una red física que agrupa dispositivos en dominios de *broadcast* independientes, independientemente de su ubicación física.

##### <a id="vlsm-variable-length-subnet-mask"></a>VLSM (VARIABLE LENGTH SUBNET MASK)

Técnica que permite crear subredes de distintos tamaños dentro de una misma red, aplicando máscaras de longitud variable para optimizar el uso de direcciones.

##### <a id="vpn-virtual-private-network"></a>VPN (VIRTUAL PRIVATE NETWORK)

Tecnología que establece una conexión o túnel lógico entre sistemas o redes a través de otra infraestructura. Muchas VPN protegen el tráfico mediante cifrado y autenticación, pero las garantías de seguridad dependen del protocolo, la configuración y la implementación.

##### <a id="wireguard-1"></a>WIREGUARD

Protocolo VPN moderno de código reducido, alto rendimiento y criptografía actual (*Curve25519, ChaCha20-Poly1305*), diseñado para simplicidad y seguridad.

##### <a id="wireshark-1"></a>WIRESHARK

Analizador de protocolos que captura tráfico y permite examinar paquetes, encabezados, campos de protocolo y flujos de comunicación, sujeto a las interfaces, permisos y condiciones de captura.

##### <a id="zero-trust-1"></a>ZERO TRUST

Modelo de seguridad que elimina la confianza implícita basada en la ubicación, verificando continua y explícitamente cada solicitud de acceso, asumiendo que la red interna puede estar comprometida.

##### <a id="ztna-zero-trust-network-access"></a>ZTNA (ZERO TRUST NETWORK ACCESS)

Tecnología derivada de *Zero Trust* que proporciona acceso remoto seguro a aplicaciones específicas sin exponer la red completa, ocultando la infraestructura interna al cliente.

> Este glosario recoge los términos más representativos del documento y facilita la consulta rápida y el repaso de conceptos clave.
