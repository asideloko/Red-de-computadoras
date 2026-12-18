# <a id="tema-10"></a>TEMA 10

## <a id="infraestructura-wan-y-core"></a>INFRAESTRUCTURA WAN Y CORE

La infraestructura de red de área extensa (WAN, *Wide Area Network*) y la red troncal (*core* o *backbone*) constituyen la base de las comunicaciones entre ubicaciones geográficas distantes. Se utilizan tanto en organizaciones con múltiples sedes como en proveedores de servicios de Internet (ISP).

Estas infraestructuras deben proporcionar capacidad suficiente, disponibilidad, rendimiento y mecanismos de gestión del tráfico para transportar información entre redes y centros de datos distribuidos.

Las VPN estudiadas en el Tema 9 permiten conectar sedes a través de redes que la organización no controla. La infraestructura WAN proporciona los medios de transporte sobre los que pueden establecerse esas conexiones, mientras que el *core* concentra y distribuye grandes volúmenes de tráfico entre los distintos segmentos de la red.

![Figura 10.1](../assets/figuras/figura-10-01.svg)

En términos generales, una WAN interconecta redes ubicadas en distintas áreas geográficas. El *core* es la parte central de alta capacidad que transporta el tráfico agregado entre redes de acceso, distribución, centros de datos y otros puntos de interconexión.

Su diseño abarca distintos componentes y tecnologías:

- Enlaces físicos, como fibra óptica, radioenlaces y sistemas satelitales.
- Protocolos de enrutamiento y transporte.
- Mecanismos de ingeniería de tráfico, como MPLS y Segment Routing.
- Arquitecturas de gestión y control definidas por *software*, como SD-WAN.
- Sistemas de interconexión entre operadores, como el *peering*.

El acceso a la WAN puede basarse en distintos medios: líneas dedicadas o arrendadas punto a punto, servicios Metro Ethernet o Carrier Ethernet entregados por el operador, acceso de banda ancha por fibra (FTTH), cable o DSL, y enlaces móviles LTE o 5G. Históricamente se usaron tecnologías de conmutación de paquetes como X.25, Frame Relay y ATM, que fueron sustituidas por MPLS y Ethernet.

Este tema comienza con MPLS y SD-WAN, compara ambas tecnologías, describe la infraestructura *backbone* y los acuerdos de *peering*, y termina con las estrategias de migración desde redes MPLS hacia arquitecturas SD-WAN. La Figura 10.1 presenta el mapa general del tema.

### <a id="mpls"></a>10.1 MPLS

MPLS (*Multiprotocol Label Switching*) es una tecnología de transporte que utiliza etiquetas (*labels*) para dirigir el reenvío de paquetes dentro de un dominio MPLS.

Se integra con los mecanismos de encaminamiento IP para establecer y alcanzar las rutas por las que circulan los paquetes etiquetados. Como utiliza etiquetas insertadas entre la información de enlace y la carga de red, suele describirse didácticamente como una tecnología de «capa 2.5». Esta denominación es informal y no corresponde a una capa formal del modelo OSI.

MPLS surgió, entre otros objetivos, para simplificar y optimizar el reenvío de paquetes mediante conmutación de etiquetas. En las redes actuales se utiliza principalmente para:

- Ingeniería de tráfico.
- Construcción de redes privadas virtuales.
- Transporte multiservicio.
- Interconexión de sedes y centros de datos.
- Redes troncales de operadores.

En una red MPLS, los paquetes se clasifican al ingresar al dominio y se asocian a una clase de equivalencia de reenvío (*Forwarding Equivalence Class*, FEC). A partir de esa clasificación se les asigna una o varias etiquetas.

Los *Label Switching Routers* (LSR) del núcleo procesan normalmente la etiqueta superior de la pila para determinar el siguiente salto y la operación que deben realizar. Según la posición del dispositivo y la configuración, pueden sustituir una etiqueta por otra, añadir una nueva o retirar la existente.

Al llegar al extremo de salida, el paquete puede continuar su recorrido mediante el encaminamiento IP convencional o entregarse al servicio correspondiente.

MPLS permite construir trayectorias denominadas *Label Switched Paths* (LSP), por las que circulan los paquetes pertenecientes a una determinada FEC.

La Figura 10.2 representa el funcionamiento del reenvío mediante etiquetas.

Cada entrada de la pila MPLS ocupa 32 bits: una etiqueta de 20 bits, el campo TC (*Traffic Class*) de 3 bits, usado para calidad de servicio, el bit S (*Bottom of Stack*), que marca la última etiqueta de la pila, y un TTL de 8 bits con la misma función que el TTL de IP. La tabla que asocia la etiqueta de entrada con la operación y la etiqueta de salida se denomina LFIB. Para la calidad de servicio, el campo TC suele asignarse a partir del DSCP del paquete IP, lo que permite aplicar colas y prioridades por clase de tráfico.

En los servicios L3VPN, cada cliente se aísla en una VRF dentro del router PE. El *Route Distinguisher* (RD) vuelve únicos los prefijos que se solapan entre clientes y los *Route Targets* (RT) controlan qué rutas se importan y exportan entre VRF; MP-BGP transporta esta información entre los PE.

#### <a id="componentes-principales-2"></a>Componentes principales

##### <a id="ingress-lsr"></a>Ingress LSR

Es el *router* de entrada al dominio MPLS.

Clasifica el tráfico recibido, lo asocia a una FEC y añade las etiquetas correspondientes de acuerdo con las políticas de reenvío y el servicio utilizado.

##### <a id="lsr"></a>LSR

Son los dispositivos intermedios que participan en la conmutación de etiquetas.

Procesan la etiqueta superior de la pila y realizan la operación correspondiente para enviar el paquete al siguiente salto.

##### <a id="egress-lsr"></a>Egress LSR

Es el dispositivo de salida del dominio MPLS.

Retira la encapsulación MPLS que corresponda y entrega el tráfico al siguiente dominio o servicio.

En determinadas arquitecturas, la última etiqueta se elimina antes de que el paquete llegue al Egress LSR. Este mecanismo se conoce como *Penultimate Hop Popping* (PHP) y consiste en que el penúltimo salto retira la etiqueta antes de entregar el paquete al extremo de salida.

![Figura 10.2](../assets/figuras/figura-10-02.svg)

> **Plano de control y de reenvío.** La distribución de etiquetas (plano de control) es independiente de la operación de reenvío (plano de datos), que consulta únicamente la etiqueta.

