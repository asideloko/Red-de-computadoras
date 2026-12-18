# <a id="tema-12"></a>TEMA 12

## <a id="arquitecturas-modernas-de-red"></a>ARQUITECTURAS MODERNAS DE RED

Las arquitecturas modernas de red evolucionan hacia modelos distribuidos, programables y centrados en la seguridad. La adopción de servicios en la nube, la virtualización, la automatización y el trabajo híbrido ha transformado la forma de diseñar, administrar y proteger las infraestructuras de comunicaciones.

Los modelos tradicionales se apoyaban principalmente en perímetros físicos y lógicos definidos, dispositivos especializados y configuraciones relativamente estáticas. Sin embargo, la distribución de usuarios, aplicaciones y datos entre centros de datos, sucursales y plataformas de nube ha reducido la eficacia de un perímetro único como referencia de seguridad.

Por esta razón, las arquitecturas actuales priorizan la agilidad, la escalabilidad, la automatización y la aplicación de políticas de acceso basadas en identidad, contexto y riesgo.

![Figura 12.1](../assets/figuras/figura-12-01.svg)

En este tema se estudian las principales tecnologías y enfoques que permiten esta evolución: redes en la nube (*Cloud Networking*), seguridad de confianza cero (*Zero Trust*), acceso de confianza cero a la red (ZTNA), acceso seguro en el borde (SASE), microsegmentación y modernización de redes mediante automatización, programabilidad y virtualización. La Figura 12.1 presenta el mapa general de estas arquitecturas.

### <a id="cloud-networking"></a>12.1 CLOUD NETWORKING

*Cloud Networking* engloba las tecnologías y prácticas utilizadas para diseñar, implementar, administrar y proteger redes dentro de entornos de nube pública, privada e híbrida. Permite desplegar infraestructuras de red virtualizadas sin necesidad de administrar directamente todos los componentes físicos subyacentes.

Los recursos se proporcionan mediante servicios definidos por software y se gestionan a través de interfaces web, API, herramientas de línea de comandos y plataformas de automatización.

La Figura 12.2 muestra un ejemplo de implementación de recursos de red virtualizados en la nube.

#### <a id="componentes-principales-3"></a>Componentes principales

Entre los elementos habituales de una arquitectura de red en la nube se encuentran:

- **Redes privadas virtuales (VPC o Virtual Private Cloud):** entornos de red lógicos aislados dentro de una plataforma de nube. En algunos proveedores se utilizan denominaciones equivalentes, como VNet.
- **Subredes públicas y privadas:** divisiones lógicas de una red virtual que permiten organizar recursos según sus necesidades de conectividad y exposición.
- **Tablas de enrutamiento virtuales:** determinan los siguientes saltos y los caminos disponibles para el tráfico entre redes, subredes y destinos externos.
- **Gateways de Internet y NAT:** proporcionan conectividad hacia Internet o permiten traducir direcciones privadas, según la arquitectura y el servicio utilizado.
- **VPN e interconexiones dedicadas:** conectan redes locales con entornos de nube mediante túneles cifrados o enlaces privados.
- **Grupos de seguridad y listas de control de acceso:** establecen reglas para permitir o bloquear tráfico hacia recursos y segmentos.
- **Balanceadores de carga:** distribuyen solicitudes entre múltiples instancias para mejorar la disponibilidad y la capacidad de procesamiento.
- **Service Mesh:** proporciona mecanismos de comunicación, observabilidad y aplicación de políticas entre servicios, especialmente en arquitecturas de microservicios.

![Figura 12.2](../assets/figuras/figura-12-02.svg)

> **Nota.** El reparto de responsabilidades entre proveedor y cliente varía según el modelo de servicio (IaaS, PaaS, SaaS) y el servicio concreto; no es idéntico en todos los casos.

#### <a id="modelos-de-implementación-1"></a>Modelos de implementación

Las redes en la nube pueden formar parte de diferentes modelos de infraestructura:

