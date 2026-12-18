# <a id="tema-11"></a>TEMA 11

## <a id="arquitectura-de-red-empresarial"></a>ARQUITECTURA DE RED EMPRESARIAL

La arquitectura de red empresarial define la estructura lógica y física mediante la cual una organización implementa, administra y amplía sus servicios de red. Su diseño influye directamente en el rendimiento, la disponibilidad, la seguridad y la capacidad de crecimiento de la infraestructura.

Los temas anteriores presentan las tecnologías de red de forma individual. La arquitectura empresarial las integra mediante criterios de disponibilidad, segmentación, redundancia y seguridad, y proporciona el marco para decidir cómo combinarlas.

Una arquitectura bien diseñada organiza los recursos mediante modelos jerárquicos, políticas de seguridad y mecanismos de redundancia, con el propósito de soportar aplicaciones críticas, usuarios distribuidos y servicios corporativos.

![Figura 11.1](../assets/figuras/figura-11-01.svg)

Los modelos empresariales tradicionales suelen adoptar arquitecturas jerárquicas con capas de acceso, distribución y núcleo (*core*).

Esta organización facilita la escalabilidad, simplifica la operación y permite delimitar los dominios de fallo. Sin embargo, también existen diseños de núcleo y distribución colapsados y arquitecturas especializadas para centros de datos.

En este tema se estudian las topologías y los diagramas de red, el modelo jerárquico, la alta disponibilidad, la redundancia, la segmentación corporativa y las zonas desmilitarizadas (DMZ). La Figura 11.1 presenta el mapa general.

### <a id="topologías-de-red"></a>11.1 TOPOLOGÍAS DE RED

La topología de red describe la forma en que los dispositivos y los enlaces se organizan dentro de una infraestructura de comunicaciones. Puede representar la disposición física de los equipos o la organización lógica de las conexiones y del flujo de información.

La elección de una topología influye en la disponibilidad, la escalabilidad, la tolerancia a fallos, el costo de implementación y la facilidad de administración. La Figura 11.2 muestra las topologías físicas básicas y la Tabla 11.1 compara sus ventajas y limitaciones.

#### <a id="topología-en-estrella"></a>Topología en estrella

Es una de las topologías predominantes en las redes Ethernet modernas. Todos los dispositivos se conectan a un nodo central, normalmente un *switch*.

En esta configuración, la falla de un enlace individual suele afectar únicamente al dispositivo conectado a él. Sin embargo, si falla el nodo central, puede interrumpirse la comunicación de todos los dispositivos que dependen de este.

Por esa razón, las redes empresariales pueden incorporar dispositivos centrales redundantes, enlaces alternativos y mecanismos de recuperación.

#### <a id="topología-en-bus"></a>Topología en bus

Utiliza un único medio de transmisión compartido al que se conectan todos los dispositivos.

Fue ampliamente utilizada en las primeras implementaciones Ethernet, como 10BASE2 y 10BASE5. Actualmente se considera obsoleta en las redes empresariales debido a sus limitaciones de escalabilidad, rendimiento y tolerancia a fallos.

Una interrupción del medio principal o una terminación incorrecta podía afectar la comunicación de todo el segmento.

![Tabla 11.1. Comparación de las topologías de red.](../assets/figuras/tabla-11-01.svg)

#### <a id="topología-en-anillo"></a>Topología en anillo

Los dispositivos se conectan formando un circuito cerrado. El tráfico circula siguiendo el mecanismo de transmisión definido por la tecnología utilizada.

Históricamente se empleó en tecnologías como *Token Ring*, FDDI y determinadas implementaciones de redes de transporte SONET/SDH.

Puede proporcionar mecanismos de recuperación ante fallos mediante caminos alternativos o protección del anillo. Sin embargo, su comportamiento depende del protocolo y de la arquitectura: no todos los anillos transmiten exclusivamente en una dirección ni ofrecen la misma capacidad de recuperación.

#### <a id="topología-en-malla"></a>Topología en malla

Cada dispositivo mantiene conexiones con varios nodos vecinos, creando múltiples caminos alternativos para el tráfico.

Puede implementarse de dos formas:

- **Malla completa:** todos los nodos están conectados directamente entre sí.
- **Malla parcial:** solo algunos nodos mantienen conexiones directas redundantes.

Es habitual en redes troncales, centros de datos y redes inalámbricas malladas. Su principal ventaja es la disponibilidad de caminos alternativos, aunque el costo y la complejidad aumentan conforme se agregan conexiones.

![Figura 11.2](../assets/figuras/figura-11-02.svg)

![Figura 11.3](../assets/figuras/figura-11-03.svg)

#### <a id="topología-en-árbol"></a>Topología en árbol

Organiza la infraestructura mediante una estructura jerárquica formada por múltiples segmentos conectados entre sí.

Esta topología permite distribuir los dispositivos en niveles y facilita la expansión de la red. Es habitual en arquitecturas empresariales organizadas mediante capas de acceso, distribución y núcleo.

Su principal limitación es la dependencia de los niveles superiores: una falla en un dispositivo o enlace troncal puede afectar a todos los segmentos que dependen de él, si no existen mecanismos de redundancia.

#### <a id="topología-lógica"></a>Topología lógica

