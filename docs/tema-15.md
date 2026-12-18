# <a id="tema-15"></a>TEMA 15

## <a id="implementación-práctica-integral"></a>IMPLEMENTACIÓN PRÁCTICA INTEGRAL

Este tema integra los procedimientos fundamentales para implementar, verificar, proteger y diagnosticar una red IP utilizando herramientas disponibles directamente en sistemas *Linux*. La Figura 15.1 presenta el mapa de los subtemas.

Los conceptos de los catorce temas anteriores se reúnen aquí en un laboratorio integrado: direccionamiento, VLAN, enrutamiento, *firewall*, DHCP y alta disponibilidad se configuran, se verifican y se diagnostican como un único sistema.

El objetivo no es solo ejecutar comandos, sino establecer una metodología reproducible: identificar el estado inicial, formular una hipótesis técnica, realizar una prueba que permita discriminar entre causas posibles, aplicar una corrección y comprobar posteriormente que el problema ha desaparecido. La Figura 15.2 resume este ciclo.

![Figura 15.1](../assets/figuras/figura-15-01.svg)

Los ejemplos utilizan principalmente *Linux* y herramientas estándar como iproute2, tcpdump, nftables, dnsmasq, keepalived y FRRouting. Algunos valores son deliberadamente didácticos y deben adaptarse a la topología real.

Para completar la integración con los demás temas, el laboratorio puede ampliarse con un túnel WireGuard entre dos routers (Tema 9), STP/RSTP sobre un puente Linux (Tema 5), la recolección de métricas con SNMP y syslog hacia un servidor central (Tema 13) y un punto de acceso Wi-Fi asociado a una VLAN adicional (Temas 2 y 5).

##### <a id="prerrequisitos-y-formato-de-cada-etapa"></a>**Prerrequisitos y formato de cada etapa**

Antes de iniciar el laboratorio conviene contar con:

- [ ] Equipos o máquinas virtuales con *Linux*, con acceso de administrador.
- [ ] Las herramientas utilizadas (iproute2, tcpdump, nftables, dnsmasq, keepalived, FRRouting) instaladas.
- [ ] Un entorno aislado, sin riesgo para redes de producción.
- [ ] Una tabla propia de nodos, interfaces y direcciones, adaptada a su topología.

Cada etapa se organiza en cinco pasos: **objetivo**, **configuración**, **verificación**, **resultado esperado** y **reversión o limpieza** de los cambios realizados.

### <a id="configuración-de-red-básica"></a>15.1 CONFIGURACIÓN DE RED BÁSICA

La configuración de una red *Linux* debe entenderse como la interacción de varios componentes: interfaces físicas o virtuales, direcciones IPv4/IPv6, prefijos y máscaras, tabla de rutas, tabla de vecinos ARP/ND, resolución de nombres y los servicios que utilizan la conectividad.

Una interfaz puede estar físicamente activa y, sin embargo, no disponer de una configuración IP válida. Del mismo modo, un equipo puede alcanzar una dirección IP y no poder resolver nombres DNS. Por esta razón, la verificación debe realizarse por capas.

![Figura 15.2](../assets/figuras/figura-15-02.svg)

Los ejemplos utilizan nombres como eth0 y eth1 por simplicidad.

En sistemas actuales pueden aparecer nombres predecibles como enp1s0, ens18 o similares; debe utilizarse el nombre real que muestre ip link.

Los cambios efectuados directamente con iproute2 suelen modificar el estado en ejecución y no necesariamente sobreviven a un reinicio: la persistencia debe configurarse mediante el gestor de red de la distribución, como NetworkManager, Netplan o systemd-networkd.

##### <a id="identificación-de-interfaces"></a>Identificación de interfaces

El primer paso consiste en determinar qué interfaces existen y cuál es su estado.

```bash
Networking@SecOpsMX:~$ ip link show
lo: <LOOPBACK,UP,LOWER_UP>
eth0: <BROADCAST,MULTICAST,UP,LOWER_UP>
eth1: <BROADCAST,MULTICAST>
```

UP indica que la interfaz está administrativamente activa. LOWER_UP indica que la capa de enlace subyacente está operativa (por ejemplo, el cable está conectado y el enlace físico está activo), cuando el tipo de interfaz lo permite.

###### <a id="para-obtener-información-resumida"></a>Para obtener información resumida:

```bash
Networking@SecOpsMX:~$ ip -br link
```

Ejemplo (salida simplificada; el formato real incluye además la dirección MAC y los *flags* entre *\<\>*):

```text
lo UNKNOWN
eth0 UP
eth1 DOWN
```

##### <a id="configuración-de-una-dirección-ipv4"></a>Configuración de una dirección IPv4

###### <a id="para-asignar-una-dirección-temporal"></a>Para asignar una dirección temporal:

```bash
Networking@SecOpsMX:~$ sudo ip addr add 192.168.10.10/24 dev eth0
Networking@SecOpsMX:~$ sudo ip link set eth0 up
```

La configuración puede comprobarse mediante:

```bash
Networking@SecOpsMX:~$ ip addr show dev eth0
```

o:

```bash
Networking@SecOpsMX:~$ ip -br addr
```

Debe aparecer una dirección semejante a (salida resumida):

```text
eth0 UP 192.168.10.10/24
```

El prefijo /24 corresponde a la máscara:

```text
255.255.255.0
```

y proporciona 256 direcciones totales, de las cuales tradicionalmente 254 son utilizables para *hosts* en una red IPv4 convencional.

##### <a id="configuración-de-la-puerta-de-enlace"></a>Configuración de la puerta de enlace

Cuando un *host* envía un paquete, primero determina si el destino pertenece a su misma red; en caso contrario, lo entrega a la puerta de enlace. La Figura 15.3 resume esta decisión.

###### <a id="la-ruta-por-defecto-puede-comprobarse-con"></a>La ruta por defecto puede comprobarse con:

```bash
Networking@SecOpsMX:~$ ip route
```

En este ejemplo de dnsmasq, el servidor tiene una interfaz en la misma subred del rango que administra, por ejemplo 192.168.20.1. En otras arquitecturas, un servidor DHCP puede encontrarse en otra subred y recibir las solicitudes mediante un agente *relay* DHCP.

```text
192.168.10.0/24 dev eth0 proto kernel scope link src 192.168.10.10
default via 192.168.10.1 dev eth0
```

###### <a id="si-no-existe-una-ruta-por-defecto-puede-añadirse"></a>Si no existe una ruta por defecto, puede añadirse:

```bash
Networking@SecOpsMX:~$ sudo ip route add default via 192.168.10.1 dev eth0
```

![Figura 15.3](../assets/figuras/figura-15-03.svg)

La ruta concreta que utilizará *Linux* para alcanzar una dirección determinada puede consultarse con:

```bash
Networking@SecOpsMX:~$ ip route get 8.8.8.8
8.8.8.8 via 192.168.10.1 dev eth0 src 192.168.10.10
```

Este comando resulta especialmente importante durante *troubleshooting* porque no solamente muestra la tabla de rutas: muestra la decisión efectiva para un destino concreto.

#### <a id="tabla-de-vecinos"></a>Tabla de vecinos

IPv4 utiliza ARP para asociar direcciones IP con direcciones MAC en el segmento local.

###### <a id="la-información-puede-observarse-mediante"></a>La información puede observarse mediante:

```bash
Networking@SecOpsMX:~$ ip neigh show
```

Ejemplo:

```text
192.168.10.1 dev eth0 lladdr 00:11:22:33:44:55 REACHABLE
```

Los estados pueden incluir, entre otros, REACHABLE, STALE, DELAY, PROBE, FAILED e INCOMPLETE.

Una entrada INCOMPLETE, por ejemplo, indica que *Linux* todavía no ha resuelto correctamente la dirección de enlace.

#### <a id="verificación-progresiva"></a>Verificación progresiva

###### <a id="una-secuencia-básica-de-diagnóstico-puede-ser"></a>Una secuencia básica de diagnóstico puede ser:

```bash
Networking@SecOpsMX:~$ ip link
Networking@SecOpsMX:~$ ip addr
Networking@SecOpsMX:~$ ip route
Networking@SecOpsMX:~$ ip neigh
Networking@SecOpsMX:~$ ping -c 4 192.168.10.1
```

Después:

```bash
Networking@SecOpsMX:~$ ping -c 4 8.8.8.8
```

Finalmente:

```bash
Networking@SecOpsMX:~$ ping -c 4 example.com
```

Estos tres últimos pasos no comprueban exactamente lo mismo.

- Si funciona el primer *ping*, existe conectividad con la puerta de enlace.
- Si funciona el segundo, existe conectividad IP hacia Internet.
- Si el tercero falla mientras el segundo funciona, el problema puede encontrarse en DNS y no en el encaminamiento IP.

##### <a id="resolución-de-nombres"></a>Resolución de nombres

###### <a id="en-sistemas-que-utilizan-systemd-resolved"></a>En sistemas que utilizan systemd-resolved:

```bash
Networking@SecOpsMX:~$ resolvectl status
```

Puede comprobarse una consulta concreta mediante:

```bash
Networking@SecOpsMX:~$ resolvectl query example.com
```

También puede utilizarse:

```bash
Networking@SecOpsMX:~$ dig example.com
```

La resolución de nombres debe considerarse una función independiente de la conectividad IP.

##### <a id="captura-del-tráfico"></a>Captura del tráfico

*tcpdump* permite observar directamente los paquetes:

```bash
Networking@SecOpsMX:~$ sudo tcpdump -ni eth0
```

###### <a id="para-observar-icmp"></a>Para observar ICMP:

```bash
Networking@SecOpsMX:~$ sudo tcpdump -ni eth0 icmp
```

###### <a id="para-observar-arp"></a>Para observar ARP:

```bash
Networking@SecOpsMX:~$ sudo tcpdump -ni eth0 arp
```

###### <a id="para-tráfico-dns"></a>Para tráfico DNS:

```bash
Networking@SecOpsMX:~$ sudo tcpdump -ni eth0 port 53
```

La captura permite diferenciar entre un paquete que nunca salió, un paquete que salió pero no recibió respuesta, una respuesta recibida pero descartada posteriormente, una resolución DNS que nunca se produjo, o tráfico que utiliza una interfaz diferente de la esperada.

### <a id="subnetting-aplicado-vlsm"></a>15.2 SUBNETTING APLICADO — VLSM

VLSM, *Variable Length Subnet Mask*, permite dividir un bloque de direcciones en subredes de diferentes tamaños. La ventaja principal es utilizar el espacio IPv4 de acuerdo con las necesidades reales de cada segmento.

Supóngase la red:

```text
10.0.0.0/22
```

El bloque contiene 1024 direcciones, desde 10.0.0.0 hasta 10.0.3.255.

Se requieren cuatro segmentos:

- Segmento A → 200 hosts.
- Segmento B → 100 hosts.
- Segmento C → 50 hosts.
- Segmento D → 20 hosts.

La asignación debe comenzar por la red que requiere mayor cantidad de *hosts*.

La Figura 15.4 muestra el reparto del bloque y la Tabla 15.1 resume el plan de direccionamiento.

![Figura 15.4](../assets/figuras/figura-15-04.svg)

#### <a id="segmento-a"></a>Segmento A

###### <a id="para-200-hosts-se-necesita"></a>Para 200 hosts se necesita:

```text
2^8 - 2 = 254 hosts
```

Por tanto:

```text
10.0.0.0/24
```

Rango:

```text
Red: 10.0.0.0
Hosts: 10.0.0.1 -- 10.0.0.254
Broadcast: 10.0.0.255
```

#### <a id="segmento-b"></a>Segmento B

###### <a id="para-100-hosts"></a>Para 100 hosts:

```text
2^7 - 2 = 126 hosts
```

Se utiliza:

```text
10.0.1.0/25
```

Rango:

```text
Red: 10.0.1.0
Hosts: 10.0.1.1 -- 10.0.1.126
Broadcast: 10.0.1.127
```

#### <a id="segmento-c"></a>Segmento C

###### <a id="para-50-hosts"></a>Para 50 hosts:

```text
2^6 - 2 = 62 hosts
```

Se utiliza:

```text
10.0.1.128/26
```

Rango:

```text
Red: 10.0.1.128
Hosts: 10.0.1.129 -- 10.0.1.190
Broadcast: 10.0.1.191
```

#### <a id="segmento-d"></a>Segmento D

Para 20 *hosts*:

```text
2^5 - 2 = 30 hosts
```

Se utiliza:

```text
10.0.1.192/27
```

Rango:

```text
Red: 10.0.1.192
Hosts: 10.0.1.193 -- 10.0.1.222
Broadcast: 10.0.1.223
```

Quedan disponibles 544 direcciones en el rango 10.0.1.224 – 10.0.3.255 para futuras ampliaciones.

![Tabla 15.1. Plan de direccionamiento VLSM.](../assets/figuras/tabla-15-01.svg)

#### <a id="verificación-matemática"></a>Verificación matemática

###### <a id="la-regla-general-para-ipv4-es"></a>La regla general para IPv4 es:

```text
Hosts utilizables = 2^(bits de host) - 2
```

El proceso debe comenzar siempre por el segmento que requiere mayor cantidad de *hosts*.

El error habitual consiste en asignar el mismo tamaño de subred a todos los segmentos aunque sus necesidades sean diferentes.

#### <a id="verificación-con-linux"></a>Verificación con Linux

###### <a id="puede-comprobarse-una-dirección-y-su-prefijo"></a>Puede comprobarse una dirección y su prefijo:

```bash
Networking@SecOpsMX:~$ ipcalc 10.0.1.128/26
```

si *ipcalc* está instalado. También puede utilizarse:

```bash
Networking@SecOpsMX:~$ sudo ip addr add 10.0.1.130/26 dev eth0
Networking@SecOpsMX:~$ ip route
```

La tabla de rutas debe reflejar (de forma simplificada; la salida real incluye proto *kernel* scope link src 10.0.1.130):

```text
10.0.1.128/26 dev eth0
```

El cálculo de VLSM debe validarse antes de realizar configuraciones físicas o virtuales.

Un error de direccionamiento puede propagarse posteriormente a las VLAN, el enrutamiento, DHCP y las políticas de *firewall*.

### <a id="vlan-redes-locales-virtuales"></a>15.3 VLAN REDES LOCALES VIRTUALES

Una VLAN permite separar lógicamente distintos dominios de *broadcast* sobre una infraestructura Ethernet común. Supóngase la siguiente segmentación:

- VLAN 10 → Administración.
- VLAN 20 → Usuarios.
- VLAN 30 → Servidores.

Con las siguientes redes:

- VLAN 10 → 192.168.10.0/24.
- VLAN 20 → 192.168.20.0/24.
- VLAN 30 → 192.168.30.0/24.

La separación de VLAN no implica automáticamente comunicación entre ellas. Para permitir comunicación entre VLAN será necesario realizar *routing*. La Tabla 15.2 resume el plan de VLAN y direccionamiento.

#### <a id="creación-de-una-subinterfaz-vlan"></a>Creación de una subinterfaz VLAN

###### <a id="para-vlan-10"></a>Para VLAN 10:

```bash
Networking@SecOpsMX:~$ sudo ip link add link eth0 name eth0.10 type vlan id 10
Networking@SecOpsMX:~$ sudo ip addr add 192.168.10.1/24 dev eth0.10
Networking@SecOpsMX:~$ sudo ip link set eth0.10 up
```

###### <a id="para-vlan-20"></a>Para VLAN 20:

```bash
Networking@SecOpsMX:~$ sudo ip link add link eth0 name eth0.20 type vlan id 20
Networking@SecOpsMX:~$ sudo ip addr add 192.168.20.1/24 dev eth0.20
Networking@SecOpsMX:~$ sudo ip link set eth0.20 up
```

###### <a id="para-vlan-30"></a>Para VLAN 30:

```bash
Networking@SecOpsMX:~$ sudo ip link add link eth0 name eth0.30 type vlan id 30
Networking@SecOpsMX:~$ sudo ip addr add 192.168.30.1/24 dev eth0.30
Networking@SecOpsMX:~$ sudo ip link set eth0.30 up
```

Verificación: Debe observarse el identificador VLAN correspondiente.

```bash
Networking@SecOpsMX:~$ ip -d link show eth0.10
Networking@SecOpsMX:~$ ip -d link show eth0.20
Networking@SecOpsMX:~$ ip -d link show eth0.30
```

![Tabla 15.2. Plan de VLAN y direccionamiento.](../assets/figuras/tabla-15-02.svg)

##### <a id="puerto-trunk"></a>Puerto trunk

El enlace que transporta varias VLAN debe configurarse como *trunk* en el equipo Ethernet correspondiente. El *trunk* debe utilizar encapsulación IEEE 802.1Q para transportar las etiquetas VLAN. Conceptualmente:

```text
Switch
|
802.1Q trunk
|
Linux
├── eth0.10
├── eth0.20
└── eth0.30
```

![Figura 15.5](../assets/figuras/figura-15-05.svg)

Cada trama transportada puede incorporar una etiqueta 802.1Q que identifica la VLAN.

##### <a id="verificación-mediante-captura"></a>Verificación mediante captura

###### <a id="para-observar-tráfico-vlan"></a>Para observar tráfico VLAN:

```bash
Networking@SecOpsMX:~$ sudo tcpdump -eni eth0 vlan
```

La opción -e permite observar información de enlace Ethernet.

Puede filtrarse una VLAN concreta:

```bash
Networking@SecOpsMX:~$ sudo tcpdump -eni eth0 vlan 10
```

#### <a id="routing-entre-vlan"></a>Routing entre VLAN

###### <a id="para-que-linux-funcione-como-router"></a>Para que Linux funcione como router:

```bash
Networking@SecOpsMX:~$ sudo sysctl -w net.ipv4.ip_forward=1
```

