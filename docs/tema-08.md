# <a id="tema-8"></a>TEMA 8

## <a id="seguridad-en-redes"></a>SEGURIDAD EN REDES

La seguridad en redes es un área transversal que protege la confidencialidad, la integridad y la disponibilidad de la información que circula por la red, así como de los dispositivos, servicios e infraestructuras que permiten su transmisión y procesamiento.

Los servicios estudiados en el Tema 7 y los mecanismos de enrutamiento del Tema 6 amplían la superficie de exposición de una red. Por ello, es necesario establecer controles que limiten los accesos no autorizados, protejan las comunicaciones y reduzcan el impacto de posibles incidentes.

Las redes modernas se enfrentan a amenazas internas y externas. Estas pueden adoptar distintas formas: desde ataques pasivos, como la escucha y el análisis del tráfico, hasta ataques activos, como la modificación de datos, la suplantación de identidad y la denegación de servicio.

Una amenaza es cualquier evento, acción o condición que tiene el potencial de afectar la seguridad de un sistema o una red. Su relación con las vulnerabilidades y los riesgos se desarrolla en el apartado 8.7.

![Figura 8.1](../assets/figuras/figura-8-01.svg)

Este tema presenta los principales principios y mecanismos de protección de las redes. El recorrido comienza con la tríada CIA y los *firewalls*, continúa con las zonas desmilitarizadas (DMZ), las listas de control de acceso (ACL) y la criptografía, y aborda posteriormente IPsec, las amenazas de red y la seguridad en capas.

El mapa general del tema se presenta en la Figura 8.1.

### <a id="principios-de-seguridad-tríada-cia"></a>8.1 PRINCIPIOS DE SEGURIDAD (TRÍADA CIA)

La tríada CIA representa tres objetivos fundamentales de la seguridad de la información:

- **Confidencialidad:** garantiza que la información solo sea accesible para las entidades autorizadas.
- **Integridad:** permite detectar y prevenir modificaciones no autorizadas de la información.
- **Disponibilidad:** procura que los recursos y servicios estén accesibles cuando los usuarios autorizados los necesiten.

Estos objetivos deben equilibrarse de acuerdo con los requisitos, los riesgos y las características de cada sistema o red.

La Figura 8.2 representa los tres objetivos y algunos de los mecanismos que contribuyen a alcanzarlos. La Tabla 8.1 resume estos principios y distingue otros objetivos complementarios de la seguridad de la información.

![Figura 8.2](../assets/figuras/figura-8-02.svg)

#### <a id="confidencialidad"></a>Confidencialidad

La confidencialidad protege la información frente a accesos y divulgaciones no autorizados. En redes, busca impedir que una persona o dispositivo sin los permisos correspondientes pueda consultar los datos transmitidos o almacenados. Por ejemplo, si un atacante intercepta una comunicación cifrada, no debería poder interpretar su contenido sin disponer de las claves correspondientes.

Entre los mecanismos que contribuyen a garantizar la confidencialidad se encuentran:

- Cifrado de las comunicaciones mediante protocolos como TLS e IPsec.
- Control de acceso mediante ACL y *firewalls*.
- Autenticación de usuarios y dispositivos.
- Gestión adecuada de claves y credenciales.

#### <a id="integridad"></a>Integridad

La integridad busca garantizar que la información no sea modificada de manera no autorizada y que los cambios puedan detectarse.

Puede apoyarse en funciones *hash* criptográficas, como SHA-256, SHA-3 y BLAKE2. Estas funciones producen un resumen de los datos que permite detectar modificaciones, pero un *hash* sin clave no autentica por sí solo el origen de la información.

Para proporcionar autenticación e integridad frente a modificaciones deliberadas pueden utilizarse mecanismos como:

- HMAC, que emplea una clave secreta compartida.
- Firmas digitales, que permiten verificar la autenticidad e integridad mediante criptografía asimétrica.
- Protocolos criptográficos que integran mecanismos de autenticación e integridad, como TLS.

Los *checksums* y las sumas de comprobación también permiten detectar errores accidentales de transmisión o almacenamiento, pero no proporcionan protección criptográfica frente a una modificación deliberada.

MD5 presenta colisiones prácticas conocidas y no debe utilizarse en aplicaciones que requieran seguridad criptográfica. SHA-1 también debe evitarse para firmas digitales y otros usos criptográficos que requieran resistencia a colisiones.

#### <a id="disponibilidad"></a>Disponibilidad

La disponibilidad procura que los recursos, servicios, dispositivos y datos estén accesibles para los usuarios autorizados cuando los necesiten.

Puede mejorarse mediante:

- Redundancia de rutas y equipos.
- Fuentes de alimentación y sistemas de respaldo.
- Balanceo de carga.
- Mantenimiento preventivo y correctivo.
- Copias de seguridad y procedimientos de recuperación.
- Medidas de mitigación frente a ataques de denegación de servicio (DoS).

La indisponibilidad no siempre se debe a un ataque. También puede producirse por errores humanos, fallos de diseño, problemas de infraestructura, dependencias externas o tareas de mantenimiento no planificadas.

![Tabla 8.1. Principios de la seguridad de la información.](../assets/figuras/tabla-8-01.svg)

#### <a id="otros-principios-complementarios"></a>Otros principios complementarios

Además de los tres objetivos de la tríada CIA, la seguridad de la información incorpora otros principios que permiten establecer controles más completos.

##### <a id="autenticación-1"></a>Autenticación

La autenticación es el proceso mediante el cual se verifica la identidad de una entidad, como un usuario, dispositivo o servicio. Puede realizarse mediante contraseñas, certificados digitales, claves criptográficas, tokens o autenticación multifactor (MFA).

No debe confundirse con la autorización: la primera verifica quién es una entidad; la segunda determina qué acciones o recursos tiene permitido utilizar.

##### <a id="no-repudio"></a>No repudio

El no repudio es la capacidad de aportar evidencia verificable sobre el origen o la realización de una acción o comunicación, de manera que resulte más difícil que una de las partes niegue posteriormente su participación. Puede apoyarse en:

- Firmas digitales.
- Certificados digitales.
- Sellado de tiempo.
- Registros de auditoría protegidos.

Los registros o *logs* por sí solos no garantizan el no repudio, ya que su valor depende de su integridad, protección, trazabilidad y mecanismos de atribución.

La Tabla 8.1 resume los principios de seguridad de la información y algunos de los mecanismos que permiten materializarlos. La aplicación equilibrada de estos principios requiere un análisis de riesgos. En algunos entornos, como los sistemas de control industrial, la disponibilidad puede ser prioritaria; en otros, como los sistemas financieros, la confidencialidad puede tener requisitos especialmente estrictos.

### <a id="firewalls-1"></a>8.2 FIREWALLS

Uno de los mecanismos más utilizados para proteger una red es el *firewall* o cortafuegos.

