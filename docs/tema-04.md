# <a id="tema-4"></a>TEMA 4

## <a id="direccionamiento-ip-y-subredes"></a>DIRECCIONAMIENTO IP Y SUBREDES

El direccionamiento IP es el mecanismo que permite identificar dispositivos y organizar la comunicación dentro de redes locales y globales. Los componentes del Tema 3 necesitan identificarse para comunicarse. El direccionamiento IP proporciona esa identificación lógica y es la base para segmentar y encaminar en los temas siguientes.

La evolución desde IPv4 hacia IPv6 responde al agotamiento del espacio de direcciones de 32 bits y a la necesidad de disponer de un espacio mucho mayor, simplificar la cabecera base e incorporar mecanismos de autoconfiguración. IPv6 facilita el direccionamiento global y evita que NAT sea necesario como solución al agotamiento de direcciones, pero no garantiza por sí mismo la comunicación extremo a extremo: los *firewalls*, las políticas de filtrado, el enrutamiento y la configuración de los sistemas pueden restringirla. IPv4 e IPv6 tampoco son directamente interoperables; durante la transición suelen coexistir mediante mecanismos como *dual stack*, túneles o traducción.

Dominar la representación binaria y decimal, la notación hexadecimal y los mecanismos de autoconfiguración es necesario para diseñar esquemas de direccionamiento eficientes, diagnosticar problemas de conectividad y planificar el crecimiento ordenado de una red. La Figura 4.1 presenta el mapa de las secciones del tema.

![Figura 4.1](../assets/figuras/figura-4-01.svg)

### <a id="ipv4-estructura-de-32-bits"></a>4.1 IPv4 ESTRUCTURA DE 32 BITS

El Protocolo de Internet versión 4 (IPv4) es el esquema de direccionamiento más utilizado en las redes de computadoras desde sus inicios. Su diseño permite interpretar una dirección de acuerdo con un prefijo de red y una parte restante, cuya separación depende de la máscara o longitud del prefijo configurado.

IPv4 utiliza direcciones de 32 bits, representadas generalmente en notación decimal punteada, para identificar interfaces en redes IP.

![Figura 4.2](../assets/figuras/figura-4-02.svg)

La unicidad depende del ámbito de direccionamiento: las direcciones públicas deben ser únicas globalmente para el enrutamiento público, mientras que las direcciones privadas pueden reutilizarse en redes distintas y una interfaz puede tener varias direcciones.

La longitud fija de 32 bits limita el espacio total de direcciones a 4 294 967 296 (![Fórmula](../assets/figuras/10002710000002AC000001D9D50FD973.svg), aproximadamente 4 295 millones).

La Figura 4.2 sitúa la máscara sobre los 32 bits: los bits en uno delimitan la parte de red y los restantes la parte de host, de modo que una misma dirección puede pertenecer a redes distintas según la máscara que se le aplique.

La estructura de una dirección IPv4 se compone de dos partes lógicas:

##### <a id="parte-de-red"></a>Parte de red

Identifica la red a la que pertenece el dispositivo. Todos los dispositivos de una misma red comparten el mismo prefijo de red.

##### <a id="parte-de-host"></a>Parte de host

Identifica la interfaz dentro de la subred, siempre que la dirección se haya asignado correctamente y no exista un conflicto.

![Tabla 4.1. Tipos de direcciones IPv4.](../assets/figuras/tabla-4-01.svg)

Cabe mencionar que la IANA agotó su inventario central de bloques IPv4 en febrero de 2011, aunque los registros regionales continuaron asignando direcciones durante años posteriores. El agotamiento de direcciones IPv4 ha impulsado el uso de técnicas como NAT (*Network Address Translation*) y la transición hacia IPv6.

Estos mecanismos no son soluciones equivalentes ni excluyentes: NAT permite reutilizar direcciones públicas y prolongar la vida útil de IPv4, mientras que IPv6 ofrece un espacio de direcciones mucho mayor.

En la práctica coexisten durante periodos prolongados, y la transición no está completada en todas las redes.

Las direcciones IPv4 se clasifican tradicionalmente en categorías funcionales. La Figura 4.3 y la Tabla 4.1 resumen las categorías de direcciones IPv4.

##### <a id="direcciones-públicas"></a>Direcciones públicas

Asignadas por la IANA (*Internet Assigned Numbers Authority*) a través de los registros regionales (RIR). Son únicas en Internet y permiten la comunicación global.

![Figura 4.3](../assets/figuras/figura-4-03.svg)

##### <a id="direcciones-privadas"></a>Direcciones privadas