Comprobación:

```bash
Networking@SecOpsMX:~$ sysctl net.ipv4.ip_forward
```

Debe obtenerse:

```text
net.ipv4.ip_forward = 1
```

La arquitectura resultante se muestra en la Figura 15.5.

La comunicación entre VLAN deberá además estar permitida por cualquier *firewall* que opere sobre el tráfico reenviado.

### <a id="routing-entre-redes"></a>15.4 ROUTING ENTRE REDES

El *routing* determina por qué interfaz y hacia qué siguiente salto debe enviarse un paquete. La tabla puede consultarse mediante:

```bash
Networking@SecOpsMX:~$ ip route
```

Ejemplo:

```text
10.0.10.0/24 dev eth1
10.0.20.0/24 dev eth2
default via 10.0.10.1 dev eth1
```

#### <a id="rutas-estáticas-1"></a>Rutas estáticas

###### <a id="para-alcanzar-10.20.0.024-a-través-de-192.168.10.2-se-puede-utilizar"></a>Para alcanzar 10.20.0.0/24 a través de 192.168.10.2 se puede utilizar:

```bash
Networking@SecOpsMX:~$ sudo ip route add 10.20.0.0/24 via 192.168.10.2
```

Verificación:

```bash
Networking@SecOpsMX:~$ ip route get 10.20.0.10
```

#### <a id="activación-del-forwarding"></a>Activación del forwarding

###### <a id="en-un-router-linux"></a>En un router Linux:

```bash
Networking@SecOpsMX:~$ sudo sysctl -w net.ipv4.ip_forward=1
```

La configuración persistente puede establecerse en /etc/sysctl.d/99-router.conf con:

```text
net.ipv4.ip_forward=1
```

y aplicarse mediante:

```bash
Networking@SecOpsMX:~$ sudo sysctl --system
```

##### <a id="prueba-del-camino"></a>Prueba del camino

###### <a id="ping-permite-comprobar-conectividad"></a>ping permite comprobar conectividad:

```bash
Networking@SecOpsMX:~$ ping -c 4 10.20.0.10
```

###### <a id="traceroute-permite-observar-saltos-intermedios"></a>traceroute permite observar saltos intermedios:

```bash
Networking@SecOpsMX:~$ traceroute 10.20.0.10
```

o:

```bash
Networking@SecOpsMX:~$ tracepath 10.20.0.10
```

*tracepath* resulta especialmente útil para observar información relacionada con PMTU.

Si la resolución del nombre falla —por ejemplo, si *ping* informa que no puede resolver el nombre—, debe investigarse DNS.

Un fallo de respuesta ICMP al ejecutar *ping example.com* no demuestra por sí solo un problema de resolución: el nombre puede haberse resuelto correctamente y el destino simplemente no responder a ICMP.

#### <a id="routing-dinámico-con-ospf"></a>Routing dinámico con OSPF

En redes mayores puede utilizarse un protocolo de *routing* dinámico. La Figura 15.6 representa el intercambio de rutas entre *routers* de una misma área.

###### <a id="con-frrouting-la-configuración-conceptual-de-ospf-puede-incluir"></a>Con FRRouting, la configuración conceptual de OSPF puede incluir:

```text
router ospf
network 10.0.10.0/24 area 0
network 10.0.20.0/24 area 0
```

La verificación dependerá de la configuración concreta de FRRouting.

![Figura 15.6](../assets/figuras/figura-15-06.svg)

> **Alcance del ejemplo.** La configuración de OSPF es una ilustración conceptual: depende de las interfaces, las áreas y las redes anunciadas del laboratorio, y no constituye una implementación completa. Verifique el resultado con los comandos de vecindad y de tabla de rutas del protocolo.

Requiere tener FRRouting instalado y el demonio *ospfd* habilitado. Por ejemplo:

```bash
Networking@SecOpsMX:~$ vtysh
```

*vtysh* es el *shell* integrado de FRRouting. Los siguientes comandos se ejecutan dentro de él:

```text
show ip ospf neighbor
show ip route ospf
```

El objetivo de OSPF es permitir que los *routers* intercambien información sobre las redes que conocen.

#### <a id="diagnóstico-de-routing"></a>Diagnóstico de routing

###### <a id="cuando-un-destino-no-es-alcanzable-debe-comprobarse"></a>Cuando un destino no es alcanzable, debe comprobarse:

```bash
Networking@SecOpsMX:~$ ip route get DESTINO
```

Después:

```bash
Networking@SecOpsMX:~$ ip neigh show
```

y finalmente:

```bash
Networking@SecOpsMX:~$ sudo tcpdump
```

Una ruta incorrecta puede producir ausencia total de conectividad, tráfico enviado por una interfaz incorrecta, retorno por otro camino, bucles o pérdida solamente en determinados sentidos.

Conocer la tabla de *routing* no es suficiente: debe comprobarse el camino real de ida y retorno.

### <a id="firewall-nftables"></a>15.5 FIREWALL — NFTABLES

nftables permite controlar tráfico mediante reglas organizadas en tablas, cadenas y expresiones.

La primera comprobación debe realizarse sobre la configuración existente:

```bash
Networking@SecOpsMX:~$ sudo nft list ruleset
```

Antes de modificar un *firewall* de producción debe guardarse y revisarse el conjunto de reglas activo; sin esa referencia no es posible comparar el comportamiento previo y posterior al cambio ni revertirlo con certeza.

#### <a id="firewall-básico"></a>Firewall básico

Advertencia: en un entorno remoto, aplicar una política *drop* sin haber preparado todas las reglas de permiso puede interrumpir la sesión SSH y bloquear el acceso.

En nftables, la política de una cadena base se define al crearla; no debe suponerse que puede modificarse con un comando genérico posterior. Prepare el *ruleset* completo y cárguelo desde un archivo con *nft -f*. Realice la operación desde consola local o disponga de un mecanismo de recuperación fuera de banda.

La familia inet permite filtrar ambas versiones de IP, pero no hace que una regla icmp cubra ICMPv6: deben contemplarse expresamente los mensajes de cada protocolo.

Una política restrictiva que omita *Neighbor Discovery* o los mensajes ICMPv6 necesarios puede romper la conectividad IPv6.

```bash
Networking@SecOpsMX:~$ sudo nft add table inet filtro
```

###### <a id="cadena-de-entrada-inicialmente-con-policy-accept-para-evitar-bloqueos"></a>Cadena de entrada (inicialmente con policy accept para evitar bloqueos):

```bash
Networking@SecOpsMX:~$ sudo nft add chain inet filtro input '{ type filter hook input priority 0; policy accept; }'
```

###### <a id="cadena-de-forwarding-inicialmente-con-policy-accept"></a>Cadena de forwarding (inicialmente con policy accept):

```bash
Networking@SecOpsMX:~$ sudo nft add chain inet filtro forward '{ type filter hook forward priority 0; policy accept; }'
```

###### <a id="cadena-de-salida"></a>Cadena de salida:

```bash
Networking@SecOpsMX:~$ sudo nft add chain inet filtro output '{ type filter hook output priority 0; policy accept; }'
```

###### <a id="permitir-loopback"></a>Permitir loopback:

```bash
Networking@SecOpsMX:~$ sudo nft add rule inet filtro input iif lo accept
```

###### <a id="permitir-conexiones-establecidas-1"></a>Permitir conexiones establecidas:

```bash
Networking@SecOpsMX:~$ sudo nft add rule inet filtro input ct state established,related accept
```

###### <a id="permitir-ssh-1"></a>Permitir SSH:

```bash
Networking@SecOpsMX:~$ sudo nft add rule inet filtro input ip saddr 192.168.10.0/24 tcp dport 22 accept
```

El prefijo 192.168.10.0/24 es ilustrativo y corresponde a la VLAN de administración del laboratorio; debe sustituirse por la red administrativa real. Si se permite administración por IPv6, debe añadirse una regla equivalente con *ip6 saddr* y el prefijo autorizado.

###### <a id="permitir-icmp-ipv4"></a>Permitir ICMP (IPv4):

```bash
Networking@SecOpsMX:~$ sudo nft add rule inet filtro input icmp type '{ destination-unreachable, time-exceeded, parameter-problem, echo-request, echo-reply }' accept
```

###### <a id="permitir-icmpv6-necesario-para-ndp-y-slaac-en-una-tabla-inet-con-política-drop"></a>Permitir ICMPv6 (necesario para NDP y SLAAC en una tabla inet con política drop):

```bash
Networking@SecOpsMX:~$ sudo nft add rule inet filtro input icmpv6 type '{ destination-unreachable, packet-too-big, time-exceeded, parameter-problem, nd-router-solicit, nd-router-advert, nd-neighbor-solicit, nd-neighbor-advert, echo-request, echo-reply }' accept
```

Para aplicar una política restrictiva de forma controlada, prepare un archivo que contenga el *ruleset* completo: las tablas, las cadenas base con policy drop y todas las reglas de permiso requeridas.