- **Nube pública:** los recursos se ejecutan sobre la infraestructura de un proveedor externo y se consumen mediante servicios administrados.
- **Nube privada:** la infraestructura está destinada al uso exclusivo de una organización, aunque puede estar administrada por un tercero.
- **Nube híbrida:** integra recursos de nube pública y privada con infraestructura local.
- **Multinube:** utiliza servicios de dos o más proveedores de nube pública.

Estos modelos requieren mecanismos de conectividad, direccionamiento, enrutamiento, seguridad y administración que permitan mantener una operación coherente entre los distintos entornos.

En la nube, los grupos de seguridad y las ACL de red cumplen funciones distintas: los grupos de seguridad se asocian a instancias o interfaces, tienen estado (permiten automáticamente el tráfico de retorno) y en muchos proveedores solo admiten reglas de permiso; las ACL de red se asocian a subredes, no tienen estado y exigen reglas explícitas en ambos sentidos. Las VPC se comunican entre sí mediante *peering* o un nodo de tránsito (por ejemplo, Transit Gateway) y con la red local mediante VPN o enlaces dedicados (Direct Connect, ExpressRoute). Al diseñar el direccionamiento deben evitarse los solapamientos de bloques CIDR entre VPC y sedes, porque impiden interconectarlas, y conviene planificar desde el inicio la doble pila IPv4/IPv6.

#### <a id="responsabilidad-compartida-y-seguridad"></a>Responsabilidad compartida y seguridad

La implementación de redes virtualizadas no elimina las responsabilidades de seguridad de la organización. En los servicios de nube, el proveedor administra determinados componentes físicos y de plataforma, mientras que el cliente conserva responsabilidades sobre los recursos, configuraciones, identidades y políticas que controla.

El alcance exacto depende del modelo de servicio y del proveedor. Por ejemplo, la administración de una máquina virtual puede implicar responsabilidades distintas a las de un servicio de red completamente administrado.

Entre los aspectos que requieren especial atención se encuentran:

- Configuración de reglas de acceso.
- Protección de credenciales y claves.
- Control de permisos y privilegios.
- Segmentación de redes virtuales.
- Registro y supervisión de actividad.
- Gestión de costos y consumo de recursos.
- Protección de las conexiones entre entornos locales y servicios de nube.

#### <a id="ventajas-y-desafíos"></a>Ventajas y desafíos

Entre sus principales ventajas destacan:

- Rapidez de despliegue y aprovisionamiento.
- Escalabilidad de recursos.
- Reducción de la inversión inicial en infraestructura física.
- Integración con herramientas DevOps e infraestructura como código.

Entre sus principales desafíos se encuentran:

- Gobernanza y control de recursos.
- Administración de costos.
- Complejidad operativa.
- Dependencia tecnológica del proveedor.
- Gestión de identidades y permisos.
- Interconexión segura entre diferentes entornos.
- Prevención de configuraciones incorrectas y exposición accidental.

La continuidad operativa en la nube requiere diseñar mecanismos de redundancia y alta disponibilidad considerando los dominios de fallo, las zonas de disponibilidad y las regiones utilizadas. Estos mecanismos se ilustran en el **Anexo IV**.

### <a id="zero-trust"></a>12.2 ZERO TRUST

*Zero Trust* es un modelo de seguridad que elimina la confianza implícita concedida a usuarios, dispositivos o aplicaciones únicamente por su ubicación dentro de una red.

En los modelos tradicionales, la pertenencia a la red corporativa podía interpretarse como una señal suficiente de confianza. Sin embargo, la distribución de los servicios y el aumento de las amenazas internas y externas hacen necesario evaluar cada solicitud de acceso mediante políticas explícitas.

![Figura 12.3](../assets/figuras/figura-12-03.svg)

Su principio suele resumirse como:

##### <a id="nunca-confiar-siempre-verificar."></a>«Nunca confiar, siempre verificar».