Son direcciones reservadas para redes privadas y no se anuncian como prefijos de origen en el enrutamiento público de Internet.

El RFC 1918 define tres bloques: 10.0.0.0/8, 172.16.0.0/12 y 192.168.0.0/16.

Estos rangos pueden reutilizarse en organizaciones distintas; para acceder a Internet suelen utilizarse mecanismos de traducción de direcciones, proxies u otras pasarelas de borde.

##### <a id="direcciones-especiales"></a>Direcciones especiales

Incluyen el bloque de loopback 127.0.0.0/8 (por ejemplo, 127.0.0.1), la dirección de difusión limitada 255.255.255.255 y el bloque link-local 169.254.0.0/16, definido en el RFC 3927.

En Windows suele denominarse APIPA a la autoconfiguración de direcciones de ese último bloque.

Los *hosts* pueden autoconfigurar una dirección de ese bloque cuando no disponen de otra configuración IPv4; esta permite comunicación local en el enlace, pero no proporciona conectividad global.

Además de estas categorías, el espacio IPv4 reserva otros bloques. El bloque 224.0.0.0/4 está destinado a *multicast* (Tema 7); 100.64.0.0/10 (RFC 6598) es el espacio compartido de los operadores para CGNAT; y 192.0.2.0/24, 198.51.100.0/24 y 203.0.113.0/24 (RFC 5737) se reservan para documentación y ejemplos. Históricamente, el direccionamiento se organizaba en clases: la clase A (1.0.0.0–126.255.255.255, prefijo /8 por defecto), la B (128.0.0.0–191.255.255.255, /16) y la C (192.0.0.0–223.255.255.255, /24), además de la D (multicast) y la E (reservada). CIDR sustituyó este esquema para evitar el desperdicio de direcciones.

### <a id="binario-y-decimal"></a>4.2 BINARIO Y DECIMAL

La representación binaria es la forma en que los dispositivos interpretan las direcciones IP: una secuencia de 32 bits (unos y ceros). Para las personas resulta más práctica la representación decimal, que facilita su lectura e interpretación.

En la representación decimal, usada habitualmente por los usuarios, los 32 bits se dividen en cuatro octetos (grupos de 8 bits) y cada uno se convierte en un valor decimal comprendido entre 0 y 255. Comprender ambas notaciones y su equivalencia es condición para hacer *subnetting* (sección 4.3), configurar equipos manualmente y diagnosticar redes.

![Figura 4.4](../assets/figuras/figura-4-04.svg)

Ejemplo de conversión:

- Decimal: 192.168.1.10
- Binario: 11000000.10101000.00000001.00001010

Cada octeto se obtiene mediante la suma de potencias de dos. Para calcular la dirección de red se aplica una operación lógica **AND** entre cada bit de la dirección y el bit correspondiente de la máscara: 1 AND 1 produce 1; cualquier otra combinación produce 0. Por ejemplo, 192.168.10.70/26 utiliza la máscara 255.255.255.192; en el último octeto, 70 (01000110) AND 192 (11000000) = 64 (01000000), por lo que la dirección de red es 192.168.10.64/26. El bloque contiene 64 direcciones, desde .64 hasta .127; en una subred IPv4 convencional, .65–.126 son las direcciones de host y .127 es el broadcast.

- Primer octeto: 128 + 64 = 192
- Segundo octeto: 128 + 32 + 8 = 168
- Tercer octeto: 1
- Cuarto octeto: 8 + 2 = 10

La Figura 4.4 desarrolla paso a paso la conversión del octeto 168 y de la dirección completa. Esa equivalencia entre binario y decimal es la base para:

- Interpretar máscaras de red (por ejemplo, 255.255.255.0, equivalente a un prefijo de /24).
- Realizar operaciones lógicas AND entre la dirección IP y la máscara.
- Calcular direcciones de broadcast, rangos de hosts y subredes.
- Analizar direcciones IP durante tareas de diagnóstico.

Una habilidad práctica para cualquier profesional de redes consiste en convertir mentalmente entre binario y decimal los valores más comunes (0 a 255), especialmente aquellos correspondientes a potencias de dos y a los límites habituales de las subredes.

###### <a id="práctica-guiada-de-subnetting"></a>Práctica guiada de subnetting

Dada la red base *192.168.10.0/24*, se requieren 4 subredes de igual tamaño.

**Bits a prestar:** 4 subredes requieren 2 bits (2² = 4), por lo que el prefijo pasa de /24 a /26.

**Máscara:** /26 equivale a *255.255.255.192*.

**Tamaño de cada subred:** 2⁶ = 64 direcciones (62 hosts utilizables).