Si se utiliza *flush ruleset*, el archivo debe reconstruir también las demás reglas que deban permanecer activas.

Cargue el archivo como una transacción y realice la operación desde consola local o con un mecanismo de recuperación fuera de banda:

```bash
Networking@SecOpsMX:~$ sudo nft -f /etc/nftables.conf
Networking@SecOpsMX:~$ sudo nft list ruleset
```

Véase la Figura 15.7.

![Figura 15.7](../assets/figuras/figura-15-07.svg)

> **Seguridad al aplicar las reglas.** Aplique la política de forma gradual: inicie con una política permisiva, agregue las reglas necesarias y restrinja después. Verifique especialmente ICMP e ICMPv6, el reenvío y el NAT, y conserve acceso por consola o un método de recuperación para revertir el conjunto de reglas.

En una tabla de familia inet, las expresiones *icmp* e *icmpv6* permiten filtrar por separado los mensajes de cada versión.

En IPv6 deben contemplarse los mensajes necesarios para NDP y autoconfiguración, así como los mensajes de error ICMPv6 —en particular *Packet Too Big*— que intervienen en *Path MTU Discovery*.

**La lista mostrada es una base ilustrativa**: debe ajustarse a la política de seguridad y a los servicios requeridos, sin bloquear los mensajes necesarios para el funcionamiento de IPv6.

###### <a id="en-la-cadena-forward-puede-utilizarse"></a>En la cadena forward puede utilizarse:

```bash
Networking@SecOpsMX:~$ sudo nft add rule inet filtro forward ct state established,related accept
```

La regla anterior solo permite tráfico de retorno asociado a conexiones existentes.

Para iniciar comunicaciones entre redes deben añadirse reglas explícitas que identifiquen los orígenes, destinos, interfaces y servicios autorizados.

Posteriormente pueden definirse reglas específicas para permitir solo los flujos requeridos.

El orden de las reglas es importante.

#### <a id="nat"></a>NAT

Una tabla NAT puede utilizarse para proporcionar salida a Internet:

```bash
Networking@SecOpsMX:~$ sudo nft add table ip nat
```

###### <a id="una-cadena-postrouting"></a>Una cadena postrouting:

```bash
Networking@SecOpsMX:~$ sudo nft add chain ip nat postrouting '{ type nat hook postrouting priority 100; policy accept; }'
```

###### <a id="masquerade"></a>Masquerade:

```bash
Networking@SecOpsMX:~$ sudo nft add rule ip nat postrouting oifname "eth0" ip saddr 192.168.10.0/24 masquerade
```

Esta tabla usa la familia ip y, por tanto, la regla de NAT mostrada se aplica a IPv4.

Para IPv6 se requiere una decisión de diseño específica; no debe suponerse que esta regla también traduce tráfico IPv6.

Esto requiere que el *forwarding* IP esté habilitado. Verificar previamente:

```bash
Networking@SecOpsMX:~$ sysctl net.ipv4.ip_forward
```

Debe devolver *net.ipv4.ip_forward = 1*. Si no, activarlo antes de aplicar la regla de *masquerade*.

##### <a id="verificación"></a>Verificación

###### <a id="mostrar-reglas"></a>Mostrar reglas:

```bash
Networking@SecOpsMX:~$ sudo nft list ruleset
```

###### <a id="contadores"></a>Contadores:

```bash
Networking@SecOpsMX:~$ sudo nft -a list chain inet filtro forward
```

Los contadores se activan añadiendo la expresión *counter* a la regla. Ejemplo concreto:

```bash
Networking@SecOpsMX:~$ sudo nft add rule inet filtro input ct state established,related counter accept
```

Con ello puede determinarse si un paquete realmente está atravesando una regla. También puede utilizarse:

```bash
Networking@SecOpsMX:~$ sudo tcpdump -ni eth0
```

y:

```bash
Networking@SecOpsMX:~$ sudo tcpdump -ni eth1
```

simultáneamente para determinar si el paquete entra y sale del *router*.

##### <a id="principio-de-diagnóstico"></a>Principio de diagnóstico

Ante un bloqueo debe determinarse primero si:

```text
paquete llega
↓
firewall lo acepta
↓
routing decide salida
↓
paquete abandona interfaz
↓
respuesta regresa
```

Si el paquete aparece en la interfaz de entrada pero no en la de salida, deben investigarse *firewall*, *routing* o políticas locales.

### <a id="red-parcial-integrada-dhcp"></a>15.6 RED PARCIAL INTEGRADA — DHCP

En una red integrada, DHCP permite asignar automáticamente dirección IP, máscara, puerta de enlace, servidores DNS y tiempo de concesión.

Una implementación sencilla del servicio DHCP puede utilizar *dnsmasq*.

Supóngase:

```text
Red: 192.168.20.0/24
Gateway: 192.168.20.1
DHCP: 192.168.20.100 -- 192.168.20.200
DNS: 192.168.20.1
```

El servidor DHCP debe tener una dirección IP en la misma subred que el rango asignado, por ejemplo 192.168.20.1.

#### <a id="configuración-conceptual"></a>Configuración conceptual

La configuración de *dnsmasq* se encuentra habitualmente en /etc/dnsmasq.conf o en archivos dentro de /etc/dnsmasq.d/.

Una configuración puede contener:

```text
interface=eth0.20
dhcp-range=192.168.20.100,192.168.20.200,255.255.255.0,12h
dhcp-option=3,192.168.20.1
dhcp-option=6,192.168.20.1
```

Debe verificarse que el servicio esté escuchando en la interfaz correcta.

Por ejemplo:

```bash
Networking@SecOpsMX:~$ sudo ss -lunp | grep ':67'
```

#### <a id="proceso-dora"></a>Proceso DORA

El intercambio DHCPv4 clásico, conocido como DORA, comprende:

```text
DHCPDISCOVER
↓
DHCPOFFER
↓
DHCPREQUEST
↓
DHCPACK
```

###### <a id="puede-observarse-mediante"></a>Puede observarse mediante:

```bash
Networking@SecOpsMX:~$ sudo tcpdump -ni eth0.20 port 67 or port 68
```

Una captura permite determinar exactamente en qué etapa falla el proceso.

La Figura 15.8 muestra el intercambio de mensajes que la captura debe revelar; la ausencia de uno de ellos indica la etapa en la que falla el proceso.

#### <a id="verificación-del-cliente"></a>Verificación del cliente

En *Linux*, dependiendo del gestor de red utilizado:

```bash
Networking@SecOpsMX:~$ ip addr
Networking@SecOpsMX:~$ ip route
Networking@SecOpsMX:~$ resolvectl status
```

El cliente debe obtener IP, prefijo, *gateway* y DNS. No basta con comprobar que recibió una dirección.

##### <a id="diagnóstico"></a>Diagnóstico

Si el cliente no recibe IP:

```text
Cliente
|
DHCPDISCOVER
↓
VLAN
↓
Servidor DHCP
```

debe comprobarse primero si el DHCPDISCOVER aparece en la interfaz.

Si aparece pero no existe respuesta: servicio DHCP, interfaz configurada, *firewall*, rango DHCP o VLAN. Si aparece respuesta en el servidor pero no llega al cliente: VLAN, *trunk*, *bridge*, *firewall* o enlace físico o virtual.

##### <a id="integración"></a>Integración

Una red completa puede quedar estructurada así:

```text
INTERNET
|
Router
|
+---------+---------+
| |
Firewall |
+---------+---------+
|
Linux Router/DHCP/DNS
|
802.1Q trunk / VLAN
+---------+---------+---------+
| | | |
VLAN 10 VLAN 20 VLAN 30
Gestión Usuarios Servidores
```

> **DHCP, VLAN y *****relay*****.** Cada VLAN o segmento requiere un ámbito (*scope*) propio. Si el servidor DHCP no se encuentra en el mismo segmento que el cliente, es necesario un agente *relay* en el *gateway* de ese segmento. Debe indicarse en el diagrama la ubicación del servidor, el segmento, el cliente y el *relay*, cuando aplique.

![Figura 15.8](../assets/figuras/figura-15-08.svg)

En esta arquitectura deben verificarse independientemente Ethernet, VLAN, IP, *Routing*, *Firewall*, DHCP, DNS y Aplicación. Una red parcialmente integrada con asignación dinámica de direcciones y servicios básicos operativos se representa en el **Anexo XI.**

### <a id="red-empresarial-completa"></a>15.7 RED EMPRESARIAL COMPLETA

Cuando la continuidad del servicio es un requisito, un único *router* o *gateway* constituye un punto único de falla: su avería interrumpe la salida de toda la red, con independencia de lo robusto que sea el resto del diseño.

Una arquitectura simplificada puede ser:

```text
INTERNET
|
+---------+---------+
| |
Router A Router B
| |
+---------+---------+
|
Red interna
```