Este actúa como punto de control entre redes o segmentos con distintos niveles de confianza, por ejemplo, una red interna y una red externa no confiable como Internet.

Su función consiste en aplicar reglas que permiten o deniegan el tráfico de acuerdo con criterios previamente definidos. Técnicamente, un *firewall* es un sistema de seguridad basado en *hardware*, *software* o una combinación de ambos, que supervisa y filtra el tráfico entrante, saliente o de tránsito.

Su objetivo es reducir la superficie de ataque y dificultar los accesos no autorizados.

#### <a id="firewalls-de-filtrado-de-paquetes-stateless"></a>Firewalls de filtrado de paquetes (stateless)

Operan principalmente en las capas 3 y 4 del modelo de referencia, inspeccionando campos de las cabeceras IP y TCP/UDP, como:

- Direcciones IP de origen y destino.
- Protocolo de transporte.
- Puertos de origen y destino.
- Otros campos disponibles en las cabeceras, según la implementación.

Las decisiones de permitir o denegar el tráfico se toman evaluando cada paquete de manera independiente, sin mantener una tabla de seguimiento de las conexiones.

Son mecanismos relativamente rápidos y sencillos, pero no relacionan los paquetes con el estado de una comunicación. Por ello, pueden presentar limitaciones frente a técnicas que aprovechan la fragmentación, la manipulación de *flags* o las particularidades de determinados protocolos.

Un ejemplo clásico son las ACL de los *routers*. Herramientas como *iptables* y *nftables* también pueden utilizarse para aplicar reglas con o sin seguimiento de estado, dependiendo de la configuración.

###### <a id="listar-reglas-con-nft-en-linux"></a>Listar reglas con nft en Linux

El comando *nft list ruleset* muestra la configuración activa de *nftables*, incluidas las tablas, cadenas y reglas:

```bash
Networking@SecOpsMX:~$ sudo nft list ruleset
table inet firewall {
chain input {
type filter hook input priority 0; policy drop;
iif "lo" accept
ct state established,related accept
iifname "eth1" ip saddr 192.168.10.0/24 tcp dport 22 accept
ip protocol icmp limit rate 10/second accept
}

chain forward {
type filter hook forward priority 0; policy drop;
ct state established,related accept
iifname "eth1" oifname "eth0" accept
iifname "eth0" oifname "eth_dmz" tcp dport { 25, 80, 443 } accept
iifname "eth1" oifname "eth_dmz" tcp dport { 22, 443 } accept
}

chain output {
type filter hook output priority 0; policy accept;
}
}

table ip nat {
chain postrouting {
type nat hook postrouting priority 100; policy accept;
oifname "eth0" masquerade
}
}
```

> **Precaución operativa.** Los ejemplos de reglas dependen del sistema, las herramientas instaladas, la cadena y la política por defecto. No aplique reglas restrictivas en un equipo al que acceda de forma remota sin un plan de recuperación (consola, acceso alternativo o reversión programada); una regla incorrecta puede cortar su propia sesión.

En la configuración anterior pueden observarse los siguientes elementos:

- **Tabla** *inet firewall***:** agrupa las cadenas de filtrado para IPv4 e IPv6, aunque las reglas individuales pueden limitarse a una familia de direcciones.
- **Cadena** *input***:** filtra el tráfico dirigido al propio sistema.
- **Cadena** *forward***:** filtra el tráfico que atraviesa el sistema.
- **Cadena** *output***:** filtra el tráfico generado por el propio sistema.
- **Políticas predeterminadas:** se establece *drop* en *input* y *forward*, mientras que *output* utiliza *accept*.
- **Tráfico local:** se permite el tráfico que utiliza la interfaz de bucle local (*lo*).
- **Conexiones existentes:** se permite el tráfico asociado a conexiones establecidas o relacionadas mediante *ct state established,related accept*.
- **Acceso SSH:** se permite el acceso TCP al puerto 22 desde la red *192.168.10.0/24*, siempre que el tráfico llegue por la interfaz *eth1*.
- **ICMP:** se limita la tasa de paquetes ICMPv4 a diez por segundo. Esta regla utiliza *ip protocol icmp*, por lo que no cubre ICMPv6.
- **Reenvío desde la LAN:** se permite el tráfico que entra por *eth1* y sale por *eth0*.
- **Acceso desde Internet hacia la DMZ:** se permiten los puertos TCP 25, 80 y 443 para el tráfico que entra por *eth0* y sale por *eth_dmz*.
- **Acceso desde la LAN hacia la DMZ:** se permiten los puertos TCP 22 y 443 para el tráfico que entra por *eth1* y sale por *eth_dmz*.
- **NAT de salida:** la tabla *ip nat*, en la cadena *postrouting*, aplica *masquerade* al tráfico que sale por *eth0*.

Consideraciones sobre el ejemplo:

- La regla de ICMP corresponde a IPv4. En una política que gestione también IPv6 deben añadirse reglas ICMPv6 apropiadas. Estas son especialmente importantes para Neighbor Discovery y para los mensajes de error necesarios en mecanismos como *Path MTU Discovery*.
- Las reglas de reenvío constituyen un ejemplo didáctico y no una política de seguridad completa. En un despliegue real deben limitarse los orígenes, destinos, interfaces, protocolos y puertos de acuerdo con los servicios que se necesiten.
- La regla que permite el tráfico desde *eth1* hacia *eth0* es amplia. En una política de producción conviene definir restricciones adicionales.
- La configuración presupone que las interfaces y las redes indicadas corresponden a la arquitectura descrita. Los nombres de las interfaces deben adaptarse al sistema real.
- La política *accept* de la cadena *output* permite el tráfico saliente generado por el propio sistema. Si se requiere controlar también ese tráfico, deben establecerse reglas específicas.

Los *firewalls* constituyen un componente importante de la defensa perimetral, pero no son suficientes por sí solos. Deben complementarse con sistemas de detección y prevención de intrusiones (IDS/IPS), segmentación, autenticación, monitoreo y políticas de mínimo privilegio y *Zero Trust*, que se desarrollan posteriormente en el Tema 12.

#### <a id="ngfw"></a>NGFW

Los *Next-Generation Firewalls* (NGFW) integran distintas capacidades de seguridad, que pueden incluir:

- Inspección *stateful*.
- Reconocimiento de aplicaciones, incluso cuando utilizan puertos no convencionales.
- Sistemas de prevención de intrusiones (IPS).
- Filtrado basado en usuarios, aplicaciones y políticas.
- Inspección de tráfico cifrado cuando se configura la correspondiente función de descifrado.
- Análisis de archivos y *sandboxing*, según el producto.

Ejemplos de fabricantes y soluciones de esta categoría incluyen Palo Alto Networks, Fortinet y Cisco Firepower.