**Subredes resultantes:**

Las cuatro subredes resultantes son 192.168.10.0/26, 192.168.10.64/26, 192.168.10.128/26 y 192.168.10.192/26, con direcciones de *broadcast* .63, .127, .191 y .255 respectivamente; su estructura es análoga a la de la Tabla 4.2.

> **Comprobación:** el broadcast de cada subred es la dirección inmediatamente anterior a la red de la siguiente, y la última subred termina en el broadcast de la red original (.255).

### <a id="subnetting-y-segmentación-lógica"></a>4.3 SUBNETTING Y SEGMENTACIÓN LÓGICA

A medida que las redes crecen en tamaño, es necesario dividirlas en segmentos más pequeños para mejorar su administración, rendimiento y seguridad. Este proceso, denominado *subnetting* (subredes), consiste en dividir lógicamente una red IP en múltiples subredes más pequeñas.

![Tabla 4.2. División de 192.168.1.0/24 en cuatro subredes /26.](../assets/figuras/tabla-4-02.svg)

El *subnetting* crea múltiples subredes IP tomando bits de la porción de host para ampliar el prefijo de red y ajustar el tamaño de cada segmento a sus necesidades. Cuando cada subred se implementa en un segmento de capa 2 separado y el tráfico se enruta entre ellas, también se delimitan los dominios de broadcast y se simplifica la aplicación de políticas de control.

Esta técnica por sí sola no crea automáticamente esa separación en la capa de enlace.

#### <a id="objetivos-de-la-segmentación-lógica"></a>Objetivos de la segmentación lógica

##### <a id="reducir-la-congestión"></a>Reducir la congestión

Cuando las subredes se corresponden con segmentos de capa 2 separados, los dominios de broadcast más pequeños limitan la difusión innecesaria del tráfico.

##### <a id="mejorar-el-control-del-tráfico"></a>Mejorar el control del tráfico

Cuando las subredes se implementan en segmentos distintos, el tráfico entre ellas debe pasar por un dispositivo de capa 3, donde pueden aplicarse políticas de enrutamiento y filtrado.

##### <a id="facilitar-la-administración"></a>Facilitar la administración

La asignación de direcciones y la resolución de problemas se simplifican al trabajar con redes de menor tamaño.

##### <a id="aumentar-la-seguridad"></a>Aumentar la seguridad

Permite organizar departamentos o servicios en subredes independientes; para que ese aislamiento sea efectivo, debe acompañarse de límites de capa 2 y políticas de control de acceso apropiadas.

#### <a id="proceso-del-subnetting"></a>Proceso del subnetting

La Figura 4.5 resume el proceso en cinco pasos; conviene recorrerlo siempre en ese orden, porque la máscara se deriva de los requisitos de subredes y de hosts, y no al revés.

##### <a id="definir-la-dirección-de-red-base-y-su-máscara-original"></a>1. Definir la dirección de red base y su máscara original

Por ejemplo: 192.168.1.0/24.

![Figura 4.5](../assets/figuras/figura-4-05.svg)

##### <a id="determinar-el-requisito"></a>2. Determinar el requisito

Establecer el número de subredes necesarias o la cantidad de hosts requerida por cada subred.

##### <a id="calcular-los-bits-a-prestar"></a>3. Calcular los bits a prestar

Se toman prestados *n* bits de la porción de host para satisfacer el requisito de segmentación.

![Tabla 4.3. Lista de verificación del procedimiento de subnetting.](../assets/figuras/tabla-4-03.svg)

##### <a id="obtener-la-nueva-máscara-de-subred"></a>4. Obtener la nueva máscara de subred

Se suman los bits prestados a la máscara original. Por ejemplo, /24 + 2 bits = /26 (255.255.255.192).

##### <a id="enumerar-las-subredes-resultantes"></a>5. Enumerar las subredes resultantes

Calcular para cada subred la dirección de red, el primer host, el último host y la dirección de broadcast. Como ejemplo, la Tabla 4.2 muestra la red 192.168.1.0/24 dividida en cuatro subredes /26 (máscara 255.255.255.192), cada una con 64 direcciones, de las cuales 62 son utilizables.

El *subnetting* es necesario para diseñar redes IP, asociar una subred a cada VLAN y configurar el enrutamiento. Véase la Tabla 4.3.

### <a id="cidr-y-vlsm"></a>4.4 CIDR Y VLSM

La evolución de las redes impulsó la implementación de esquemas de direccionamiento más flexibles. CIDR (*Classless Inter-Domain Routing*) reemplazó el modelo tradicional basado en las clases A, B y C, permitiendo la agregación de rutas y la asignación de prefijos de cualquier longitud, sin limitarse a /8, /16 o /24.