Para proporcionar una puerta de enlace virtual puede utilizarse VRRP mediante *keepalived*. Cuando el nodo asume la VIP, debe aparecer en su interfaz. VRRP suele anunciar el cambio mediante mecanismos como *gratuitous ARP* en IPv4 o *Neighbor Advertisement* no solicitado en IPv6, para ayudar a actualizar las cachés de los vecinos.

La continuidad real también depende de que el nodo de respaldo tenga rutas, NAT, reglas de *firewall* y estado de servicios correctamente configurados; VRRP por sí mismo solo proporciona redundancia de *gateway* virtual en el segmento correspondiente.

Ejemplo:

```text
Router A → 192.168.10.2
Router B → 192.168.10.3
VIP → 192.168.10.1
```

Los clientes utilizan solo 192.168.10.1 como *gateway*.

#### <a id="principio-de-funcionamiento"></a>Principio de funcionamiento

Mientras Router A sea el nodo activo:

```text
Cliente
|
192.168.10.1
|
Router A
```

Si Router A deja de prestar servicio, Router B puede asumir la dirección virtual:

```text
Cliente
|
192.168.10.1
|
Router B
```

El cliente no necesita modificar su *gateway*. La Figura 15.9 compara la operación normal con la situación posterior a la falla.

#### <a id="configuración-conceptual-1"></a>Configuración conceptual

La configuración de *keepalived* se encuentra en /etc/keepalived/keepalived.conf y requiere tener *keepalived* instalado.

Una estructura semejante a:

```text
vrrp_instance VI_1 {
state BACKUP
interface eth0
virtual_router_id 51
priority 110
advert_int 1
virtual_ipaddress {
192.168.10.1/24
}
}
```

En el segundo *router* se utilizaría una prioridad inferior, por ejemplo:

```text
priority 100
```

La configuración exacta debe adaptarse a la versión de *keepalived*, interfaces y requisitos de seguridad.

###### <a id="estado-del-servicio"></a>Estado del servicio:

```bash
Networking@SecOpsMX:~$ sudo systemctl status keepalived
```

###### <a id="direcciones"></a>Direcciones:

```bash
Networking@SecOpsMX:~$ ip addr show
```

###### <a id="cuando-el-nodo-es-propietario-de-la-vip-debe-aparecer"></a>Cuando el nodo es propietario de la VIP debe aparecer:

```text
192.168.10.1/24
```

###### <a id="puede-observarse-el-tráfico-vrrp-sobre-ipv4"></a>Puede observarse el tráfico VRRP sobre IPv4:

```bash
Networking@SecOpsMX:~$ sudo tcpdump -ni eth0 ip proto 112
```

El filtro *ip proto 112* observa VRRP sobre IPv4. Para una implementación con IPv6, adapte la captura para filtrar el protocolo 112 sobre IPv6. La configuración de ambos nodos debe utilizar *state BACKUP* y prioridades coherentes si se adopta el esquema recomendado en la nota anterior.

![Figura 15.9](../assets/figuras/figura-15-09.svg)

> **Nota**: en despliegues modernos se recomienda usar state *BACKUP* con prioridad para ambos nodos y dejar que la prioridad determine el maestro. Esto evita conflictos si el nodo primario se recupera.

##### <a id="prueba-de-failover"></a>Prueba de failover

###### <a id="desde-un-cliente"></a>Desde un cliente:

```bash
Networking@SecOpsMX:~$ ping 192.168.10.1
```

Después se detiene el servicio o se desconecta controladamente el nodo activo:

```bash
Networking@SecOpsMX:~$ sudo systemctl stop keepalived
```

###### <a id="en-el-segundo-router"></a>En el segundo router:

```bash
Networking@SecOpsMX:~$ ip addr show
```

debe aparecer la VIP después del proceso de transición. Tras el *failover*, verificar que los clientes actualizan su tabla ARP y que las rutas hacia la VIP son correctas. La arquitectura final de una red empresarial redundante y tolerante a fallos se ilustra en el **Anexo XII.**

###### <a id="la-prueba-debe-continuar-verificando"></a>La prueba debe continuar verificando:

```bash
Networking@SecOpsMX:~$ ping 192.168.10.1
```

y posteriormente tráfico real de aplicación.

Una prueba de alta disponibilidad no se considera completa solo porque la dirección IP virtual cambió de nodo. También debe verificarse que las rutas, las reglas de *firewall*, la traducción de direcciones cuando corresponda y los servicios dependientes continúan funcionando.

**Criterios de validación del failover**

- [ ] **VIP:** identificar qué nodo la posee antes, durante y después de la prueba.
- [ ] **Anuncios:** comprobar los anuncios VRRP entre los nodos.
- [ ] **Ruta del cliente:** verificar que el cliente mantiene su *gateway* virtual.
- [ ] **Continuidad:** medir la interrupción del servicio durante la transición.
- [ ] **Recuperación:** comprobar el comportamiento al reincorporarse el nodo primario.

El *failover* reduce el tiempo de indisponibilidad, pero no elimina necesariamente toda interrupción.

##### <a id="consideraciones-operativas"></a>Consideraciones operativas

La alta disponibilidad debe contemplar *gateway*, DNS, DHCP, *routing*, *firewall*, NAT, enlaces, alimentación, monitorización y procedimientos de recuperación.

Un riesgo adicional aparece cuando, tras perder la comunicación entre ellos, dos nodos asumen simultáneamente la propiedad de recursos incompatibles.

Este escenario se conoce como *split-brain*. Su prevención depende de la arquitectura de alta disponibilidad y puede requerir enlaces de comunicación redundantes, mecanismos de *fencing*, supervisión y criterios de desempate. VRRP, por sí solo, no proporciona un mecanismo general de quórum.

### <a id="troubleshooting-real"></a>15.8 TROUBLESHOOTING REAL

El diagnóstico de fallas debe basarse en evidencias observables y pruebas reproducibles. La metodología aplicada en los casos siguientes se representa en la Figura 15.10.

Una prueba discriminante es aquella cuyo resultado permite diferenciar entre hipótesis. Por ejemplo, si un nombre DNS no resuelve, hacer *ping* repetidamente no determina si el problema es DNS.

Una consulta directa mediante *dig* al servidor DNS sí puede separar conectividad IP de resolución local.

Los siguientes cinco casos cubren mecanismos diferentes: PMTU, seguimiento de conexiones, resolución DNS, *routing* asimétrico y tabla de vecinos. De ellos, el caso de la tabla de vecinos corresponde a un incidente documentado públicamente; los demás son escenarios didácticos construidos con comportamientos reales y valores ilustrativos.

![Figura 15.10](../assets/figuras/figura-15-10.svg)

##### <a id="caso-de-estudio-1"></a>CASO DE ESTUDIO 1

#### <a id="pmtud-black-hole-en-un-túnel"></a>PMTUD BLACK HOLE EN UN TÚNEL

##### <a id="contexto"></a>Contexto

Una aplicación situada detrás de una VPN funciona correctamente para operaciones pequeñas, pero las transferencias grandes se detienen.

Los síntomas típicos pueden ser:

```text
ping → funciona
SSH → conecta
HTTP → abre
transferencia grande → se bloquea
iperf3 → presenta degradación o interrupciones
```

Este comportamiento es compatible con problemas de *Path MTU Discovery*.

RFC 2923 documenta el fenómeno conocido como PMTUD *black hole*: los paquetes grandes con DF pueden necesitar fragmentación, pero el mensaje ICMP correspondiente puede no llegar al emisor.

###### <a id="fase-de-observación"></a>Fase de observación

Primero:

```bash
Networking@SecOpsMX:~$ ping -c 4 10.20.0.10
```

Resultado:

```text
bytes from 10.20.0.10: icmp_seq=1 ttl=62 time=...
```

La conectividad básica existe. A continuación:

```bash
Networking@SecOpsMX:~$ tracepath 10.20.0.10
```

Si la ruta atraviesa encapsulación, puede aparecer una PMTU inferior a 1500.

###### <a id="prueba-específica-de-mtu"></a>Prueba específica de MTU

En IPv4:

```bash
Networking@SecOpsMX:~$ ping -M do -s 1472 10.20.0.10
```

Los 1472 bytes corresponden a:

```text
ICMP payload + 8 ICMP + 20 IPv4 = 1500 bytes
```

Si el camino solamente permite 1438 bytes, el paquete no puede atravesarlo manteniendo DF.

Una respuesta posible en un laboratorio sería:

```text
Frag needed and DF set (mtu = 1438)
```

El valor de 1438 representa la PMTU observada en ese escenario.

###### <a id="cálculo-de-mss"></a>Cálculo de MSS

Para TCP sobre IPv4, el MSS teórico derivado de una PMTU de 1438 sería:

```text
- 20 IP - 20 TCP = 1398 bytes
```

Un valor como MSS 1360 resulta conservador cuando existe encapsulación adicional o se desea margen, pero su validez depende del camino: con otra combinación de encabezados, el valor adecuado será distinto.

###### <a id="captura"></a>Captura

En el emisor:

```bash
Networking@SecOpsMX:~$ sudo tcpdump -ni eth0 host 10.20.0.10
```

