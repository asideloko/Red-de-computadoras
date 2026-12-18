# <a id="tema-6"></a>TEMA 6

## <a id="enrutamiento-y-conectividad-de-red"></a>ENRUTAMIENTO Y CONECTIVIDAD DE RED

El enrutamiento es el mecanismo que permite interconectar redes distintas y llevar un paquete IP desde su origen hasta un destino que puede estar en otro dominio administrativo o en otro continente. Los *routers* operan en la capa de red (capa 3 del modelo OSI) y deciden por dónde reenviar cada paquete consultando una tabla de enrutamiento, que puede poblarse de forma estática o dinámica según lo que requiera la infraestructura.

Las VLAN del Tema 5 delimitan dominios de *broadcast* que, por sí mismos, no pueden comunicarse entre sí: esa comunicación depende de la capa 3. Los protocolos de enrutamiento dinámico permiten que la red se adapte sola cuando cambia la topología, mientras que las rutas estáticas ofrecen control preciso en escenarios pequeños o críticos.

![Figura 6.1](../assets/figuras/figura-6-01.svg)

La tabla de enrutamiento, el *gateway* por defecto y los túneles como GRE completan el conjunto de herramientas con el que se logra que dos redes se comuniquen. En los equipos que separan ambos planos, la tabla de enrutamiento (RIB) aporta las rutas y la tabla de reenvío (FIB) permite aplicar las decisiones de envío a los paquetes. La Figura 6.1 presenta el mapa de las secciones del tema.

### <a id="principios-de-enrutamiento"></a>6.1 PRINCIPIOS DE ENRUTAMIENTO

Cuando un *router* recibe un paquete, no necesita conocer todo el camino hasta el destino: le basta con decidir cuál es el siguiente salto. Para ello consulta la dirección IP de destino del encabezado y la información de reenvío derivada de su tabla de enrutamiento.

Esta información puede configurarse manualmente o aprenderse mediante protocolos de enrutamiento. De forma general, el proceso de reenvío sigue estos pasos, que resume la Figura 6.2:

![Figura 6.2](../assets/figuras/figura-6-02.svg)

- El *router* recibe un paquete IP por una interfaz de entrada.
- Examina la dirección IP de destino del encabezado.
- Busca en su tabla de enrutamiento la entrada que coincida con el destino. Si hay varias, elige la más específica, es decir, la de prefijo más largo (*Longest Prefix Match*; se estudia en la sección 6.6).
- Determina la interfaz de salida y la dirección del siguiente salto (*next hop*).
- Disminuye en uno el campo TTL de IPv4 o el *Hop Limit* de IPv6. En IPv4, además, recalcula la suma de verificación (*checksum*) del encabezado; IPv6 no tiene checksum en su encabezado básico.
- Si el siguiente salto está en un enlace directamente conectado, resuelve su dirección de capa 2 mediante ARP (IPv4) o *Neighbor Discovery* (IPv6), como se describió en el Tema 1. Si el destino pertenece a una red conectada, resuelve la dirección del propio destino.
- Reenvía la trama por la interfaz de salida hacia el siguiente *router* o hacia el destino final.

Este recorrido puede observarse en la práctica con *traceroute*. Cada línea de la salida suele corresponder a un salto. La herramienta aumenta progresivamente el TTL de las sondas IPv4 (o el *Hop Limit* en IPv6) para que cada *router* intermedio pueda responder con un mensaje ICMP de tiempo excedido. Algunos dispositivos no responden, por lo que pueden aparecer saltos sin dirección visible.

```bash
Networking@SecOpsMX:~$ traceroute -n 192.168.20.100
traceroute to 192.168.20.100 (192.168.20.100), 30 hops max, 60 byte packets
1 10.0.0.2 0.512 ms 0.489 ms 0.476 ms
2 192.168.20.100 1.234 ms 1.198 ms 1.187 ms
```

En este ejemplo el paquete atraviesa un único *router* (10.0.0.2) antes de llegar al destino. Los tres tiempos de cada línea son las tres sondas que *traceroute* envía por salto.

#### <a id="conceptos-fundamentales-en-el-enrutamiento"></a>Conceptos fundamentales en el enrutamiento

Antes de configurar nada conviene fijar un vocabulario común. La Tabla 6.1 resume los conceptos básicos que se emplean a lo largo del tema.

##### <a id="ruta"></a>Ruta

Una ruta indica cómo alcanzar un prefijo de destino. Según el sistema, puede incluir el prefijo, el siguiente salto, la interfaz de salida, una métrica y otros atributos. La distancia administrativa, que se trata en la sección 6.6, es propia de determinadas plataformas y no debe confundirse con la métrica.

##### <a id="enrutamiento-directo-e-indirecto"></a>Enrutamiento directo e indirecto

Si el destino está en una red conectada directamente a una interfaz del *router*, este resuelve la dirección de capa 2 del propio destino (por ARP o *Neighbor Discovery*) y entrega el paquete directamente.

Si el destino pertenece a una red remota, lo reenvía a la dirección de capa 2 del siguiente salto; en ese caso se habla de entrega indirecta.

##### <a id="ruta-por-defecto-y-gateway-por-defecto"></a>Ruta por defecto y gateway por defecto

La ruta por defecto (0.0.0.0/0 en IPv4, ::/0 en IPv6) es la que se utiliza cuando ninguna otra coincide con el destino. El *gateway* por defecto es la dirección IP del siguiente salto asociado a esa ruta. En un dispositivo final, suele ser el *router* al que envía el tráfico destinado a redes externas.

![Tabla 6.1. Conceptos fundamentales del enrutamiento.](../assets/figuras/tabla-6-01.svg)

### <a id="rutas-estáticas"></a>6.2 RUTAS ESTÁTICAS

La forma más directa de implementar el enrutamiento consiste en escribir manualmente las rutas en la tabla de cada *router*. Estas rutas, llamadas estáticas, no cambian a menos que un administrador las modifique. Cada una indica una red de destino, su máscara o longitud de prefijo y el siguiente salto (la IP del *gateway*) o la interfaz de salida.

#### <a id="sintaxis-típica-de-una-ruta-estática"></a>Sintaxis típica de una ruta estática

En *Linux* se usa *iproute2*.

Antes de que un equipo *Linux* reenvíe paquetes IPv4 entre sus interfaces, hay que comprobar que el reenvío IPv4 esté activo; de lo contrario, no actuará como *router* para ese tráfico.

IPv6 dispone de un parámetro de reenvío independiente.

```bash
Networking@SecOpsMX:~$ sysctl net.ipv4.ip_forward
net.ipv4.ip_forward = 0
Networking@SecOpsMX:~$ sudo sysctl -w net.ipv4.ip_forward=1
net.ipv4.ip_forward = 1
Networking@SecOpsMX:~$ sudo ip route add 192.168.10.0/24 via 10.0.0.1 dev eth1
```