Esto no significa que todas las conexiones deban autenticarse desde cero continuamente, sino que la autorización debe basarse en políticas y señales de contexto, y que las decisiones pueden reevaluarse cuando cambian las condiciones o el nivel de riesgo.

La Figura 12.3 contrasta el modelo perimetral tradicional con el enfoque *Zero Trust*.

##### <a id="principios-fundamentales"></a>Principios fundamentales

Una arquitectura *Zero Trust* se apoya en los siguientes principios:

- No conceder confianza automática por la ubicación de una entidad.
- Verificar la identidad de usuarios, dispositivos y servicios.
- Aplicar el principio de mínimo privilegio.
- Evaluar el contexto y el riesgo de cada solicitud.
- Proteger los recursos de forma individual.
- Registrar y supervisar los accesos.
- Reevaluar las autorizaciones cuando cambien las condiciones relevantes.

![Figura 12.4](../assets/figuras/figura-12-04.svg)

##### <a id="atributos-de-evaluación"></a>Atributos de evaluación

Las políticas de acceso pueden considerar diferentes atributos, según el recurso y el nivel de riesgo.

Entre los más habituales se encuentran:

- **Identidad del usuario:** permite comprobar quién solicita el acceso y qué permisos tiene asignados.
- **Estado del dispositivo:** considera su nivel de actualización, cumplimiento y protección.
- **Ubicación geográfica:** aporta información contextual sobre el origen de la solicitud.
- **Nivel de riesgo:** integra señales de comportamiento, amenazas y anomalías.
- **Horario de acceso:** permite aplicar restricciones temporales cuando corresponda.
- **Sensibilidad del recurso:** determina el nivel de protección requerido para acceder a una aplicación o conjunto de datos.

La Figura 12.4 muestra cómo se combinan estos atributos para permitir, condicionar o denegar una solicitud.

#### <a id="componentes-lógicos"></a>Componentes lógicos

Una arquitectura *Zero Trust* puede incorporar componentes especializados para tomar decisiones y aplicar políticas. Entre los componentes descritos en el modelo de referencia de NIST SP 800-207 se encuentran:

- **Motor de políticas (Policy Engine, PE):** evalúa las políticas y la información contextual para decidir si concede, deniega o revoca el acceso.
- **Administrador de políticas (Policy Administrator, PA):** ejecuta las decisiones del motor de políticas y establece o termina las rutas de comunicación necesarias.
- **Punto de aplicación de políticas (Policy Enforcement Point, PEP):** permite, supervisa y termina las conexiones entre el usuario o dispositivo y el recurso protegido.

El motor de políticas y el administrador de políticas conforman el punto de decisión de políticas (*Policy Decision Point*, PDP).

> **Arquitectura y solución.** ZTNA puede ser una implementación o capacidad asociada a los principios de Zero Trust, pero no agota la arquitectura Zero Trust, que abarca también identidad, dispositivos, datos, monitoreo y políticas.

La arquitectura puede recibir información de sistemas de identidad, herramientas de administración de dispositivos, fuentes de inteligencia de amenazas y plataformas de supervisión.

El flujo de evaluación del acceso según la identidad, el contexto y el estado del dispositivo, con posibles reevaluaciones, se representa en las Figuras 12.4 y 12.5.

##### <a id="beneficios"></a>Beneficios

Las organizaciones adoptan *Zero Trust* para:

- Reducir los movimientos laterales dentro de la infraestructura.
- Limitar el impacto de incidentes de seguridad.
- Aplicar el principio de mínimo privilegio.
- Proteger aplicaciones y datos distribuidos.
- Mejorar la supervisión de los accesos.
- Unificar criterios de seguridad en entornos locales y de nube.

*Zero Trust* no es un producto específico ni una tecnología única.

Es un modelo de seguridad que puede implementarse mediante diferentes herramientas y controles, de acuerdo con las necesidades de cada organización.

### <a id="ztna"></a>12.3 ZTNA