La notación CIDR se define formalmente en el RFC 4632 (*Classless Inter-domain Routing (CIDR): The Internet Address Assignment and Aggregation Plan*, 2006), que deja obsoleto al RFC 1519 (1993).

![Figura 4.6](../assets/figuras/figura-4-06.svg)

Red base: 192.168.0.0/24.

- 60 hosts → /26 (64 direcciones): 192.168.0.0/26.
- 30 hosts → /27 (32 direcciones): 192.168.0.64/27.
- Enlace serial (2 hosts) → /30 (4 direcciones): 192.168.0.96/30. En enlaces IPv4 punto a punto compatibles también puede utilizarse /31 (RFC 3021), que proporciona dos direcciones utilizables sin reservar una dirección de red y otra de broadcast. El prefijo /32 identifica una sola dirección y se utiliza, entre otros casos, para rutas de host o interfaces de loopback; no representa una subred LAN convencional con hosts múltiples.

Las máscaras son diferentes, pero todas las subredes pertenecen a la misma red base.

Este esquema permite expresar redes de cualquier tamaño mediante la notación de prefijo (CIDR). La Figura 4.6 muestra cómo se reparten las direcciones de la red base.

**Diferencia entre CIDR y VLSM.** CIDR es el método de direccionamiento sin clases que representa redes mediante prefijos de longitud variable y permite anunciar o agregar bloques contiguos cuando se cumplen las condiciones de alineación y cobertura. VLSM es la técnica de planificación que utiliza diferentes longitudes de prefijo dentro de un bloque asignado para ajustar cada subred a su necesidad de direcciones. Están relacionados, pero no son sinónimos: CIDR describe el esquema de prefijos y agregación; VLSM describe cómo se subdivide un bloque con máscaras de distinto tamaño.

**Agregación de rutas.** Por ejemplo, las redes 192.168.0.0/24, 192.168.1.0/24, 192.168.2.0/24 y 192.168.3.0/24 pueden resumirse como 192.168.0.0/22 porque son cuatro bloques contiguos, alineados y cubren exactamente ese prefijo. Los routers aplican la regla de *longest prefix match*: cuando varias rutas coinciden con una dirección de destino, se utiliza la ruta coincidente con el prefijo más largo, es decir, la más específica. La agregación solo es válida si el bloque resumido no incluye redes que deban encaminarse por otro camino.

##### <a id="máscara-de-subred-de-longitud-variable"></a>Máscara de subred de longitud variable

VLSM (*Variable Length Subnet Mask*) es una técnica relacionada con CIDR que permite dividir una red en subredes con máscaras de distinta longitud, adaptando el tamaño de cada una a la cantidad real de hosts requerida, en lugar de utilizar una única máscara para todas las subredes.

##### <a id="reducción-del-desperdicio-de-direcciones"></a>Reducción del desperdicio de direcciones

Evita asignar una subred para 254 hosts (máscara /24) a un segmento que solo requiere unos cuantos dispositivos.

##### <a id="mayor-complejidad-de-planificación"></a>Mayor complejidad de planificación

Requiere un cálculo cuidadoso para evitar la superposición de rangos de direcciones y demanda soporte por parte de protocolos de enrutamiento sin clases (*classless*), como RIPv2, OSPF, EIGRP, IS-IS y BGP.

###### <a id="ejemplo-de-asignación-vlsm-ordenada"></a>Ejemplo de asignación VLSM ordenada

Sea la red *10.0.0.0/24* y los requerimientos: LAN A (100 hosts), LAN B (50 hosts), LAN C (20 hosts) y un enlace punto a punto (2 hosts). El criterio es asignar primero los segmentos más grandes y avanzar sin dejar solapamientos.

Véase la Tabla 4.4.

> **Verificación:** cada bloque comienza donde termina el anterior (.0–.127, .128–.191, .192–.223, .224–.227) y ninguno se superpone. Queda libre el espacio desde 10.0.0.228 para crecimiento futuro.

![Tabla 4.4. Asignación VLSM ordenada de 10.0.0.0/24.](../assets/figuras/tabla-4-04.svg)

### <a id="ipv6-estructura-de-128-bits"></a>4.5 IPv6 ESTRUCTURA DE 128 BITS

El crecimiento exponencial de los dispositivos conectados a Internet, junto con el agotamiento del espacio de direcciones IPv4, hizo necesario el desarrollo de un nuevo esquema de direccionamiento con una capacidad mucho mayor.