Estos cambios realizados con los comandos mostrados no suelen persistir tras reiniciar. Para hacer persistente la ruta, debe declararse en el sistema de red de la distribución (por ejemplo, *netplan*, *NetworkManager* o *systemd-networkd*).

El reenvío IPv4 puede persistirse mediante un archivo dentro de */etc/sysctl.d/*; para IPv6 se configura el parámetro correspondiente.

###### <a id="cisco-ios"></a>Cisco IOS

```text
Router(config)# ip route 192.168.10.0 255.255.255.0 10.0.0.1
```

Véase la Tabla 6.2.

![Tabla 6.2. Siguiente salto e interfaz de salida en rutas estáticas.](../assets/figuras/tabla-6-02.svg)

El comportamiento depende del tipo de enlace y de la plataforma.

#### <a id="verificación-de-las-rutas-configuradas"></a>Verificación de las rutas configuradas

En *Linux*, el comando *ip route show* lista la tabla principal.

La columna *proto* indica quién instaló cada ruta: *kernel* para redes conectadas, *static* para las manuales.

```bash
Networking@SecOpsMX:~$ ip route show
default via 192.168.1.1 dev eth0 proto static
10.0.0.0/24 dev eth1 proto kernel scope link src 10.0.0.254
192.168.1.0/24 dev eth0 proto kernel scope link src 192.168.1.10
192.168.10.0/24 via 10.0.0.1 dev eth1 proto static
192.168.20.0/24 via 10.0.0.2 dev eth1 proto static
```

###### <a id="cisco-ios-1"></a>Cisco IOS

```text
Router# show ip route static
Gateway of last resort is 192.168.1.1 to network 0.0.0.0

S* 0.0.0.0/0 [1/0] via 192.168.1.1
S 192.168.10.0/24 [1/0] via 10.0.0.1
S 192.168.20.0/24 [1/0] via 10.0.0.2
```

Las cifras entre corchetes son \[distancia administrativa/métrica\]: 1 es la distancia administrativa de una ruta estática y 0 su métrica.

#### <a id="rutas-estáticas-hacia-una-interfaz-de-túnel"></a>Rutas estáticas hacia una interfaz de túnel

Una ruta estática también puede apuntar a una interfaz en lugar de a un siguiente salto. Es lo habitual con túneles, como una interfaz VTI de IPsec.

```bash
Networking@SecOpsMX:~$ sudo ip route add 172.16.0.0/16 dev vti0
Networking@SecOpsMX:~$ ip route show | grep 172.16
172.16.0.0/16 dev vti0 scope link
```

###### <a id="cisco-ios-2"></a>Cisco IOS

```text
Router(config)# ip route 172.16.0.0 255.255.0.0 Tunnel0
```

#### <a id="características-de-las-rutas-estáticas"></a>Características de las rutas estáticas

- Configuración manual: el administrador debe agregar, modificar o eliminar cada ruta de forma explícita.
- Bajo consumo de recursos: no generan tráfico de actualización ni consumen CPU en cálculos de protocolo.
- Sin adaptación automática: si un enlace falla, la ruta permanece en la tabla y el tráfico se pierde hasta que alguien intervenga, salvo que se complemente con mecanismos de monitoreo como *tracking* o IP SLA.
- Útiles en redes pequeñas o controladas: topologías simples, rutas por defecto hacia un ISP o rutas de resumen en diseños jerárquicos.

##### <a id="ruta-por-defecto-estática"></a>Ruta por defecto estática

Es la ruta 0.0.0.0/0 (IPv4) o ::/0 (IPv6): captura todo el tráfico cuyo destino no coincida con una ruta más específica.

Es típica en los equipos de borde que salen hacia un ISP.

> **Nota sobre las direcciones de ejemplo.** La dirección *203.0.113.1* pertenece al bloque *203.0.113.0/24* (TEST-NET-3), reservado para documentación y ejemplos por el RFC 5737. No es una dirección pública utilizable en una configuración real. Sustitúyela por la dirección real del siguiente salto de la red donde se implemente la ruta.

```bash
Networking@SecOpsMX:~$ sudo ip route add default via 203.0.113.1 dev eth0
```

###### <a id="cisco-ios-3"></a>Cisco IOS

```text
Router(config)# ip route 0.0.0.0 0.0.0.0 203.0.113.1
```

#### <a id="ruta-estática-flotante"></a>Ruta estática flotante

Una ruta estática puede servir como respaldo de otra si se le asigna una métrica mayor en *Linux* o una distancia administrativa mayor en *Cisco IOS*. Mientras exista una ruta preferida válida al mismo prefijo, la ruta de respaldo no será la elegida.

En la práctica, su activación depende de que el sistema detecte la pérdida de la ruta principal; una ruta estática no siempre desaparece automáticamente cuando falla un enlace o deja de responder el siguiente salto.

Para detectar esas situaciones pueden requerirse mecanismos como *tracking*, IP SLA o monitoreo de conectividad.

Por ejemplo, la siguiente ruta estática flotante se configura con una distancia administrativa de 200, mayor que la de la ruta principal, y puede actuar como respaldo si esta deja de estar disponible. En Cisco IOS, el número final del comando es la distancia administrativa, no la métrica:

```bash
Networking@SecOpsMX:~$ sudo ip route add 192.168.10.0/24 via 10.0.0.9 dev eth2 metric 200
```

###### <a id="cisco-ios-4"></a>Cisco IOS

```text
Router(config)# ip route 192.168.10.0 255.255.255.0 10.0.0.9 200
```

![Tabla 6.3. Comparación entre rutas estáticas y dinámicas.](../assets/figuras/tabla-6-03.svg)

Las rutas estáticas no aceptan anuncios de otros routers para modificar su contenido, por lo que evitan ciertos riesgos asociados con la recepción de actualizaciones de enrutamiento.

Sin embargo, no son inmunes a errores de configuración ni al compromiso del dispositivo, y su mantenimiento puede volverse complejo en redes medianas o grandes. La Tabla 6.3 compara este enfoque con el aprendizaje automático mediante protocolos dinámicos.

### <a id="rutas-dinámicas"></a>6.3 RUTAS DINÁMICAS

En redes más complejas, los *routers* deben adaptar sus rutas ante fallos de enlace o la incorporación de nuevos equipos. Mediante los protocolos dinámicos, los *routers* intercambian información de alcanzabilidad y recalculan rutas sin que el administrador modifique cada entrada.

Esto aporta adaptabilidad, escalabilidad y automatización. La Figura 6.3 clasifica estos protocolos según su alcance y su forma de operar.

#### <a id="clasificación-según-su-alcance"></a>Clasificación según su alcance

##### <a id="igp"></a>IGP

Los protocolos de pasarela interior (IGP, *Interior Gateway Protocol*) operan dentro de un único sistema autónomo (AS), es decir, dentro de una organización o dominio administrativo.

Algunos ejemplos son RIP, EIGRP, OSPF e IS-IS.

##### <a id="egp"></a>EGP

Los protocolos de pasarela exterior (EGP, *Exterior Gateway Protocol*) permiten intercambiar rutas entre distintos sistemas autónomos. En Internet, el protocolo de enrutamiento interdominio de uso generalizado es BGP (*Border Gateway Protocol*).

#### <a id="según-su-forma-de-operar"></a>Según su forma de operar

##### <a id="protocolos-de-vector-de-distancias"></a>Protocolos de vector de distancias

Intercambian información de rutas con sus vecinos.

En protocolos clásicos como RIP se anuncian periódicamente las rutas y sus métricas; mecanismos como *split horizon*, *route poisoning* y *hold-down* ayudan a reducir los bucles, aunque la convergencia puede ser lenta.

EIGRP se clasifica con más precisión como un protocolo avanzado de vector de distancia: utiliza el algoritmo DUAL y ofrece convergencia rápida.

Algunos textos introductorios lo llaman «híbrido», pero esa etiqueta no es una clasificación técnica universal.

![Figura 6.3](../assets/figuras/figura-6-03.svg)

##### <a id="protocolos-de-estado-de-enlace"></a>Protocolos de estado de enlace

Cada *router* construye una base de datos de estado de enlace (LSDB) con la topología completa del área y ejecuta el algoritmo SPF de Dijkstra para calcular sus rutas.

Este enfoque logra una convergencia eficiente y un cálculo consistente de caminos, aunque durante la convergencia pueden existir bucles transitorios.

Elegir un protocolo dinámico exige comparar su tipo, su mecanismo de cálculo y el contexto en que se usa; la Tabla 6.4 pone en paralelo RIP, EIGRP, OSPF, IS-IS y BGP con ese fin.

#### <a id="ventajas-del-enrutamiento-dinámico"></a>Ventajas del enrutamiento dinámico

##### <a id="automatización"></a>Automatización

No requiere intervención del administrador ante cambios de topología, salvo la configuración inicial del protocolo.

##### <a id="adaptabilidad"></a>Adaptabilidad

Ante un fallo, los *routers* convergen hacia nuevas rutas en segundos o, en configuraciones poco ajustadas, en minutos.

##### <a id="balanceo-de-carga"></a>Balanceo de carga

Muchos protocolos pueden distribuir el tráfico entre varias rutas de igual costo (ECMP, *Equal-Cost Multi-Path*).

RIPv2 (RFC 2453) incorpora la máscara de subred y usa la dirección *multicast* 224.0.0.9, a diferencia de RIPv1, que se basa en clases. La redistribución permite inyectar en un protocolo las rutas aprendidas por otro (por ejemplo, rutas estáticas o de BGP en OSPF) y exige definir métricas y filtros para evitar bucles. La sumarización agrupa varios prefijos en uno más corto, normalmente en los ABR o en los límites de un sistema autónomo, y reduce el tamaño de las tablas. BFD (RFC 5880) detecta fallos de enlace en milisegundos y acelera la convergencia de OSPF o BGP.

![Tabla 6.4. Protocolos de enrutamiento dinámico: alcance y forma de operar.](../assets/figuras/tabla-6-04.svg)

> **Nota.** Las categorías de la clasificación describen aspectos distintos: el alcance o relación administrativa (IGP/EGP) y el mecanismo de operación (vector distancia/estado de enlace).

### <a id="ospf"></a>6.4 OSPF

OSPF (*Open Shortest Path First*) es un protocolo IGP de estado de enlace. Calcula rutas con el algoritmo SPF, basado en Dijkstra, y admite una arquitectura jerárquica mediante áreas. Está definido en el RFC 2328 para IPv4 (OSPFv2) y en el RFC 5340 para IPv6 (OSPFv3), y es uno de los protocolos más utilizados en redes empresariales y de proveedores.

El tiempo de convergencia depende del diseño, de los temporizadores, de la escala y de la implementación, por lo que no puede considerarse un valor garantizado.

![Figura 6.4](../assets/figuras/figura-6-04.svg)

Los *routers* OSPF descubren a sus vecinos mediante mensajes Hello, que se transportan directamente sobre IP mediante el protocolo número 89. En redes de tipo *broadcast* y punto a punto, los valores predeterminados habituales son un intervalo *Hello* de 10 segundos y un *Dead Interval* de 40 segundos; pueden variar según el tipo de red y la configuración.

Los mensajes Hello se envían a la dirección *multicast* 224.0.0.5 (*AllSPFRouters*); el DR y el BDR también reciben mensajes dirigidos a 224.0.0.6 (*AllDRouters*). Esta organización jerárquica en áreas se representa en la Figura 6.4.

#### <a id="métrica"></a>Métrica

OSPF utiliza el costo como métrica.

Se calcula como el cociente entre un ancho de banda de referencia y el ancho de banda de la interfaz:

**costo = ancho de banda de referencia / ancho de banda del enlace**.

Con el valor de referencia predeterminado de 100 Mb/s, cualquier interfaz de 100 Mb/s o más obtiene el costo mínimo, 1. Por eso, en redes con enlaces de 1 Gb/s, 10 Gb/s o superiores, el protocolo no logra distinguir entre ellos por velocidad. La Tabla 6.5 muestra el efecto de ajustar la referencia.

![Tabla 6.5. Costo OSPF según el ancho de banda de referencia.](../assets/figuras/tabla-6-05.svg)

Para resolverlo, se aumenta el ancho de banda de referencia de forma coherente en todos los *routers* del dominio OSPF.

Por ejemplo, con enlaces de hasta 10 Gb/s se configura una referencia de 10 000 Mb/s, con lo que 1 Gb/s tiene costo 10 y 10 Gb/s tiene costo 1.

###### <a id="así-se-hace-en-frrouting-a-través-de-vtysh-y-en-cisco-ios"></a>Así se hace en FRRouting (a través de *vtysh*) y en *Cisco IOS*:

```bash
Networking@SecOpsMX:~$ sudo vtysh
Router# configure terminal
Router(config)# router ospf
Router(config-router)# ospf router-id 10.0.0.1
Router(config-router)# auto-cost reference-bandwidth 10000
Router(config-router)# network 192.168.1.0/24 area 0
```

###### <a id="cisco-ios-5"></a>Cisco IOS

```text
Router(config)# router ospf 1
Router(config-router)# router-id 10.0.0.1
Router(config-router)# auto-cost reference-bandwidth 10000
Router(config-router)# network 192.168.1.0 0.0.0.255 area 0
```

##### <a id="funcionamiento-basado-en-áreas"></a>Funcionamiento basado en áreas

OSPF divide una red grande en áreas; el área 0 es el *backbone* y todas las demás deben conectarse a ella.

Los *routers* de un área mantienen una LSDB completa de esa área, mientras que los *routers* de borde de área (ABR) resumen la información entre áreas. Esto reduce la carga de cálculo y de memoria.

Además del área estándar existen las áreas *stub*, *totally stubby* y NSSA, que limitan la entrada de rutas externas para reducir el tamaño de la LSDB. Los anuncios de estado de enlace se clasifican por tipo: el tipo 1 lo genera cada router, el tipo 2 el DR de cada red, el tipo 3 resume rutas entre áreas y el tipo 5 describe rutas externas. Si un área no puede conectarse físicamente al área 0, puede usarse un enlace virtual como solución temporal.

##### <a id="convergencia"></a>Convergencia

Ante un cambio, el *router* afectado genera un anuncio de estado de enlace (*Link State Advertisement*, LSA) que se inunda por el área.

Después, cada *router* ejecuta SPF para recalcular sus rutas.

##### <a id="estados-de-adyacencia"></a>Estados de adyacencia

Dos *routers* vecinos atraviesan, en orden, los estados Down, Init, 2-Way, ExStart, Exchange, Loading y Full.

Solo cuando alcanzan Full han sincronizado sus bases de datos y pueden intercambiar información completa. La Figura 6.5 representa esta secuencia.

#### <a id="multiacceso-dr-y-bdr"></a>Multiacceso, DR y BDR

En una red Ethernet con varios *routers*, formar una adyacencia completa entre todos los pares generaría demasiadas relaciones y tráfico de LSA. Para evitarlo se elige un *Designated Router* (DR) y un *Backup Designated Router* (BDR): los demás *routers* establecen adyacencia solo con ellos, como muestra la Figura 6.6. Los vecinos que no son DR ni BDR permanecen en estado 2-Way entre sí.

El DR se elige por la prioridad OSPF de la interfaz (gana el valor más alto; el valor predeterminado es 1 y el 0 impide ser DR) y, en caso de empate, por el mayor *router ID*. La elección no es expulsora: un router con mejor prioridad que se incorpore después no desplaza al DR vigente mientras este siga activo.

![Figura 6.5](../assets/figuras/figura-6-05.svg)

#### <a id="autenticación"></a>Autenticación

Para OSPFv2, el RFC 5709 define la autenticación criptográfica mediante HMAC-SHA-1, HMAC-SHA-256, HMAC-SHA-384 y HMAC-SHA-512; el RFC 7474 añade medidas de protección frente a ataques de repetición. OSPFv3 puede protegerse mediante IPsec (RFC 4552) o el *Authentication Trailer* (RFC 7166), según la implementación.

El mecanismo heredado de autenticación Keyed-MD5 está definido en el RFC 2328 y se conserva por compatibilidad en algunas implementaciones, pero no es la opción recomendada para nuevos despliegues. Conviene preferir un algoritmo HMAC-SHA robusto, como HMAC-SHA-256, siempre que los equipos sean compatibles.

![Figura 6.6](../assets/figuras/figura-6-06.svg)

#### <a id="verificación-de-ospf"></a>Verificación de OSPF

Para consultar el estado de los vecinos en un *router* con FRRouting basta con ejecutar *vtysh* con la opción *-c*, que envía un solo comando y regresa a la terminal:

```bash
Networking@SecOpsMX:~$ sudo vtysh -c "show ip ospf neighbor"
Neighbor ID Pri State Up Time Dead Time Address Interface RXmtL RqstL DBsmL
10.0.0.2 1 Full/DR 15m32s 31.482s 192.168.1.2 eth0:192.168.1.1 0 0 0
10.0.0.3 1 Full/BDR 15m30s 37.915s 192.168.1.3 eth0:192.168.1.1 0 0 0
10.0.0.4 1 2-Way/DROther 12m08s 34.102s 192.168.1.4 eth0:192.168.1.1 0 0 0
```

El vecino 10.0.0.4 permanece en 2-Way/DROther: es el comportamiento esperado de un *router* que no es DR ni BDR.

###### <a id="para-ver-las-rutas-aprendidas-mediante-ospf"></a>Para ver las rutas aprendidas mediante OSPF:

```bash
Networking@SecOpsMX:~$ sudo vtysh -c "show ip route ospf"
Codes: K - kernel route, C - connected, S - static, R - RIP,
O - OSPF, I - IS-IS, B - BGP, E - EIGRP, N - NHRP,
> - selected route, * - FIB route

O>* 192.168.10.0/24 [110/20] via 192.168.1.2, eth0, weight 1, 00:15:32
O>* 192.168.20.0/24 [110/30] via 192.168.1.3, eth0, weight 1, 00:15:32
O>* 172.20.0.0/16 [110/50] via 192.168.1.2, eth0, weight 1, 00:15:32
```

###### <a id="cisco-ios-6"></a>Cisco IOS

```text
Router# show ip ospf neighbor
Neighbor ID Pri State Dead Time Address Interface
10.0.0.2 1 FULL/DR 00:00:32 192.168.1.2 GigabitEthernet0/0
10.0.0.3 1 FULL/BDR 00:00:38 192.168.1.3 GigabitEthernet0/0
Router# show ip route ospf
O 192.168.10.0/24 [110/20] via 192.168.1.2, 00:15:32, GigabitEthernet0/0
O IA 172.20.0.0/16 [110/50] via 192.168.1.2, 00:15:32, GigabitEthernet0/0
```

OSPF ofrece convergencia eficiente, soporte de VLSM y CIDR y escalabilidad mediante áreas. A cambio, consume más CPU y memoria que protocolos más sencillos como RIP, y exige un diseño y un diagnóstico más cuidadosos en redes extensas.

### <a id="bgp"></a>6.5 BGP

En entornos de gran escala, como Internet o las redes de los grandes proveedores, se necesita un protocolo capaz de gestionar rutas entre distintos sistemas autónomos. BGP (*Border Gateway Protocol*), en su versión 4 definida en el RFC 4271, es el estándar de facto para el enrutamiento entre dominios.

![Figura 6.7](../assets/figuras/figura-6-07.svg)

Es un protocolo de enrutamiento exterior (EGP) de vector de rutas (*path vector*): conserva información de los sistemas autónomos atravesados en el atributo AS_PATH. A diferencia de los IGP, no selecciona el camino solo por una métrica, sino mediante atributos y políticas configurables por el administrador. La Figura 6.7 muestra las sesiones eBGP e iBGP entre sistemas autónomos.

#### <a id="verificación-de-sesiones-bgp"></a>Verificación de sesiones BGP

Con FRRouting se comprueba el estado de los vecinos con *show bgp summary*. La columna *State/PfxRcd* muestra el número de prefijos recibidos cuando la sesión está establecida; si aparece un estado como *Active* o *Idle*, la sesión no se ha levantado.

```bash
Networking@SecOpsMX:~$ sudo vtysh -c "show bgp ipv4 unicast summary"
IPv4 Unicast Summary (VRF default):
BGP router identifier 10.0.0.1, local AS number 65001 vrf-id 0
BGP table version 5
RIB entries 5, using 960 bytes of memory
Peers 2, using 1448 KiB of memory

Neighbor V AS MsgRcvd MsgSent TblVer InQ OutQ Up/Down State/PfxRcd PfxSnt Desc
10.0.0.2 4 65002 45 47 0 0 0 00:32:15 2 3 N/A
10.0.0.3 4 65003 38 41 0 0 0 00:28:42 1 3 N/A

Total number of neighbors 2
```

Una peculiaridad que conviene conocer: desde la versión 7.4, FRRouting exige por defecto una política de entrada y salida (*route-map*) para las sesiones eBGP.

Mientras no se configure, la sesión se establece, pero en la columna State/PfxRcd aparece *(Policy)* en lugar del número de prefijos.

Para un laboratorio es posible desactivar ese requisito con el comando *no bgp ebgp-requires-policy*.

#### <a id="características-fundamentales-de-bgp"></a>Características fundamentales de BGP

##### <a id="basado-en-políticas"></a>Basado en políticas

El administrador puede influir en la selección mediante atributos como LOCAL_PREF, AS_PATH, ORIGIN, MED y comunidades. El orden de evaluación depende de la implementación.

Algunos fabricantes incorporan atributos locales adicionales, como WEIGHT en *Cisco*, que no se propagan a otros sistemas autónomos.

##### <a id="escalabilidad-masiva"></a>Escalabilidad masiva

La tabla global de enrutamiento de Internet es el mejor ejemplo de su escala. Los informes de APNIC muestran que la tabla global de enrutamiento BGP supera el millón de prefijos IPv4; el recuento exacto cambia continuamente y depende del punto de observación y del método de agregación.

Por ello, para consultar cifras actuales conviene acudir a fuentes de medición como los informes de APNIC (*thyme.apnic.net*) o los análisis de Geoff Huston.

La cantidad de prefijos IPv6 es considerablemente menor.

##### <a id="selección-de-ruta"></a>Selección de ruta

BGP selecciona rutas mediante un proceso de decisión basado en atributos y políticas. El orden exacto varía entre implementaciones y puede modificarse por configuración.

En *Cisco*, por ejemplo, WEIGHT es un atributo local; LOCAL_PREF, la longitud de AS_PATH, ORIGIN, MED, el tipo de vecino y el costo IGP hasta el siguiente salto son algunos de los criterios que se evalúan.

La Figura 6.8 presenta una secuencia ilustrativa, no una regla universal para todos los fabricantes.

La figura resume los criterios principales, pero el proceso completo incluye otros pasos. Después de LOCAL_PREF se prefieren las rutas originadas localmente; MED solo se compara entre rutas recibidas del mismo sistema autónomo vecino; y, como desempates finales, se prefiere la ruta eBGP sobre iBGP, el menor costo IGP hacia el siguiente salto, la ruta más antigua y el menor *router ID*. El orden exacto varía según el fabricante.

##### <a id="modelo-de-vecindad"></a>Modelo de vecindad

Dos *routers* BGP establecen una sesión sobre TCP, normalmente en el puerto 179, e intercambian mensajes *OPEN*, *UPDATE*, *KEEPALIVE* y *NOTIFICATION*.

- iBGP (*Internal BGP*): sesiones entre *routers* del mismo AS. En el diseño iBGP clásico, los *routers* deben formar una malla completa o utilizar mecanismos de escalabilidad, como *route reflectors* o confederaciones. Esta necesidad se relaciona con la regla por la que una ruta aprendida de un par iBGP no se anuncia a otros pares iBGP.
- eBGP (*External BGP*): sesiones entre *routers* de sistemas autónomos distintos.

##### <a id="prevención-de-bucles"></a>Prevención de bucles

En eBGP, el atributo AS_PATH previene bucles: un *router* rechaza los anuncios que ya contienen su propio número de sistema autónomo.

En iBGP se emplean además ORIGINATOR_ID y CLUSTER_LIST cuando hay *route reflectors*.

![Figura 6.8](../assets/figuras/figura-6-08.svg)

#### <a id="uso-típico-de-bgp"></a>Uso típico de BGP

Los ISP lo usan para intercambiar rutas entre sí. Las empresas con varias conexiones a distintos proveedores (*multihoming*) lo utilizan para controlar el tráfico entrante y saliente, y las redes privadas de gran escala lo emplean cuando necesitan aplicar políticas complejas.

A diferencia de OSPF, BGP no busca la ruta más corta en ancho de banda o latencia, sino la mejor ruta según criterios administrativos. La Tabla 6.6 compara ambos protocolos.

![Tabla 6.6. Comparación entre OSPF y BGP.](../assets/figuras/tabla-6-06.svg)

###### <a id="verificar-rutas-bgp"></a>Verificar rutas BGP

```bash
Networking@SecOpsMX:~$ sudo vtysh -c "show bgp ipv4 unicast"
BGP table version is 5, local router ID is 10.0.0.1, vrf id 0
Default local pref 100, local AS 65001
Status codes: s suppressed, d damped, h history, * valid, > best, = multipath,
i internal, r RIB-failure, S Stale, R Removed
Origin codes: i - IGP, e - EGP, ? - incomplete

Network Next Hop Metric LocPrf Weight Path
*> 172.30.0.0/16 10.0.0.3 0 0 65003 i
*> 192.168.20.0/24 10.0.0.2 0 0 65002 65004 i
*> 192.168.30.0/24 10.0.0.2 0 0 65002 i

Displayed 3 routes and 3 total paths
```

###### <a id="cisco-ios-7"></a>Cisco IOS

```text
Router# show ip bgp summary
BGP router identifier 10.0.0.1, local AS number 65001
BGP table version is 5, main routing table version 5
3 network entries using 744 bytes of memory

Neighbor V AS MsgRcvd MsgSent TblVer InQ OutQ Up/Down State/PfxRcd
10.0.0.2 4 65002 45 47 5 0 0 00:32:15 2
10.0.0.3 4 65003 38 41 5 0 0 00:28:42 1
```

### <a id="tabla-de-enrutamiento"></a>6.6 TABLA DE ENRUTAMIENTO

La tabla de enrutamiento contiene las rutas que el sistema usa para decidir cómo reenviar los paquetes. Según la plataforma y el tipo de ruta, una entrada incluye:

- La red de destino (prefijo) y su máscara o longitud de prefijo.
- El siguiente salto (*gateway*) y la interfaz de salida.
- La métrica o costo de la ruta.
- La distancia administrativa, cuando la plataforma la utiliza. Es un valor local, dependiente del fabricante, para preferir una fuente de rutas frente a otra; no es un campo universal de las tablas IP ni equivale a la métrica.

En la arquitectura del plano de control y del plano de datos conviene distinguir dos estructuras relacionadas:

- **RIB (*****Routing Information Base*****):** reúne las rutas conocidas por el dispositivo, procedentes de redes conectadas, configuración estática y protocolos de enrutamiento. Puede conservar varias rutas candidatas para un mismo prefijo y aplica los criterios de selección de la plataforma —como distancia administrativa, métricas y atributos del protocolo— para determinar cuáles son las rutas preferidas. La RIB representa la información de enrutamiento utilizada por el plano de control.
- **FIB (*****Forwarding Information Base*****):** se construye a partir de las rutas seleccionadas de la RIB y contiene la información optimizada que necesita el plano de datos para reenviar paquetes, como el prefijo, la interfaz de salida y el siguiente salto o la información de adyacencia correspondiente. La búsqueda en la FIB aplica la coincidencia de prefijo más largo (*longest prefix match*) para resolver el reenvío con rapidez.

Por tanto, la RIB responde principalmente a qué rutas conoce y selecciona el dispositivo; la FIB, a qué información debe consultar para reenviar cada paquete. La implementación y el grado de separación entre ambas estructuras varían según el sistema operativo, el fabricante y la arquitectura del equipo. En algunos sistemas, los comandos de consulta muestran la tabla de rutas de la RIB, mientras que otros permiten inspeccionar también la FIB o sus entradas instaladas en hardware.

La Figura 6.9 descompone, campo por campo, una entrada de la tabla de enrutamiento en el formato tradicional de *Cisco*, de modo que cada atributo de la ruta pueda leerse por separado.

![Figura 6.9](../assets/figuras/figura-6-09.svg)

#### <a id="proceso-de-búsqueda"></a>Proceso de búsqueda

Ante cada paquete, el *router* toma la dirección IP de destino y busca la entrada que coincida con el mayor número de bits (*longest prefix match*; el prefijo y la máscara se estudiaron en el Tema 4, sección 4.4).

Si hay varias fuentes para el mismo prefijo, antes interviene la distancia administrativa: se prefiere la fuente con el valor más bajo.

La Tabla 6.7 recoge las distancias administrativas predeterminadas de *Cisco IOS*/*IOS XE*. Son valores propios de ese fabricante, no una escala universal. Véase la Figura 6.10.