#### <a id="operaciones-básicas"></a>Operaciones básicas

Véase la Tabla 10.1.

![Tabla 10.1. Operaciones de etiquetas en MPLS.](../assets/figuras/tabla-10-01.svg)

##### <a id="push"></a>Push

Añade una etiqueta a la pila MPLS.

Se utiliza, por ejemplo, cuando un paquete ingresa al dominio MPLS y debe asociarse a una FEC.

##### <a id="swap"></a>Swap

Sustituye la etiqueta superior por otra etiqueta.

Es la operación habitual de los LSR intermedios para reenviar el paquete hacia el siguiente salto.

##### <a id="pop"></a>Pop

Retira la etiqueta superior de la pila. Puede realizarla el dispositivo de salida o el penúltimo salto, según la configuración y el mecanismo de distribución de etiquetas.

#### <a id="protocolos-asociados"></a>Protocolos asociados

MPLS utiliza distintos protocolos y mecanismos para distribuir etiquetas, establecer trayectorias y transportar información de encaminamiento de los servicios.

##### <a id="ldp"></a>LDP

LDP (*Label Distribution Protocol*) distribuye asociaciones entre etiquetas y FEC entre LSR que establecen una relación de adyacencia. En las implementaciones convencionales, permite construir LSP siguiendo normalmente las rutas calculadas por el protocolo de enrutamiento IGP, como OSPF o IS-IS.

Por tanto, LDP distribuye las etiquetas necesarias para el reenvío, pero no está diseñado por sí mismo para establecer trayectorias explícitas con restricciones de ingeniería de tráfico.

![Tabla 10.2. Protocolos asociados a MPLS.](../assets/figuras/tabla-10-02.svg)

##### <a id="rsvp-te"></a>RSVP-TE

RSVP-TE (*Resource Reservation Protocol - Traffic Engineering*) extiende RSVP para establecer LSP mediante señalización y permitir la definición de trayectorias explícitas.

Puede utilizar restricciones como:

- Ancho de banda solicitado.
- Capacidad disponible en los enlaces.
- Caminos explícitos.
- Políticas de ingeniería de tráfico.

La señalización y reserva de recursos permiten controlar mejor la utilización de la red. Sin embargo, no debe interpretarse que RSVP-TE garantiza automáticamente un retardo máximo: las garantías de latencia dependen del diseño, los mecanismos de control, la disponibilidad de recursos y la implementación.

##### <a id="mp-bgp"></a>MP-BGP

MP-BGP (*Multiprotocol BGP*) amplía BGP para transportar información de encaminamiento de distintas familias de direcciones y servicios.

Se utiliza ampliamente en servicios MPLS VPN. Por ejemplo, en MPLS L3VPN permite intercambiar rutas VPN entre los *Provider Edge Routers* (PE) mediante atributos y etiquetas asociados al servicio.

También participa en arquitecturas L2VPN y EVPN, según el modelo de implementación.

La Tabla 10.2 resume los principales protocolos asociados a MPLS.

#### <a id="servicios-ventajas-y-limitaciones"></a>Servicios, ventajas y limitaciones

Entre los servicios habituales que utilizan MPLS se encuentran:

- **L3VPN:** permite conectar redes IP de distintos clientes mediante instancias de enrutamiento virtuales (VRF).
- **L2VPN:** proporciona servicios de conectividad de capa 2 entre ubicaciones.
- **VPLS:** permite ofrecer un servicio de LAN privada virtual entre distintas sedes.
- **Ingeniería de tráfico:** permite establecer trayectorias y distribuir flujos conforme a políticas de utilización de recursos.
- **Transporte multiservicio:** permite integrar distintos servicios sobre una infraestructura común.
- **Redes troncales:** se utiliza para transportar tráfico agregado en infraestructuras de operadores.

Entre sus ventajas se encuentran:

- Escalabilidad para redes de gran tamaño.
- Integración con servicios VPN de operador.
- Mecanismos avanzados de ingeniería de tráfico.
- Posibilidad de aplicar políticas de calidad de servicio.
- Amplia adopción en operadores de telecomunicaciones.
- Compatibilidad con distintas tecnologías de acceso y transporte.

Sin embargo, sus prestaciones dependen de la arquitectura y de las políticas implementadas. El uso de MPLS no garantiza por sí solo una latencia determinada ni una calidad de servicio específica. Estos resultados requieren dimensionamiento, clasificación del tráfico, asignación de prioridades, gestión de colas, control de congestión y acuerdos de nivel de servicio (SLA).

Entre sus limitaciones se encuentran:

- Complejidad de diseño y operación.
- Dependencia de infraestructura y servicios especializados.
- Costos que pueden ser superiores a los de determinados enlaces de Internet.
- Menor flexibilidad para integrar directamente algunos servicios *cloud-first*, si la arquitectura no se adapta.
- Dependencia de las condiciones y políticas del proveedor cuando se contrata como servicio administrado.

MPLS ha sido una tecnología ampliamente utilizada durante décadas en las WAN empresariales y en los *backbones* de operadores. Aunque actualmente comparte espacio con arquitecturas SD-WAN y otras tecnologías de transporte, continúa siendo relevante para infraestructuras que requieren conectividad administrada, ingeniería de tráfico y acuerdos de servicio definidos.

### <a id="sd-wan"></a>10.2 SD-WAN

SD-WAN (*Software-Defined Wide Area Network*) es una arquitectura que aplica principios de las redes definidas por *software* (SDN) a las comunicaciones WAN.

Su objetivo es simplificar la administración, optimizar el uso de diferentes enlaces de transporte y proporcionar visibilidad y control centralizados sobre el tráfico de una organización. En una WAN tradicional, las decisiones de encaminamiento suelen depender de protocolos distribuidos y configuraciones locales. SD-WAN incorpora mecanismos de gestión y control que permiten establecer políticas comunes para múltiples sedes y dispositivos.

Los dispositivos de borde aplican esas políticas y realizan el reenvío del tráfico de usuario. La distribución concreta de las funciones de control, gestión y orquestación depende de la arquitectura de cada fabricante.

Un principio central de SD-WAN es la abstracción del transporte: la plataforma administra distintos medios de conectividad mediante políticas comunes y puede seleccionar rutas según la aplicación, el estado de los enlaces y los requisitos definidos.