La topología lógica describe cómo se organiza la comunicación entre los dispositivos, independientemente de su disposición física.

Puede representar aspectos como:

- Dominios de difusión (*broadcast*) en Ethernet.
- Redes virtuales (VLAN).
- Relaciones de comunicación entre subredes.
- Caminos lógicos definidos por protocolos de enrutamiento.
- Mecanismos de acceso al medio, como los utilizados históricamente por *Token Ring*.

En las redes Ethernet modernas, la topología física suele adoptar estructuras en estrella o árbol, mientras que la organización lógica se define mediante VLAN, subredes IP, protocolos de enrutamiento y políticas de comunicación.

Es importante distinguir la topología lógica de la segmentación: una VLAN define un dominio de difusión de capa 2, mientras que una subred IP representa un segmento de direccionamiento de capa 3. Su correspondencia es habitual, pero no constituye una equivalencia obligatoria en todos los diseños. La Figura 11.3 ilustra la diferencia entre organización física y lógica.

![Tabla 11.2. Topología física, de reenvío y lógica.](../assets/figuras/tabla-11-02.svg)

> **Nota:** SONET/SDH utiliza arquitecturas de anillo de transporte para proporcionar mecanismos de protección y resiliencia. No debe confundirse con una topología de LAN Ethernet. Las topologías de bus y anillo se presentan principalmente como modelos históricos o de aplicación específica.

Elegir correctamente la topología es uno de los primeros pasos del diseño de red, ya que condiciona la disponibilidad, el rendimiento y la capacidad de crecimiento. Una vez definida la organización de los dispositivos y enlaces, es necesario documentarla mediante diagramas. Véase la Tabla 11.2.

Estrella, malla o anillo describen la disposición, pero no bastan para explicar el funcionamiento de la red.

### <a id="diagramas-de-red"></a>11.2 DIAGRAMAS DE RED

Los diagramas de red son herramientas fundamentales para documentar, diseñar, operar y mantener una infraestructura de comunicaciones. Representan visualmente la relación entre dispositivos, enlaces, servicios y dominios de red, lo que facilita la comprensión de arquitecturas complejas. La documentación gráfica permite reducir los tiempos de resolución de incidencias, simplificar los procesos de expansión y proporcionar una referencia común para administradores, ingenieros y equipos de soporte.

La Figura 11.4 presenta los principales tipos de diagramas utilizados en redes empresariales.

#### <a id="diagrama-físico"></a>Diagrama físico

Representa la disposición real de los componentes dentro de la infraestructura. Resulta especialmente útil durante tareas de instalación, mantenimiento y sustitución de equipos. Normalmente incluye:

- *Racks* y gabinetes.
- Centros de datos y salas de comunicaciones.
- *Switches*, *routers* y *firewalls*.
- Puertos utilizados.
- Paneles de conexión.
- Tipos de cableado.
- Enlaces físicos y conexiones entre equipos.

Su propósito es mostrar dónde se encuentran los componentes y cómo están conectados físicamente.

#### <a id="diagrama-lógico"></a>Diagrama lógico

Describe la organización funcional de la red, independientemente de la ubicación física de los dispositivos. Suele incluir:

- Direccionamiento IP.
- Subredes.
- VLAN.
- Protocolos de enrutamiento.
- Relaciones de vecindad.
- Resúmenes de rutas.
- Segmentación de servicios.
- Políticas de comunicación.

Es especialmente útil durante el diseño, la configuración y la resolución de problemas de conectividad.

#### <a id="diagrama-topológico"></a>Diagrama topológico

Muestra las relaciones y conexiones entre los nodos de una infraestructura. Puede representar la jerarquía de dispositivos, los enlaces redundantes, los caminos alternativos y las relaciones de conectividad entre segmentos.

Su nivel de detalle puede variar: algunos diagramas muestran únicamente las conexiones principales, mientras que otros incorporan información sobre protocolos, interfaces y mecanismos de recuperación.

![Figura 11.4](../assets/figuras/figura-11-04.svg)

#### <a id="diagrama-de-flujo-de-datos"></a>Diagrama de flujo de datos

Muestra el recorrido que sigue la información entre usuarios, aplicaciones y sistemas. Por ejemplo:

*Cliente → Firewall → Balanceador → Servidor web → Base de datos*

Estos diagramas son especialmente útiles para analizar la seguridad, el rendimiento, las dependencias entre servicios y los riesgos asociados a los flujos de comunicación. La Tabla 11.3 resume el contenido y la aplicación de cada tipo de diagrama.

Como elementos básicos, los diagramas de red pueden incluir:

- *Routers* y *switches*.
- *Firewalls* y balanceadores de carga.
- Servidores y equipos cliente.
- Enlaces WAN y conexiones VPN.
- VLAN y subredes IP.
- Protocolos de enrutamiento.
- Mecanismos de alta disponibilidad.

También pueden incorporar información complementaria, como números de puerto, identificadores de VLAN, *gateways*, rutas por defecto y protocolos de redundancia como HSRP o VRRP.

La información representada debe corresponder al propósito del diagrama. Un esquema general de arquitectura no necesita mostrar todos los puertos y direcciones IP, mientras que un diagrama técnico de implementación puede requerir ese nivel de detalle.