##### <a id="ejemplo-de-coincidencia"></a>Ejemplo de coincidencia

- Para 192.168.1.100, si existen 192.168.1.0/24 y 192.168.0.0/16, se elige la /24 por ser más específica.
- Si no hay coincidencia, se usa la ruta por defecto (0.0.0.0/0).
- Si tampoco existe una ruta por defecto, el *router* descarta el paquete. Según la implementación y las políticas de filtrado, puede responder con un mensaje ICMP de destino inalcanzable.

![Tabla 6.7. Distancias administrativas predeterminadas en Cisco IOS/IOS XE.](../assets/figuras/tabla-6-07.svg)

En *Linux* no hace falta deducir esa decisión: el comando *ip route get* indica qué ruta usaría el sistema para un destino concreto.

```bash
Networking@SecOpsMX:~$ ip route get 8.8.8.8
8.8.8.8 via 192.168.1.1 dev eth0 src 192.168.1.10 uid 1000
cache
Networking@SecOpsMX:~$ ip route get 192.168.10.25
192.168.10.25 via 10.0.0.1 dev eth1 src 10.0.0.254 uid 1000
cache
```

![Figura 6.10](../assets/figuras/figura-6-10.svg)

#### <a id="ver-la-tabla-de-enrutamiento"></a>Ver la tabla de enrutamiento