Esta abstracción no vuelve equivalentes a los enlaces. Cada medio conserva características propias de capacidad, latencia, pérdida, disponibilidad y costo.

Entre los transportes que puede utilizar una arquitectura SD-WAN se encuentran:

- MPLS.
- Internet de banda ancha.
- Fibra dedicada.
- LTE.
- 5G.
- Enlaces satelitales.

#### <a id="características-principales-1"></a>Características principales

La Tabla 10.3 relaciona las características de SD-WAN con sus aplicaciones prácticas.

##### <a id="orquestación-y-gestión-centralizadas"></a>Orquestación y gestión centralizadas

La configuración, supervisión y aplicación de políticas se administran desde plataformas centralizadas.

Estas herramientas permiten gestionar múltiples dispositivos, distribuir configuraciones y controlar el ciclo de vida de la infraestructura.

Debe distinguirse la gestión centralizada del control de la red: no todos los fabricantes agrupan estas funciones de la misma manera.

##### <a id="enrutamiento-basado-en-aplicaciones"></a>Enrutamiento basado en aplicaciones

Las decisiones de tráfico pueden basarse en criterios como:

- Tipo de aplicación.
- Dirección de origen y destino.
- Usuario o segmento.
- Nivel de prioridad.
- Requisitos de rendimiento.
- Políticas corporativas.

La identificación de aplicaciones puede utilizar información de los flujos, puertos, protocolos y mecanismos de inspección compatibles con la solución.

##### <a id="cifrado-integrado"></a>Cifrado integrado

Muchas implementaciones SD-WAN establecen túneles cifrados entre dispositivos de borde mediante IPsec u otros mecanismos criptográficos.

La protección efectiva depende del producto y de la configuración desplegada. No debe suponerse que todos los flujos quedan cifrados automáticamente ni que el cifrado es necesariamente de extremo a extremo hasta la aplicación final.

![Tabla 10.3. Características principales de SD-WAN.](../assets/figuras/tabla-10-03.svg)

> **Nota:** el cifrado depende de la solución y de la configuración desplegada. Deben verificarse los túneles activos, los algoritmos, la autenticación y los segmentos de tráfico protegidos.

##### <a id="zero-touch-provisioning"></a>Zero-Touch Provisioning

El aprovisionamiento sin intervención (*Zero-Touch Provisioning*, ZTP) permite incorporar dispositivos nuevos con una configuración manual reducida.

El dispositivo obtiene parámetros desde un servicio de aprovisionamiento u orquestación y se incorpora a la infraestructura después de completar los mecanismos de autenticación y validación correspondientes.

##### <a id="selección-dinámica-de-rutas"></a>Selección dinámica de rutas

Los dispositivos supervisan métricas como:

- Latencia.
- *Jitter*.
- Pérdida de paquetes.
- Disponibilidad.
- Capacidad o utilización del enlace.

La plataforma puede utilizar estas mediciones para seleccionar rutas de acuerdo con políticas previamente configuradas.

La ruta elegida no tiene por qué ser siempre la de menor latencia: puede depender de la prioridad de la aplicación, el costo del enlace, los umbrales de calidad y las reglas de la organización.

#### <a id="componentes-de-una-arquitectura-sd-wan"></a>Componentes de una arquitectura SD-WAN

Una arquitectura SD-WAN puede separar funciones de gestión, orquestación, control y reenvío de datos.

La Figura 10.3 muestra una distribución funcional simplificada. La división exacta de responsabilidades y la denominación de los componentes dependen del fabricante.

![Figura 10.3](../assets/figuras/figura-10-03.svg)

##### <a id="controlador"></a>Controlador

Participa en el plano de control y mantiene información sobre la topología, la conectividad y las rutas de la red.

Según la solución, puede distribuir información de encaminamiento, políticas y parámetros de conexión a los dispositivos de borde.

##### <a id="orquestador"></a>Orquestador

Gestiona funciones como:

- Incorporación y autenticación inicial de dispositivos.
- Coordinación entre componentes.
- Automatización del despliegue.
- Gestión del ciclo de vida.
- Distribución de parámetros de aprovisionamiento.

En algunas arquitecturas, las funciones de orquestación se integran con la plataforma de gestión.

![Tabla 10.4. Componentes de una arquitectura SD-WAN.](../assets/figuras/tabla-10-04.svg)

> **Nota.** Los nombres y la división de funciones varían entre proveedores; no son componentes idénticos en todas las soluciones.

##### <a id="plataforma-de-gestión"></a>Plataforma de gestión

Proporciona herramientas para configurar, supervisar y administrar los dispositivos y servicios SD-WAN.

Puede incorporar interfaces gráficas, plantillas de configuración, control de versiones, monitoreo y herramientas de diagnóstico.

##### <a id="dispositivos-de-borde"></a>Dispositivos de borde

Se ubican en sucursales, centros de datos o nubes públicas.

Transportan el tráfico de usuario, establecen los túneles del *overlay* y ejecutan las políticas de selección de rutas, seguridad y calidad de servicio. Entre las ventajas de SD-WAN se encuentran:

- Administración centralizada.
- Mayor visibilidad del tráfico.
- Selección dinámica de rutas.
- Integración de varios medios de transporte.
- Despliegue rápido de nuevas sedes.
- Posibilidad de optimizar los costos de conectividad.
- Mayor flexibilidad para conectarse a servicios en la nube.

Entre sus limitaciones se encuentran:

- Dependencia de la calidad de los enlaces subyacentes.
- Curva de aprendizaje para equipos acostumbrados a WAN tradicionales.
- Complejidad de migración desde infraestructuras heredadas.
- Dependencia de la disponibilidad de los componentes de gestión y control.
- Costos de licenciamiento, soporte y operación que varían según el fabricante.
- Necesidad de diseñar correctamente las políticas de seguridad y enrutamiento.

SD-WAN es uno de los enfoques utilizados en las arquitecturas WAN modernas y suele integrarse con modelos SASE (*Secure Access Service Edge*), políticas *Zero Trust* (Tema 12) y conectividad multinube. Véase la Tabla 10.4.

### <a id="mpls-y-sd-wan"></a>10.3 MPLS Y SD-WAN

MPLS y SD-WAN son dos enfoques diferentes para construir y operar una WAN.

MPLS es una tecnología de transporte basada en etiquetas, utilizada para crear trayectorias y prestar servicios de conectividad administrada.

SD-WAN es una arquitectura de gestión, control y selección de tráfico que puede utilizar distintos medios de transporte, incluido MPLS.