La aplicación práctica de IPv6 en una topología de red se muestra en el **Anexo II**.

El Protocolo de Internet versión 6 (IPv6), estandarizado en el RFC 8200 (que sustituye al RFC 2460), proporciona un espacio de direcciones de 128 bits, equivalente a aproximadamente ![Fórmula](../assets/figuras/10002E54000007390000021F07ABE968.svg).

![Figura 4.7](../assets/figuras/figura-4-07.svg)

Ese espacio alcanza para asignar múltiples direcciones a cada dispositivo sin riesgo de agotamiento previsible. IPv6 se diseñó para sustituir a IPv4.

##### <a id="tipos-de-direcciones-ipv6"></a>Tipos de direcciones IPv6

IPv6 define tres tipos de direcciones. Las direcciones *unicast* identifican una única interfaz y se subdividen por alcance: global unicast (2000::/3), enrutables en Internet; *link-local* (fe80::/10), válidas solo en el enlace local y presentes en toda interfaz IPv6; y *unique local* o ULA (fc00::/7, en la práctica fd00::/8), de uso privado dentro de una organización, equivalentes a las direcciones privadas de IPv4 (RFC 4193).

Las direcciones *multicast* (ff00::/8) identifican un grupo de interfaces y sustituyen por completo al *broadcast*, que no existe en IPv6; por ejemplo, ff02::1 designa a todos los nodos del enlace y ff02::2 a todos los routers. Cada interfaz se une además a su dirección *solicited-node* (ff02::1:ff00:0/104), usada por Neighbor Discovery para resolver direcciones de capa 2. Las direcciones *anycast* se asignan a varias interfaces y el paquete se entrega a la más cercana según el enrutamiento; se emplean, por ejemplo, en servidores DNS raíz. Por último, ::1/128 es la dirección de *loopback* y ::/128 la dirección no especificada.

Un esquema habitual de planificación IPv6 (por ejemplo, un sitio con prefijo /48 y subredes /64) puede representarse mediante tres partes. Esta división es un modelo frecuente, no una estructura obligatoria para todas las asignaciones IPv6; la Figura 4.7 la muestra con una dirección de ejemplo.

IPv6 ofrece un espacio de direcciones mucho mayor, una cabecera base simplificada y mecanismos de autoconfiguración como SLAAC. También contempla el uso de IPsec, pero su utilización no es obligatoria ni exclusiva de IPv6.

**Coexistencia y transición.** IPv6 no reemplaza automáticamente a IPv4 en una red existente. Durante la transición pueden utilizarse *dual stack* (ambos protocolos operan en paralelo), túneles (un protocolo se transporta encapsulado sobre otro) o mecanismos de traducción entre IPv4 e IPv6. La elección depende de la arquitectura, de los servicios disponibles y de la compatibilidad de los extremos; no existe interoperabilidad nativa directa entre paquetes IPv4 e IPv6.

#### <a id="características-principales-de-ipv6"></a>Características principales de IPv6

- Direcciones de 128 bits: en las subredes LAN convencionales suele utilizarse un prefijo de 64 bits y un identificador de interfaz de 64 bits. Esta división es habitual, pero no debe generalizarse a todos los tipos de prefijo o escenarios IPv6.
- Eliminación de la escasez de direcciones: permite una asignación amplia y jerárquica.
- Mayor eficiencia de enrutamiento: mediante la agregación de prefijos y tablas de enrutamiento jerárquicas.
- No requiere NAT para resolver la escasez de direcciones: al disponer de suficientes direcciones públicas, se restablece el modelo de comunicación extremo a extremo. Esto no elimina la necesidad de un *firewall* con estado.
- Encabezado simplificado: campos como el *checksum* y diversas opciones fueron eliminados o trasladados a encabezados de extensión.

##### <a id="identificador-de-interfaz"></a>Identificador de interfaz

En este esquema /64, los últimos 64 bits corresponden al identificador de interfaz. Otras longitudes de prefijo pueden utilizarse según el propósito y las especificaciones aplicables.

Puede derivarse de la dirección MAC mediante el mecanismo EUI-64, generarse de forma estable y opaca conforme al RFC 7217, o generarse de forma temporal y aleatoria conforme al RFC 8981 (que sustituye al RFC 4941).

Ejemplo de una dirección IPv6 completa: 2001:0db8:85a3:0000:0000:8a2e:0370:7334.

IPv6 no es solo una versión de IPv4 con direcciones más largas: modifica el formato de la cabecera, el tratamiento de la fragmentación, el uso de *multicast* y los mecanismos de autoconfiguración.