En *Linux*, una tabla con rutas de distintos orígenes se ve así.

En la salida, el campo *proto* identifica quién instaló cada una (*kernel*, *static*, *ospf*, *bgp*):

```bash
Networking@SecOpsMX:~$ ip route show
default via 192.168.1.1 dev eth0 proto static metric 100
10.0.0.0/24 dev eth1 proto kernel scope link src 10.0.0.254
172.16.0.0/16 via 10.0.0.1 dev eth1 proto static metric 10
192.168.1.0/24 dev eth0 proto kernel scope link src 192.168.1.10
192.168.10.0/24 via 10.0.0.1 dev eth1 proto ospf metric 20
192.168.20.0/24 via 10.0.0.2 dev eth1 proto bgp metric 20
```

###### <a id="cisco-ios-8"></a>Cisco IOS

```text
Router# show ip route
Codes: L - local, C - connected, S - static, R - RIP, M - mobile, B - BGP
D - EIGRP, EX - EIGRP external, O - OSPF, IA - OSPF inter area
N1 - OSPF NSSA external type 1, N2 - OSPF NSSA external type 2
E1 - OSPF external type 1, E2 - OSPF external type 2
i - IS-IS, su - IS-IS summary, L1 - IS-IS level-1, L2 - IS-IS level-2
ia - IS-IS inter area, * - candidate default, U - per-user static route

Gateway of last resort is 192.168.1.1 to network 0.0.0.0

S* 0.0.0.0/0 [1/0] via 192.168.1.1
10.0.0.0/8 is variably subnetted, 2 subnets, 2 masks
C 10.0.0.0/24 is directly connected, GigabitEthernet0/1
L 10.0.0.254/32 is directly connected, GigabitEthernet0/1
S 172.16.0.0/16 [1/0] via 10.0.0.1
192.168.1.0/24 is variably subnetted, 2 subnets, 2 masks
C 192.168.1.0/24 is directly connected, GigabitEthernet0/0
L 192.168.1.10/32 is directly connected, GigabitEthernet0/0
O 192.168.10.0/24 [110/2] via 10.0.0.1, 00:15:32, GigabitEthernet0/1
B 192.168.20.0/24 [20/0] via 10.0.0.2, 00:28:42
```