Por tanto, no son tecnologías estrictamente equivalentes ni mutuamente excluyentes. Una organización puede mantener circuitos MPLS y gestionarlos como parte de una arquitectura SD-WAN híbrida.

La Tabla 10.5 resume sus principales diferencias.

#### <a id="modelo-operativo"></a>Modelo operativo

MPLS utiliza una infraestructura de transporte basada en etiquetas. En los servicios de operador, la red es administrada total o parcialmente por el proveedor, mientras que el cliente define los requisitos de conectividad y las políticas correspondientes.

SD-WAN añade una capa de gestión y control basada en *software*, capaz de utilizar distintos enlaces y aplicar políticas de selección de rutas según el estado de la red y las necesidades de las aplicaciones.

SD-WAN no sustituye necesariamente al transporte MPLS: puede utilizarlo como uno de los enlaces disponibles.

#### <a id="transporte"></a>Transporte

MPLS suele contratarse como un servicio de conectividad administrado por un operador.

SD-WAN puede combinar distintos medios:

- MPLS.
- Internet de banda ancha.
- Fibra dedicada.
- LTE y 5G.
- Enlaces satelitales.

La elección depende de la disponibilidad, capacidad, costo y rendimiento de cada alternativa.

#### <a id="calidad-de-servicio"></a>Calidad de servicio

Los servicios MPLS pueden incorporar acuerdos de nivel de servicio (SLA) con parámetros como disponibilidad, latencia, pérdida de paquetes y, cuando corresponda, variación del retardo (*jitter*).

Las condiciones exactas dependen del contrato, de las clases de servicio y de los puntos de medición definidos por el proveedor.

SD-WAN supervisa los enlaces disponibles y puede seleccionar rutas según umbrales de calidad y políticas por aplicación. Algunas soluciones incorporan mecanismos adicionales, como corrección de errores, duplicación selectiva de paquetes o conmutación ante degradaciones.

Estos mecanismos pueden mejorar la experiencia de las aplicaciones, pero no convierten un enlace de Internet en un transporte con garantías equivalentes a las de un servicio administrado con SLA específicos. La capacidad y calidad del medio subyacente siguen siendo determinantes.

![Tabla 10.5. Comparación entre MPLS y SD-WAN.](../assets/figuras/tabla-10-05.svg)

#### <a id="disponibilidad-y-mantenimiento"></a>Disponibilidad y mantenimiento

La disponibilidad de un servicio puede analizarse mediante distintos indicadores.

En un sistema reparable, y bajo condiciones de operación relativamente estables, una aproximación de la disponibilidad inherente es:

![Fórmula](../assets/figuras/1000396B000013A00000040D604F6909.svg)

Donde:

- **MTBF (*****Mean Time Between Failures*****):** tiempo medio entre fallos.
- **MTTR (*****Mean Time To Repair*****):** tiempo medio de reparación.

Esta fórmula es una aproximación para sistemas reparables y no sustituye la disponibilidad observada ni la disponibilidad contractual. No contempla por sí sola todos los efectos de mantenimiento programado, fallos dependientes, redundancia, logística o tiempos administrativos.

La disponibilidad efectiva de una WAN también depende de la diversidad física de los enlaces, la independencia de los equipos, la detección de fallos y los mecanismos de recuperación.

#### <a id="seguridad-1"></a>Seguridad

MPLS proporciona aislamiento lógico del tráfico mediante la arquitectura de transporte y los servicios VPN que se implementen, pero no incorpora cifrado de forma nativa.

SD-WAN suele proteger las comunicaciones entre dispositivos de borde mediante IPsec u otros mecanismos criptográficos. Sin embargo, el cifrado debe verificarse en cada implementación y no debe confundirse con la seguridad integral de todos los dispositivos y aplicaciones conectados.

En ambos casos se necesitan autenticación, segmentación, políticas de acceso y monitoreo.

#### <a id="costos"></a>Costos

Los circuitos MPLS pueden tener costos superiores debido a los servicios administrados, la capacidad contratada y los acuerdos de nivel de servicio.

SD-WAN puede reducir los gastos de conectividad al combinar enlaces de Internet de menor costo con otros transportes. Sin embargo, deben incluirse también los costos de equipos, licencias, soporte, administración, seguridad y redundancia.

Por tanto, la reducción total de costos depende del diseño y del modelo comercial de la solución.

#### <a id="visibilidad-y-gestión"></a>Visibilidad y gestión

Las plataformas SD-WAN suelen ofrecer monitoreo por aplicación, usuario, enlace y ubicación, además de administración centralizada de políticas y configuraciones.

Las redes MPLS tradicionales dependen en mayor medida de las herramientas de gestión y visibilidad que proporciona el operador, aunque pueden complementarse con sistemas de supervisión propios de la organización.

##### <a id="casos-de-uso"></a>Casos de uso

MPLS continúa siendo adecuado para entornos que requieren conectividad administrada, clases de servicio y acuerdos de nivel de servicio específicos, como determinadas infraestructuras financieras, industriales o de operadores.

SD-WAN destaca en organizaciones distribuidas, conectividad *cloud*, estrategias multinube, optimización de costos y expansión de sucursales.

Una arquitectura híbrida permite combinar ambas tecnologías: MPLS puede transportar las aplicaciones críticas y SD-WAN puede gestionar la selección de rutas entre todos los enlaces disponibles.

### <a id="backbone-de-red"></a>10.4 BACKBONE DE RED

El *backbone* es la infraestructura central que transporta el tráfico agregado de una red de gran escala.

Constituye la columna vertebral sobre la que se apoyan las redes de acceso, distribución, centros de datos y servicios externos.

En una organización, puede conectar edificios, campus y centros de datos. En un operador de telecomunicaciones, enlaza ciudades, regiones y países.

Su diseño prioriza tres objetivos:

- Alta capacidad.
- Baja latencia.
- Alta disponibilidad.

La infraestructura debe transportar grandes volúmenes de tráfico sin convertirse en un cuello de botella para el resto de la red.

El término *core* suele utilizarse para designar la parte central de alta capacidad, mientras que *backbone* describe la infraestructura troncal que interconecta distintos segmentos o regiones. En muchas arquitecturas ambos términos se utilizan de forma cercana, aunque su alcance puede variar según el diseño.

#### <a id="topologías-habituales"></a>Topologías habituales