![Tabla 11.3. Tipos de diagramas de red.](../assets/figuras/tabla-11-03.svg)

##### <a id="herramientas-de-diagramación"></a>Herramientas de diagramación

Entre las herramientas utilizadas para diseñar diagramas de red se encuentran:

- Microsoft Visio.
- draw.io (diagrams.net).
- Lucidchart.
- LibreOffice Draw.
- SolarWinds Network Topology Mapper.

El uso de simbología estandarizada, convenciones consistentes y etiquetas claras mejora la interpretación de los diagramas y facilita su mantenimiento.

Un diagrama actualizado permite comprender la infraestructura con mayor rapidez y reduce el tiempo necesario para implementar cambios, investigar incidencias o planificar ampliaciones.

### <a id="modelo-jerárquico"></a>11.3 MODELO JERÁRQUICO

El modelo jerárquico es una arquitectura ampliamente utilizada en redes empresariales porque simplifica el diseño, favorece la escalabilidad y facilita la administración.

Su principio consiste en dividir la infraestructura en capas funcionales con responsabilidades definidas. Esta organización permite distribuir las funciones de conectividad, agregación y transporte, además de facilitar la aplicación de políticas y el aislamiento de problemas.

La arquitectura clásica se compone de tres capas: acceso, distribución y núcleo (*core*). La Figura 11.5 representa el modelo y la Tabla 11.4 resume las funciones de cada capa.

![Figura 11.5](../assets/figuras/figura-11-05.svg)

#### <a id="capa-de-acceso"></a>Capa de acceso

Es la capa más cercana a los dispositivos finales y constituye el punto de entrada de usuarios, estaciones de trabajo, teléfonos IP, impresoras, cámaras y dispositivos IoT. Sus principales funciones son:

- Proporcionar conectividad a los dispositivos finales.
- Implementar VLAN para segmentar usuarios y servicios.
- Aplicar mecanismos básicos de seguridad, como *Port Security* y 802.1X.
- Suministrar alimentación mediante PoE cuando sea necesario.
- Aplicar políticas de acceso y clasificación de tráfico según el diseño.

En esta capa predominan los *switches* de acceso con alta densidad de puertos y capacidades de administración local.

![Figura 11.6](../assets/figuras/figura-11-06.svg)

#### <a id="capa-de-distribución"></a>Capa de distribución

Actúa como punto de agregación para múltiples *switches* de acceso y representa, en muchos diseños tradicionales, el límite habitual entre las funciones de capa 2 y capa 3. Sus responsabilidades incluyen:

- Enrutamiento entre VLAN.
- Aplicación de listas de control de acceso (ACL).
- Implementación de políticas de calidad de servicio (QoS).
- Agregación de enlaces troncales.
- Implementación de mecanismos de redundancia, como HSRP, VRRP o GLBP.
- Control y limitación de dominios de *broadcast*.
- Aplicación de políticas de encaminamiento y filtrado.

La capa de distribución concentra buena parte de las decisiones de control del tráfico y de aplicación de políticas corporativas.

![Tabla 11.4. Funciones de las capas del modelo jerárquico.](../assets/figuras/tabla-11-04.svg)

> **Aplicabilidad.** El modelo jerárquico es un patrón de diseño, no una regla obligatoria. Las arquitecturas colapsadas u otras variantes pueden ser adecuadas según la escala y los requerimientos de la organización.

#### <a id="capa-de-núcleo"></a>Capa de núcleo

El núcleo es la columna vertebral de la red empresarial. Está diseñado para transportar grandes volúmenes de tráfico con alta capacidad y baja latencia. Su objetivo es ofrecer conectividad rápida, confiable y de alta disponibilidad entre las distintas áreas de la infraestructura.

Las características habituales del núcleo incluyen:

- Enrutamiento y conmutación de alta velocidad.
- Baja latencia.
- Alta capacidad de procesamiento.
- Redundancia de dispositivos y enlaces.
- Convergencia rápida ante fallos.
- Diseño orientado a evitar interrupciones innecesarias.

A diferencia de la capa de distribución, el núcleo debe mantenerse relativamente simple, evitando funciones que puedan introducir procesamiento adicional o afectar el rendimiento.

Esto no significa que el núcleo no pueda aplicar políticas, sino que las funciones deben diseñarse cuidadosamente para evitar complejidad innecesaria en el segmento de mayor capacidad.

#### <a id="beneficios-del-modelo-jerárquico"></a>Beneficios del modelo jerárquico

Entre sus principales beneficios se encuentran:

- **Escalabilidad:** permite ampliar la infraestructura mediante crecimiento modular.
- **Aislamiento de incidencias:** facilita delimitar los problemas a una capa o segmento.
- **Disponibilidad:** permite incorporar redundancia entre capas y enlaces.
- **Seguridad:** facilita implementar políticas de acceso y filtrado en puntos definidos.
- **Rendimiento:** distribuye las funciones de procesamiento y transporte.

##### <a id="variantes-arquitectónicas"></a>Variantes arquitectónicas

En organizaciones pequeñas o medianas es habitual combinar las capas de distribución y núcleo en una única capa, denominada arquitectura de núcleo y distribución colapsados.

Este diseño reduce costos y complejidad, aunque debe dimensionarse de acuerdo con el tráfico y los requisitos de disponibilidad.