###### <a id="windows"></a>Windows

```text
C:\> route print -4
===========================================================================
Tabla de rutas IPv4
===========================================================================
Rutas activas:
Destino de red Máscara de red Puerta de acceso Interfaz Métrica
0.0.0.0 0.0.0.0 192.168.1.1 192.168.1.10 25
192.168.1.0 255.255.255.0 En vínculo 192.168.1.10 281
===========================================================================
```

![Figura 6.11](../assets/figuras/figura-6-11.svg)

##### <a id="formas-de-poblar-la-tabla"></a>Formas de poblar la tabla

- Redes conectadas directamente, que se agregan de forma automática.
- Rutas estáticas, por configuración manual.
- Protocolos dinámicos, como OSPF o BGP.
- Ruta por defecto, que puede ser estática o aprendida.

Cuando dos fuentes ofrecen una ruta al mismo prefijo, el *router* elige la de menor distancia administrativa; por ejemplo, una ruta estática (1) prevalece sobre una aprendida por OSPF (110).

La decisión de reenvío del paquete, en cambio, siempre sigue el prefijo más largo. La Figura 6.11 resume los orígenes de las rutas.

### <a id="gateway"></a>6.7 GATEWAY

Para que un dispositivo final (*host*) se comunique con equipos fuera de su subred necesita conocer la dirección de un *gateway* o puerta de enlace. Se trata de un dispositivo de red, normalmente un *router* o un *switch* de capa 3 con interfaces VLAN, que conecta la red local con otras redes.