> **Nota.** «NGFW» no es una categoría que reúna necesariamente todas las capacidades en cualquier producto; deben verificarse las funciones de cada solución.

![Tabla 8.2. Tipos de firewall según su tecnología.](../assets/figuras/tabla-8-02.svg)

Los tipos de *firewall* se distinguen por la información que inspeccionan y por la manera en que toman decisiones. La Tabla 8.2 resume sus características principales.

#### <a id="firewalls-de-capa-de-aplicación-proxy"></a>Firewalls de capa de aplicación (proxy)

Actúan como intermediarios entre el cliente y el servidor, estableciendo una comunicación en nombre de una de las partes. Pueden analizar información de los protocolos de aplicación compatibles, como solicitudes HTTP o mensajes SMTP.

Según el producto y su configuración, también pueden autenticar usuarios, filtrar contenido, inspeccionar archivos, detectar determinadas amenazas y ocultar parte de la topología interna. Su capacidad de inspección depende de los protocolos que admitan y de la visibilidad que tengan sobre el contenido de las comunicaciones.

Pueden introducir mayor latencia y consumo de recursos debido al procesamiento adicional. No son necesariamente más seguros en todos los escenarios: su eficacia depende de su diseño, configuración, actualización y capacidad de inspección.

#### <a id="firewalls-stateful-con-inspección-de-estado"></a>Firewalls stateful (con inspección de estado)

Además del filtrado de paquetes, los *firewalls stateful* mantienen una tabla de seguimiento de conexiones. Por ejemplo, en *Linux*, el sistema *conntrack* permite identificar estados como:

- *new*: paquete asociado al inicio de una conexión.
- *established*: paquete perteneciente a una conexión ya establecida.
- *related*: paquete asociado a otra conexión o flujo conocido.

Este seguimiento permite relacionar los paquetes con comunicaciones previamente autorizadas y admitir el tráfico de retorno cuando corresponde a una conexión permitida. Es importante señalar que el seguimiento de estado no constituye por sí solo una defensa completa contra ataques de denegación de servicio, como SYN flood.

Para mitigar estos ataques pueden requerirse mecanismos específicos, entre ellos SYN cookies, límites de tasa, protección del balanceador de carga o controles proporcionados por el proveedor de red. Los *firewalls stateful* son habituales en entornos empresariales y en dispositivos de seguridad perimetral.

> **Nota:** un *firewall stateful* realiza seguimiento de conexiones, pero esto no implica que detecte automáticamente cualquier ataque. Asimismo, la inspección de aplicaciones depende de los protocolos soportados, las políticas y la configuración del producto.

### <a id="dmz"></a>8.3 DMZ

En una arquitectura segura, los servicios que necesitan ser accesibles desde redes externas, como servidores web, correo público y DNS, no deberían ubicarse directamente en la red interna confiable. Si uno de esos servidores resulta comprometido, podría convertirse en un punto de entrada hacia otros sistemas y recursos internos. Sin embargo, tampoco conviene exponer esos servicios directamente a Internet sin controles de protección.

Una solución habitual es implementar una zona desmilitarizada (DMZ). Esta establece una red intermedia o segmento separado que se sitúa entre la red interna confiable (LAN) y la red externa no confiable, generalmente Internet. El *firewall* controla las comunicaciones entre las tres zonas: Internet, DMZ y LAN interna.

##### <a id="reglas-comunes"></a>Reglas comunes

Las políticas de comunicación entre las zonas deben definirse de acuerdo con el principio de mínimo privilegio.

- **Desde Internet hacia la DMZ:** se permite únicamente el acceso a los puertos y servicios públicos autorizados. Por ejemplo, TCP 80 y 443 hacia un servidor web.
- **Desde Internet hacia la LAN interna:** se deniega el acceso directo.
- **Desde la DMZ hacia la LAN interna:** se deniega por defecto. Solo se permiten flujos expresamente autorizados y limitados al origen, destino, protocolo y puerto necesarios. Por ejemplo, un servidor de aplicaciones puede necesitar consultar una base de datos interna por el puerto específico del motor correspondiente.
- **Desde la LAN interna hacia Internet:** normalmente se permite de acuerdo con la política de salida, utilizando NAT cuando corresponda.
- **Desde la LAN interna hacia la DMZ:** se permite el acceso administrativo o a los servicios necesarios, restringiendo los orígenes y puertos autorizados.

No debe habilitarse conectividad general desde la DMZ hacia la LAN interna, ya que ello reduciría considerablemente la capacidad de contención de la arquitectura.

#### <a id="arquitectura-típica-de-una-dmz-con-un-solo-firewall-tres-interfaces"></a>Arquitectura típica de una DMZ con un solo firewall (tres interfaces)

En una arquitectura de este tipo, el *firewall* dispone de al menos tres interfaces:

- Una conectada a Internet, que constituye la interfaz externa.
- Otra conectada a la DMZ.
- Una tercera conectada a la LAN interna.

De esta manera, el mismo dispositivo controla el tráfico que entra y sale de cada zona, aplicando políticas diferentes según el sentido de la comunicación. La Figura 8.3 muestra un *firewall* de tres interfaces: Internet, DMZ y LAN.

![Figura 8.3](../assets/figuras/figura-8-03.svg)

##### <a id="servicios-habituales-en-una-dmz"></a>Servicios habituales en una DMZ

Entre los servicios que pueden ubicarse en una DMZ se encuentran:

- Servidores web públicos.
- Servidores de correo electrónico, especialmente los que reciben o entregan correo mediante SMTP.
- Servidores DNS públicos.
- Servidores *proxy* inverso.
- Pasarelas de acceso remoto o *VPN gateways*, cuya ubicación depende de la arquitectura y de los requisitos de seguridad.

La DMZ permite contener un posible ataque. Si un atacante compromete un servidor ubicado en esta zona, el *firewall* puede limitar su acceso a la LAN interna mediante reglas que restringen el tráfico originado en la DMZ.

Esta capacidad de contención depende de que las reglas sean estrictas, estén correctamente configuradas y se mantengan actualizadas.

La Figura 8.4 compara distintas variantes de arquitectura DMZ.

##### <a id="dmz-con-dos-firewalls"></a>DMZ con dos firewalls

Esta arquitectura utiliza dos dispositivos de seguridad independientes:

- El *firewall* externo controla el tráfico entre Internet y la DMZ.
- El *firewall* interno controla el tráfico entre la DMZ y la LAN.

Puede proporcionar un mayor aislamiento entre las zonas, aunque también aumenta la complejidad de administración, configuración y mantenimiento.

![Figura 8.4](../assets/figuras/figura-8-04.svg)

##### <a id="dmz-multicapa"></a>DMZ multicapa

Una arquitectura multicapa utiliza varias zonas desmilitarizadas con distintos niveles de confianza.