La coexistencia con IPv4 requiere mecanismos específicos, como *dual stack*, túneles o traducción; ambos protocolos no son directamente interoperables.

##### <a id="prefijo-de-enrutamiento-global"></a>Prefijo de enrutamiento global

Es la parte del prefijo asignada a la organización dentro del esquema de direccionamiento. La longitud asignada depende del proveedor, la política de asignación y el diseño de la red; /48 y /56 son tamaños comunes, no obligatorios.

##### <a id="identificador-de-subred"></a>Identificador de subred

En el ejemplo de un prefijo /48 subdividido en subredes /64, quedan 16 bits para el identificador de subred, lo que permite hasta 65 536 subredes. Esa cantidad depende de las longitudes de prefijo elegidas.

> **Nota.** La división en prefijo de sitio, identificador de subred e identificador de interfaz es un esquema de planificación ilustrativo, no una estructura obligatoria para todas las redes. La asignación concreta depende del prefijo recibido del proveedor y de la política de direccionamiento de cada organización.

### <a id="notación-hexadecimal-ipv6"></a>4.6 NOTACIÓN HEXADECIMAL IPv6

Las direcciones IPv6 tienen 128 bits; en binario serían demasiado extensas y en decimal, poco prácticas. La notación hexadecimal resuelve ese inconveniente y resulta más fácil de leer y manipular. El formato de las direcciones IPv6 divide los 128 bits en ocho bloques de 16 bits cada uno, expresados en base 16 (hexadecimal) y separados por dos puntos (:) (Figura 4.8).

![Figura 4.8](../assets/figuras/figura-4-08.svg)

#### <a id="reglas-básicas-de-la-notación"></a>Reglas básicas de la notación

- Cada bloque de 16 bits se representa mediante cuatro dígitos hexadecimales.
- Los dígitos hexadecimales utilizan los símbolos 0–9 y a–f. Aunque se aceptan letras mayúsculas y minúsculas, el RFC 5952 recomienda el uso de minúsculas.
- Ejemplo: fe80:0000:0000:0000:0202:b3ff:fe1e:8329.

Para simplificar la escritura, el estándar permite dos mecanismos de compresión:

##### <a id="regla-1."></a>Regla 1.

Eliminar los ceros a la izquierda de cada bloque.

Ejemplos: 0000 → 0, 0202 → 202.

##### <a id="regla-2."></a>Regla 2.

Comprimir una secuencia continua de bloques con valor cero, sustituyéndola por :**:.**

Esta operación solo puede aplicarse una vez por dirección para evitar ambigüedades. Además, el RFC 5952 recomienda comprimir la secuencia más larga de ceros y no utilizar :: para sustituir un único bloque de 16 bits en cero.

Aplicando ambas reglas al ejemplo anterior: fe80::202:b3ff:fe1e:8329.

![Tabla 4.5. Compresión de direcciones IPv6.](../assets/figuras/tabla-4-05.svg)

Ejemplos adicionales:

- Dirección de *loopback*: 0:0:0:0:0:0:0:1 → ::1.
- Dirección no especificada: 0:0:0:0:0:0:0:0 → ::.
- Prefijo de red: 2001:db8:1234:5678::/64.

**Expansión:** *2001:db8:a::10* contiene 3 grupos explícitos antes del *::* y 1 después, por lo que el *::* representa 4 grupos de ceros: *2001:0db8:000a:0000:0000:0000:0000:0010*.

> **Importante.** El doble dos puntos (*::*) solo puede utilizarse **una vez** por dirección; de lo contrario, la cantidad de grupos omitidos en cada caso sería ambigua.

### <a id="autoconfiguración-ipv6"></a>4.7 AUTOCONFIGURACIÓN IPv6

IPv6 permite configurar direcciones automáticamente mediante SLAAC, sin un servidor DHCPv6 que asigne la dirección. El *host* sigue necesitando recibir anuncios de *router* y realizar las comprobaciones pertinentes; según la red, DHCPv6 puede complementar la configuración.

Esto simplifica el despliegue y la administración, sobre todo en redes con movilidad o con dispositivos que requieren poca intervención. Mediante este mecanismo, un dispositivo puede generar automáticamente su propia dirección IPv6 dentro de una red, sin depender de un servidor central.

Existen dos métodos principales:

#### <a id="autoconfiguración-sin-estado-slaac"></a>Autoconfiguración sin estado (SLAAC)

Definida en el RFC 4862, SLAAC permite que un *host* configure una dirección IPv6 a partir de la información de prefijo anunciada por un *router* mediante mensajes ICMPv6 *Router Advertisement* y un identificador de interfaz (IID) generado según el método compatible con el sistema.