Un *backbone* puede organizarse mediante distintas topologías, entre ellas:

- Malla parcial.
- Malla completa.
- Anillo.
- Jerarquía de tres niveles: núcleo, distribución y acceso.
- Arquitecturas *spine-leaf*, frecuentes en centros de datos.

![Figura 10.4](../assets/figuras/figura-10-04.svg)

La Figura 10.4 muestra algunas de estas alternativas.

Cada topología representa un equilibrio entre costo, redundancia, cantidad de enlaces, complejidad de operación y disponibilidad de caminos alternativos.

Una arquitectura *spine-leaf* utiliza dispositivos *spine* y *leaf* conectados de manera estructurada para ofrecer conectividad entre servidores y otros equipos del centro de datos.

Conviene distinguir la topología del modo de redundancia. Una red *spine-leaf* puede implementarse con varios caminos disponibles y operar con diferentes mecanismos de distribución de tráfico, pero no constituye por sí misma una modalidad de redundancia activa-activa.

El modo activo-activo o activo-pasivo depende del diseño de los equipos, enlaces, clústeres y mecanismos de balanceo o recuperación. Véase la Tabla 10.6.

![Tabla 10.6. Criterios para comparar topologías de backbone.](../assets/figuras/tabla-10-06.svg)

La arquitectura empresarial asociada se trata en el Tema 11.

#### <a id="características-principales-2"></a>Características principales

##### <a id="alta-capacidad"></a>Alta capacidad

Los enlaces troncales utilizan tecnologías de alta velocidad capaces de transportar grandes volúmenes de tráfico.

En las redes modernas pueden emplearse interfaces Ethernet de decenas, cientos o más gigabits por segundo, dependiendo de la infraestructura y de los requisitos de capacidad.

##### <a id="redundancia"></a>Redundancia

Los elementos críticos se implementan de forma redundante para reducir los puntos únicos de fallo. Pueden utilizarse:

- Enlaces alternativos.
- Rutas físicas diversas.
- Equipos redundantes.
- Sistemas de alimentación independientes.
- Caminos de transporte alternativos.
- Mecanismos de recuperación ante fallos.

##### <a id="escalabilidad"></a>Escalabilidad

La arquitectura debe permitir ampliar la capacidad y agregar nodos, enlaces y servicios sin requerir rediseños importantes en cada etapa.

##### <a id="convergencia-rápida"></a>Convergencia rápida

Los mecanismos de recuperación ante fallos deben reducir el tiempo durante el cual una ruta o servicio permanece interrumpido.

La redundancia busca reducir o eliminar puntos únicos de fallo mediante componentes, enlaces o rutas alternativas capaces de asumir la operación cuando ocurre una interrupción.

Es uno de los pilares de la alta disponibilidad, aunque su sola presencia no garantiza continuidad. También deben considerarse los dominios de fallo comunes, la configuración, la detección de interrupciones, la transferencia de servicio y las pruebas periódicas.

#### <a id="componentes-del-backbone"></a>Componentes del backbone

##### <a id="core-routers"></a>Core Routers

Son dispositivos de alta capacidad diseñados para procesar y reenviar grandes volúmenes de tráfico.

Participan en el transporte entre regiones, centros de datos, redes de acceso y puntos de interconexión.

##### <a id="puntos-de-presencia-pop"></a>Puntos de presencia (PoP)

Los puntos de presencia (*Points of Presence*, PoP) son ubicaciones físicas donde una red troncal se conecta con redes de acceso, clientes, centros de datos y otros operadores.

Pueden alojar *routers*, equipos de transporte óptico y sistemas de interconexión.

##### <a id="sistemas-de-transporte-óptico"></a>Sistemas de transporte óptico

Son infraestructuras que permiten transportar grandes volúmenes de información entre nodos troncales.

Pueden incorporar multiplexación por longitud de onda, amplificación óptica, regeneración y otros mecanismos de transporte. Un *backbone* bien diseñado debe procurar continuidad operativa, escalabilidad y capacidad suficiente para soportar el crecimiento previsto de la red sin degradar el rendimiento.

Estos objetivos requieren dimensionamiento, redundancia, supervisión, diversidad de rutas y pruebas periódicas. La topología por sí sola no garantiza el cumplimiento de los requisitos.

![Figura 10.5](../assets/figuras/figura-10-05.svg)

#### <a id="tecnologías-utilizadas"></a>Tecnologías utilizadas

Entre las tecnologías y protocolos utilizados en redes troncales se encuentran:

- **Protocolos IGP:** IS-IS y OSPF permiten intercambiar información de enrutamiento dentro de un dominio autónomo y calcular rutas internas.
- **MP-BGP:** permite intercambiar información de rutas para múltiples familias y servicios. Puede utilizarse para VPN, EVPN y otros servicios de red.
- **Segment Routing:** permite definir trayectorias mediante una secuencia de segmentos. Puede implementarse sobre MPLS o IPv6.
- **Enlaces ópticos:** la fibra óptica es el medio predominante en muchas redes troncales por su capacidad, alcance y características de transmisión.
- **DWDM:** *Dense Wavelength Division Multiplexing* permite transportar múltiples longitudes de onda sobre una misma fibra óptica y aumentar la capacidad agregada del sistema.

La Figura 10.5 representa una arquitectura DWDM.

![Tabla 10.7. Tecnologías de un backbone.](../assets/figuras/tabla-10-07.svg)

##### <a id="tecnologías-de-transporte-y-servicios"></a>Tecnologías de transporte y servicios

Además de los mecanismos de enrutamiento, las redes *backbone* pueden utilizar distintas tecnologías de transporte y de prestación de servicios. Entre ellas se encuentran MPLS, Segment Routing MPLS (SR-MPLS), EVPN, VXLAN y Carrier Ethernet. La Tabla 10.7 resume sus funciones principales.

Es importante distinguir las funciones de estas tecnologías:

- IS-IS y OSPF son protocolos de enrutamiento interno.
- MP-BGP transporta información de rutas de múltiples servicios y familias de direcciones.
- Segment Routing define trayectorias mediante segmentos y puede utilizar etiquetas MPLS.
- EVPN proporciona mecanismos de control y distribución de información para servicios Ethernet.
- VXLAN proporciona encapsulación de tramas Ethernet sobre una infraestructura IP.

EVPN y VXLAN pueden trabajar conjuntamente: EVPN puede actuar como plano de control para distribuir información de conectividad, mientras VXLAN transporta las tramas mediante una infraestructura IP.