Por ejemplo, puede establecerse una DMZ pública para servidores web y otra más restringida para servidores de aplicaciones. La separación permite aplicar políticas diferentes según la función y el nivel de exposición de cada servicio.

La Tabla 8.3 resume las políticas generales de comunicación entre las zonas.

![Tabla 8.3. Reglas comunes de un firewall con DMZ.](../assets/figuras/tabla-8-03.svg)

Véase la Tabla 8.4.

![Tabla 8.4. Modelos de implementación de DMZ según la arquitectura de firewall.](../assets/figuras/tabla-8-04.svg)

> **Nota.** Una DMZ reduce la exposición, pero no es una garantía de aislamiento: depende de las reglas, la actualización de los servicios y el monitoreo.

### <a id="acl"></a>8.4 ACL

Las listas de control de acceso (ACL) son conjuntos ordenados de reglas que permiten o deniegan tráfico en dispositivos de red, como *routers*, *switches* de capa 3 y *firewalls*. Se aplican a interfaces o puntos de control determinados y evalúan los paquetes que atraviesan el dispositivo. Generalmente utilizan campos de las capas 3 y 4, como direcciones IP, protocolos, puertos y, según la plataforma, determinados *flags* TCP.

Las reglas se procesan de acuerdo con el orden establecido. En muchas implementaciones, la primera regla que coincide con las características del paquete determina la acción que se aplica. La Figura 8.5 representa este proceso de evaluación secuencial.

#### <a id="tipos-de-acl"></a>Tipos de ACL

##### <a id="acl-estándar"></a>ACL estándar

Las ACL estándar filtran principalmente por la dirección IP de origen.

En Cisco IOS, algunos rangos numéricos tradicionales son:

- 1-99.
- 1300-1999.

Ejemplo:

```text
access-list 10 permit 192.168.1.0 0.0.0.255
```

Esta instrucción permite el tráfico cuyo origen pertenece a la red *192.168.1.0/24*, utilizando la máscara wildcard correspondiente.

##### <a id="acl-extendida"></a>ACL extendida

Las ACL extendidas permiten establecer condiciones más específicas. Según la plataforma, pueden evaluar:

- Dirección IP de origen.
- Dirección IP de destino.
- Protocolo, como TCP, UDP o ICMP.
- Puertos de origen y destino.
- Determinados *flags* TCP.

En Cisco IOS, algunos rangos numéricos tradicionales son:

- 100-199.
- 2000-2699.

![Figura 8.5](../assets/figuras/figura-8-05.svg)

##### <a id="acl-con-nombre"></a>ACL con nombre

Las ACL con nombre permiten identificar las listas mediante una denominación significativa en lugar de utilizar únicamente un número. Pueden ser estándar o extendidas, según su configuración y la plataforma utilizada. Su principal ventaja es facilitar la lectura, administración y mantenimiento de las políticas de filtrado.

![Tabla 8.5. Tipos de ACL.](../assets/figuras/tabla-8-05.svg)

> **Nota:** los rangos numéricos de ACL estándar y extendidas dependen de la plataforma. Los rangos clásicos indicados corresponden a Cisco IOS y no deben generalizarse a todos los fabricantes.

##### <a id="acl-reflexivas-y-dinámicas"></a>ACL reflexivas y dinámicas

Las ACL reflexivas permiten crear reglas temporales para el tráfico de retorno asociado a comunicaciones iniciadas desde una red autorizada. Su comportamiento puede aproximarse al de determinadas funciones de un *firewall stateful*, aunque su implementación y alcance dependen de la plataforma.

Las ACL dinámicas, también conocidas como *lock-and-key*, permiten abrir temporalmente un acceso después de un proceso de autenticación del usuario.

Ambos mecanismos son menos habituales en los despliegues modernos, donde suelen utilizarse controles de estado y políticas de acceso más integradas. La Tabla 8.5 resume los principales tipos de ACL y sus características.

#### <a id="consideraciones-de-diseño-de-acl"></a>Consideraciones de diseño de ACL

Al diseñar una ACL deben considerarse los siguientes aspectos:

- **Orden de las reglas:** es crítico porque, en muchas implementaciones secuenciales, la primera coincidencia determina la acción.
- **Denegación implícita:** en numerosas ACL de *routers* y *switches*, como las de Cisco IOS, existe una denegación implícita al final de la lista.
- **Comportamiento de la plataforma:** la forma de evaluar las reglas y las acciones predeterminadas dependen del dispositivo y del tipo de política. Deben comprobarse en la documentación correspondiente.
- **Rendimiento:** conviene evitar listas excesivamente largas o reglas innecesariamente complejas que puedan incrementar el procesamiento.
- **Mínimo privilegio:** los permisos deben ser tan específicos como sea posible, limitando el acceso a los orígenes, destinos, protocolos y puertos necesarios.
- **Mantenimiento:** las reglas deben revisarse periódicamente para retirar permisos obsoletos y corregir configuraciones que ya no correspondan a las necesidades de la red.

Véase la Tabla 8.6.

![Tabla 8.6. Ejemplo de evaluación de reglas en una ACL.](../assets/figuras/tabla-8-06.svg)

La lista se evalúa en orden y se aplica la **primera coincidencia**. Por ello el orden de las reglas es determinante, y las plataformas suelen terminar con una denegación implícita. Deben considerarse además la **dirección** (entrada o salida) y la **interfaz** donde se aplica la ACL.

#### <a id="aplicación-de-acl"></a>Aplicación de ACL

Las ACL pueden aplicarse en distintos sentidos respecto de una interfaz.

##### <a id="inbound-entrada"></a>Inbound (entrada)

Se aplica a los paquetes que llegan a una interfaz, antes de que el dispositivo realice el enrutamiento correspondiente.

##### <a id="outbound-salida"></a>Outbound (salida)

Se aplica a los paquetes que salen por una interfaz, después de que el dispositivo haya determinado la interfaz de salida mediante el proceso de enrutamiento.

Las ACL se utilizan ampliamente en *routers* de borde para filtrar tráfico no deseado. Por ejemplo, pueden bloquear puertos de administración desde Internet o limitar el acceso SSH a determinadas direcciones IP.

### <a id="criptografía"></a>8.5 CRIPTOGRAFÍA

La criptografía es la disciplina que utiliza técnicas matemáticas para proteger la información y las comunicaciones. En redes, permite proporcionar confidencialidad, integridad y autenticación mediante mecanismos de cifrado, funciones criptográficas, intercambio de claves y firmas digitales.

Conviene distinguir dos familias. La criptografía simétrica utiliza la misma clave para cifrar y descifrar (por ejemplo, AES y ChaCha20); es rápida, pero exige que ambos extremos compartan la clave de forma segura. La criptografía asimétrica emplea un par de claves, pública y privada (por ejemplo, RSA y curvas elípticas), y sirve para firmar y para acordar claves; es más costosa. Los protocolos reales son híbridos: usan un intercambio de claves como Diffie-Hellman (DH o ECDH) para establecer un secreto compartido y después cifran el tráfico con una clave simétrica de sesión.