Su dirección IP, dentro de la subred local, sirve como punto de entrada y salida del tráfico cuyo destino no pertenece a esa subred. El *host* conoce su *gateway* por defecto porque se configuró de forma manual o porque lo recibió por DHCP (por ejemplo, 192.168.1.1). En IPv6, el *gateway* por defecto suele aprenderse mediante los mensajes *Router Advertisement* del protocolo NDP.

Para dar redundancia a esa salida se pueden utilizar protocolos como VRRP, HSRP o GLBP, que presentan a los *hosts* una dirección virtual compartida por varios *routers*.

#### <a id="funcionamiento"></a>Funcionamiento

Sea un *host* con IP 192.168.1.10/24 que quiere enviar un paquete a 8.8.8.8. El *host* compara la dirección destino con su propia subred (192.168.1.0/24); como 8.8.8.8 no pertenece a ella, concluye que debe entregar el paquete al *gateway*.

![Figura 6.12](../assets/figuras/figura-6-12.svg)

Para ello resuelve la MAC del *gateway* y le envía la trama. El *router* recibe la trama, extrae el paquete, consulta su tabla de enrutamiento y lo reenvía hacia el destino. La Figura 6.12 resume el proceso.

###### <a id="verificación-de-conectividad-a-través-del-gateway"></a>Verificación de conectividad a través del gateway