*Segment Routing* simplifica el plano de control: el router de entrada codifica la ruta como una lista ordenada de segmentos (identificadores de nodos o enlaces) dentro del propio paquete, de modo que los routers intermedios no mantienen estado por flujo. SR-MPLS representa los segmentos como etiquetas MPLS y SRv6 como direcciones IPv6 en un encabezado de extensión (SRH).

#### <a id="dwdm-y-capacidad-óptica"></a>DWDM y capacidad óptica

DWDM permite utilizar distintas longitudes de onda sobre una misma fibra óptica.

Cada longitud de onda puede transportar un canal independiente, lo que incrementa la capacidad agregada sin necesidad de instalar una fibra separada para cada canal.

La capacidad total depende de factores como:

- Número de canales ópticos.
- Separación entre longitudes de onda.
- Velocidad de transmisión por canal.
- Técnica de modulación.
- Distancia y características de la fibra.
- Amplificación y regeneración.
- Equipamiento óptico utilizado.

Por tanto, la capacidad agregada puede alcanzar varios terabits por segundo en determinadas infraestructuras, pero no es un valor universal de toda implementación DWDM.

### <a id="peering"></a>10.5 PEERING

El *peering* es un acuerdo de interconexión mediante el cual dos sistemas autónomos (AS) intercambian tráfico directamente entre sus redes. El objetivo es permitir que el tráfico destinado a la red de la otra parte se intercambie directamente, sin utilizar necesariamente un proveedor de tránsito IP para esa comunicación.

Las políticas acordadas determinan qué prefijos se anuncian, qué rutas se aceptan y qué tráfico se intercambia. Habitualmente, los participantes anuncian sus propias redes y las de sus clientes, pero el alcance exacto depende de las políticas y condiciones del acuerdo.

El intercambio de información de encaminamiento suele realizarse mediante BGP, como se estudió en la sección 6.5. El *peering* puede establecerse en un punto de intercambio de Internet (IXP) o mediante una interconexión privada entre dos redes.

No debe interpretarse que todo *peering* es gratuito. Pueden existir costos de instalación, puertos, enlaces, transporte y acuerdos comerciales. La modalidad económica depende del acuerdo entre los participantes.

![Figura 10.6](../assets/figuras/figura-10-06.svg)

#### <a id="tipos-de-peering"></a>Tipos de peering

##### <a id="peering-público"></a>Peering público

Se establece en un *Internet Exchange Point* (IXP), donde varias redes se conectan a una infraestructura compartida para intercambiar tráfico. El IXP proporciona la infraestructura de interconexión, que normalmente incluye una plataforma de conmutación Ethernet y los servicios necesarios para que los participantes establezcan sesiones BGP.

Esta modalidad facilita la interconexión con múltiples participantes a través de una conexión física al IXP.

La Figura 10.6 representa un ejemplo de interconexión en un IXP. En un IXP, los participantes pueden establecer sesiones BGP bilaterales entre sí o utilizar un servidor de rutas (*route server*) para facilitar el intercambio multilateral de rutas.

El servidor de rutas distribuye información de encaminamiento entre los participantes, pero normalmente no transporta el tráfico de datos entre sus redes.

##### <a id="peering-privado"></a>Peering privado

Se establece mediante una interconexión directa entre dos organizaciones, por ejemplo, mediante un enlace dedicado o una conexión dentro de una instalación de *colocation*.

Suele utilizarse cuando el volumen de tráfico o los requisitos de conectividad justifican una interconexión exclusiva.

#### <a id="modalidades-comerciales"></a>Modalidades comerciales

Además de la clasificación por infraestructura, los acuerdos de *peering* pueden distinguirse por sus condiciones comerciales:

- **Peering sin liquidación económica (*****settlement-free*****):** los participantes intercambian tráfico sin pagos directos por el volumen intercambiado, aunque pueden existir costos de infraestructura e interconexión.
- **Peering remunerado (*****paid peering*****):** una de las partes recibe una compensación económica por permitir el intercambio de tráfico bajo determinadas condiciones.

Estas modalidades comerciales son independientes de que la interconexión sea pública o privada.

##### <a id="ventajas-potenciales-del-peering"></a>Ventajas potenciales del peering

El *peering* puede ofrecer varias ventajas:

- **Reducción potencial de costos:** puede disminuir la dependencia del tránsito IP contratado a terceros. El ahorro depende del volumen, la ubicación y los costos de interconexión.
- **Posible reducción de latencia:** permite que el tráfico siga rutas más directas entre las redes participantes, aunque el resultado depende de la topología y de las políticas de encaminamiento.
- **Mayor control:** los operadores pueden aplicar políticas específicas de BGP sobre las rutas que anuncian y aceptan.
- **Mayor resiliencia:** la existencia de diversas relaciones de interconexión puede reducir la dependencia de un único proveedor.
- **Mejor distribución del tráfico:** puede facilitar la entrega de contenido y servicios cerca de las redes de los usuarios.

Estas ventajas no están garantizadas por el simple hecho de establecer una relación de *peering*. Dependen de la ubicación, la capacidad disponible, la topología, las políticas BGP y la calidad de las interconexiones.

Las relaciones entre sistemas autónomos suelen ser de tipo cliente-proveedor (el cliente paga tránsito) o entre pares. Las rutas aprendidas de un cliente se anuncian a todos, mientras que las de un par o un proveedor solo se anuncian a los clientes, para evitar que un AS actúe como tránsito gratuito. BGP no valida por sí mismo quién es el origen legítimo de un prefijo, por lo que un anuncio erróneo o malicioso puede desviar tráfico (secuestro de prefijos o *route leak*). Como mitigación se usan filtros basados en IRR, la validación de origen con RPKI y ROA, y las prácticas de la iniciativa MANRS.

##### <a id="requisitos-habituales"></a>Requisitos habituales

Entre los requisitos habituales se encuentran:

- Infraestructura compatible con BGP.
- Número de sistema autónomo (ASN).
- Direcciones IP y prefijos que puedan anunciarse legítimamente.
- Capacidad suficiente para intercambiar tráfico.
- Coordinación técnica entre los participantes.
- Políticas de filtrado y aceptación de rutas.
- Acuerdos operativos y comerciales claros.
- Monitoreo de las sesiones y de la capacidad de los enlaces.