La confianza en las claves públicas se establece mediante certificados digitales X.509, emitidos por una autoridad de certificación (CA). El cliente valida la cadena de certificados hasta una CA raíz que ya conoce, comprueba la vigencia y que el nombre del servidor coincida con el del certificado, y verifica que no haya sido revocado (mediante CRL u OCSP).

Los protocolos criptográficos se integran en diferentes puntos de la arquitectura. Dos de los más importantes son:

- **TLS:** protege las comunicaciones de numerosas aplicaciones mediante mecanismos criptográficos negociados entre los extremos.
- **SSH:** permite establecer sesiones seguras para acceder y administrar dispositivos remotos.

#### <a id="tls"></a>TLS

TLS (*Transport Layer Security*) es el sucesor de SSL, protocolo que fue formalmente declarado obsoleto en todas sus versiones.

- SSL 2.0 fue declarado obsoleto mediante RFC 6176, en 2011.
- SSL 3.0 fue declarado obsoleto mediante RFC 7568, en 2015.

SSL no debe utilizarse en nuevas implementaciones.

TLS proporciona mecanismos de confidencialidad, integridad y autenticación para proteger las comunicaciones que se realizan sobre redes no confiables.

#### <a id="diferenciación-de-versiones"></a>Diferenciación de versiones

La Tabla 8.7 resume el estado de las versiones de SSL y TLS.

TLS 1.0 y TLS 1.1 fueron declarados obsoletos mediante RFC 8996, publicado en 2021. Por tanto, no deben implementarse en sistemas nuevos.

TLS 1.2 se definió en el RFC 5246, hoy marcado como obsoleto por el RFC 8446 (TLS 1.3), aunque la versión 1.2 sigue ampliamente desplegada. Continúa utilizándose cuando se configura con suites criptográficas seguras, preferentemente mecanismos de cifrado autenticado como AES-GCM o ChaCha20-Poly1305.

![Tabla 8.7. Estado de las versiones de SSL y TLS.](../assets/figuras/tabla-8-07.svg)

TLS 1.3 está definido en el RFC 8446, publicado en 2018. Introduce cambios importantes, entre ellos:

- Eliminación de mecanismos criptográficos obsoletos.
- Uso exclusivo de suites AEAD.
- Cifrado de una mayor parte del intercambio inicial.
- Simplificación del proceso de negociación.
- Reducción de la latencia en el establecimiento de conexiones.

En TLS 1.3, el establecimiento completo de una sesión suele requerir un intercambio de ida y vuelta (1-RTT). También puede utilizarse 0-RTT para determinados datos tempranos, aunque esta modalidad presenta riesgos de repetición y requiere precauciones específicas.

Para nuevos despliegues se recomienda preferir TLS 1.3. TLS 1.2 puede seguir siendo aceptable cuando se configura con suites criptográficas y parámetros seguros.

#### <a id="funcionamiento-resumido-de-una-sesión-tls"></a>Funcionamiento resumido de una sesión TLS

El establecimiento de una comunicación TLS puede comprender las siguientes etapas:

- **Handshake:** el cliente y el servidor negocian los parámetros criptográficos y establecen los secretos compartidos. Según el método de autenticación configurado, el servidor —y opcionalmente el cliente— puede presentar certificados digitales.
- **Intercambio y derivación de claves:** los extremos utilizan los mecanismos negociados para obtener las claves simétricas que protegerán los datos.
- **Transferencia de datos:** los registros TLS protegen la información mediante mecanismos criptográficos. En las suites AEAD modernas, como AES-GCM y ChaCha20-Poly1305, la confidencialidad y la integridad/autenticación se proporcionan de forma conjunta.
- **Cierre:** los extremos intercambian los mensajes correspondientes para cerrar de forma ordenada la comunicación.

![Figura 8.6](../assets/figuras/figura-8-06.svg)

> **Sobre el handshake de TLS.** Los mensajes y las fases del intercambio inicial varían entre versiones del protocolo (por ejemplo, TLS 1.2 y TLS 1.3), por lo que la descripción resumida no debe interpretarse como idéntica en todas ellas.

En TLS 1.3 se utilizan mecanismos de intercambio de claves como (EC)DHE o PSK. Se eliminó el transporte de claves RSA, aunque pueden seguir utilizándose certificados y firmas RSA para autenticar los extremos cuando los algoritmos y parámetros sean compatibles.

En TLS 1.2 pueden encontrarse distintas suites criptográficas. Algunas combinan cifrado y MAC, mientras que otras utilizan mecanismos AEAD. Por tanto, no debe considerarse que un MAC independiente sea un requisito universal de todas las comunicaciones TLS.

La Figura 8.6 organiza las etapas de una sesión TLS y permite ubicar los procesos principales del establecimiento y protección de la comunicación.

TLS se utiliza en numerosos protocolos y servicios, entre ellos:

- HTTPS: HTTP sobre TLS.
- SMTPS: SMTP protegido mediante TLS.
- IMAPS: IMAP protegido mediante TLS.
- FTPS: FTP protegido mediante TLS.
- WSS: WebSockets sobre TLS.

En estos servicios, la seguridad depende de la configuración del protocolo, la validez de los certificados, la correcta verificación de la identidad del servidor y la gestión de las claves.

> **Conceptos que no deben confundirse.** El **cifrado** protege la confidencialidad; la **autenticación** verifica la identidad; la **integridad** detecta alteraciones; el **intercambio o derivación de claves** establece los secretos compartidos; los **certificados** vinculan una identidad con una clave pública. Del mismo modo, SSH, SFTP, SCP, TLS y FTPS son protocolos distintos, aunque algunos se utilicen para fines parecidos.

#### <a id="ssh"></a>SSH

SSH (*Secure Shell*) es un protocolo que permite acceder de forma segura a dispositivos remotos, generalmente servidores y equipos de red, a través de una infraestructura no confiable. Proporciona autenticación, cifrado e integridad de la sesión, por lo que sustituye a protocolos de acceso remoto inseguros como Telnet, Rlogin y Rsh.

![Figura 8.7](../assets/figuras/figura-8-07.svg)

Para la transferencia de archivos pueden utilizarse herramientas y subsistemas asociados a SSH, como SFTP y SCP. Sin embargo, estos mecanismos no deben confundirse con FTP.

##### <a id="componentes-de-ssh"></a>Componentes de SSH

La arquitectura de SSH se organiza en tres capas principales:

- **Capa de transporte:** establece una conexión TCP protegida, autentica el servidor mediante su clave de *host* y negocia los algoritmos criptográficos.
- **Capa de autenticación:** permite que el cliente demuestre su identidad mediante contraseña, clave pública o mecanismos como GSSAPI.
- **Capa de conexión:** administra canales que pueden utilizarse para una *shell* remota, ejecución de comandos, transferencia de archivos y reenvío de puertos.

##### <a id="usos-típicos"></a>Usos típicos

Entre los usos más habituales de SSH se encuentran:

- Acceso a terminal remota mediante *ssh usuario@host*.
- Transferencia segura de archivos mediante SFTP.
- Reenvío de puertos locales y remotos para establecer túneles SSH.
- Ejecución remota de comandos.
- Administración de sistemas Linux/Unix y dispositivos de red que soportan SSH.

La seguridad de SSH depende, entre otros factores, de la correcta configuración de los algoritmos, la verificación de las claves de *host*, la gestión de credenciales y la protección de las claves privadas.

##### <a id="transferencia-de-archivos-sftp-y-scp"></a>Transferencia de archivos: SFTP y SCP

SFTP (*SSH File Transfer Protocol*) es un protocolo de transferencia de archivos que funciona como subsistema de SSH. No debe confundirse con FTPS, que utiliza FTP protegido mediante TLS.

El SCP tradicional, basado en el protocolo heredado SCP/RCP, se considera obsoleto. Desde OpenSSH 9.0, publicado en 2022, el comando *scp* utiliza SFTP de forma predeterminada. Para transferir archivos se recomienda utilizar SFTP o *rsync* sobre SSH, según las necesidades del entorno.

La herramienta *ssh-copy-id* puede utilizarse para instalar una clave pública en el sistema remoto y facilitar la autenticación mediante claves. La arquitectura del protocolo SSH se define en el RFC 4251. La Figura 8.7 representa sus capas principales.

### <a id="ipsec"></a>8.6 IPSEC

IPsec es un conjunto de protocolos y mecanismos de seguridad que opera en la capa de red y permite proteger datagramas IP. Puede proporcionar confidencialidad, integridad, autenticación del origen y protección contra la repetición de paquetes, de acuerdo con los protocolos, algoritmos y parámetros negociados.

IPsec dispone de dos modos principales de funcionamiento:

- **Transport:** protege la carga útil del paquete IP, mientras que la cabecera IP original permanece visible.
- **Tunnel:** encapsula y protege el datagrama IP completo, incluida su cabecera original, y añade una nueva cabecera IP exterior para transportar el paquete protegido.

![Figura 8.8](../assets/figuras/figura-8-08.svg)

La Figura 8.8 compara ambos modos y muestra qué partes del paquete permanecen visibles. La arquitectura de IPsec y su utilización en redes privadas virtuales se desarrollan en la sección 9.2.

La negociación de parámetros y el establecimiento de asociaciones de seguridad (SA) pueden realizarse mediante IKEv2, definido en el RFC 7296.

IKEv2 sustituyó a IKEv1, cuya especificación original se encuentra en el RFC 2409. IKEv1 fue declarado obsoleto (*deprecated*) mediante el RFC 9395.

IKEv2 incorpora un intercambio más eficiente y admite extensiones como MOBIKE, definida en el RFC 4555, que permite mantener asociaciones de seguridad cuando cambia la dirección IP de uno de los extremos en determinados escenarios de movilidad.

Para nuevas implementaciones debe preferirse IKEv2. IKEv1 solo debería mantenerse cuando exista una necesidad de interoperabilidad heredada y se haya evaluado el riesgo correspondiente.

#### <a id="componentes-de-ipsec"></a>Componentes de IPsec

##### <a id="ah-authentication-header"></a>AH (Authentication Header)

AH proporciona integridad y autenticación del origen para los datagramas IP, además de protección contra la repetición cuando esta función está habilitada.

No cifra el contenido del paquete. Su protección incluye la carga útil y determinados campos de la cabecera IP que son inmutables o cuyo valor puede predecirse al llegar al destino.

Entre los campos que normalmente quedan protegidos se encuentran las direcciones de origen y destino, siempre que se mantengan dentro de las condiciones previstas por el protocolo.

AH se utiliza mucho menos que ESP en los despliegues actuales, entre otros motivos por las dificultades de compatibilidad que puede presentar con mecanismos como NAT.

##### <a id="esp-encapsulating-security-payload"></a>ESP (Encapsulating Security Payload)

ESP proporciona confidencialidad y, según el modo y los algoritmos negociados, integridad, autenticación del origen y protección contra la repetición.

Cuando se utilizan algoritmos AEAD, la autenticación está integrada en el mecanismo de cifrado.

ESP es el protocolo IPsec más utilizado en los despliegues actuales porque permite combinar protección de confidencialidad e integridad de acuerdo con las necesidades de cada comunicación.

##### <a id="ike-internet-key-exchange"></a>IKE (Internet Key Exchange)

IKE es el protocolo utilizado para establecer asociaciones de seguridad (SA) de forma dinámica, autenticar los extremos y negociar los parámetros y las claves criptográficas que protegerán el tráfico.

IKEv2 es la versión moderna y recomendada para nuevas implementaciones.

#### <a id="intercambios-de-ikev2-para-establecer-las-sa"></a>Intercambios de IKEv2 para establecer las SA

##### <a id="intercambios-iniciales-ike_sa_init-e-ike_auth"></a>Intercambios iniciales: IKE_SA_INIT e IKE_AUTH

El establecimiento de una asociación IKEv2 comienza mediante dos intercambios principales:

##### <a id="ike_sa_init"></a>IKE_SA_INIT

Este intercambio permite:

- Negociar los parámetros criptográficos de la IKE SA.
- Intercambiar valores nonce.
- Intercambiar los valores necesarios para el acuerdo de claves Diffie-Hellman.
- Establecer el material criptográfico inicial.

##### <a id="ike_auth"></a>IKE_AUTH

Este intercambio permite:

- Autenticar los extremos.
- Verificar las identidades presentadas.
- Negociar y establecer la primera Child SA.
- Definir los parámetros necesarios para proteger el tráfico IP.

Los modos principal (*Main Mode*, seis mensajes) y agresivo (*Aggressive Mode*, tres mensajes) pertenecen a IKEv1. No forman parte de IKEv2.

![Figura 8.9](../assets/figuras/figura-8-09.svg)

##### <a id="create_child_sa-sa-adicionales-y-renovación"></a>CREATE_CHILD_SA: SA adicionales y renovación

El intercambio *CREATE_CHILD_SA* permite negociar Child SA adicionales y renovar asociaciones de seguridad existentes.

Los parámetros negociados pueden incluir:

- Algoritmos criptográficos.
- Material de claves.
- Selectores de tráfico (*traffic selectors*).
- Parámetros de las asociaciones de seguridad.