El modelo jerárquico de tres capas es una arquitectura de referencia, no una obligación para todas las redes. Algunas infraestructuras utilizan capa 3 directamente en el acceso u otras variantes según su escala y sus necesidades.

Dos criterios de dimensionamiento son relevantes en este modelo. La sobresuscripción (*oversubscription*) es la relación entre la capacidad de los puertos de acceso y la de los enlaces de subida; por ejemplo, 48 puertos de 1 Gb/s con dos enlaces de subida de 10 Gb/s implican una relación de 2.4:1 (48 Gb/s frente a 20 Gb/s). Una relación alta es aceptable en el acceso, pero debe disminuir hacia el núcleo. La planificación de capacidad debe considerar además el crecimiento previsto y las clases de tráfico que requieren QoS (voz, video y datos críticos), que se marcan en el acceso con DSCP y se respetan en la distribución y el núcleo.

La red inalámbrica forma parte de la capa de acceso: los puntos de acceso (AP) se conectan a *switches* de acceso con PoE y pueden administrarse mediante un controlador inalámbrico (WLC), local o en la nube, que centraliza la configuración, los canales y la potencia de transmisión, y asocia cada SSID a una VLAN.

En los centros de datos modernos también son habituales las arquitecturas *spine-leaf*, diseñadas para cargas virtualizadas, grandes volúmenes de tráfico este-oeste y entornos de nube de alta densidad.

La Figura 11.6 compara el modelo jerárquico tradicional con estas variantes arquitectónicas.

### <a id="alta-disponibilidad"></a>11.4 ALTA DISPONIBILIDAD

La alta disponibilidad (HA, *High Availability*) es la capacidad de una infraestructura de red para mantener la continuidad de los servicios y reducir las interrupciones ante fallos de *hardware*, *software*, enlaces o componentes de soporte.

Su objetivo es mantener los recursos accesibles el mayor tiempo posible, minimizando la duración y el impacto de las interrupciones.

En entornos empresariales, la disponibilidad es uno de los indicadores de calidad más importantes porque muchas aplicaciones dependen de una conectividad continua.

La disponibilidad suele expresarse como porcentaje de tiempo operativo durante un periodo determinado. La Tabla 11.5 presenta valores de referencia calculados sobre un año de 365 días.

![Tabla 11.6. MTBF y MTTR.](../assets/figuras/tabla-11-06.svg)

> **Nota:** los valores son aproximaciones calculadas sobre un año de 365 días. El tiempo de inactividad contractual puede excluir mantenimientos programados y depender de las condiciones específicas del SLA.

La disponibilidad de un sistema puede estimarse mediante distintos indicadores. Dos de los más utilizados para analizar la confiabilidad y la recuperación son MTBF y MTTR.

##### <a id="mtbf-mean-time-between-failures"></a>MTBF (Mean Time Between Failures)

Representa el tiempo medio de funcionamiento entre fallos consecutivos de un sistema reparable.

Un MTBF mayor suele indicar que los fallos ocurren con menor frecuencia, aunque su interpretación depende de las condiciones de operación y de la metodología de medición.

##### <a id="mttr-mean-time-to-repair"></a>MTTR (Mean Time To Repair)

Representa el tiempo medio necesario para reparar un componente o restaurar el servicio después de una falla. Un MTTR menor indica que el servicio puede recuperarse con mayor rapidez. Véase la Tabla 11.6.

![Tabla 11.5. Niveles de disponibilidad y tiempo de inactividad anual.](../assets/figuras/tabla-11-05.svg)

#### <a id="cálculo-aproximado-de-disponibilidad"></a>Cálculo aproximado de disponibilidad

En un sistema reparable, bajo condiciones de operación relativamente estables y considerando el tiempo de reparación, puede utilizarse la siguiente aproximación:

$$A_{i} = \frac{\text{MTBF}}{\text{MTBF} + \text{MTTR}} \times 100\,\%$$

Donde:

- **MTBF:** tiempo medio entre fallos.
- **MTTR:** tiempo medio de reparación.

Esta expresión estima la disponibilidad inherente del sistema bajo los supuestos indicados. No representa necesariamente la disponibilidad observada ni la disponibilidad contractual. La disponibilidad observada también puede verse afectada por mantenimientos, tiempos logísticos, fallos de causa común, errores de configuración y otros factores.

La Figura 11.7 muestra ambos conceptos sobre la línea de tiempo de un servicio.

![Figura 11.7](../assets/figuras/figura-11-07.svg)

> **Supuestos.** Las fórmulas de disponibilidad combinada suponen que los componentes fallan de forma independiente. En la práctica, las fallas comunes (energía, software, configuración) y el mantenimiento reducen la disponibilidad real del sistema respecto de la calculada.

Cuando varios componentes se combinan, la disponibilidad total depende de su arreglo. En serie, donde todos deben funcionar para que el servicio opere, la disponibilidad es el producto de las individuales: A = A₁ × A₂ × … × Aₙ; por ejemplo, dos equipos de 99.9 % en serie ofrecen 99.8 % (0.999 × 0.999 ≈ 0.998). En paralelo, donde basta con que uno funcione, la indisponibilidad total es el producto de las indisponibilidades individuales: A = 1 − (1 − A₁)(1 − A₂); dos equipos de 99.9 % en paralelo ofrecen 99.9999 % (1 − 0.001 × 0.001). Este valor es un límite superior, porque supone fallas independientes y no considera el tiempo de conmutación ni los puntos comunes de falla.