En las subredes convencionales con prefijo /64, el IID ocupa 64 bits.

- El *host* envía un mensaje ICMPv6 de tipo *Router Solicitation* (RS) para descubrir los *routers* disponibles en la red local.
- El *router* responde con un mensaje *Router Advertisement* (RA) que incluye, entre otros parámetros, el prefijo de red, normalmente de longitud /64.
- El *host* genera un identificador de interfaz (IID) de 64 bits mediante alguno de los siguientes métodos:
- Basado en EUI-64: se obtiene a partir de la dirección MAC de 48 bits, insertando los octetos FFFE y modificando el bit universal/local.
- Opaco o aleatorio: de forma estable y opaca conforme al RFC 7217, o de forma temporal y aleatoria conforme al RFC 8981 (que sustituye al RFC 4941, *Privacy Extensions for SLAAC*), con el propósito de mejorar la privacidad.
- El *host* combina el prefijo recibido (64 bits) con el IID generado (64 bits) para formar una dirección IPv6 completa y válida.

La Figura 4.9 muestra que la dirección formada no entra en uso de inmediato: antes de asignarla, el *host* verifica que ningún otro dispositivo la utilice en el mismo enlace.

Antes de utilizar la dirección, el *host* ejecuta el proceso de Detección de Direcciones Duplicadas (DAD, *Duplicate Address Detection*, RFC 4862), enviando un mensaje *Neighbor Solicitation* para verificar que la dirección generada no esté siendo utilizada por otro dispositivo del mismo enlace.

![Figura 4.9](../assets/figuras/figura-4-09.svg)

#### <a id="dhcpv6"></a>DHCPv6

DHCPv6 (RFC 8415) funciona de manera similar a DHCP para IPv4, aunque incorpora mecanismos específicos para IPv6.

Un servidor DHCPv6 puede asignar direcciones IPv6 o proporcionar solo información adicional de configuración, como servidores DNS. DHCPv6 puede operar en dos modalidades (Tabla 4.6), que se describen a continuación:

##### <a id="stateful"></a>Stateful

El servidor asigna direcciones IPv6 y mantiene información sobre las concesiones. La configuración concreta depende de las opciones habilitadas y de la política de la red.

##### <a id="stateless"></a>Stateless

Complementa a SLAAC proporcionando información adicional, como servidores DNS o NTP, sin asignar la dirección IPv6.

El *router* indica al *host* qué modalidad utilizar mediante los indicadores M (*Managed*) y O (*Other*) del mensaje *Router Advertisement*. De forma general, M=1 indica que hay configuración de direcciones disponible mediante DHCPv6 con estado; O=1 indica que hay otros parámetros disponibles mediante DHCPv6. Los indicadores orientan el comportamiento del host, pero la política concreta también depende del sistema operativo y de la configuración. DHCPv6 no distribuye la puerta de enlace predeterminada: el *host* aprende los routers predeterminados a partir de los mensajes RA, incluso cuando utiliza DHCPv6 para obtener una dirección.

El flujo típico comienza con el descubrimiento de routers mediante Router Solicitation (RS) o la recepción periódica de Router Advertisement (RA). El RA anuncia el prefijo y otros parámetros del enlace; el host puede formar una dirección mediante SLAAC, comprobarla mediante DAD y, si los indicadores y la política lo requieren, consultar DHCPv6 para obtener una dirección o información adicional. Neighbor Discovery también resuelve direcciones de enlace y detecta la disponibilidad de vecinos; no debe confundirse con DHCPv6.

La Tabla 4.6 compara los métodos de autoconfiguración. La autoconfiguración reduce la complejidad administrativa y es uno de los pilares del despliegue masivo de IPv6.

![Tabla 4.6. Métodos de autoconfiguración IPv6.](../assets/figuras/tabla-4-06.svg)

> **Nota.** SLAAC y DHCPv6 no son excluyentes en todas las redes: pueden combinarse, y los indicadores M y O del *Router Advertisement* determinan qué modalidad se anuncia.

### <a id="relación-redes-subredes-host"></a>4.8 RELACIÓN REDES-SUBREDES-HOST

El direccionamiento IP se basa en una estructura jerárquica que organiza los dispositivos en distintos niveles lógicos.

Esto es clave para diseñar, implementar y mantener redes eficientes, ya que permite dividir una dirección IP en segmentos que identifican la red principal, sus subdivisiones y los dispositivos individuales dentro de cada una de ellas.

Esta organización refleja la estructura administrativa y funcional de la red; los tres niveles se definen a continuación y se representan en la Figura 4.10.