La primera Child SA se establece durante *IKE_AUTH*. Las asociaciones adicionales y las renovaciones pueden negociarse mediante *CREATE_CHILD_SA*. La Figura 8.9 resume los intercambios de IKEv2.

IPsec está ampliamente soportado en *routers*, *firewalls* y sistemas operativos, entre ellos Linux con implementaciones como StrongSwan, Windows y macOS. Se utiliza como base de diferentes arquitecturas de redes privadas virtuales (VPN), entre ellas IKEv2/IPsec y L2TP/IPsec.

En los despliegues actuales también coexiste con otras tecnologías de acceso remoto seguro, como SSL VPN, WireGuard y soluciones basadas en principios *Zero Trust*. Véase la Tabla 8.8.

![Tabla 8.8. Modos de operación de IPsec.](../assets/figuras/tabla-8-08.svg)

> **Fases de IKEv2:** *IKE_SA_INIT* (negociación de algoritmos e intercambio de claves), *IKE_AUTH* (autenticación y creación de la primera SA hija) y *CREATE_CHILD_SA* (SA adicionales o renovación de claves).

### <a id="amenazas-de-red"></a>8.7 AMENAZAS DE RED

Las redes están expuestas a diferentes amenazas que pueden comprometer la confidencialidad, la integridad o la disponibilidad de los sistemas y servicios. Se considera amenaza cualquier evento, acción o condición, accidental o intencionada, con potencial para afectar la seguridad de un sistema o una red, por ejemplo, mediante la explotación de una vulnerabilidad.

Una vulnerabilidad es una debilidad de diseño, configuración, implementación o funcionamiento que puede ser aprovechada por una amenaza. El riesgo representa la posibilidad de que una amenaza aproveche una vulnerabilidad y produzca consecuencias negativas. Su evaluación considera la probabilidad de ocurrencia y el impacto potencial.

#### <a id="clasificación-de-amenazas-según-su-naturaleza"></a>Clasificación de amenazas según su naturaleza

##### <a id="ataques-pasivos"></a>Ataques pasivos

Los ataques pasivos observan o recopilan información sin modificar directamente los datos ni interrumpir la comunicación. Entre ellos se encuentran:

- **Captura pasiva de tráfico:** consiste en observar o registrar paquetes que circulan por medios o redes a los que el atacante tiene acceso, por ejemplo, redes Wi-Fi sin cifrado o segmentos compartidos.
- **Análisis de tráfico:** permite estudiar patrones de comunicación, como frecuencia, volumen, origen, destino y duración de las conexiones, incluso cuando el contenido está cifrado.

El objetivo principal de estos ataques es obtener información sin alterar directamente la comunicación.

##### <a id="ataques-activos"></a>Ataques activos

Los ataques activos modifican, interrumpen, bloquean o fabrican tráfico y comunicaciones. Entre los más representativos se encuentran:

- **Intercepción y modificación:** ataques *man-in-the-middle* (MITM), en los que un atacante se sitúa entre los extremos de una comunicación para observarla o modificarla. También puede producirse el secuestro de una sesión.
- **Denegación de servicio (DoS/DDoS):** busca impedir o degradar la disponibilidad de un servicio mediante la saturación de recursos, conexiones o ancho de banda, o mediante la explotación de vulnerabilidades.
- **Inundación SYN:** consiste en enviar numerosas solicitudes de inicio de conexión TCP para consumir recursos del servidor.
- **Inundación UDP:** utiliza un gran volumen de paquetes UDP para saturar recursos o capacidad de transmisión.
- **Suplantación de identidad (*****spoofing*****):** consiste en falsificar información de origen o identidad. Puede afectar a direcciones IP, direcciones MAC o mensajes ARP.
- **Ataques contra aplicaciones accesibles por red:** incluyen SQL injection e inyección de comandos. Aunque pueden ejecutarse a través de servicios de red, corresponden principalmente a la capa de aplicación y no a un ataque propio de los protocolos de red.
- **Malware propagado por red:** incluye gusanos (*worms*), *ransomware* y redes de dispositivos comprometidos conocidas como *botnets*.

![Tabla 8.9. Clasificación de las amenazas de red.](../assets/figuras/tabla-8-09.svg)

##### <a id="amenazas-específicas-en-redes"></a>Amenazas específicas en redes

Además de los ataques generales, existen amenazas dirigidas a mecanismos y protocolos concretos de las redes.

- **Fragmentación ofensiva:** envío de paquetes IP fragmentados de forma maliciosa para intentar evadir filtros, provocar inconsistencias o causar problemas durante el reensamblaje.
- **Ataques a protocolos de enrutamiento:** inyección o anuncio de rutas falsas (*route injection*) para desviar tráfico, interceptar comunicaciones o provocar indisponibilidad.
- **Ataques a DNS:** incluyen el envenenamiento de caché (*cache poisoning*), ataques de denegación de servicio contra servidores DNS y la utilización de túneles DNS para transportar información mediante consultas y respuestas.
- **Ataques de capa 2:** incluyen VLAN hopping, manipulación de STP para modificar la elección del *root bridge* y tormentas de *broadcast* que pueden afectar la disponibilidad de un segmento.

La Tabla 8.9 resume la clasificación de las amenazas de red según su naturaleza e impacto. La mitigación de estas amenazas requiere controles de seguridad complementarios, entre ellos:

- *Firewalls* y ACL.
- Sistemas de detección y prevención de intrusiones (IDS/IPS).
- Segmentación de redes mediante VLAN y otros mecanismos.
- Cifrado de las comunicaciones.
- Autenticación fuerte y control de acceso.
- Actualizaciones y aplicación de parches de seguridad.
- Monitoreo continuo y análisis de registros.
- Procedimientos de respuesta ante incidentes.

Otros ataques frecuentes en redes locales son el *ARP spoofing* (o envenenamiento ARP), en el que un atacante envía respuestas ARP falsas para asociar su dirección MAC con la IP de otro equipo, por ejemplo la puerta de enlace, y situarse como intermediario; y el *DHCP spoofing*, mediante un servidor DHCP falso. En Internet, los ataques de reflexión y amplificación (por ejemplo, sobre DNS o NTP) falsifican la IP de origen de la víctima para que servidores legítimos le envíen respuestas mucho mayores que la consulta. Entre las contramedidas están *DHCP snooping*, la inspección dinámica de ARP (DAI), el filtrado de direcciones de origen falsificadas (BCP 38, RFC 2827) y el control de acceso a la red con 802.1X, apoyado en servicios AAA como RADIUS.

![Tabla 8.10. Amenaza, vulnerabilidad, evento e incidente.](../assets/figuras/tabla-8-10.svg)

La selección de los controles debe basarse en el análisis de riesgos, considerando la probabilidad de explotación, el impacto potencial y las características de los activos protegidos. Véase la Tabla 8.10. Una amenaza puede explotar una vulnerabilidad; si ello ocurre, genera eventos y, según su impacto, puede constituir un incidente.