Diseñar para alta disponibilidad exige reducir los tiempos de recuperación, aumentar la confiabilidad de los componentes críticos y comprobar que los mecanismos de respaldo funcionen correctamente.

#### <a id="principios-de-diseño"></a>Principios de diseño

##### <a id="eliminación-de-puntos-únicos-de-fallo"></a>Eliminación de puntos únicos de fallo

Todo componente cuya falla pueda interrumpir un servicio crítico debe contar con mecanismos alternativos o una estrategia de recuperación adecuada.

##### <a id="convergencia-rápida-1"></a>Convergencia rápida

La infraestructura debe detectar los fallos y restablecer la conectividad en el menor tiempo posible, de acuerdo con los requisitos del servicio.

##### <a id="automatización-de-recuperación"></a>Automatización de recuperación

Los mecanismos de recuperación automática reducen la dependencia de la intervención humana y pueden disminuir los tiempos de interrupción.

##### <a id="monitoreo-continuo"></a>Monitoreo continuo

La supervisión permanente permite detectar degradaciones antes de que se conviertan en incidentes críticos.

##### <a id="pruebas-periódicas"></a>Pruebas periódicas

Los procedimientos de recuperación deben validarse regularmente para comprobar que funcionan en condiciones reales de fallo.

#### <a id="alta-disponibilidad-y-continuidad-operativa"></a>Alta disponibilidad y continuidad operativa

La alta disponibilidad no elimina los fallos: su propósito es reducir su impacto sobre los servicios. Por ello, forma parte de estrategias más amplias de continuidad del negocio y recuperación ante desastres.

Su alcance es limitado frente a determinados escenarios. Un diseño de alta disponibilidad puede proteger contra el fallo de un componente, pero no necesariamente contra un error de configuración replicado en ambos nodos, un incidente de seguridad que afecte a toda la infraestructura o la pérdida de un sitio completo.

Estos escenarios requieren controles adicionales, como copias de seguridad, recuperación ante desastres, separación geográfica y procedimientos de continuidad. El nivel de disponibilidad requerido debe alinearse con la criticidad de cada servicio. Alcanzar porcentajes más elevados suele implicar mayores costos, complejidad operativa y requisitos de infraestructura.

### <a id="redundancia-1"></a>11.5 REDUNDANCIA

La redundancia es una estrategia técnica que consiste en incorporar componentes, enlaces o rutas alternativas para reducir los puntos únicos de fallo y permitir la continuidad de los servicios cuando ocurre una interrupción.

Es uno de los pilares de la alta disponibilidad, porque permite mantener o recuperar la operación aunque fallen uno o varios elementos de la infraestructura. Según su implementación, la redundancia puede operar de forma simultánea con los componentes principales o permanecer en espera hasta que sea necesaria.

La redundancia no garantiza por sí sola la disponibilidad. Para que sea efectiva, los componentes alternativos deben estar correctamente configurados, supervisados y probados.

#### <a id="redundancia-de-dispositivos"></a>Redundancia de dispositivos

Consiste en incorporar equipos alternativos para reducir el impacto de la falla de un componente crítico y facilitar la continuidad operativa.

Entre los esquemas habituales se encuentran los modos activo-pasivo y activo-activo, representados en la Figura 11.8.

![Figura 11.8](../assets/figuras/figura-11-08.svg)

##### <a id="activo-pasivo"></a>Activo-pasivo

Un dispositivo procesa el tráfico mientras otro permanece en espera, preparado para asumir la operación en caso de fallo.

Ejemplos:

- HSRP.
- VRRP.
- Clústeres de *firewall* en modo activo-pasivo.
- Sistemas de almacenamiento con componentes de respaldo.

En estos esquemas, la recuperación depende de la detección del fallo, la transferencia de funciones y la sincronización de la información necesaria.

##### <a id="activo-activo"></a>Activo-activo

Múltiples dispositivos procesan tráfico simultáneamente y comparten la carga operativa. Ejemplos:

- Balanceadores de carga.
- Clústeres distribuidos.
- Arquitecturas de red con múltiples caminos activos.

El modo activo-activo puede aumentar la capacidad y la disponibilidad, pero exige mecanismos adecuados de distribución de tráfico, sincronización y control de fallos. Véase la Tabla 11.7.

![Tabla 11.7. Activo-activo y activo-pasivo.](../assets/figuras/tabla-11-07.svg)

#### <a id="otros-niveles-de-redundancia"></a>Otros niveles de redundancia

La Figura 11.9 resume los niveles en los que puede aplicarse la redundancia. Cada nivel protege contra un tipo de fallo distinto, por lo que duplicar uno de ellos no compensa la ausencia de otro.

##### <a id="redundancia-de-enlaces"></a>Redundancia de enlaces

Consiste en implementar múltiples conexiones físicas o lógicas entre dispositivos para mantener la conectividad ante la falla de un enlace individual.

Entre las tecnologías y mecanismos utilizados se encuentran:

- EtherChannel.
- LACP.
- ECMP.
- Enlaces WAN múltiples.
- *Multihoming* con varios ISP.