```bash
Networking@SecOpsMX:~$ ping -c 3 8.8.8.8
PING 8.8.8.8 (8.8.8.8) 56(84) bytes of data.
64 bytes from 8.8.8.8: icmp_seq=1 ttl=117 time=12.3 ms
64 bytes from 8.8.8.8: icmp_seq=2 ttl=117 time=11.8 ms
64 bytes from 8.8.8.8: icmp_seq=3 ttl=117 time=12.1 ms

--- 8.8.8.8 ping statistics ---
3 packets transmitted, 3 received, 0% packet loss, time 2003ms
rtt min/avg/max/mdev = 11.800/12.067/12.300/0.205 ms
```

El valor *ttl=117* es el TTL con el que llegó la respuesta ICMP.

Muchos sistemas operativos emplean valores iniciales habituales de 64 o 128, pero no existe una regla que permita deducir con certeza el TTL inicial ni el número exacto de saltos únicamente a partir de ese dato: el sistema de origen de la respuesta puede usar otro valor y la ruta puede ser asimétrica.

Para confirmar qué *gateway* usa el equipo:

```bash
Networking@SecOpsMX:~$ ip route show default
default via 192.168.1.1 dev eth0 proto static metric 100
```

###### <a id="windows-1"></a>Windows

```text
C:\> ipconfig | findstr /i "Puerta"
Puerta de enlace predeterminada . . . . . . . . . : 192.168.1.1
```

### <a id="gre"></a>6.8 GRE

A veces hace falta transportar paquetes de un protocolo a través de una infraestructura que no lo admite de forma nativa, o conectar dos redes privadas a través de una red pública como Internet. Para esos casos se utilizan los túneles, y uno de los más sencillos es GRE (*Generic Routing Encapsulation*).

![Figura 6.13](../assets/figuras/figura-6-13.svg)

GRE, definido en el RFC 2784 y ampliado en el RFC 2890, encapsula paquetes de un protocolo de red (la carga útil) dentro de paquetes IP (el protocolo de transporte).

De esta forma, el tráfico fluye por la red IP intermedia como si existiera un enlace directo entre los extremos. La Figura 6.13 muestra el proceso de encapsulación y desencapsulación sobre una infraestructura IP pública.

Cabe subrayar que GRE no proporciona cifrado ni autenticación.

##### <a id="características-técnicas"></a>Características técnicas

La Tabla 6.8 resume las características de GRE. Las cifras de MTU suponen cabeceras IP sin opciones ni extensiones, GRE básico y ninguna otra encapsulación; si se añaden etiquetas, IPsec u otros encabezados, la MTU efectiva será menor.

![Tabla 6.8. Características técnicas de GRE.](../assets/figuras/tabla-6-08.svg)

De esa tabla conviene subrayar dos ideas.

La primera es que GRE puede transportar *multicast* y *broadcast*, lo que lo hace útil para ejecutar protocolos de enrutamiento como OSPF a través de un túnel.

La segunda es que, al no cifrar, suele combinarse con IPsec: GRE aporta el transporte multiprotocolo y IPsec aporta confidencialidad, integridad y autenticación.

Un túnel IPsec convencional protege flujos IP definidos por sus selectores y, por sí solo, no actúa como transporte genérico multiprotocolo; eso no significa que IPsec no pueda proteger tráfico *multicast*, pues existen extensiones y arquitecturas específicas para ello.

#### <a id="funcionamiento-de-un-túnel-gre"></a>Funcionamiento de un túnel GRE

- Se configuran los dos extremos del túnel con direcciones IP alcanzables en la red de transporte.
- Se crea una interfaz de túnel virtual (por ejemplo, *gre1*) con una dirección IP privada interna.
- Cuando un paquete llega a la interfaz de túnel, el *router* de origen lo encapsula: añade un encabezado GRE y un nuevo encabezado IP exterior.
- El paquete encapsulado viaja por la red de transporte hasta el extremo de destino.
- El *router* de destino lo desencapsula, es decir, retira el encabezado IP exterior y el GRE, y reenvía la carga útil según su protocolo nativo.

![Figura 6.14](../assets/figuras/figura-6-14.svg)

##### <a id="sobrecarga-overhead-de-un-túnel-gre-sobre-ipv4"></a>Sobrecarga (overhead) de un túnel GRE sobre IPv4

Cada paquete agrega 20 bytes del encabezado IPv4 exterior y 4 bytes del encabezado GRE básico: 24 bytes en total, como ilustra la Figura 6.14.