### <a id="seguridad-en-capas"></a>8.8 SEGURIDAD EN CAPAS

Ninguna medida de seguridad es infalible por sí sola.

Un *firewall* puede contener una regla mal configurada; un servidor puede tener una vulnerabilidad desconocida; un usuario puede revelar sus credenciales y un dispositivo puede resultar comprometido pese a contar con mecanismos de protección.

El enfoque de seguridad en capas, también conocido como *defense in depth* o defensa en profundidad, reconoce estas limitaciones y propone implementar múltiples mecanismos de protección.

Su objetivo es que, si una capa falla o es superada, las demás sigan contribuyendo a limitar el riesgo y reducir el impacto del incidente.

La seguridad en capas es un modelo que combina controles físicos, técnicos y administrativos en distintos niveles de la arquitectura de red y de los sistemas de información.

La implementación de estos controles debe ser coherente con el análisis de riesgos, los requisitos de seguridad y las necesidades operativas de la organización.

A continuación se describen algunas de las capas que suelen encontrarse en una red empresarial.

#### <a id="capas-típicas-en-una-red-empresarial"></a>Capas típicas en una red empresarial

##### <a id="perímetro-externo"></a>Perímetro externo

El perímetro externo constituye una de las primeras barreras de protección entre la infraestructura interna y las redes externas. Puede incorporar:

- *Firewalls* de borde.
- Sistemas de prevención de intrusiones (IPS).
- Filtrado de tráfico malicioso.
- Controles de acceso a servicios publicados.

##### <a id="segmentación-interna"></a>Segmentación interna

La segmentación permite dividir la red en zonas con distintos niveles de confianza y requisitos de seguridad. Puede implementarse mediante:

- VLAN.
- ACL en *switches*.
- *Firewalls* internos.
- Separación de departamentos y servicios.
- Segmentación de redes administrativas y de usuarios.

Su finalidad es limitar las comunicaciones innecesarias y reducir la posibilidad de que un incidente se propague a otros segmentos.

![Figura 8.10](../assets/figuras/figura-8-10.svg)

##### <a id="seguridad-de-endpoints"></a>Seguridad de endpoints

Los *endpoints* son los dispositivos que se conectan a la red, como computadoras, servidores y otros equipos. Entre los controles habituales se encuentran:

- Antivirus.
- EDR (*Endpoint Detection and Response*).
- Políticas de actualización.
- Control de aplicaciones.
- Protección de credenciales.
- Configuraciones seguras de los dispositivos.

##### <a id="seguridad-de-la-red-interna"></a>Seguridad de la red interna

La protección de la red interna requiere mecanismos que permitan detectar actividades anómalas y limitar los movimientos no autorizados entre dispositivos y servidores.

Puede incluir:

- Detección de anomalías.
- Inspección del tráfico este-oeste, es decir, del tráfico entre sistemas internos.
- Microsegmentación.
- Monitoreo de conexiones.
- Controles de acceso entre servicios.

##### <a id="seguridad-de-datos"></a>Seguridad de datos

Esta capa protege la información tanto durante su transmisión como durante su almacenamiento.

Puede incluir:

- Cifrado en tránsito mediante TLS e IPsec.
- Cifrado de datos en reposo.
- Gestión y protección de claves criptográficas.
- Controles de acceso a la información.
- Copias de seguridad y procedimientos de recuperación.

La Figura 8.10 representa las distintas capas de la defensa en profundidad y muestra cómo se superponen los mecanismos de protección.

##### <a id="autenticación-y-control-de-acceso"></a>Autenticación y control de acceso

Esta capa busca garantizar que solo los usuarios, dispositivos y servicios autorizados puedan acceder a los recursos correspondientes. Puede incorporar:

- Autenticación multifactor (MFA).
- AAA (*Authentication, Authorization and Accounting*).
- RADIUS y TACACS+.
- Control de acceso basado en roles (RBAC).
- Políticas de mínimo privilegio.

##### <a id="monitoreo-y-respuesta"></a>Monitoreo y respuesta

El monitoreo permite identificar actividades anómalas, registrar eventos y detectar posibles incidentes de seguridad. Entre los mecanismos utilizados se encuentran:

- SIEM (*Security Information and Event Management*).
- Sistemas de detección de intrusiones (IDS).
- Análisis de *logs*.
- Correlación de eventos.
- Procedimientos de respuesta a incidentes.

El monitoreo debe complementarse con procesos de análisis, escalamiento y respuesta para que las alertas puedan convertirse en acciones concretas.

##### <a id="seguridad-física"></a>Seguridad física

La seguridad física protege los dispositivos, instalaciones y medios que forman parte de la infraestructura tecnológica.

Puede incluir:

- Control de acceso a salas de servidores.
- Racks y gabinetes cerrados.
- Videovigilancia.
- Sistemas de detección de incendios.
- Controles ambientales y de alimentación eléctrica.

##### <a id="políticas-y-formación"></a>Políticas y formación

La seguridad también depende de las personas y de los procedimientos de la organización.

Esta capa comprende:

- Capacitación de usuarios.
- Políticas de seguridad.
- Procedimientos de administración.
- Planes de continuidad.
- Planes de recuperación ante desastres.
- Protocolos de notificación y respuesta ante incidentes.

#### <a id="ventajas-del-modelo"></a>Ventajas del modelo

La seguridad en capas proporciona varias ventajas:

![Tabla 8.11. Matriz de seguridad en capas.](../assets/figuras/tabla-8-11.svg)

- **Redundancia de controles:** la superposición de mecanismos puede aumentar el esfuerzo necesario para un ataque y reducir la probabilidad de que un fallo aislado comprometa todo el sistema.
- **Mitigación de riesgos:** limita el impacto de configuraciones incorrectas, vulnerabilidades desconocidas y fallos individuales.
- **Contención:** ayuda a impedir que un incidente en un dispositivo o segmento se propague al resto de la infraestructura.
- **Visibilidad:** las distintas capas pueden generar registros y alertas que faciliten la detección temprana de incidentes.
- **Resiliencia:** permite mantener determinadas funciones y servicios incluso cuando uno de los mecanismos de protección falla.

Ningún control de los descritos protege por sí solo. Cada capa compensa las limitaciones de las demás, y su eficacia depende de que se configure correctamente, se supervise y se pruebe de forma continua.

La seguridad en redes es, por tanto, un proceso integrado que combina tecnologías, políticas, procedimientos y personas. No debe entenderse como un producto único, sino como una práctica permanente de prevención, detección, respuesta y mejora.

Véase la Tabla 8.11. Véanse el Tema 5 (VLAN), el Tema 13 (monitoreo y SIEM) y el Tema 11 (segmentación corporativa).