La redundancia efectiva depende de que los enlaces no compartan un mismo punto de fallo físico o lógico. Por ejemplo, dos conexiones que utilizan el mismo conducto, equipo intermedio o proveedor pueden quedar interrumpidas por una única incidencia.

Para evitar que STP bloquee enlaces redundantes entre dos *switches* de distribución se emplean tecnologías que los presentan como un único dispositivo lógico: el apilamiento (*stacking*), el *chassis* virtual (por ejemplo, VSS) y MLAG o vPC (*Multi-Chassis Link Aggregation*), que permiten formar un EtherChannel con enlaces hacia dos equipos físicos distintos. Así, ambos enlaces transportan tráfico y la falla de un equipo no interrumpe la agregación.

![Figura 11.9](../assets/figuras/figura-11-09.svg)

##### <a id="redundancia-de-rutas"></a>Redundancia de rutas

Permite que el tráfico disponga de caminos alternativos hacia un mismo destino.

Puede implementarse mediante:

- Protocolos de enrutamiento dinámico.
- Rutas estáticas flotantes.
- ECMP.
- MPLS *Fast Reroute*.
- Segment Routing.

La existencia de rutas alternativas no implica que el tráfico cambie automáticamente a ellas. Se requieren mecanismos de detección, selección y recuperación que permitan utilizar el camino disponible.

##### <a id="redundancia-eléctrica"></a>Redundancia eléctrica

Los equipos de red críticos pueden incorporar mecanismos de alimentación redundantes para evitar interrupciones provocadas por fallos energéticos.

Entre ellos se encuentran:

- Fuentes de alimentación redundantes.
- Sistemas UPS.
- Bancos de baterías.
- Generadores eléctricos.
- Circuitos de alimentación independientes.

La protección efectiva requiere evitar que los sistemas redundantes dependan de una misma fuente o instalación eléctrica vulnerable.

##### <a id="redundancia-de-componentes-internos"></a>Redundancia de componentes internos

Muchos equipos empresariales permiten duplicar elementos críticos dentro del mismo chasis, como:

- Supervisores.
- Módulos de control.
- Ventiladores.
- Módulos *fabric* de conmutación interna.

Estos mecanismos protegen frente a determinados fallos de componentes, pero no sustituyen la redundancia de equipos o sitios completos.

##### <a id="protocolos-y-tecnologías-asociadas"></a>Protocolos y tecnologías asociadas

Diversos protocolos y mecanismos contribuyen a implementar redundancia dentro de la infraestructura.

La Tabla 11.8 los organiza según su ámbito de aplicación.

Es importante distinguir las funciones de estos mecanismos:

- **STP, RSTP y MSTP:** previenen bucles de capa 2 mediante el control de caminos redundantes.
- **HSRP, VRRP y GLBP:** proporcionan mecanismos de redundancia para la puerta de enlace.
- **LACP:** permite negociar la agrupación de enlaces físicos compatibles.
- **ECMP:** distribuye tráfico entre rutas de igual costo.
- **BFD:** detecta rápidamente determinados fallos de conectividad, pero requiere la interacción con otros mecanismos para modificar el encaminamiento.
- **MPLS Fast Reroute y Segment Routing:** permiten implementar mecanismos de recuperación de trayectorias según la arquitectura utilizada.

La redundancia mejora la disponibilidad, pero también aumenta los costos, el consumo de recursos y la complejidad operativa.

![Tabla 11.8. Protocolos y tecnologías asociadas a la redundancia.](../assets/figuras/tabla-11-08.svg)

Un buen diseño equilibra esos factores para evitar arquitecturas innecesariamente complejas. Además, los componentes de respaldo deben mantenerse sincronizados, monitorizados y probados periódicamente para comprobar que pueden asumir la operación cuando ocurre una falla real.

La redundancia se demuestra mediante pruebas de recuperación, no únicamente por la existencia de equipos duplicados.

### <a id="segmentación-corporativa"></a>11.6 SEGMENTACIÓN CORPORATIVA

La segmentación corporativa consiste en dividir la infraestructura de red en dominios lógicos independientes para mejorar la seguridad, optimizar el rendimiento y simplificar la administración.

En lugar de operar como una única red plana, la organización se estructura en múltiples segmentos controlados mediante políticas específicas de acceso y comunicación. Al agrupar usuarios, aplicaciones, dispositivos y servicios según criterios funcionales, operativos o de seguridad, la segmentación puede reducir la superficie de ataque y limitar el alcance de un incidente.

Sin embargo, este efecto depende de que las políticas entre segmentos sean restrictivas y estén correctamente implementadas. La segmentación sin controles de comunicación adecuados puede limitarse a reorganizar la red sin proporcionar un aislamiento efectivo, es uno de los principios de las arquitecturas modernas de seguridad y un componente central de los modelos *Zero Trust*.

#### <a id="métodos-de-segmentación"></a>Métodos de segmentación

Los métodos de segmentación se diferencian por el nivel de aislamiento que proporcionan y por la forma en que se implementan. La Figura 11.10 los organiza según su granularidad y la Tabla 11.9 los compara.

##### <a id="vlan-1"></a>VLAN