Si la MTU de la red de transporte es de 1500 bytes, la MTU interior teórica es de 1476 bytes, siempre que no haya opciones GRE, opciones IPv4 ni otras encapsulaciones.

Para conexiones TCP sobre IPv4, el MSS de referencia es de 1436 bytes (1476 menos 20 bytes de encabezado IPv4 y 20 de TCP, sin contar opciones).

Para TCP sobre IPv6, el valor base correspondiente sería de 1416 bytes.

Conviene ajustar el MSS mediante *MSS clamping* cuando sea necesario.

##### <a id="aplicaciones-típicas-de-gre"></a>Aplicaciones típicas de GRE

Túneles sitio a sitio combinados con IPsec, transporte de protocolos distintos de IP, *multicast* sobre Internet para protocolos de enrutamiento dinámico y redes de superposición (*overlay*) en SD-WAN.

La combinación de GRE con IPsec se estudia en la sección 9.1 y SD-WAN, en la sección 10.2.

#### <a id="creación-de-un-túnel-gre"></a>Creación de un túnel GRE

En *Linux*, el método actual es *ip link add* con el tipo *gre*. El comando *ip tunnel* sigue funcionando y se considera la forma clásica.

El núcleo calcula la MTU del túnel a partir de la MTU de la ruta exterior y de la sobrecarga de encapsulación; con una ruta exterior de 1500 bytes y GRE básico sobre IPv4, el resultado habitual es 1476 bytes, como se ilustra en la Figura 6.14.

> **Nota sobre las direcciones de ejemplo.** *198.51.100.1* pertenece al bloque TEST-NET-2 (*198.51.100.0/24*) y *203.0.113.1* al bloque TEST-NET-3 (*203.0.113.0/24*). Ambos están reservados para documentación y ejemplos por el RFC 5737; no son direcciones públicas utilizables para establecer un túnel real. En una implementación, deben sustituirse por las direcciones reales de las interfaces externas de ambos extremos.

```bash
Networking@SecOpsMX:~$ sudo ip link add gre1 type gre local 198.51.100.1 remote 203.0.113.1 ttl 255
Networking@SecOpsMX:~$ sudo ip link set gre1 up
Networking@SecOpsMX:~$ sudo ip addr add 10.255.0.1/30 dev gre1
```

###### <a id="cisco-ios-9"></a>Cisco IOS

```text
Router(config)# interface Tunnel0
Router(config-if)# ip address 10.255.0.1 255.255.255.252
Router(config-if)# tunnel source 198.51.100.1
Router(config-if)# tunnel destination 203.0.113.1
Router(config-if)# ip mtu 1476
Router(config-if)# ip tcp adjust-mss 1436
```

###### <a id="verificación-del-túnel-gre"></a>Verificación del túnel GRE

```bash
Networking@SecOpsMX:~$ ip -br addr show gre1
gre1@NONE UNKNOWN 10.255.0.1/30
Networking@SecOpsMX:~$ ip link show gre1
5: gre1@NONE: <POINTOPOINT,NOARP,UP,LOWER_UP> mtu 1476 qdisc noqueue state UNKNOWN mode DEFAULT group default qlen 1000
link/gre 198.51.100.1 peer 203.0.113.1
Networking@SecOpsMX:~$ ip tunnel show
gre0: gre/ip remote any local any ttl inherit nopmtudisc
gre1: gre/ip remote 203.0.113.1 local 198.51.100.1 ttl 255
```

> **Advertencia: encapsulación, MTU y PMTUD.** GRE añade una cabecera adicional a cada paquete, lo que reduce la MTU efectiva del túnel. Si los paquetes superan esa MTU y los mensajes ICMP del descubrimiento de MTU (PMTUD) se filtran, pueden aparecer fallos de conectividad intermitentes. Véanse el Tema 3 (MTU y MSS) y el Tema 9 (túneles y sobrecarga).

La interfaz *gre0* es un dispositivo de reserva que el módulo del núcleo crea automáticamente; la configurada en este ejemplo es *gre1*.

Para comprobar la conectividad a través del túnel, se hace *ping* a la dirección interna del otro extremo:

```bash
Networking@SecOpsMX:~$ ping -c 3 10.255.0.2
PING 10.255.0.2 (10.255.0.2) 56(84) bytes of data.
64 bytes from 10.255.0.2: icmp_seq=1 ttl=64 time=8.45 ms
64 bytes from 10.255.0.2: icmp_seq=2 ttl=64 time=8.12 ms
64 bytes from 10.255.0.2: icmp_seq=3 ttl=64 time=8.33 ms

--- 10.255.0.2 ping statistics ---
3 packets transmitted, 3 received, 0% packet loss, time 2004ms
rtt min/avg/max/mdev = 8.120/8.300/8.450/0.136 ms
```

#### <a id="ajuste-del-mss-en-linux"></a>Ajuste del MSS en Linux

Si el equipo *Linux* actúa como *router* del túnel, es posible fijar el MSS de las conexiones TCP que lo atraviesan con *nftables*.

La regla ajusta el MSS de los paquetes SYN al valor derivado de la MTU de la ruta, teniendo en cuenta los encabezados IP y TCP:

```bash
Networking@SecOpsMX:~$ sudo nft add table inet filter
Networking@SecOpsMX:~$ sudo nft add chain inet filter forward '{ type filter hook forward priority 0; }'
Networking@SecOpsMX:~$ sudo nft add rule inet filter forward tcp flags syn tcp option maxseg size set rt mtu
```

#### <a id="múltiples-túneles-gre"></a>Múltiples túneles GRE

Desde un mismo *router* es posible crear varios túneles con direcciones remotas distintas y una red */30* diferente para cada uno:

```bash
Networking@SecOpsMX:~$ sudo ip link add gre2 type gre local 198.51.100.1 remote 203.0.113.2 ttl 255
Networking@SecOpsMX:~$ sudo ip link set gre2 up
Networking@SecOpsMX:~$ sudo ip addr add 10.255.1.1/30 dev gre2
Networking@SecOpsMX:~$ sudo ip link add gre3 type gre local 198.51.100.1 remote 203.0.113.3 ttl 255
Networking@SecOpsMX:~$ sudo ip link set gre3 up
Networking@SecOpsMX:~$ sudo ip addr add 10.255.2.1/30 dev gre3
Networking@SecOpsMX:~$ ip tunnel show
gre0: gre/ip remote any local any ttl inherit nopmtudisc
gre1: gre/ip remote 203.0.113.1 local 198.51.100.1 ttl 255
gre2: gre/ip remote 203.0.113.2 local 198.51.100.1 ttl 255
gre3: gre/ip remote 203.0.113.3 local 198.51.100.1 ttl 255
```