#### <a id="red-principal"></a>Red principal

Corresponde al bloque de direcciones más amplio asignado a una organización o a un dominio de enrutamiento.

Por ejemplo: 10.0.0.0/8.

#### <a id="subred"></a>Subred

Es una subdivisión lógica de la red principal, creada mediante *subnetting* o VLSM; las subredes agrupan dispositivos con requisitos comunes de acceso, administración o seguridad.

Ejemplos: 10.1.0.0/16 y 10.2.0.0/16.

![Figura 4.10](../assets/figuras/figura-4-10.svg)

#### <a id="host"></a>Host

Es un sistema o dispositivo que participa en la comunicación de red. No debe confundirse con una dirección IP: un host puede disponer de varias interfaces y cada interfaz puede tener varias direcciones. En IPv4, las direcciones de host asignables dependen del prefijo y de las reglas del tipo de subred; en IPv6, una interfaz puede mantener simultáneamente direcciones globales, *link-local*, temporales u otras según la configuración.

Ejemplo: un servidor puede tener una interfaz Ethernet con 10.1.0.25/16 y una dirección IPv6 *link-local* en esa misma interfaz. La dirección IPv4 identifica el punto de conexión lógico dentro de su prefijo; no implica que el equipo solo tenga una dirección.

Dentro de una misma red base, un prefijo más largo toma prestados más bits para identificar subredes y deja menos bits para *hosts*; por el contrario, un prefijo más corto conserva más bits de *host*, pero genera menos subredes. Esta comparación solo es válida respecto de la misma red base: por sí sola, la longitud del prefijo describe el tamaño de cada red, no cuántas subredes existen.

##### <a id="fórmulas-clave"></a>Fórmulas clave

- Número de subredes posibles: ![Fórmula](../assets/figuras/100025D70000021F00000192DCC6F1B2.svg), donde n representa la cantidad de bits prestados de la porción de host.
- Número de hosts por subred: 2ᵐ − 2, donde m corresponde a los bits restantes para host.

En subredes IPv4 convencionales se restan dos direcciones, ya que una identifica la red y la otra corresponde al broadcast. Esta regla no debe aplicarse mecánicamente a todos los prefijos: en enlaces punto a punto IPv4 pueden utilizarse /31, con dos direcciones utilizables y sin dirección de red ni de broadcast (RFC 3021); /32 identifica una sola dirección y se emplea como ruta de host o loopback. Las redes /31 y /32 requieren interpretar el propósito del prefijo, no aplicar la fórmula general de una LAN.

IPv6 no utiliza una dirección de broadcast, por lo que no se aplica la regla de restar la dirección de red y la de broadcast usada en las subredes IPv4 convencionales.

No existe una fórmula universal de *hosts* asignables equivalente a 2ᵐ − 2 para todos los prefijos IPv6: las direcciones reservadas, *anycast* y las reglas de asignación dependen del tipo de subred y de su uso.

En particular, la dirección Subnet-Router *Anycast* se define en RFC 4291; esto no justifica restar automáticamente una dirección en todos los cálculos de capacidad IPv6.

##### <a id="beneficios-de-la-organización-jerárquica"></a>Beneficios de la organización jerárquica

- Escalabilidad: el enrutamiento permite resumir rutas a nivel de red o subred, reduciendo el tamaño de las tablas de enrutamiento.
- Mejor administración del direccionamiento: facilita la asignación de bloques de direcciones a departamentos, sedes o funciones específicas.
- Control eficiente del tráfico: el tráfico entre subredes puede filtrarse o priorizarse mediante ACL y mecanismos de QoS.
- Optimización del enrutamiento: los *routers* solo necesitan conocer rutas hacia redes y subredes, en lugar de mantener rutas individuales para cada *host*.

Cada bit que se destina a subredes se resta a los *hosts*, y a la inversa; por eso el esquema de direccionamiento debe dimensionarse según el crecimiento previsto de cada segmento y no solo según su tamaño actual.

Con las direcciones ya organizadas, el siguiente tema examina cómo se conmuta el tráfico dentro de cada red.

#### <a id="ejemplo-de-representación-jerárquica"></a>Ejemplo de representación jerárquica

Considérese la dirección *172.16.20.37/24* dentro de una red corporativa *172.16.0.0/16*. Véase la Tabla 4.7.

![Tabla 4.7. Representación jerárquica de una dirección IPv4.](../assets/figuras/tabla-4-07.svg)

El prefijo delimita la red, los bits prestados identifican la subred y los bits restantes identifican al *host*.