Las VLAN permiten crear dominios de *broadcast* independientes dentro de una misma infraestructura física de conmutación. Ejemplos habituales son:

- VLAN de usuarios.
- VLAN de voz.
- VLAN de servidores.
- VLAN de gestión.
- VLAN de invitados.
- VLAN de videovigilancia.

La comunicación entre VLAN requiere enrutamiento de capa 3. Puede controlarse mediante ACL, políticas de *firewall* u otros mecanismos de filtrado.

Una VLAN proporciona separación lógica de capa 2, pero no debe considerarse por sí sola un mecanismo completo de seguridad.

##### <a id="subredes-ip"></a>Subredes IP

Cada segmento lógico suele asociarse a una subred independiente, lo que facilita la administración del direccionamiento, el enrutamiento y la aplicación de políticas. Por ejemplo:

- 10.10.10.0/24 para Finanzas.
- 10.20.20.0/24 para Recursos Humanos.
- 10.30.30.0/24 para Ingeniería.

La separación en subredes permite organizar el tráfico y aplicar controles de capa 3. Sin embargo, la comunicación entre ellas debe controlarse mediante políticas de enrutamiento y filtrado.

##### <a id="vrf-virtual-routing-and-forwarding"></a>VRF (Virtual Routing and Forwarding)

Las VRF permiten mantener múltiples tablas de enrutamiento independientes dentro de un mismo dispositivo. Proporcionan aislamiento lógico de los dominios de enrutamiento sin necesidad de utilizar infraestructura física separada.

Se emplean en redes multiempresa, proveedores de servicios, segmentación de redes de gestión y entornos de producción y desarrollo.

Una VRF separa las tablas de encaminamiento, pero no sustituye los controles de seguridad que puedan necesitar los servicios y sistemas conectados a ella.

##### <a id="microsegmentación"></a>Microsegmentación

Extiende el concepto de segmentación hasta cargas de trabajo individuales, máquinas virtuales, contenedores o aplicaciones específicas.

Las políticas se aplican directamente sobre los flujos de comunicación, independientemente de la ubicación física de los sistemas. Por ejemplo, puede configurarse una política para que un servidor web únicamente pueda comunicarse con un servidor de aplicaciones mediante TCP 8080, sin permitir conexiones generales hacia otros sistemas.

![Tabla 11.9. Métodos de segmentación corporativa.](../assets/figuras/tabla-11-09.svg)

![Figura 11.10](../assets/figuras/figura-11-10.svg)

#### <a id="beneficios-principales"></a>Beneficios principales

##### <a id="seguridad-3"></a>Seguridad

La segmentación puede limitar los movimientos laterales de un atacante y reducir el impacto de compromisos internos.

Su efectividad depende de las reglas de comunicación entre segmentos, la autenticación y los mecanismos de supervisión.

##### <a id="rendimiento-2"></a>Rendimiento

La reducción de dominios de *broadcast* puede disminuir el tráfico innecesario y mejorar la eficiencia de la red.

El efecto real depende del volumen de tráfico, el diseño de los segmentos y la capacidad de los dispositivos.

##### <a id="cumplimiento-normativo"></a>Cumplimiento normativo

Diversos estándares y marcos de seguridad contemplan la segmentación de entornos sensibles para proteger información crítica y limitar el acceso a los recursos.

Los controles específicos dependen de la normativa aplicable y del alcance del sistema.

##### <a id="administración"></a>Administración

Permite aplicar políticas diferenciadas según usuarios, dispositivos, aplicaciones o servicios.

##### <a id="escalabilidad-1"></a>Escalabilidad

Facilita el crecimiento de la infraestructura sin necesidad de rediseñar completamente la red existente.

Una segmentación bien diseñada mejora la seguridad, la administración y la capacidad de crecimiento de la infraestructura empresarial. Para conseguirlo, debe acompañarse de políticas explícitas, controles de acceso y supervisión continua.

### <a id="dmz-1"></a>11.7 DMZ

La DMZ (*Demilitarized Zone*) es un segmento de red especializado destinado a alojar servicios que deben ser accesibles desde redes externas, principalmente Internet, sin exponer directamente la infraestructura interna de la organización.

Su propósito es establecer una zona intermedia de seguridad donde los servicios públicos puedan operar bajo controles estrictos, reduciendo el riesgo de que un compromiso externo afecte a los sistemas corporativos. La DMZ es uno de los mecanismos utilizados en las arquitecturas perimetrales y forma parte de los principios de defensa en profundidad.

![Figura 11.11](../assets/figuras/figura-11-11.svg)

#### <a id="objetivos-de-una-dmz"></a>Objetivos de una DMZ

- Separar los servicios públicos de la red interna.
- Reducir la superficie de exposición.
- Limitar el movimiento lateral de atacantes.
- Controlar estrictamente los flujos de comunicación.
- Proteger los activos críticos de la organización.
- Facilitar la aplicación de políticas de seguridad específicas.

Entre los servicios que suelen ubicarse en una DMZ se encuentran:

- Servidores web públicos.
- Servidores DNS públicos.
- *Gateways* de correo electrónico.
- *Proxies* inversos.
- Balanceadores de carga.
- Portales VPN.
- Servicios de autenticación expuestos externamente.

La ubicación de cada servicio depende de su función, exposición, dependencias y requisitos de seguridad.