En muchos casos, los participantes evalúan el volumen de tráfico, la distribución geográfica, la capacidad de red y el beneficio mutuo antes de establecer una relación de *peering*.

![Tabla 10.8. Peering público, peering privado y tránsito.](../assets/figuras/tabla-10-08.svg)

El crecimiento de los IXP y de las grandes plataformas de contenido ha convertido al *peering* en un elemento estratégico para mejorar la interconexión entre redes, distribuir tráfico y reducir la dependencia de rutas de tránsito indirectas.

> **Nota.** El peering no garantiza por sí solo rutas óptimas ni un rendimiento determinado.

#### <a id="relación-entre-peering-y-tránsito"></a>Relación entre peering y tránsito

El *peering* permite intercambiar tráfico entre redes específicas, mientras que el tránsito IP proporciona acceso a otras redes y destinos de Internet que no están cubiertos por acuerdos directos de interconexión. Un operador que contrata tránsito recibe conectividad hacia una parte amplia de Internet mediante un proveedor que puede anunciar rutas completas o proporcionar una ruta por defecto, de acuerdo con el servicio contratado.

En la práctica, muchos operadores mantienen simultáneamente relaciones de *peering* y contratos de tránsito. La Tabla 10.8 compara las tres modalidades principales.

### <a id="migración-de-mpls-hacia-sd-wan"></a>10.6 MIGRACIÓN DE MPLS HACIA SD-WAN

La migración desde una WAN basada exclusivamente en MPLS hacia una arquitectura SD-WAN es una transformación relevante en las redes empresariales. Sus objetivos habituales son:

- Ganar flexibilidad operativa.
- Optimizar los costos de conectividad.
- Aumentar la visibilidad del tráfico.
- Facilitar la integración con servicios en la nube.
- Automatizar la selección de rutas.
- Utilizar de manera coordinada distintos medios de transporte.
- Mejorar la resiliencia mediante enlaces redundantes.

Esta transición rara vez implica reemplazar MPLS de inmediato. Muchas organizaciones adoptan arquitecturas híbridas en las que ambas tecnologías coexisten durante un periodo prolongado, mientras se validan el rendimiento, la disponibilidad, la seguridad y los requisitos operativos. La estrategia debe considerar tanto los aspectos técnicos como los operativos, de modo que se minimice el impacto sobre las aplicaciones críticas y se preserve la continuidad del negocio. La Figura 10.7 representa las fases generales del proceso de migración.

#### <a id="objetivos-habituales-de-la-migración"></a>Objetivos habituales de la migración

Entre los objetivos habituales se encuentran:

- Reducir los costos de conectividad WAN.
- Aumentar el ancho de banda disponible.
- Mejorar la conectividad hacia servicios *cloud*.
- Simplificar la administración de sucursales.
- Obtener mayor visibilidad sobre aplicaciones y usuarios.
- Automatizar la selección y gestión de rutas.
- Aumentar la resiliencia mediante varios enlaces.
- Aplicar políticas coherentes en múltiples ubicaciones.

Los objetivos deben convertirse en indicadores verificables. Por ejemplo, pueden establecerse criterios de latencia, pérdida, disponibilidad, tiempo de recuperación, costo por sede y experiencia de usuario.

![Figura 10.7](../assets/figuras/figura-10-07.svg)

##### <a id="fase-1.-evaluación-y-planificación"></a>Fase 1. Evaluación y planificación

El proceso comienza con un análisis detallado de la infraestructura existente.

Conviene reunir, como mínimo:

- Inventario de sedes y enlaces WAN.
- Capacidad contratada en circuitos MPLS.
- Costos de conectividad y servicios asociados.
- Aplicaciones críticas para el negocio.
- Requisitos de latencia, *jitter* y pérdida de paquetes.
- Dependencias de servicios internos y externos.
- Requerimientos regulatorios y de seguridad.
- Direccionamiento IP y políticas de enrutamiento.
- Dependencias de DNS, autenticación y otros servicios corporativos.
- Mecanismos de redundancia y recuperación existentes.

También deben identificarse las aplicaciones que dependen de direcciones, rutas o servicios específicos de la infraestructura heredada.

Durante esta fase se definen los criterios de éxito, las sedes que pueden migrarse primero y los requisitos de reversión en caso de que el nuevo esquema no cumpla las condiciones establecidas.

##### <a id="fase-2.-implementación-híbrida"></a>Fase 2. Implementación híbrida

Una de las estrategias más comunes consiste en incorporar SD-WAN manteniendo la infraestructura MPLS existente.

Los dispositivos SD-WAN se despliegan en las sucursales y establecen túneles seguros sobre enlaces adicionales de Internet, fibra dedicada, LTE o 5G.

Durante este periodo:

- MPLS continúa transportando las aplicaciones críticas.
- Internet puede soportar tráfico menos sensible o servicios que se adapten a ese transporte.
- Las políticas de selección dinámica de rutas comienzan a operar.
- Se valida el comportamiento de los nuevos enlaces.
- Se comprueba la interoperabilidad con la infraestructura existente.
- Se verifican los mecanismos de seguridad, autenticación y segmentación.

Este enfoque permite comparar el comportamiento de las aplicaciones sobre distintos transportes y reduce el riesgo de interrumpir los servicios existentes.

##### <a id="fase-3.-pruebas-piloto-y-migración-gradual-de-aplicaciones"></a>Fase 3. Pruebas piloto y migración gradual de aplicaciones

Antes de migrar todas las sedes, es recomendable seleccionar un conjunto limitado de ubicaciones y aplicaciones para realizar pruebas piloto.

La selección debe representar condiciones reales de operación, por ejemplo, sedes con diferentes capacidades, tipos de acceso y requisitos de aplicación.

Durante las pruebas se verifican:

- Conectividad entre sedes.
- Selección dinámica de rutas.
- Comportamiento ante pérdida de enlaces.
- Recuperación y conmutación.
- Calidad de voz y videoconferencia.
- Acceso a aplicaciones corporativas.
- Seguridad de los túneles.
- Rendimiento de los servicios en la nube.
- Funcionamiento de DNS, autenticación y otros servicios dependientes.

Una vez validada la infraestructura, las aplicaciones pueden migrarse de manera progresiva.

Normalmente se priorizan el correo electrónico, la navegación web, las aplicaciones SaaS y los servicios de colaboración. Después se incorporan las más sensibles, como voz sobre IP, videoconferencia, sistemas transaccionales y aplicaciones industriales.