ZTNA (*Zero Trust Network Access*) aplica principios de confianza cero al acceso de usuarios y dispositivos a aplicaciones y recursos privados.

![Figura 12.5](../assets/figuras/figura-12-05.svg)

> **Precaución.** ZTNA no reemplaza a la VPN en todos los escenarios: la elección depende del tipo de aplicaciones, del alcance de acceso requerido y de la infraestructura existente.

Mientras que una VPN tradicional suele proporcionar conectividad a una red o segmento autorizado, ZTNA busca conceder acceso granular a aplicaciones o recursos específicos, sin otorgar por defecto conectividad general a la red.

El alcance de cada implementación depende de su arquitectura y de las capacidades de la plataforma: algunas soluciones publican aplicaciones concretas, mientras que otras permiten acceder a grupos de recursos mediante políticas.

ZTNA se ha convertido en uno de los componentes habituales de las arquitecturas modernas de seguridad y de las plataformas SASE.

#### <a id="funcionamiento-general"></a>Funcionamiento general

El proceso de acceso puede describirse mediante las siguientes etapas:

- **Autenticación:** el usuario se identifica mediante un proveedor de identidad.
- **Verificación:** se comprueba la identidad, el estado del dispositivo y el cumplimiento de las políticas aplicables.
- **Evaluación contextual:** el servicio ZTNA analiza las condiciones de acceso y el nivel de riesgo.
- **Autorización:** se determina si el usuario puede acceder al recurso solicitado.
- **Establecimiento de la conexión:** se habilita un canal protegido hacia la aplicación o el recurso autorizado.
- **Supervisión:** la sesión puede supervisarse y reevaluarse cuando cambian las condiciones relevantes.

La Figura 12.5 representa el flujo general de acceso. La aplicación puede permanecer inaccesible para usuarios no autorizados y no es necesario exponer directamente toda la red interna para proporcionar conectividad al recurso.

#### <a id="comparación-entre-vpn-tradicional-y-ztna"></a>Comparación entre VPN tradicional y ZTNA

Ambos mecanismos permiten proporcionar acceso remoto, pero utilizan modelos de conectividad y autorización diferentes. La comparación no implica que una VPN carezca necesariamente de controles avanzados ni que ZTNA elimine todos los riesgos de acceso remoto. Una VPN correctamente configurada puede incorporar MFA, segmentación y controles de acceso estrictos.

![Tabla 12.1. Comparación entre VPN tradicional y ZTNA.](../assets/figuras/tabla-12-01.svg)

Del mismo modo, una implementación ZTNA requiere una adecuada gestión de identidades, dispositivos, políticas y sesiones. La selección depende del tipo de recurso, el modelo de acceso, los requisitos operativos y el nivel de seguridad requerido. Véase la Tabla 12.1.

### <a id="sase"></a>12.4 SASE

SASE (*Secure Access Service Edge*) es un modelo arquitectónico que integra capacidades de conectividad de red y seguridad en una plataforma unificada, normalmente entregada desde la nube.

El concepto fue introducido por Gartner en 2019 para describir la convergencia de funciones de red y seguridad en respuesta a la creciente dispersión de usuarios, aplicaciones y datos fuera de los centros de datos tradicionales.

En lugar de desplegar múltiples soluciones independientes, SASE integra capacidades de conectividad y protección mediante servicios distribuidos y políticas coordinadas.

![Tabla 12.2. Componentes de una plataforma SASE.](../assets/figuras/tabla-12-02.svg)

Entre sus componentes habituales se encuentran:

- SD-WAN.
- *Zero Trust Network Access* (ZTNA).
- *Secure Web Gateway* (SWG).
- *Firewall as a Service* (FWaaS).
- *Cloud Access Security Broker* (CASB).

La Tabla 12.2 resume sus principales componentes.

#### <a id="funcionamiento-general-1"></a>Funcionamiento general

Una plataforma SASE integra las funciones de conectividad y seguridad para aplicar políticas coherentes a usuarios, dispositivos, sucursales y aplicaciones distribuidas.