En un *router* intermedio puede buscarse:

```bash
Networking@SecOpsMX:~$ sudo tcpdump -ni any icmp
```

La finalidad es comprobar si aparece el mensaje ICMP necesario para que el emisor reduzca el tamaño de los paquetes.

###### <a id="corrección"></a>Corrección

La corrección preferida es resolver la causa:

```text
PMTU incorrecta
↓
permitir ICMP necesario
+
corregir MTU del túnel
```

Si no es posible garantizar PMTUD, puede utilizarse *MSS clamping* como mitigación. Por ejemplo, en un entorno donde se ha determinado que es necesario limitar TCP:

```bash
Networking@SecOpsMX:~$ sudo nft add rule inet filtro forward tcp flags syn tcp option maxseg size set 1360
```

La sintaxis exacta debe comprobarse contra la versión de nftables utilizada.

###### <a id="validación"></a>Validación

Repetir:

```bash
Networking@SecOpsMX:~$ ping -M do -s 1472 10.20.0.10
```

y posteriormente probar tamaños próximos al límite:

```bash
Networking@SecOpsMX:~$ ping -M do -s 1410 10.20.0.10
```

Finalmente:

```bash
Networking@SecOpsMX:~$ iperf3 -c 10.20.0.10
```

y realizar la transferencia real de la aplicación.

La validación correcta no consiste solamente en conseguir que *ping* funcione. Debe demostrarse que el protocolo que originalmente fallaba vuelve a funcionar.

##### <a id="aprendizaje"></a>Aprendizaje

Conclusión operativa del caso: **conectividad ICMP básica ≠ funcionamiento correcto de TCP de gran tamaño** y que una red puede parecer funcional mientras existe una incompatibilidad de MTU en un tramo encapsulado.

##### <a id="caso-de-estudio-2"></a>CASO DE ESTUDIO 2

#### <a id="falla-de-dns-después-de-un-cambio-del-sistema"></a>FALLA DE DNS DESPUÉS DE UN CAMBIO DEL SISTEMA

##### <a id="contexto-1"></a>Contexto

Un equipo puede alcanzar servidores por dirección IP:

```bash
Networking@SecOpsMX:~$ ping -c 4 1.1.1.1
```

pero:

```bash
Networking@SecOpsMX:~$ ping example.com
```

falla porque el nombre no puede resolverse.

El error puede aparecer después de una actualización del sistema, una modificación de Netplan, un cambio en NetworkManager o systemd-resolved, la sustitución del archivo /etc/resolv.conf o una modificación del servidor DNS configurado.

###### <a id="fase-de-aislamiento"></a>Fase de ***aislamiento***

Primero comprobar conectividad IP:

```bash
Networking@SecOpsMX:~$ ping -c 4 1.1.1.1
```

Después consultar directamente un servidor DNS:

```bash
Networking@SecOpsMX:~$ dig @1.1.1.1 example.com +time=2 +tries=1
```

Si esta consulta funciona, existe conectividad hacia un servidor DNS funcional.

Después:

```bash
Networking@SecOpsMX:~$ dig example.com
```

Si la consulta directa funciona pero la consulta normal falla, el problema probablemente se encuentra en la configuración del resolvedor local.

###### <a id="inspección-de-systemd-resolved"></a>Inspección de systemd-resolved

```bash
Networking@SecOpsMX:~$ resolvectl status
```

También:

```bash
Networking@SecOpsMX:~$ resolvectl dns
```

Puede comprobarse:

```bash
Networking@SecOpsMX:~$ ls -l /etc/resolv.conf
```

En muchos sistemas que utilizan systemd-resolved, /etc/resolv.conf puede apuntar a un *stub* local como 127.0.0.53. Esto no constituye por sí mismo un error.

Lo importante es determinar qué servicio está escuchando y qué servidores DNS tiene configurados.

###### <a id="captura-1"></a>Captura

```bash
Networking@SecOpsMX:~$ sudo tcpdump -ni any port 53
```

Si se ejecuta:

```bash
Networking@SecOpsMX:~$ dig example.com
```

deben observarse las consultas correspondientes.

Si no aparece tráfico DNS, el problema puede encontrarse antes de la transmisión.

Si aparece una consulta sin respuesta, deben investigarse ruta, *firewall*, servidor DNS, UDP/53, TCP/53, ACL o servidor configurado.

###### <a id="corrección-1"></a>Corrección

La corrección depende de la causa.

Puede ser necesario establecer servidores DNS mediante el gestor de red correspondiente.

Después debe comprobarse:

```bash
Networking@SecOpsMX:~$ resolvectl status
```

y:

```bash
Networking@SecOpsMX:~$ dig example.com
```

Finalmente:

```bash
Networking@SecOpsMX:~$ getent hosts example.com
```

*getent* es especialmente útil porque permite comprobar la resolución utilizando el mecanismo de resolución configurado por el sistema y no solamente una consulta directa a un servidor.

###### <a id="validación-1"></a>Validación

La validación debe realizarse en tres niveles:

```text
IP directa
↓
DNS directo
↓
resolución mediante el sistema
```

Por ejemplo:

```bash
Networking@SecOpsMX:~$ ping -c 4 1.1.1.1
Networking@SecOpsMX:~$ dig @1.1.1.1 example.com
Networking@SecOpsMX:~$ getent hosts example.com
```

Si los tres funcionan, se ha demostrado conectividad IP, servicio DNS e integración del resolvedor local.

##### <a id="aprendizaje-1"></a>Aprendizaje

Un fallo de resolución de nombres y una pérdida de conectividad son problemas distintos, y confundirlos desvía el diagnóstico.

El hecho de que:

```bash
Networking@SecOpsMX:~$ ping example.com
```

falle no demuestra automáticamente que la red esté caída.

La prueba debe separar IP, *routing*, transporte, DNS, resolvedor local y aplicación.

##### <a id="caso-de-estudio-3"></a>CASO DE ESTUDIO 3

#### <a id="agotamiento-de-la-tabla-de-vecinos-arp"></a>AGOTAMIENTO DE LA TABLA DE VECINOS ARP

##### <a id="contexto-2"></a>Contexto

Las redes grandes pueden generar un número considerable de vecinos IPv4. *Linux* mantiene información de vecinos mediante la infraestructura de *neighbor tables*.

En IPv4, ARP es el mecanismo que permite resolver IP → MAC. Una tabla de vecinos excesivamente grande puede producir errores de resolución.

###### <a id="evidencia"></a>Evidencia

Comprobar:

```bash
Networking@SecOpsMX:~$ ip neigh show
```

Cantidad aproximada:

```bash
Networking@SecOpsMX:~$ ip neigh show | wc -l
```

También:

```bash
Networking@SecOpsMX:~$ ip ntable show
```

Los mensajes del *kernel* pueden consultarse:

```bash
Networking@SecOpsMX:~$ dmesg | grep -i 'neighbor'
```

Un mensaje característico de agotamiento es:

```text
neighbor table overflow!
```

##### <a id="incidente-documentado"></a>Incidente documentado

OpenAI documentó públicamente un incidente de infraestructura de Kubernetes durante el escalamiento de un clúster a más de 2 500 nodos (*Scaling Kubernetes to 2,500 nodes*, 18 de enero de 2018).

Entre los síntomas apareció un problema de tabla de vecinos y el *kernel* registró *neighbor table overflow!*.

La corrección aplicada incluyó aumentar los umbrales de *garbage collection*:

```text
net.ipv4.neigh.default.gc_thresh1 = 80000
net.ipv4.neigh.default.gc_thresh2 = 90000
net.ipv4.neigh.default.gc_thresh3 = 100000
```

La experiencia documentada es un ejemplo real de cómo una limitación de una estructura de red del *kernel* puede convertirse en un problema de conectividad de una infraestructura distribuida.

###### <a id="diagnóstico-1"></a>Diagnóstico

Primero:

```bash
Networking@SecOpsMX:~$ ip neigh show | wc -l
```

Después:

```bash
Networking@SecOpsMX:~$ ip ntable show
```

y:

```bash
Networking@SecOpsMX:~$ sysctl -a 2>/dev/null | grep 'neigh.*gc_thresh'
```

Debe evitarse asumir que los valores predeterminados son iguales en todos los *kernels* y distribuciones.

##### <a id="análisis-de-causa"></a>Análisis de causa

Aumentar los límites puede resolver la presión inmediata, pero no determina por qué existen tantos vecinos. Deben investigarse tamaño del dominio L2, número de *hosts*, número de *pods*, CNI, VXLAN, *bridges*, subredes ARP, *broadcast*, diseño de Kubernetes y segmentación.

Un crecimiento anormal de la tabla puede ser consecuencia de una arquitectura L2 demasiado extensa.

##### <a id="corrección-2"></a>Corrección

Si la cantidad de vecinos es legítima y el sistema necesita soportarla, pueden ajustarse los umbrales. Ejemplo:

```bash
Networking@SecOpsMX:~$ sudo sysctl -w net.ipv4.neigh.default.gc_thresh1=80000
Networking@SecOpsMX:~$ sudo sysctl -w net.ipv4.neigh.default.gc_thresh2=90000
Networking@SecOpsMX:~$ sudo sysctl -w net.ipv4.neigh.default.gc_thresh3=100000
```

Estos valores corresponden al caso documentado por OpenAI y no deben copiarse automáticamente a cualquier sistema. Primero debe verificarse que el dimensionamiento sea apropiado.

###### <a id="validación-2"></a>Validación

Después de la modificación:

```bash
Networking@SecOpsMX:~$ ip neigh show | wc -l
```

Comprobar:

```bash
Networking@SecOpsMX:~$ dmesg | tail -n 100
```

y realizar tráfico real hacia distintos vecinos:

```bash
Networking@SecOpsMX:~$ ping -c 3 HOST
```

En una infraestructura Kubernetes deben comprobarse también DNS, *service discovery*, comunicación *pod-to-pod*, comunicación *pod-to-service* y salida externa.

##### <a id="aprendizaje-2"></a>Aprendizaje

Confundir ambas estructuras conduce a aplicar una corrección incorrecta. Este caso es diferente de nf_conntrack.

Ambos pueden parecer problemas de “tabla llena”, pero representan estructuras diferentes:

- nf_conntrack → seguimiento de conexiones y estado de *firewall*/*NAT*.
- neighbor table → resolución y estado de vecinos de capa de enlace.

##### <a id="caso-de-estudio-4"></a>CASO DE ESTUDIO 4

#### <a id="routing-asimétrico-pbr-rp_filter-y-firewall-con-estado"></a>ROUTING ASIMÉTRICO, PBR, RP_FILTER Y FIREWALL CON ESTADO

##### <a id="contexto-3"></a>Contexto

Una organización utiliza dos enlaces de salida:

```text
ISP-A
ISP-B
```

El tráfico puede salir por ISP-A y regresar por ISP-B.

Desde la perspectiva del *routing*:

```text
IDA: Cliente → Router → ISP-A → Internet
RETORNO: Internet → ISP-B → Router → Cliente
```

Esto constituye *routing* asimétrico.

La asimetría no es automáticamente incorrecta, pero puede entrar en conflicto con mecanismos de filtrado de ruta inversa y con *firewalls* que mantienen estado.

###### <a id="observación"></a>Observación

En el *router*:

```bash
Networking@SecOpsMX:~$ ip route
```

Después:

```bash
Networking@SecOpsMX:~$ ip rule
```

y:

```bash
Networking@SecOpsMX:~$ ip route show table main
```

Si existe *Policy Based Routing*:

```bash
Networking@SecOpsMX:~$ ip route show table 100
Networking@SecOpsMX:~$ ip route show table 200
```

Debe determinarse qué tabla se utiliza para cada flujo.

###### <a id="consulta-de-routing"></a>Consulta de routing

Por ejemplo:

```bash
Networking@SecOpsMX:~$ ip route get 198.51.100.20 from 192.168.10.50
```

Para una prueba con una marca:

```bash
Networking@SecOpsMX:~$ ip route get 198.51.100.20 from 192.168.10.50 mark 0x2
```

Los rangos 198.51.100.0/24 y 203.0.113.0/24 están reservados para documentación y son apropiados para laboratorios.

###### <a id="rp_filter"></a>rp_filter

*Linux* dispone de *Reverse Path Filtering*.

Puede consultarse:

```bash
Networking@SecOpsMX:~$ sysctl net.ipv4.conf.all.rp_filter
Networking@SecOpsMX:~$ sysctl net.ipv4.conf.default.rp_filter
```

La documentación del *kernel* define:

- 0 → sin validación.
- 1 → modo estricto.
- 2 → modo flexible.

En modo estricto, la validación exige que la mejor ruta de retorno hacia el origen utilice la misma interfaz por la que llegó el paquete.

En modo flexible se acepta que exista una ruta hacia el origen aunque utilice otra interfaz.

En redes con *routing* asimétrico puede ser necesario revisar rp_filter, pero esa revisión es una hipótesis que debe confirmarse con evidencia: la presencia del filtro no basta para señalarlo como causa raíz.

###### <a id="captura-en-ambos-enlaces"></a>Captura en ambos enlaces

En ISP-A:

```bash
Networking@SecOpsMX:~$ sudo tcpdump -ni eth1 host 198.51.100.20
```

En ISP-B:

```bash
Networking@SecOpsMX:~$ sudo tcpdump -ni eth2 host 198.51.100.20
```

La evidencia debe responder: ¿por dónde sale?, ¿por dónde regresa?, ¿llega al *router*?, ¿llega a la interfaz interna?

###### <a id="firewall-con-estado"></a>Firewall con estado

Comprobar:

```bash
Networking@SecOpsMX:~$ sudo nft list ruleset
```

y, si existe *conntrack*:

```bash
Networking@SecOpsMX:~$ sudo conntrack -L
```

Una entrada INVALID admite múltiples causas y, por sí sola, no prueba que exista *routing* asimétrico. El diagnóstico correcto consiste en correlacionar captura de tráfico, tabla de rutas, reglas de política, estado de *conntrack* y rp_filter.

##### <a id="corrección-3"></a>Corrección

La solución arquitectónica preferida consiste en hacer que la selección de ruta sea coherente. Por ejemplo:

```text
origen/red interna
↓
regla ip rule
↓
tabla de routing correspondiente
↓
ISP seleccionado
```

Cuando se utiliza marcado de tráfico, debe garantizarse que el criterio utilizado para la selección de ruta se conserve de forma coherente para el tráfico de retorno. En diseños con *conntrack* puede ser necesario utilizar marcas de conexión y restaurarlas correctamente. Como mitigación específica, si la arquitectura requiere asimetría, puede considerarse:

```bash
Networking@SecOpsMX:~$ sudo sysctl -w net.ipv4.conf.all.rp_filter=2
```

y revisar igualmente:

```bash
Networking@SecOpsMX:~$ sudo sysctl -w net.ipv4.conf.default.rp_filter=2
```

Los valores deben ajustarse al modelo de seguridad de la organización.

El modo flexible reduce el descarte de paquetes por rp_filter, pero no sustituye un diseño correcto de *Policy Based Routing*: la causa del retorno asimétrico permanece.

###### <a id="validación-3"></a>Validación

Comprobar:

```bash
Networking@SecOpsMX:~$ ip rule
Networking@SecOpsMX:~$ ip route get DESTINO from ORIGEN
```

Capturar simultáneamente:

```bash
Networking@SecOpsMX:~$ sudo tcpdump -ni eth1
Networking@SecOpsMX:~$ sudo tcpdump -ni eth2
```

y verificar:

```bash
Networking@SecOpsMX:~$ sudo nft list ruleset
Networking@SecOpsMX:~$ sudo conntrack -L
```

Finalmente repetir la conexión real:

```bash
Networking@SecOpsMX:~$ curl
Networking@SecOpsMX:~$ ssh
Networking@SecOpsMX:~$ iperf3
```

##### <a id="aprendizaje-3"></a>Aprendizaje

La lección de este caso es que una red puede tener enlace activo, ruta existente y paquetes visibles, y aun así fallar porque distintos componentes toman decisiones incompatibles. El diagnóstico requiere observar la interacción entre *routing*, PBR, rp_filter, *conntrack*, NAT y *firewall*.

##### <a id="caso-de-estudio-5"></a>CASO DE ESTUDIO 5

#### <a id="saturación-de-nf_conntrack"></a>SATURACIÓN DE NF_CONNTRACK

##### <a id="contexto-4"></a>Contexto

Un *router* *Linux* que realiza NAT y *firewall* empieza a rechazar o degradar nuevas conexiones. Pueden observarse síntomas como nuevas conexiones que fallan, conexiones existentes que pueden continuar durante cierto tiempo, DNS con fallos intermitentes o HTTP que falla de forma irregular.

Una posible causa es el agotamiento de la tabla de seguimiento de conexiones.

###### <a id="inspección-inicial"></a>Inspección inicial

Comprobar el límite:

```bash
Networking@SecOpsMX:~$ sysctl net.netfilter.nf_conntrack_max
```

Ejemplo de laboratorio:

```text
net.netfilter.nf_conntrack_max = 65536
```

Consultar el número actual:

```bash
Networking@SecOpsMX:~$ sysctl net.netfilter.nf_conntrack_count
```

Si el valor se aproxima persistentemente al máximo, existe evidencia de presión sobre el recurso. También:

```bash
Networking@SecOpsMX:~$ sudo conntrack -S
```

puede aportar información sobre el estado del subsistema.

###### <a id="inspección-del-kernel"></a>Inspección del kernel

Buscar mensajes:

```bash
Networking@SecOpsMX:~$ dmesg | grep -i conntrack
```

o:

```bash
Networking@SecOpsMX:~$ journalctl -k | grep -i conntrack
```

La documentación del *kernel* define nf_conntrack_max como el número máximo de entradas permitidas en seguimiento de conexiones.

Su relación con las estructuras internas de *hash* depende de la configuración del sistema y del *kernel*.

Un valor concreto de estos parámetros solo es válido para el sistema, el *kernel* y la carga en los que se midió.

###### <a id="determinación-del-tráfico"></a>Determinación del tráfico

Contar conexiones TCP:

```bash
Networking@SecOpsMX:~$ sudo conntrack -L -p tcp | wc -l
```

UDP:

```bash
Networking@SecOpsMX:~$ sudo conntrack -L -p udp | wc -l
```

También pueden observarse SYN:

```bash
Networking@SecOpsMX:~$ sudo tcpdump -ni any 'tcp[tcpflags] & tcp-syn != 0'
```

Si llegan grandes cantidades de nuevas conexiones y la tabla permanece próxima al límite, debe investigarse el origen.

##### <a id="hipótesis"></a>Hipótesis

Las causas pueden incluir muchas conexiones legítimas, NAT masivo, *timeouts* demasiado largos, aplicación que abre demasiadas conexiones, escaneo o tráfico no deseado, DoS o máquina mal configurada.

Antes de aumentar nf_conntrack_max conviene determinar por qué se alcanzó el límite: si el consumo proviene de un ataque o de conexiones que no se liberan, ampliar la tabla solo posterga el agotamiento y consume más memoria del *kernel*.

##### <a id="corrección-4"></a>Corrección

Si la carga es legítima y existe memoria suficiente, puede aumentarse el límite de manera dimensionada:

```bash
Networking@SecOpsMX:~$ sudo sysctl -w net.netfilter.nf_conntrack_max=131072
```

Posteriormente debe persistirse mediante un archivo bajo /etc/sysctl.d/.

La modificación de *timeouts* debe realizarse solo de acuerdo con el perfil real de tráfico. Por ejemplo:

```bash
Networking@SecOpsMX:~$ sysctl net.netfilter.nf_conntrack_tcp_timeout_established
```

Una reducción excesiva del *timeout* de conexiones establecidas puede terminar prematuramente sesiones legítimas de larga duración. La modificación de parámetros internos como *hashsize* es una intervención avanzada y depende del *kernel*, del módulo y de cómo se haya creado la estructura de seguimiento; no es una corrección genérica.

###### <a id="validación-4"></a>Validación

Después de corregir:

```bash
Networking@SecOpsMX:~$ sysctl net.netfilter.nf_conntrack_count
Networking@SecOpsMX:~$ sysctl net.netfilter.nf_conntrack_max
```

Realizar nuevas conexiones:

```bash
Networking@SecOpsMX:~$ curl -v https://servidor-prueba
```

y observar:

```bash
Networking@SecOpsMX:~$ sudo conntrack -S
```

Además:

```bash
Networking@SecOpsMX:~$ sudo tcpdump -ni any tcp
```

La prueba debe confirmar que nuevas conexiones pueden establecerse y que el consumo del recurso permanece dentro de límites razonables.

##### <a id="aprendizaje-4"></a>Aprendizaje

Un *firewall* con estado no se limita a aplicar reglas lógicas: cada flujo que rastrea consume memoria y estructuras del *kernel*, de modo que el estado también es un recurso con límite.

Por tanto: **firewall + NAT + conntrack = consumo de memoria y estructuras de estado **Una red puede tener reglas perfectamente correctas y aun así fallar porque el recurso utilizado para mantener el estado se agotó.

### <a id="validación-final-del-laboratorio"></a>VALIDACIÓN FINAL DEL LABORATORIO

Una implementación integral debe validarse desde el nivel inferior hacia el superior. La Tabla 15.3 resume las comprobaciones por capa.

###### <a id="capa-de-enlace-2"></a>Capa de enlace

```bash
Networking@SecOpsMX:~$ ip link
Networking@SecOpsMX:~$ ip neigh
```

Debe comprobarse que existen interfaces UP, enlaces disponibles y vecinos resolubles.

###### <a id="capa-ip"></a>Capa IP

```bash
Networking@SecOpsMX:~$ ip addr
Networking@SecOpsMX:~$ ip route
Networking@SecOpsMX:~$ ip route get DESTINO
```

Debe comprobarse direccionamiento, prefijos, *gateway* y rutas.

###### <a id="routing"></a>Routing

```bash
Networking@SecOpsMX:~$ ping
Networking@SecOpsMX:~$ tracepath
Networking@SecOpsMX:~$ traceroute
```

Debe verificarse tanto ida como retorno.

###### <a id="vlan-2"></a>VLAN

```bash
Networking@SecOpsMX:~$ ip -d link
Networking@SecOpsMX:~$ sudo tcpdump -eni INTERFAZ vlan
```

Debe comprobarse VLAN ID, *trunk* y segmentación.

###### <a id="firewall"></a>Firewall

```bash
Networking@SecOpsMX:~$ sudo nft list ruleset
```

Deben verificarse políticas, reglas, contadores, NAT y *forwarding*.

###### <a id="dhcp-1"></a>DHCP

```bash
Networking@SecOpsMX:~$ sudo tcpdump -ni INTERFAZ port 67 or port 68
```

Debe observarse el intercambio DISCOVER, OFFER, REQUEST y ACK.

###### <a id="dns-1"></a>DNS

```bash
Networking@SecOpsMX:~$ resolvectl status
Networking@SecOpsMX:~$ dig example.com
Networking@SecOpsMX:~$ getent hosts example.com
```

###### <a id="mtu"></a>MTU

```bash
Networking@SecOpsMX:~$ tracepath DESTINO
Networking@SecOpsMX:~$ ping -M do -s TAMAÑO DESTINO
```

###### <a id="aplicación"></a>Aplicación

Finalmente deben probarse los servicios reales:

```bash
Networking@SecOpsMX:~$ curl
Networking@SecOpsMX:~$ ssh
Networking@SecOpsMX:~$ iperf3
```

o las aplicaciones concretas utilizadas por la organización.

![Tabla 15.3. Validación de la implementación por capas.](../assets/figuras/tabla-15-03.svg)

Los cinco casos de *troubleshooting* muestran por qué una prueba aislada puede resultar engañosa.

- Un *ping* satisfactorio no descarta un problema de PMTU. Una regla correcta de *firewall* no evita que *conntrack* pueda agotarse.
- La conectividad IP no demuestra que DNS funcione. Una ruta válida en un sentido no garantiza que el retorno sea compatible con PBR, rp_filter y un *firewall* con estado.
- Y una tabla de *routing* correcta no evita que la infraestructura falle cuando la tabla de vecinos alcanza los límites de dimensionamiento.
- La implementación de una red no termina cuando las interfaces tienen direcciones IP y el comando *ping* devuelve respuestas.

Una red funcional debe demostrar que:

```text
Ethernet
↓
VLAN
↓
IP
```

La Tabla 15.4 resume los casos de estudio, el problema que plantea cada uno y la verificación que los diagnostica.

```text
↓
ARP/Neighbor
↓
Routing
↓
Firewall/NAT
↓
DHCP
↓
DNS
↓
TCP/UDP
↓
Aplicación
```

funcionan de manera coherente.

La metodología profesional consiste, por tanto, en pasar de:

##### <a id="no-funciona"></a>“no funciona”

a una cadena verificable de evidencia:

síntoma → observación → hipótesis → prueba discriminante → causa raíz → corrección → validación → prevención

La diferencia fundamental entre configurar una red y operar una red consiste precisamente en esa capacidad de demostrar, mediante mediciones y pruebas reproducibles, qué componente está funcionando, cuál está fallando y por qué.

#### <a id="metodología-aplicada-en-los-casos-de-estudio"></a>Metodología aplicada en los casos de estudio

![Tabla 15.4. Resumen de los casos de estudio.](../assets/figuras/tabla-15-04.svg)

La metodología debe evitar modificar varios componentes simultáneamente. Si se cambia *routing*, *firewall*, MTU y DNS al mismo tiempo, se pierde la capacidad de determinar cuál modificación resolvió el problema.

La secuencia general de diagnóstico puede resumirse como:

1\. ¿La interfaz está activa?

↓

2\. ¿Existe dirección IP correcta?

↓

3\. ¿Existe vecino/gateway?

↓

4\. ¿La tabla de routing es correcta?

↓

5\. ¿El paquete sale por la interfaz esperada?

↓

6\. ¿Firewall/NAT/conntrack lo permiten?

↓

7\. ¿El retorno utiliza un camino válido?

↓

8\. ¿DNS funciona independientemente?

↓

9\. ¿El tamaño de paquete es compatible con el camino?

↓

10\. ¿La aplicación funciona realmente?

La práctica profesional consiste en modificar una variable controlada, volver a ejecutar la prueba discriminante y conservar evidencia antes y después. Esa disciplina de evidencia es el hilo conductor del libro: cada capa estudiada se verifica antes de pasar a la siguiente, y ningún cambio se da por válido hasta que una prueba correspondiente al servicio real lo confirma.