El monitoreo continuo permite verificar el cumplimiento de los objetivos de servicio y ajustar las políticas cuando sea necesario.

##### <a id="fase-4.-optimización-y-consolidación"></a>Fase 4. Optimización y consolidación

A medida que aumenta la confianza en la plataforma SD-WAN, parte de los circuitos MPLS puede reducirse o eliminarse.

Las decisiones dependen de:

- Calidad de los enlaces de Internet disponibles.
- Requisitos contractuales.
- Necesidades de redundancia.
- Criticidad de las aplicaciones.
- Resultados de las pruebas piloto.
- Costos totales de operación.
- Requisitos regulatorios y de seguridad.

Muchas organizaciones conservan algunos circuitos MPLS para servicios especialmente sensibles, mientras que otras migran por completo hacia arquitecturas basadas en Internet.

La retirada de un circuito MPLS debe efectuarse únicamente después de comprobar que las aplicaciones y servicios dependientes funcionan correctamente mediante los nuevos transportes.

También deben conservarse procedimientos de reversión mientras existan dependencias que puedan afectar la continuidad del negocio.

##### <a id="fase-5.-operación-continua"></a>Fase 5. Operación continua

Una vez completada la migración, la plataforma SD-WAN proporciona capacidades de supervisión y automatización.

Entre las funciones más útiles se encuentran:

- Monitoreo en tiempo real.
- Selección dinámica de rutas.
- Análisis de tráfico por aplicación.
- Gestión centralizada de políticas.
- Supervisión de la calidad de los enlaces.
- Detección de fallos y degradaciones.
- Integración con plataformas SASE.
- Automatización operativa.
- Gestión de cambios y actualizaciones.

La operación continua debe incluir revisiones periódicas de seguridad, capacidad, disponibilidad, rendimiento y cumplimiento de las políticas establecidas.

**Lista de verificación por fase**

- [ ] **Inventario:** sedes, enlaces, aplicaciones y dependencias documentados.
- [ ] **Línea base (*****baseline*****):** latencia, pérdida y uso de capacidad medidos antes del cambio.
- [ ] **Piloto:** sitios y aplicaciones de prueba definidos y validados.
- [ ] **Reversión (*****rollback*****):** procedimiento probado para volver al estado anterior.
- [ ] **Aceptación:** criterios de éxito acordados y verificados.
- [ ] **Monitoreo:** métricas y alertas activas en la nueva operación.
- [ ] **Documentación:** diagramas, configuraciones y procedimientos actualizados.

#### <a id="desafíos-habituales"></a>Desafíos habituales

##### <a id="calidad-variable-de-internet"></a>Calidad variable de Internet

A diferencia de los servicios MPLS administrados con SLA específicos, los enlaces públicos pueden experimentar fluctuaciones de rendimiento, congestión, pérdida de paquetes y cambios de latencia.

Para mitigarlos, las plataformas SD-WAN pueden incorporar mecanismos como:

- Selección dinámica de rutas.
- Conmutación automática ante degradaciones.
- Corrección de errores (FEC).
- Duplicación selectiva de paquetes.
- Balanceo de tráfico.
- Priorización por aplicación.

La eficacia de estos mecanismos depende de la solución, la configuración y la capacidad de los enlaces disponibles. No pueden compensar indefinidamente una infraestructura subyacente insuficiente.

##### <a id="direccionamiento-y-enrutamiento"></a>Direccionamiento y enrutamiento

La coexistencia temporal de varias tecnologías puede requerir ajustes en:

- Diseño de direccionamiento IP.
- Enrutamiento estático y dinámico.
- Redistribución de rutas.
- Políticas NAT.
- Segmentación de redes.
- Selección de rutas por aplicación.
- Prevención de bucles de enrutamiento.

Estos aspectos deben planificarse antes de la migración para evitar conflictos entre la infraestructura heredada y el nuevo *overlay*.

##### <a id="seguridad-2"></a>Seguridad

MPLS proporciona aislamiento lógico del tráfico, mientras que SD-WAN puede utilizar túneles IPsec u otros mecanismos criptográficos para proteger las comunicaciones sobre redes públicas.

Es necesario verificar:

- Autenticación de dispositivos.
- Cifrado de los túneles.
- Gestión de claves y certificados.
- Segmentación de tráfico.
- Políticas de acceso.
- Protección de los componentes de gestión y control.
- Monitoreo de eventos de seguridad.

La protección del *overlay* no sustituye la seguridad de los dispositivos finales ni la de los servicios internos.

##### <a id="capacitación-operativa"></a>Capacitación operativa

Administrar una plataforma SD-WAN exige conocimientos de automatización, orquestación centralizada, políticas de tráfico y análisis de aplicaciones.

Estas competencias pueden diferir considerablemente de las utilizadas en entornos WAN tradicionales.

Es recomendable capacitar a los equipos de operación, documentar los nuevos procedimientos y definir responsabilidades para la gestión de fallos, cambios y actualizaciones. La Tabla 10.9 resume los desafíos habituales y las acciones recomendadas.

![Tabla 10.9. Desafíos habituales de la migración a SD-WAN.](../assets/figuras/tabla-10-09.svg)

#### <a id="arquitectura-híbrida-de-referencia"></a>Arquitectura híbrida de referencia

Un modelo habitual combina:

- Un enlace MPLS para aplicaciones críticas o servicios que requieren conectividad administrada.
- Uno o más enlaces de Internet de alta capacidad.
- Enlaces adicionales LTE o 5G cuando se requiere redundancia.
- Dispositivos de borde SD-WAN en las sedes.
- Túneles IPsec para proteger el tráfico entre extremos.
- Políticas dinámicas de selección de rutas.
- Mecanismos de supervisión y conmutación ante fallos.

La Figura 10.8 representa una arquitectura híbrida de referencia.

Este enfoque permite aprovechar simultáneamente la conectividad administrada de MPLS y la flexibilidad de SD-WAN.

![Figura 10.8](../assets/figuras/figura-10-08.svg)

La evolución de las WAN empresariales no implica necesariamente la desaparición inmediata de MPLS. En muchos escenarios, SD-WAN actúa como una capa de gestión, control y automatización que coordina distintos medios de transporte, mientras MPLS continúa formando parte de la infraestructura disponible.

El resultado buscado es una red más flexible, con mayor visibilidad y capacidad de adaptación, sin comprometer los niveles de disponibilidad y rendimiento que requiere el negocio.