El tráfico puede dirigirse hacia un punto de presencia (PoP) del proveedor, donde se ejecutan las funciones de inspección, filtrado y aplicación de políticas.

La selección del PoP puede considerar:

- Proximidad geográfica.
- Disponibilidad del servicio.
- Latencia.
- Capacidad de procesamiento.
- Políticas de seguridad.
- Ubicación de las aplicaciones y los recursos.

La Figura 12.6 muestra un ejemplo de arquitectura SASE.

![Figura 12.6](../assets/figuras/figura-12-06.svg)

#### <a id="relación-entre-sase-y-sse"></a>Relación entre SASE y SSE

SASE y SSE (*Security Service Edge*) son conceptos relacionados, pero no equivalentes.

SSE representa el conjunto de servicios de seguridad entregados desde la nube, como SWG, CASB, FWaaS y ZTNA.

SASE integra esas capacidades de seguridad con la conectividad de red, especialmente mediante SD-WAN. Por tanto:

- **SSE:** concentra las capacidades de seguridad.
- **SASE:** integra conectividad de red y servicios de seguridad.

Esta distinción permite comprender que una organización puede adoptar servicios SSE para modernizar su seguridad sin implementar necesariamente una arquitectura SASE completa desde el inicio.

##### <a id="principales-beneficios"></a>Principales beneficios

- Administración y aplicación coordinada de políticas.
- Seguridad más uniforme para usuarios y sucursales.
- Acceso distribuido a aplicaciones.
- Integración de conectividad y protección.
- Menor dependencia de dispositivos perimetrales tradicionales.

##### <a id="limitaciones-y-desafíos"></a>Limitaciones y desafíos

- Dependencia de la conectividad a Internet y de los servicios del proveedor.
- Posible dependencia tecnológica de una plataforma específica.
- Complejidad de migración desde infraestructuras tradicionales.
- Necesidad de planificar la integración con servicios locales.
- Requisitos de supervisión, disponibilidad y continuidad.
- Posibles restricciones de rendimiento según la ubicación de los puntos de presencia.

SASE resulta especialmente relevante para organizaciones con teletrabajo, aplicaciones SaaS, sucursales distribuidas y estrategias de transformación digital basadas en servicios de nube.

### <a id="microsegmentación-1"></a>12.5 MICROSEGMENTACIÓN

La microsegmentación extiende el concepto tradicional de segmentación de red hasta el nivel de aplicaciones, máquinas virtuales, contenedores o cargas de trabajo individuales.

Mientras que una VLAN separa grupos de dispositivos dentro de dominios de difusión independientes, la microsegmentación permite controlar específicamente qué aplicaciones o servicios pueden comunicarse entre sí.

Su objetivo es limitar las comunicaciones innecesarias y reducir las posibilidades de movimiento lateral cuando un sistema resulta comprometido.

La Figura 12.7 contrasta la segmentación tradicional con el enfoque de microsegmentación.

#### <a id="tecnologías-y-plataformas-relacionadas"></a>Tecnologías y plataformas relacionadas

La microsegmentación puede implementarse mediante distintas tecnologías y plataformas.

Es importante distinguir los mecanismos de encapsulación de los sistemas que aplican políticas de seguridad. Véase la Tabla 12.3.

![Tabla 12.3. Tecnologías y plataformas relacionadas con la microsegmentación.](../assets/figuras/tabla-12-03.svg)

> **Nota:** VXLAN y Geneve son mecanismos de encapsulación para redes overlay. No constituyen por sí mismos motores de políticas de microsegmentación. La aplicación de políticas depende de la plataforma de virtualización, el firewall o el sistema de segmentación utilizado.

##### <a id="relación-con-zero-trust"></a>Relación con Zero Trust

La microsegmentación es un control habitual en arquitecturas *Zero Trust*, porque permite limitar las comunicaciones entre recursos y aplicar políticas de mínimo privilegio. Sin embargo, ambos conceptos no son equivalentes:

- **Zero Trust** es un modelo de seguridad basado en decisiones explícitas de acceso y evaluación contextual.
- **Microsegmentación** es una técnica de control de comunicaciones entre cargas de trabajo, aplicaciones y otros recursos.

Una arquitectura Zero Trust puede utilizar microsegmentación, pero no depende necesariamente de una tecnología específica para implementarla.

##### <a id="beneficios-y-desafíos"></a>Beneficios y desafíos

Entre sus principales beneficios se encuentran:

- Reducción de movimientos laterales.
- Limitación del alcance de incidentes.
- Control granular de comunicaciones.
- Protección de aplicaciones y datos.

Entre sus principales desafíos se encuentran:

- Complejidad en la definición de políticas.
- Necesidad de conocer las dependencias entre aplicaciones.
- Mayor esfuerzo inicial de planificación.
- Supervisión continua de los flujos de comunicación.
- Posibilidad de interrumpir servicios si las reglas se diseñan incorrectamente.

##### <a id="funcionamiento-y-criterios-de-aplicación"></a>Funcionamiento y criterios de aplicación

Las políticas de microsegmentación pueden definirse según diferentes atributos:

- Identidad de la carga de trabajo.
- Etiquetas y grupos de recursos.
- Roles de aplicación.
- Tipo de servicio.
- Protocolo y puerto.
- Contexto de seguridad.
- Relaciones de dependencia entre aplicaciones.

![Figura 12.7](../assets/figuras/figura-12-07.svg)

> **VXLAN y Geneve.** Estos protocolos encapsulan tráfico de superposición (*overlay*) y no son, por sí solos, motores de política de microsegmentación.

Por ejemplo, una política puede establecer las siguientes comunicaciones:

- El servidor web puede comunicarse con el servidor de aplicaciones solo por TCP 8080.
- El servidor de aplicaciones puede acceder a la base de datos solo por TCP 3306.
- La base de datos no acepta conexiones desde otros sistemas, salvo las expresamente autorizadas.

Este enfoque permite limitar los flujos de comunicación y reducir las posibilidades de movimiento lateral dentro de una red comprometida. La microsegmentación es uno de los mecanismos más útiles para limitar el impacto de compromisos internos y ataques de movimiento lateral, siempre que las políticas estén correctamente definidas, aplicadas y supervisadas.

### <a id="modernización-de-redes"></a>12.6 MODERNIZACIÓN DE REDES

La modernización de redes es un proceso continuo mediante el cual las infraestructuras tradicionales evolucionan hacia plataformas automatizadas, programables y orientadas a servicios. Su objetivo no consiste únicamente en sustituir equipos antiguos, sino en transformar la forma en que la red se diseña, configura, administra, supervisa y protege.

Esta evolución incorpora automatización, infraestructura como código, telemetría avanzada, redes definidas por software y virtualización de funciones de red.

![Tabla 12.4. Herramientas y modelos de automatización modernos.](../assets/figuras/tabla-12-04.svg)

##### <a id="automatización-e-infraestructura-como-código"></a>Automatización e infraestructura como código

La automatización permite ejecutar tareas de configuración y operación de forma repetible, reduciendo intervenciones manuales y errores operativos. La infraestructura como código (IaC) utiliza archivos declarativos o programas para describir los recursos y configuraciones que deben implementarse. Véase la Tabla 12.4.

Estas herramientas no realizan exactamente la misma función:

- Ansible se utiliza principalmente para automatizar configuraciones y tareas operativas.
- Terraform y Pulumi permiten definir y aprovisionar infraestructura.
- Kubernetes administra cargas de trabajo en contenedores.
- Helm facilita la distribución y gestión de aplicaciones en Kubernetes.
- GitOps establece un modelo operativo en el que los cambios se gestionan mediante repositorios y procesos de sincronización.

La elección depende del tipo de infraestructura, el nivel de automatización requerido y las capacidades de integración de cada plataforma.