#### <a id="arquitectura-típica"></a>Arquitectura típica

Una implementación habitual utiliza un *firewall* con tres zonas principales:

- Zona externa: Internet.
- Zona intermedia: DMZ.
- Zona interna: LAN corporativa.

En esta arquitectura, el *firewall* controla las comunicaciones entre las tres zonas mediante políticas específicas.

La Figura 11.11 muestra esta disposición y las reglas generales de comunicación.

##### <a id="desde-internet-hacia-la-dmz"></a>Desde Internet hacia la DMZ

Se permite únicamente el acceso a los servicios públicos necesarios mediante puertos específicos.

Por ejemplo, puede autorizarse el acceso HTTP o HTTPS a un servidor web publicado, sin permitir conexiones generales hacia los demás sistemas de la DMZ.

##### <a id="desde-internet-hacia-la-red-interna"></a>Desde Internet hacia la red interna

El acceso directo debe permanecer bloqueado.

Los servicios internos no deben exponerse directamente a Internet. Cuando se necesita acceso remoto, deben utilizarse mecanismos específicos de autenticación, autorización y protección.

##### <a id="desde-la-red-interna-hacia-la-dmz"></a>Desde la red interna hacia la DMZ

Se permite la administración y la comunicación controlada según las necesidades operativas.

El acceso administrativo debe limitarse a los equipos, usuarios, protocolos y puertos autorizados.

##### <a id="desde-la-dmz-hacia-la-red-interna"></a>Desde la DMZ hacia la red interna

Solo se autorizan conexiones estrictamente necesarias y bajo políticas restrictivas.

Por ejemplo, si un servidor de la DMZ necesita consultar una base de datos interna, debe permitirse únicamente la comunicación requerida entre los sistemas, protocolos y puertos correspondientes.

No debe habilitarse conectividad general desde la DMZ hacia la red interna. La Tabla 11.10 resume los cuatro sentidos principales de comunicación entre las zonas.

![Tabla 11.10. Políticas de comunicación en una DMZ.](../assets/figuras/tabla-11-10.svg)

> **Nota:** la tabla presenta las cuatro relaciones principales entre las zonas. La comunicación desde la red interna hacia Internet también debe definirse mediante políticas específicas, normalmente con controles de salida y, cuando corresponda, NAT.

#### <a id="modelos-de-implementación"></a>Modelos de implementación

La DMZ puede implementarse mediante diferentes diseños. La Tabla 11.11 compara tres modelos habituales.

##### <a id="dmz-única"></a>DMZ única

Todos los servicios públicos comparten un mismo segmento de red. Es una implementación relativamente sencilla, adecuada para entornos pequeños o medianos.

Su principal limitación es que los servicios comparten el mismo dominio de exposición, por lo que puede requerirse segmentación adicional.

![Tabla 11.11. Modelos de implementación de una DMZ.](../assets/figuras/tabla-11-11.svg)

> **Referencias cruzadas.** Véanse el Tema 5 (VLAN y trunking), el Tema 8 (*firewalls*), el Tema 10 (WAN), el Tema 12 (microsegmentación) y el Tema 15 (laboratorio integral).

##### <a id="dmz-múltiple"></a>DMZ múltiple

Los servicios se distribuyen en diferentes zonas según su exposición o función. Por ejemplo, pueden existir segmentos separados para:

- Servidores web.
- Servidores de aplicaciones.
- Servicios externos.
- Socios o terceros.
- Servicios de administración.

Este diseño permite establecer políticas más específicas y reducir las posibilidades de comunicación entre sistemas que no necesitan interactuar.

##### <a id="dmz-transparente"></a>DMZ transparente

El *firewall* opera en modo puente y realiza funciones de inspección y filtrado sin modificar el direccionamiento IP de los sistemas protegidos.

Puede utilizarse cuando se necesita incorporar controles de seguridad sin rediseñar el direccionamiento de la infraestructura existente.

> **Nota:** estos modelos describen aspectos diferentes de la implementación. Una DMZ múltiple se refiere a la distribución de los servicios en varias zonas, mientras que una DMZ transparente describe el modo de operación del dispositivo de seguridad. Por tanto, no siempre son alternativas excluyentes.

#### <a id="controles-de-seguridad-recomendados"></a>Controles de seguridad recomendados

Entre los controles que pueden incorporarse en una DMZ se encuentran:

- *Firewalls* de nueva generación (NGFW).
- Sistemas de detección y prevención de intrusiones (IDS/IPS).
- Segmentación interna mediante VLAN y políticas de filtrado.
- Autenticación multifactor para la administración.
- Registro y monitorización centralizada.
- Gestión continua de vulnerabilidades.
- Actualización periódica de sistemas expuestos.
- Restricción de servicios y puertos innecesarios.
- Control de acceso administrativo.
- Supervisión de las comunicaciones entre la DMZ y la red interna.

Aunque las arquitecturas modernas incorporan modelos *Zero Trust*, SASE y servicios distribuidos en la nube, la DMZ sigue siendo un componente útil para proteger servicios expuestos y establecer límites de seguridad entre entornos públicos y privados.

Su eficacia depende de que las reglas de comunicación sean restrictivas, se mantengan actualizadas y se verifiquen periódicamente.