En Kubernetes, la red se resuelve mediante un complemento CNI que asigna una dirección IP a cada *pod* y permite la comunicación entre ellos. Los objetos Service exponen un conjunto de *pods* bajo una dirección virtual estable y balancean la carga; Ingress (o Gateway API) publica servicios HTTP/HTTPS hacia el exterior; y las NetworkPolicy aplican microsegmentación, aunque solo tienen efecto si el CNI las soporta.

#### <a id="telemetría-avanzada-y-gestión-programática"></a>Telemetría avanzada y gestión programática

La supervisión tradicional de redes utiliza mecanismos como SNMP para consultar periódicamente información de los dispositivos y recibir notificaciones. Las arquitecturas modernas complementan estos mecanismos con interfaces programáticas, modelos de datos estructurados y sistemas de telemetría en streaming.

Estas tecnologías permiten obtener información más detallada y frecuente sobre el estado de los dispositivos, las interfaces, el tráfico y otros indicadores operativos.

Entre los protocolos y mecanismos utilizados se encuentran: (Véase la Tabla 12.5.)

Es importante distinguir sus funciones:

- **SNMP:** permite consultar información de administración y recibir notificaciones.
- **NETCONF:** proporciona operaciones de configuración y gestión mediante mensajes estructurados.
- **RESTCONF:** ofrece una interfaz basada en HTTP para acceder a datos de configuración y estado.
- **gNMI:** define operaciones de gestión y suscripción a datos de telemetría mediante gRPC.
- **gRPC:** es un framework de comunicación que puede utilizarse como base de diferentes interfaces y servicios.

NETCONF, RESTCONF y gNMI pueden utilizar modelos de datos estructurados, como YANG, según las especificaciones y capacidades de la implementación.

![Tabla 12.5. Protocolos y tecnologías de gestión y telemetría.](../assets/figuras/tabla-12-05.svg)

La telemetría en streaming permite recibir información de manera continua o mediante suscripciones, en lugar de depender exclusivamente de consultas periódicas.

#### <a id="redes-definidas-por-software-sdn"></a>Redes definidas por software (SDN)

Las redes definidas por software (SDN) separan el plano de control del plano de datos para permitir una administración más programable de la infraestructura. El plano de control determina cómo debe tratarse el tráfico, mientras que el plano de datos ejecuta las decisiones de reenvío.

En una arquitectura SDN, un controlador puede centralizar o coordinar la definición de políticas y configuraciones, según el modelo de implementación. La Figura 12.8 compara el enfoque SDN con una arquitectura de red tradicional.

En SDN, el controlador se comunica con los dispositivos mediante la interfaz sur (*southbound*), con protocolos como OpenFlow, NETCONF o gNMI, y ofrece a las aplicaciones y a la orquestación una interfaz norte (*northbound*), normalmente una API REST. OpenFlow define cómo el controlador instala en los dispositivos reglas de reenvío formadas por campos de coincidencia y acciones. En los centros de datos, las redes virtuales se construyen como *overlay* con VXLAN, que encapsula tramas Ethernet en UDP (puerto 4789) sobre una red IP *underlay*, mientras que EVPN actúa como plano de control y distribuye las direcciones MAC e IP mediante BGP.

La separación de planos facilita la automatización y la aplicación coherente de políticas, aunque no significa que todos los dispositivos deban depender de un único controlador físico. Las arquitecturas modernas pueden incorporar controladores distribuidos, redundantes o jerárquicos.

![Figura 12.8](../assets/figuras/figura-12-08.svg)

##### <a id="seguridad-integrada"></a>Seguridad integrada

La seguridad debe formar parte de la arquitectura desde su diseño, incorporando controles como:

- Zero Trust.
- ZTNA.
- SASE y SSE.
- Microsegmentación.
- Gestión centralizada de identidades.
- Supervisión y análisis de eventos.
- Protección de las interfaces de administración.

La incorporación de estos mecanismos permite aplicar políticas de seguridad de forma coherente en infraestructuras locales, distribuidas y de nube.

#### <a id="infraestructura-híbrida-y-multinube"></a>Infraestructura híbrida y multinube

Las organizaciones pueden gestionar recursos distribuidos entre centros de datos propios y múltiples proveedores de nube. Este modelo requiere mecanismos de conectividad, administración de identidades, supervisión y aplicación de políticas que permitan mantener una operación coherente entre entornos diferentes.

La infraestructura híbrida y multinube también introduce desafíos relacionados con el direccionamiento, el enrutamiento, la interoperabilidad, la gobernanza y el control de costos.

#### <a id="infraestructura-como-código-iac"></a>Infraestructura como código (IaC)

La configuración de red y los recursos de infraestructura pueden describirse mediante archivos versionados y almacenados en repositorios Git. Este enfoque facilita:

- Reproducibilidad de configuraciones.
- Control de cambios.
- Revisión y aprobación de modificaciones.
- Automatización de despliegues.
- Detección de diferencias entre el estado deseado y el estado real.
- Recuperación de versiones anteriores.

La automatización debe incorporar validaciones, pruebas y controles de seguridad antes de aplicar cambios en entornos de producción.

![Figura 12.9](../assets/figuras/figura-12-09.svg)

#### <a id="automatización-y-orquestación"></a>Automatización y orquestación

La automatización ejecuta tareas específicas mediante procedimientos definidos, mientras que la orquestación coordina múltiples tareas, sistemas y procesos para alcanzar un resultado conjunto.

Herramientas como Ansible y Terraform, junto con lenguajes como Python, permiten automatizar actividades repetitivas y reducir errores operativos.

La orquestación puede integrar procesos de aprovisionamiento, configuración, validación, supervisión y recuperación.

#### <a id="virtualización-de-funciones-de-red-nfv"></a>Virtualización de funciones de red (NFV)

NFV (*Network Functions Virtualization*) permite implementar funciones de red tradicionalmente asociadas a dispositivos físicos dedicados mediante software que se ejecuta sobre infraestructura de propósito general.

Entre las funciones que pueden virtualizarse se encuentran:

- Firewalls.
- Balanceadores de carga.
- Routers.
- Gateways VPN.
- Sistemas de inspección de tráfico.

Estas funciones pueden ejecutarse como máquinas virtuales mediante funciones de red virtualizadas (VNF).

![Tabla 12.6. Matriz de capacidades de modernización.](../assets/figuras/tabla-12-06.svg)

En arquitecturas nativas de nube también pueden implementarse funciones de red en contenedores, conocidas como CNF (*Cloud-Native Network Functions*). NFV permite separar determinadas funciones de red del hardware especializado, aunque requiere planificar adecuadamente el rendimiento, la disponibilidad, la orquestación y la integración con la infraestructura subyacente. Véase la Figura 12.9.

La modernización de redes debe entenderse como un proceso evolutivo permanente que acompaña la transformación digital de la organización y responde a nuevos requerimientos de negocio, crecimiento, disponibilidad y seguridad.

El proceso evolutivo de modernización de una red empresarial hacia plataformas automatizadas y programables se representa en el **Anexo V**.

Véase la Tabla 12.6.

#### <a id="criterios-de-adopción"></a>**Criterios de adopción**

- [ ] **Necesidad:** existe un problema o requerimiento concreto que la tecnología resuelve.
- [ ] **Compatibilidad:** se integra con la infraestructura existente.
- [ ] **Observabilidad:** puede monitorearse y diagnosticarse.
- [ ] **Gobernanza:** hay responsables, procesos y control de cambios.
- [ ] **Seguridad:** cumple los requisitos de la organización.
- [ ] **Habilidades:** el equipo cuenta o puede adquirir la capacidad necesaria.
- [ ] **Costo:** el costo total es justificable.
- [ ] **Reversibilidad:** es posible volver atrás o migrar hacia otra solución.
