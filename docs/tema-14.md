# <a id="tema-14"></a>TEMA 14

## <a id="herramientas-linux"></a>HERRAMIENTAS LINUX

*Linux* es uno de los sistemas operativos más utilizados en servidores, dispositivos de red embebidos, infraestructuras *cloud* y estaciones de trabajo de administración. Su presencia en entornos profesionales se debe, entre otros factores, a la estabilidad de su núcleo, la flexibilidad de su arquitectura y la amplia disponibilidad de herramientas para la administración, configuración y diagnóstico de redes.

Las herramientas estudiadas en el Tema 13 se abordan aquí desde la perspectiva del sistema operativo *Linux*. Estas utilidades permiten configurar, observar y diagnosticar las distintas capas de comunicación, así como administrar los recursos de red del sistema.

*Linux* proporciona un amplio conjunto de herramientas nativas que permiten configurar interfaces, administrar tablas de enrutamiento, supervisar conexiones, analizar tráfico y aplicar políticas de seguridad. La Figura 14.1 presenta el mapa de los subtemas.

![Figura 14.1](../assets/figuras/figura-14-01.svg)

Las herramientas de red comprenden tanto utilidades del espacio de usuario como funcionalidades implementadas directamente en el *kernel*. A través de ellas es posible gestionar direcciones IP, rutas, reglas de *firewall*, túneles, conexiones activas y parámetros avanzados de comunicación.

> **Nota de ejecución:** los comandos que modifican la configuración del sistema se muestran generalmente con *sudo*. Los comandos de consulta y diagnóstico pueden ejecutarse sin privilegios elevados, salvo que la plataforma o la operación requieran permisos adicionales.

Estas herramientas interactúan con la pila TCP/IP del *kernel* y permiten cubrir desde la configuración básica de una estación de trabajo hasta funciones de enrutamiento, filtrado y diagnóstico. El recorrido de este tema comienza con *iproute2* y *ss*, continúa con el enrutamiento y el filtrado mediante *nftables* e *iptables*, aborda el diagnóstico por capas y termina con la simulación y emulación de redes mediante GNS3 y EVE-NG.

> **Contexto de los ejemplos.** Los comandos de este tema se presentan para Linux. Muchos requieren privilegios de administrador (*sudo*) y utilidades específicas (por ejemplo, *iproute2*, *ethtool*, *nftables*). Conviene distinguir los comandos de **consulta** de los que **modifican** el sistema, y adaptar los nombres de interfaz y las direcciones al entorno real.

### <a id="ip-iproute2"></a>14.1 IP / IPROUTE2

*iproute2* es el conjunto moderno de utilidades de administración de red para *Linux*. Proporciona alternativas a varias herramientas históricas: el comando *ip* cubre tareas que antes se realizaban con *ifconfig*, *route*, *arp* y *vconfig*, mientras que *ss* sustituye muchos de los usos habituales de *netstat*. Estas utilidades ofrecen una administración coherente de interfaces, direcciones, rutas, vecinos y *sockets*.

La herramienta principal del paquete es el comando *ip*, que permite configurar interfaces, asignar direcciones IP, gestionar rutas, crear túneles, administrar vecinos y aplicar políticas avanzadas de enrutamiento. A diferencia de varias herramientas tradicionales, las utilidades de *iproute2* utilizan principalmente Netlink para comunicarse con el *kernel*, lo que proporciona una administración más flexible y extensible de los recursos de red. La Figura 14.2 resume la relación entre el comando *ip*, Netlink y el *kernel*, mientras que la Tabla 14.1 recoge algunas de las herramientas heredadas y sus alternativas actuales.

#### <a id="subcomandos-principales"></a>Subcomandos principales

##### <a id="ip-addr"></a>ip addr

Permite consultar y administrar las direcciones IP asociadas a las interfaces de red.

###### <a id="mostrar-todas-las-interfaces-y-sus-direcciones-ip"></a>Mostrar todas las interfaces y sus direcciones IP:

```bash
Networking@SecOpsMX:~$ ip addr show
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000
link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
inet 127.0.0.1/8 scope host lo
valid_lft forever preferred_lft forever
inet6 ::1/128 scope host
valid_lft forever preferred_lft forever
2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc pfifo_fast state UP group default qlen 1000
link/ether 08:00:27:3e:4f:a1 brd ff:ff:ff:ff:ff:ff
inet 192.168.1.20/24 brd 192.168.1.255 scope global eth0
valid_lft forever preferred_lft forever
inet6 fe80::a00:27ff:fe3e:4fa1/64 scope link
valid_lft forever preferred_lft forever
```

![Figura 14.2](../assets/figuras/figura-14-02.svg)

###### <a id="asignar-una-dirección-ip-a-una-interfaz"></a>Asignar una dirección IP a una interfaz:

```bash
Networking@SecOpsMX:~$ sudo ip addr add 192.168.1.21/24 dev eth0
Networking@SecOpsMX:~$ ip addr show eth0
2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc pfifo_fast state UP group default qlen 1000
link/ether 08:00:27:3e:4f:a1 brd ff:ff:ff:ff:ff:ff
inet 192.168.1.20/24 scope global eth0
valid_lft forever preferred_lft forever
inet 192.168.1.21/24 scope global secondary eth0
valid_lft forever preferred_lft forever
inet6 fe80::a00:27ff:fe3e:4fa1/64 scope link
valid_lft forever preferred_lft forever
```

En este ejemplo se agrega una segunda dirección IPv4 a la interfaz sin eliminar la dirección que ya estaba configurada.

La dirección adicional aparece como *secondary*.

![Tabla 14.1. Herramientas heredadas y su reemplazo en iproute2.](../assets/figuras/tabla-14-01.svg)

###### <a id="eliminar-una-dirección-ip-de-una-interfaz"></a>Eliminar una dirección IP de una interfaz:

```bash
Networking@SecOpsMX:~$ sudo ip addr del 192.168.1.21/24 dev eth0
Networking@SecOpsMX:~$ ip addr show eth0
2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc pfifo_fast state UP group default qlen 1000
link/ether 08:00:27:3e:4f:a1 brd ff:ff:ff:ff:ff:ff
inet 192.168.1.20/24 brd 192.168.1.255 scope global eth0
valid_lft forever preferred_lft forever
inet6 fe80::a00:27ff:fe3e:4fa1/64 scope link
valid_lft forever preferred_lft forever
```

##### <a id="ip-link"></a>ip link

Permite consultar y administrar el estado y diversos parámetros de las interfaces de red.

###### <a id="activar-una-interfaz"></a>Activar una interfaz:

```bash
Networking@SecOpsMX:~$ sudo ip link set eth0 up
Networking@SecOpsMX:~$ ip link show eth0
2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc pfifo_fast state UP mode DEFAULT group default qlen 1000
link/ether 08:00:27:3e:4f:a1 brd ff:ff:ff:ff:ff:ff
```

###### <a id="desactivar-una-interfaz"></a>Desactivar una interfaz:

```bash
Networking@SecOpsMX:~$ sudo ip link set eth0 down
Networking@SecOpsMX:~$ ip link show eth0
2: eth0: <BROADCAST,MULTICAST> mtu 1500 qdisc pfifo_fast state DOWN mode DEFAULT group default qlen 1000
link/ether 08:00:27:3e:4f:a1 brd ff:ff:ff:ff:ff:ff
```

###### <a id="modificar-la-mtu"></a>Modificar la MTU:

```bash
Networking@SecOpsMX:~$ sudo ip link set eth0 mtu 9000
Networking@SecOpsMX:~$ ip link show eth0
2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 9000 qdisc pfifo_fast state UP mode DEFAULT group default qlen 1000
link/ether 08:00:27:3e:4f:a1 brd ff:ff:ff:ff:ff:ff
```

La modificación de la MTU debe realizarse considerando las capacidades de los dispositivos y los enlaces que intervienen en el trayecto. Una MTU de 9000 bytes se utiliza habitualmente en entornos compatibles con tramas gigantes (*jumbo frames*), pero no debe configurarse sin verificar que toda la ruta admite ese tamaño.

###### <a id="mostrar-información-de-una-interfaz-específica"></a>Mostrar información de una interfaz específica:

```bash
Networking@SecOpsMX:~$ ip link show eth0
2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc pfifo_fast state UP mode DEFAULT group default qlen 1000
link/ether 08:00:27:3e:4f:a1 brd ff:ff:ff:ff:ff:ff
```

##### <a id="ip-route"></a>ip route

Permite consultar y administrar la tabla de enrutamiento del sistema.

###### <a id="mostrar-la-tabla-de-enrutamiento"></a>Mostrar la tabla de enrutamiento:

```bash
Networking@SecOpsMX:~$ ip route show
default via 192.168.1.1 dev eth0
192.168.1.0/24 dev eth0 proto kernel scope link src 192.168.1.20
```

###### <a id="agregar-una-ruta-estática"></a>Agregar una ruta estática:

```bash
Networking@SecOpsMX:~$ sudo ip route add 10.0.0.0/8 via 192.168.1.254 dev eth0
Networking@SecOpsMX:~$ ip route show
default via 192.168.1.1 dev eth0
192.168.1.0/24 dev eth0 proto kernel scope link src 192.168.1.20
10.0.0.0/8 via 192.168.1.254 dev eth0
```

La ruta indica que los paquetes destinados a la red *10.0.0.0/8* deben enviarse al siguiente salto *192.168.1.254* a través de *eth0*.

Para que pueda utilizarse, el siguiente salto debe ser alcanzable mediante la interfaz indicada.

###### <a id="agregar-o-reemplazar-la-ruta-por-defecto"></a>Agregar o reemplazar la ruta por defecto:

```bash
Networking@SecOpsMX:~$ sudo ip route replace default via 192.168.1.1 dev eth0
Networking@SecOpsMX:~$ ip route show
default via 192.168.1.1 dev eth0
192.168.1.0/24 dev eth0 proto kernel scope link src 192.168.1.20
10.0.0.0/8 via 192.168.1.254 dev eth0
```

El comando *ip route replace* modifica una ruta existente o la crea si todavía no existe.

###### <a id="consultar-la-ruta-utilizada-hacia-un-destino-específico"></a>Consultar la ruta utilizada hacia un destino específico:

```bash
Networking@SecOpsMX:~$ ip route get 8.8.8.8
8.8.8.8 via 192.168.1.1 dev eth0 src 192.168.1.20 uid 1000
```

Este comando permite conocer la ruta que seleccionaría el sistema para alcanzar un destino, incluida la interfaz de salida, el siguiente salto y la dirección de origen elegida.

##### <a id="ip-neigh"></a>ip neigh

Permite consultar la tabla de vecinos utilizada por IPv4 mediante ARP y por IPv6 mediante NDP (*Neighbor Discovery Protocol*).

###### <a id="mostrar-los-vecinos-conocidos"></a>Mostrar los vecinos conocidos:

```bash
Networking@SecOpsMX:~$ ip neigh show
192.168.1.1 dev eth0 lladdr 00:11:22:33:44:55 REACHABLE
192.168.1.100 dev eth0 lladdr a0:b1:c2:d3:e4:f5 STALE
192.168.1.200 dev eth0 lladdr b2:c3:d4:e5:f6:a7 DELAY
```

Los estados reflejan la condición de las entradas de la tabla de vecinos:

- **REACHABLE:** la alcanzabilidad del vecino se ha confirmado recientemente.
- **STALE:** la entrada existe, pero no se ha confirmado recientemente que siga siendo válida.
- **DELAY:** el sistema espera antes de iniciar una nueva comprobación del vecino.

##### <a id="ip-rule"></a>ip rule

Permite consultar y administrar las reglas de la base de datos de políticas de enrutamiento (*Routing Policy Database*, RPDB).

Estas reglas determinan qué tabla debe consultarse según criterios como la dirección de origen, la dirección de destino, las marcas de paquetes y otros selectores.

###### <a id="mostrar-las-reglas-configuradas"></a>Mostrar las reglas configuradas:

```bash
Networking@SecOpsMX:~$ ip rule show
0: from all lookup local
32766: from all lookup main
32767: from all lookup default
```

Las prioridades se evalúan en orden numérico ascendente: un número menor representa una prioridad mayor.

Los cambios realizados con ip no persisten tras reiniciar. Para hacerlos permanentes se usa la herramienta de red de la distribución: Netplan (con NetworkManager o systemd-networkd como motor) en Ubuntu, NetworkManager (nmcli) en la mayoría de las distribuciones de escritorio y en RHEL, y systemd-networkd o los archivos de ifupdown en otras. La resolución de nombres suele administrarla systemd-resolved, y /etc/resolv.conf puede ser un enlace a su servicio local (127.0.0.53). Otras capacidades de iproute2 son las interfaces *bond*, que agregan enlaces (modo 802.3ad con LACP); los espacios de nombres de red (ip netns), que crean pilas de red aisladas útiles en laboratorios; y tc, que configura colas y limitación de tasa para QoS.

Las reglas predeterminadas consultan las tablas *local*, *main* y *default*, respectivamente.

##### <a id="ejemplos-prácticos"></a>Ejemplos prácticos

###### <a id="mostrar-información-detallada-de-la-interfaz-eth0"></a>Mostrar información detallada de la interfaz eth0:

```bash
Networking@SecOpsMX:~$ ip addr show eth0
2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc pfifo_fast state UP group default qlen 1000
link/ether 08:00:27:3e:4f:a1 brd ff:ff:ff:ff:ff:ff
inet 192.168.1.20/24 scope global eth0
valid_lft forever preferred_lft forever
inet6 fe80::a00:27ff:fe3e:4fa1/64 scope link
valid_lft forever preferred_lft forever
```

###### <a id="mostrar-la-tabla-de-enrutamiento-principal-de-ipv4"></a>Mostrar la tabla de enrutamiento principal de IPv4:

```bash
Networking@SecOpsMX:~$ ip -4 route show table main
default via 192.168.1.1 dev eth0
10.0.0.0/8 via 192.168.1.254 dev eth0
192.168.1.0/24 dev eth0 proto kernel scope link src 192.168.1.20
```

###### <a id="consultar-la-ruta-utilizada-hacia-un-destino-específico-1"></a>Consultar la ruta utilizada hacia un destino específico:

```bash
Networking@SecOpsMX:~$ ip route get 8.8.8.8
8.8.8.8 via 192.168.1.1 dev eth0 src 192.168.1.20 uid 1000
```

> **Nota.** *ss* es la herramienta recomendada en sistemas actuales; *netstat* (paquete *net-tools*) se considera una alternativa heredada y puede no estar instalada por defecto.

##### <a id="ventajas-de-iproute2"></a>Ventajas de iproute2

- Soporte para IPv4 e IPv6.
- Administración de múltiples tablas de enrutamiento.
- Compatibilidad con VRF, túneles GRE, VXLAN y VETH.
- Integración con mecanismos avanzados de calidad de servicio.
- Salidas adecuadas para automatización y procesamiento.
- Desarrollo y mantenimiento continuos.

### <a id="ss-netstat"></a>14.2 SS / NETSTAT

*ss* (*Socket Statistics*) es la herramienta moderna utilizada para inspeccionar *sockets* y conexiones de red en sistemas *Linux*. Sustituye muchas de las funciones habituales de la herramienta clásica *netstat*, especialmente en tareas de administración y diagnóstico.

*ss* utiliza mecanismos del *kernel*, principalmente Netlink, para obtener información sobre los *sockets*. Esto permite realizar consultas eficientes incluso en sistemas con un elevado número de conexiones simultáneas. La herramienta permite visualizar conexiones activas, puertos en escucha, estados TCP, procesos asociados, temporizadores y estadísticas de memoria.

###### <a id="mostrar-las-conexiones-tcp-en-escucha"></a>Mostrar las conexiones TCP en escucha:

```bash
Networking@SecOpsMX:~$ ss -tln
State Recv-Q Send-Q Local Address:Port Peer Address:Port
LISTEN 0 128 0.0.0.0:22 0.0.0.0:*
LISTEN 0 128 [::]:22 [::]:*
LISTEN 0 128 *:80 *:*
LISTEN 0 128 0.0.0.0:443 0.0.0.0:*
```

- *-t* selecciona conexiones TCP.
- *-l* muestra los *sockets* en escucha.
- *-n* evita la resolución de nombres y muestra direcciones y puertos numéricos.

###### <a id="consultar-información-de-las-conexiones-tcp"></a>Consultar información de las conexiones TCP:

```bash
Networking@SecOpsMX:~$ ss -t -i
State Recv-Q Send-Q Local Address:Port Peer Address:Port
ESTAB 0 0 192.168.1.20:ssh 10.0.0.5:52234
cubic wscale:7,7 rto:201 rtt:0.178/0.059 ato:40 mss:1448 pmtu:1500
cwnd:10 bytes_acked:1473 bytes_received:1473
```

La opción *-i* presenta información interna de TCP, como parámetros de control de congestión, tiempos de retransmisión, RTT estimado, MSS y estado de la ventana de congestión. Los valores y campos disponibles dependen del *kernel* y de la conexión examinada.

#### <a id="uso-práctico-de-ss"></a>Uso práctico de ss

###### <a id="mostrar-puertos-tcp-y-udp-en-escucha-junto-con-los-procesos-asociados"></a>Mostrar puertos TCP y UDP en escucha junto con los procesos asociados:

```bash
Networking@SecOpsMX:~$ sudo ss -tulpn
Netid State Recv-Q Send-Q Local Address:Port Peer Address:Port Process
udp UNCONN 0 0 0.0.0.0:68 0.0.0.0:* users:(("dhclient",pid=1345,fd=6))
udp UNCONN 0 0 0.0.0.0:123 0.0.0.0:* users:(("ntpd",pid=1567,fd=5))
tcp LISTEN 0 128 0.0.0.0:22 0.0.0.0:* users:(("sshd",pid=1270,fd=3))
tcp LISTEN 0 128 [::]:22 [::]:* users:(("sshd",pid=1270,fd=4))
tcp LISTEN 0 128 *:80 *:* users:(("nginx",pid=1453,fd=6))
tcp LISTEN 0 128 *:443 *:* users:(("nginx",pid=1453,fd=7))
```

La opción *-u* incluye *sockets* UDP y *-p* muestra los procesos asociados cuando se dispone de los permisos necesarios.

###### <a id="mostrar-conexiones-tcp-establecidas"></a>Mostrar conexiones TCP establecidas:

```bash
Networking@SecOpsMX:~$ ss -tn state established
State Recv-Q Send-Q Local Address:Port Peer Address:Port
ESTAB 0 0 192.168.1.20:22 10.0.0.5:52234
ESTAB 0 0 192.168.1.20:80 172.16.0.10:54321
ESTAB 0 0 192.168.1.20:443 203.0.113.5:45678
ESTAB 0 0 192.168.1.20:3306 10.0.0.50:59876
```

###### <a id="filtrar-conexiones-cuyo-puerto-local-sea-443"></a>Filtrar conexiones cuyo puerto local sea 443:

```bash
Networking@SecOpsMX:~$ ss -tnp 'sport = :443'
State Recv-Q Send-Q Local Address:Port Peer Address:Port Process
ESTAB 0 0 192.168.1.20:443 203.0.113.5:45678 users:(("nginx",pid=1453,fd=12))
ESTAB 0 0 192.168.1.20:443 203.0.113.6:50234 users:(("nginx",pid=1454,fd=10))
```

El filtro *sport* permite seleccionar conexiones cuyo puerto de origen local es 443, como sucede en las conexiones entrantes atendidas por un servidor HTTPS.

Para localizar conexiones cuyo puerto de destino remoto sea 443, puede utilizarse:

```bash
Networking@SecOpsMX:~$ ss -tnp 'dport = :443'
```

La diferencia entre *sport* y *dport* depende del sentido de la comunicación que se desea consultar.

###### <a id="mostrar-información-detallada-de-temporizadores-tcp"></a>Mostrar información detallada de temporizadores TCP:

```bash
Networking@SecOpsMX:~$ ss -to state established
State Recv-Q Send-Q Local Address:Port Peer Address:Port Timer
ESTAB 0 0 192.168.1.20:22 10.0.0.5:52234 timer:(keepalive,45sec,0)
ESTAB 0 0 192.168.1.20:80 172.16.0.10:54321 timer:(on,450ms,0)
ESTAB 0 0 192.168.1.20:443 203.0.113.5:45678 timer:(off,0sec,0)
```

###### <a id="mostrar-estadísticas-de-memoria-por-socket"></a>Mostrar estadísticas de memoria por socket:

```bash
Networking@SecOpsMX:~$ ss -tm
```

*ss -tm* muestra estadísticas de memoria asociadas a los *sockets* TCP. La salida depende del *kernel* y de las conexiones activas, por lo que no existe un resultado único que represente a todos los sistemas.

##### <a id="información-disponible-mediante-ss"></a>Información disponible mediante ss

- Conexiones TCP activas.
- Conexiones UDP activas.
- Puertos en escucha.
- Procesos asociados a conexiones.
- Temporizadores TCP.
- Consumo de memoria por *socket*.
- Estados y parámetros internos de la pila TCP.

##### <a id="ventajas-de-ss"></a>Ventajas de ss

- Mayor velocidad de ejecución en numerosas consultas.
- Menor consumo de recursos en determinadas operaciones.
- Filtrado avanzado de conexiones.
- Integración con procesos del sistema.
- Acceso a métricas y datos modernos del *kernel*.

En sistemas *Linux* modernos, *ss* es una herramienta estándar para el análisis de conexiones y *sockets* de red, especialmente en servidores con una elevada densidad de conexiones.

### <a id="routing-en-linux"></a>14.3 ROUTING EN LINUX

*Linux* incorpora capacidades nativas de enrutamiento que permiten utilizarlo como *router* de propósito general en entornos empresariales, laboratorios y proveedores de servicios.

Mediante el reenvío IP, las tablas de enrutamiento y el *software* especializado, puede desempeñar funciones comparables a las de numerosos equipos de red dedicados. La capacidad y el comportamiento final dependerán del *hardware*, el *kernel*, el *software* utilizado y la arquitectura implementada.

El *kernel* de *Linux* se encarga de reenviar los paquetes de acuerdo con las rutas disponibles en sus tablas de enrutamiento. Las rutas pueden configurarse estáticamente con *ip route* o instalarse de forma dinámica mediante servicios de enrutamiento que ejecutan protocolos como OSPF y BGP.

Es importante distinguir ambas funciones: el reenvío de paquetes lo realiza el *kernel*, mientras que los protocolos dinámicos suelen ser gestionados por servicios del espacio de usuario, como FRRouting (FRR) o BIRD, que intercambian información de enrutamiento y actualizan las rutas del sistema.

##### <a id="habilitación-de-ip-forwarding"></a>Habilitación de IP forwarding

El reenvío IP (*IP forwarding*) permite que un sistema *Linux* procese paquetes destinados a otras redes y los transmita a través de sus interfaces de salida.

###### <a id="activación-temporal-para-ipv4"></a>Activación temporal para IPv4:

```bash
Networking@SecOpsMX:~$ sudo sysctl -w net.ipv4.ip_forward=1
Networking@SecOpsMX:~$ cat /proc/sys/net/ipv4/ip_forward
1
```

###### <a id="activación-temporal-para-ipv6"></a>Activación temporal para IPv6:

```bash
Networking@SecOpsMX:~$ sudo sysctl -w net.ipv6.conf.all.forwarding=1
Networking@SecOpsMX:~$ cat /proc/sys/net/ipv6/conf/all/forwarding
1
```

###### 

###### <a id="configuración-permanente-mediante-un-archivo-de-sysctl"></a>Configuración permanente mediante un archivo de sysctl

Una opción habitual consiste en crear un archivo específico dentro de */etc/sysctl.d/*.

```bash
Networking@SecOpsMX:~$ sudo nano /etc/sysctl.d/99-router.conf
```

Contenido:

```text
net.ipv4.ip_forward = 1
net.ipv6.conf.all.forwarding = 1
```

Aplicar los cambios:

```bash
Networking@SecOpsMX:~$ sudo sysctl --system
```

Verificación:

```bash
Networking@SecOpsMX:~$ sysctl net.ipv4.ip_forward
Networking@SecOpsMX:~$ sysctl net.ipv6.conf.all.forwarding
net.ipv4.ip_forward = 1
net.ipv6.conf.all.forwarding = 1
```

También es posible configurar estos parámetros en */etc/sysctl.conf* y aplicar su contenido mediante *sudo sysctl -p /etc/sysctl.conf*.

> **Consideración importante sobre IPv6:** al habilitar el reenvío IPv6, el comportamiento predeterminado del *kernel* respecto a la aceptación de anuncios de router (*Router Advertisements*, RA) cambia. Si una interfaz debe seguir aprendiendo rutas mediante RA mientras el sistema actúa como *router*, puede ser necesario configurar *accept_ra=2* en esa interfaz. Esta opción debe utilizarse únicamente cuando corresponda al diseño de red y a las políticas de seguridad.

#### <a id="router-linux-básico-con-nat"></a>Router Linux básico con NAT

En el siguiente ejemplo, la interfaz *eth0* conecta con una red externa y la interfaz *eth1* proporciona acceso a la red local. La Figura 14.3 muestra la topología.

###### <a id="configuración-de-interfaces"></a>Configuración de interfaces:

```bash
Networking@SecOpsMX:~$ sudo ip addr add 203.0.113.1/30 dev eth0
Networking@SecOpsMX:~$ sudo ip addr add 192.168.1.1/24 dev eth1
Networking@SecOpsMX:~$ sudo ip link set eth0 up
Networking@SecOpsMX:~$ sudo ip link set eth1 up
Networking@SecOpsMX:~$ ip addr show eth0
```

![Figura 14.3](../assets/figuras/figura-14-03.svg)

> **Nota:** *203.0.113.0/24* pertenece a un bloque reservado para documentación y ejemplos. No debe utilizarse como direccionamiento público real en Internet.

```bash
2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc pfifo_fast state UP group default qlen 1000
inet 203.0.113.1/30 scope global eth0
valid_lft forever preferred_lft forever
Networking@SecOpsMX:~$ ip addr show eth1
3: eth1: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc pfifo_fast state UP group default qlen 1000
inet 192.168.1.1/24 scope global eth1
valid_lft forever preferred_lft forever
```

###### <a id="habilitar-el-reenvío-ipv4"></a>Habilitar el reenvío IPv4:

```bash
Networking@SecOpsMX:~$ sudo sysctl -w net.ipv4.ip_forward=1
net.ipv4.ip_forward = 1
```

###### <a id="configurar-nat"></a>Configurar NAT:

```bash
Networking@SecOpsMX:~$ sudo iptables -t nat -A POSTROUTING -s 192.168.1.0/24 -o eth0 -j MASQUERADE
Networking@SecOpsMX:~$ sudo iptables -t nat -L -n -v
Chain POSTROUTING (policy ACCEPT 0 packets, 0 bytes)
pkts bytes target prot opt in out source destination
0 0 MASQUERADE all -- * eth0 192.168.1.0/24 0.0.0.0/0
```

La acción *MASQUERADE* sustituye la dirección IP de origen de los paquetes por la dirección de la interfaz de salida. Se utiliza habitualmente cuando la dirección de salida puede cambiar.

###### <a id="permitir-el-tráfico-reenviado"></a>Permitir el tráfico reenviado:

Si la política de la cadena *FORWARD* es restrictiva, también deben establecerse reglas que permitan el tránsito desde la red local hacia la red externa y el retorno de las conexiones establecidas.

```bash
Networking@SecOpsMX:~$ sudo iptables -A FORWARD -i eth1 -o eth0 -s 192.168.1.0/24 -j ACCEPT
Networking@SecOpsMX:~$ sudo iptables -A FORWARD -i eth0 -o eth1 -d 192.168.1.0/24 -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT
```

Las reglas deben colocarse antes de cualquier regla anterior que descarte ese tráfico. Su orden es importante porque las reglas de una cadena se procesan secuencialmente.

###### <a id="configurar-la-ruta-por-defecto"></a>Configurar la ruta por defecto:

```bash
Networking@SecOpsMX:~$ sudo ip route add default via 203.0.113.2 dev eth0
Networking@SecOpsMX:~$ ip route show
default via 203.0.113.2 dev eth0
192.168.1.0/24 dev eth1 proto kernel scope link src 192.168.1.1
203.0.113.0/30 dev eth0 proto kernel scope link src 203.0.113.1
```

Una vez completada la configuración, y siempre que existan conectividad, rutas adecuadas y reglas de filtrado compatibles en la red externa, los equipos de la red local podrán utilizar el *router Linux* como puerta de enlace y acceder a redes externas mediante NAT. Este ejemplo representa una configuración básica de laboratorio.

Una implementación de producción requiere reglas de filtrado completas, persistencia de configuración, supervisión, control de acceso y validación de las rutas de retorno.

##### <a id="forwarding-rutas-filtrado-y-nat-son-elementos-distintos"></a>**Forwarding, rutas, filtrado y NAT son elementos distintos**

- [ ] **Forwarding:** habilitado (*net.ipv4.ip_forward*) para que el equipo reenvíe tráfico.
- [ ] **Rutas:** existen rutas de ida y de retorno.
- [ ] **Filtrado:** las reglas de la cadena *forward* permiten el tráfico.
- [ ] **NAT:** configurado únicamente cuando se requiere traducción de direcciones.

Activar el reenvío no configura por sí solo la política de filtrado ni garantiza la conectividad.

### <a id="nftables-iptables"></a>14.4 NFTABLES / IPTABLES

Netfilter es el subsistema del *kernel* de *Linux* encargado del procesamiento, filtrado y manipulación de paquetes.

Sobre esta infraestructura operan herramientas como *iptables* y *nftables*, utilizadas para implementar *firewalls*, traducción de direcciones (NAT), redirección de puertos y políticas de control de tráfico.

Durante años, *iptables* fue una de las principales interfaces de administración de Netfilter.

![Figura 14.4](../assets/figuras/figura-14-04.svg)

Actualmente, *nftables* es la alternativa recomendada para numerosas implementaciones modernas de *Linux*, debido a su arquitectura unificada y a sus capacidades para gestionar reglas, conjuntos y distintas familias de protocolos. La Figura 14.4 muestra los puntos de enganche (*hooks*) por los que atraviesa un paquete y las tablas asociadas a su procesamiento.

#### <a id="iptables"></a>IPTABLES

*iptables* es una interfaz de administración de reglas de filtrado y NAT sobre Netfilter. Organiza las reglas mediante tablas y cadenas.

###### <a id="visualizar-las-reglas-activas"></a>Visualizar las reglas activas:

```bash
Networking@SecOpsMX:~$ sudo iptables -L -n -v
Chain INPUT (policy DROP 0 packets, 0 bytes)
pkts bytes target prot opt in out source destination
156 12345 ACCEPT all -- * * 0.0.0.0/0 0.0.0.0/0 ctstate RELATED,ESTABLISHED
0 0 ACCEPT tcp -- * * 10.0.0.5 0.0.0.0/0 tcp dpt:22
0 0 ACCEPT tcp -- * * 0.0.0.0/0 0.0.0.0/0 multiport dports 80,443
0 0 ACCEPT icmp -- * * 0.0.0.0/0 0.0.0.0/0

Chain FORWARD (policy DROP 0 packets, 0 bytes)
pkts bytes target prot opt in out source destination
0 0 ACCEPT all -- eth1 eth0 0.0.0.0/0 0.0.0.0/0 ctstate RELATED,ESTABLISHED
0 0 ACCEPT tcp -- eth0 eth1 0.0.0.0/0 192.168.1.100 tcp dpt:80

Chain OUTPUT (policy ACCEPT 0 packets, 0 bytes)
pkts bytes target prot opt in out source destination
```

##### <a id="tablas-principales"></a>Tablas principales

- **filter:** se utiliza principalmente para aceptar, descartar o rechazar paquetes.
- **nat:** se utiliza para realizar traducción de direcciones de red.
- **mangle:** permite modificar determinados campos y propiedades de los paquetes.
- **raw:** permite establecer reglas relacionadas con el seguimiento de conexiones.
- **security:** permite aplicar mecanismos adicionales de seguridad cuando están disponibles.

##### <a id="cadenas-principales"></a>Cadenas principales

Entre las cadenas utilizadas se encuentran:

- **INPUT:** procesa paquetes destinados al propio sistema.
- **OUTPUT:** procesa paquetes generados por procesos locales.
- **FORWARD:** procesa paquetes que atraviesan el sistema.
- **PREROUTING:** procesa paquetes entrantes antes de la decisión de enrutamiento.
- **POSTROUTING:** procesa paquetes después de la decisión de enrutamiento y antes de su salida.

La disponibilidad de cada cadena depende de la tabla utilizada.

Por ejemplo, *filter* utiliza principalmente *INPUT*, *OUTPUT* y *FORWARD*, mientras que *nat* utiliza cadenas como *PREROUTING*, *OUTPUT* y *POSTROUTING*.

Las reglas se evalúan secuencialmente dentro de cada cadena. Cuando un paquete coincide con una regla, se ejecuta la acción o *target* correspondiente. Según esa acción, el procesamiento puede continuar, terminar o transferirse a otra cadena.

#### <a id="reglas-básicas-de-firewall"></a>Reglas básicas de firewall

Los siguientes ejemplos muestran reglas habituales de filtrado. Se deben adaptar a la política de seguridad y a los servicios que realmente necesite el sistema.

###### <a id="permitir-tráfico-de-la-interfaz-loopback"></a>Permitir tráfico de la interfaz loopback:

```bash
Networking@SecOpsMX:~$ sudo iptables -A INPUT -i lo -j ACCEPT
```

###### <a id="permitir-tráfico-establecido-y-relacionado"></a>Permitir tráfico establecido y relacionado:

```bash
Networking@SecOpsMX:~$ sudo iptables -A INPUT -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT
```

###### <a id="permitir-acceso-ssh-desde-una-dirección-específica"></a>Permitir acceso SSH desde una dirección específica:

```bash
Networking@SecOpsMX:~$ sudo iptables -A INPUT -p tcp --dport 22 -s 10.0.0.5 -j ACCEPT
```

###### 

###### <a id="permitir-http-y-https"></a>Permitir HTTP y HTTPS:

```bash
Networking@SecOpsMX:~$ sudo iptables -A INPUT -p tcp -m multiport --dports 80,443 -j ACCEPT
```

###### <a id="permitir-icmp"></a>Permitir ICMP:

```bash
Networking@SecOpsMX:~$ sudo iptables -A INPUT -p icmp -j ACCEPT
```

Esta regla permite ICMPv4; no habilita ICMPv6.

En sistemas IPv6 deben definirse también las reglas necesarias para mensajes de control, *Neighbor Discovery* y *Path MTU Discovery*.

###### <a id="definir-políticas-restrictivas-por-defecto"></a>Definir políticas restrictivas por defecto:

```bash
Networking@SecOpsMX:~$ sudo iptables -P INPUT DROP
Networking@SecOpsMX:~$ sudo iptables -P FORWARD DROP
```

> **Advertencia operativa:** antes de establecer políticas *DROP*, compruebe que las reglas necesarias ya están instaladas, especialmente las correspondientes a loopback, conexiones establecidas, administración remota y servicios autorizados. Una aplicación incorrecta de estas políticas puede interrumpir la conectividad o bloquear el acceso remoto al equipo.

Estas reglas corresponden a IPv4 cuando se utiliza *iptables*. Para administrar el filtrado IPv6 mediante la interfaz tradicional se emplea *ip6tables*.

En los sistemas que utilizan el *backend* nftables, ambas herramientas pueden funcionar mediante una capa de compatibilidad.

##### <a id="traducción-de-direcciones-nat"></a>Traducción de direcciones (NAT)

###### <a id="configurar-nat-de-salida"></a>Configurar NAT de salida:

```bash
Networking@SecOpsMX:~$ sudo iptables -t nat -A POSTROUTING -s 192.168.1.0/24 -o eth0 -j MASQUERADE
```

###### <a id="verificar-las-reglas-nat"></a>Verificar las reglas NAT:

```bash
Networking@SecOpsMX:~$ sudo iptables -t nat -L -n -v
Chain PREROUTING (policy ACCEPT 0 packets, 0 bytes)
pkts bytes target prot opt in out source destination
0 0 DNAT tcp -- eth0 * 0.0.0.0/0 0.0.0.0/0 tcp dpt:8080 to:192.168.1.100:80

Chain POSTROUTING (policy ACCEPT 0 packets, 0 bytes)
pkts bytes target prot opt in out source destination
150 12000 MASQUERADE all -- * eth0 192.168.1.0/24 0.0.0.0/0
```

> **Prevención de bloqueos (*****lockout*****).** Antes de aplicar una política restrictiva (por ejemplo, descartar por defecto), trabaje desde una consola o en un entorno de laboratorio, o programe una reversión automática. Confirme que se permite el acceso de administración (SSH), mantenga una vía de acceso alternativa y valide las reglas tras aplicarlas.

###### <a id="persistencia-de-reglas"></a>Persistencia de reglas:

En distribuciones basadas en Debian o Ubuntu se puede utilizar el paquete *iptables-persistent* junto con *netfilter-persistent*.

```bash
Networking@SecOpsMX:~$ sudo apt install iptables-persistent
Networking@SecOpsMX:~$ sudo netfilter-persistent save
run-parts: executing /usr/share/netfilter-persistent/plugins.d/15-ip4tables save
run-parts: executing /usr/share/netfilter-persistent/plugins.d/25-ip6tables save
```

El procedimiento de persistencia depende de la distribución y de la herramienta que administre el *firewall*. No debe suponerse que estos comandos son aplicables a todas las distribuciones de *Linux*.

###### <a id="redirigir-tráfico-tcp-recibido-en-el-puerto-8080-hacia-un-servidor-interno"></a>Redirigir tráfico TCP recibido en el puerto 8080 hacia un servidor interno:

```bash
Networking@SecOpsMX:~$ sudo iptables -t nat -A PREROUTING -i eth0 -p tcp --dport 8080 -j DNAT --to-destination 192.168.1.100:80
Networking@SecOpsMX:~$ sudo iptables -A FORWARD -i eth0 -o eth1 -p tcp -d 192.168.1.100 --dport 80 -j ACCEPT
Networking@SecOpsMX:~$ sudo iptables -A FORWARD -i eth1 -o eth0 -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT
```

La primera regla realiza DNAT (*Destination Network Address Translation*), modificando el destino del tráfico que llega por *eth0* al puerto 8080 para enviarlo al servidor interno *192.168.1.100* por el puerto 80.

La segunda regla permite el tránsito del tráfico hacia el servidor y la tercera autoriza las respuestas correspondientes a conexiones establecidas o relacionadas. Estas reglas deben integrarse con las políticas de filtrado existentes y con las rutas de retorno del servidor interno.

#### <a id="nftables"></a>NFTABLES

*nftables* proporciona una interfaz unificada para administrar reglas de filtrado y NAT para distintas familias de protocolos. Su arquitectura permite trabajar con IPv4, IPv6, ARP y otras familias mediante una sintaxis coherente. Las reglas se procesan mediante la infraestructura Netfilter y pueden aprovechar estructuras como conjuntos (*sets*) y mapas (*maps*) para simplificar configuraciones complejas.

###### <a id="visualizar-la-configuración-activa"></a>Visualizar la configuración activa:

```bash
Networking@SecOpsMX:~$ sudo nft list ruleset
table inet filter {
chain input {
type filter hook input priority 0; policy drop;

iif "lo" accept
ct state established,related accept

ip protocol icmp accept
meta l4proto ipv6-icmp accept

tcp dport 22 accept
tcp dport { 80, 443 } accept
}

chain forward {
type filter hook forward priority 0; policy drop;

ct state established,related accept
iifname "eth1" oifname "eth0" ip saddr 192.168.1.0/24 accept
}
}
```

En el ejemplo anterior:

- La tabla *inet* permite aplicar reglas a IPv4 e IPv6.
- La cadena *input* procesa paquetes destinados al propio sistema.
- La cadena *forward* procesa paquetes que atraviesan el sistema.
- La política *drop* descarta los paquetes que llegan al final de la cadena sin coincidir con una regla de aceptación.
- La regla *ct state established,related accept* permite el tráfico perteneciente a conexiones establecidas o relacionadas.
- Las reglas ICMP y ICMPv6 permiten mensajes de control necesarios para el funcionamiento y el diagnóstico de la red.
- La regla asociada a *eth1* permite el tráfico de la red local hacia la interfaz externa *eth0*.

Las políticas reales deben adaptarse a los servicios, interfaces, protocolos y necesidades de seguridad del sistema. En particular, una política IPv6 restrictiva debe preservar los mensajes ICMPv6 necesarios para *Neighbor Discovery* y *Path MTU Discovery*.

###### <a id="crear-una-tabla"></a>Crear una tabla:

```bash
Networking@SecOpsMX:~$ sudo nft add table inet filter
```

###### <a id="crear-una-cadena-de-entrada"></a>Crear una cadena de entrada:

```bash
Networking@SecOpsMX:~$ sudo nft add chain inet filter input '{ type filter hook input priority 0; policy drop; }'
```

###### <a id="permitir-tráfico-local"></a>Permitir tráfico local:

```bash
Networking@SecOpsMX:~$ sudo nft add rule inet filter input iif "lo" accept
```

###### <a id="permitir-conexiones-establecidas"></a>Permitir conexiones establecidas:

```bash
Networking@SecOpsMX:~$ sudo nft add rule inet filter input ct state established,related accept
```

###### <a id="permitir-mensajes-icmp-y-habilitar-los-mensajes-de-control-ipv6"></a>Permitir mensajes ICMP y habilitar los mensajes de control IPv6:

```bash
Networking@SecOpsMX:~$ sudo nft add rule inet filter input ip protocol icmp accept
Networking@SecOpsMX:~$ sudo nft add rule inet filter input meta l4proto ipv6-icmp accept
```

###### <a id="permitir-ssh"></a>Permitir SSH:

```bash
Networking@SecOpsMX:~$ sudo nft add rule inet filter input tcp dport 22 accept
```

###### <a id="permitir-http-y-https-1"></a>Permitir HTTP y HTTPS:

```bash
Networking@SecOpsMX:~$ sudo nft add rule inet filter input tcp dport '{ 80, 443 }' accept
```

> **Nota operativa:** los comandos para crear la tabla y las cadenas se muestran como una secuencia de configuración inicial. Si la tabla o la cadena ya existen, volver a ejecutar *add table* o *add chain* puede producir un error. Antes de aplicar los comandos, compruebe el estado del *ruleset* y adapte las operaciones a la configuración existente.

###### <a id="verificar-las-reglas-aplicadas"></a>Verificar las reglas aplicadas:

```bash
Networking@SecOpsMX:~$ sudo nft list chain inet filter input
table inet filter {
chain input {
type filter hook input priority 0; policy drop;

iif "lo" accept
ct state established,related accept
ip protocol icmp accept
meta l4proto ipv6-icmp accept
tcp dport 22 accept
tcp dport { 80, 443 } accept
}
}
```

A diferencia de la organización tradicional de *iptables*, en *nftables* las tablas y cadenas se crean de acuerdo con las necesidades del administrador. Las cadenas base (*base chains*) se vinculan a puntos de enganche (*hooks*) específicos del procesamiento de paquetes.

La organización jerárquica de tablas, cadenas, reglas y políticas en *nftables* se representa en el **Anexo IX**.

##### <a id="uso-de-conjuntos-sets"></a>Uso de conjuntos (sets)

Los conjuntos permiten agrupar múltiples elementos y utilizarlos en una misma regla. Son útiles para administrar listas de direcciones, puertos y otros criterios de filtrado.

###### <a id="crear-un-conjunto"></a>Crear un conjunto:

```bash
Networking@SecOpsMX:~$ sudo nft add set inet filter blacklist '{ type ipv4_addr; }'
```

###### <a id="agregar-direcciones-ip"></a>Agregar direcciones IP:

```bash
Networking@SecOpsMX:~$ sudo nft add element inet filter blacklist '{ 1.2.3.4, 5.6.7.8, 10.0.0.100 }'
```

###### <a id="bloquear-las-direcciones-incluidas-en-el-conjunto"></a>Bloquear las direcciones incluidas en el conjunto:

```bash
Networking@SecOpsMX:~$ sudo nft add rule inet filter input ip saddr @blacklist drop
```

###### <a id="verificar-el-conjunto"></a>Verificar el conjunto:

```bash
Networking@SecOpsMX:~$ sudo nft list set inet filter blacklist
table inet filter {
set blacklist {
type ipv4_addr
elements = { 1.2.3.4, 5.6.7.8, 10.0.0.100 }
}
}
```

##### <a id="nat-con-nftables"></a>NAT con nftables

###### <a id="crear-la-tabla-nat"></a>Crear la tabla NAT:

```bash
Networking@SecOpsMX:~$ sudo nft add table ip nat
```

###### <a id="crear-la-cadena-postrouting"></a>Crear la cadena postrouting:

```bash
Networking@SecOpsMX:~$ sudo nft add chain ip nat postrouting '{ type nat hook postrouting priority 100; }'
```

###### <a id="aplicar-nat-de-salida"></a>Aplicar NAT de salida:

```bash
Networking@SecOpsMX:~$ sudo nft add rule ip nat postrouting oifname "eth0" ip saddr 192.168.1.0/24 masquerade
```

###### <a id="verificar-la-configuración-nat"></a>Verificar la configuración NAT:

```bash
Networking@SecOpsMX:~$ sudo nft list table ip nat
table ip nat {
chain postrouting {
type nat hook postrouting priority 100;
ip saddr 192.168.1.0/24 oifname "eth0" masquerade
}
}
```

En este ejemplo se utiliza la familia *ip*, por lo que la regla aplica NAT a tráfico IPv4.

El uso de NAT no sustituye la necesidad de habilitar el reenvío IP ni de permitir el tráfico correspondiente en las cadenas de filtrado.

###### <a id="guardar-la-configuración"></a>Guardar la configuración:

```bash
Networking@SecOpsMX:~$ sudo sh -c 'nft list ruleset > /etc/nftables.conf'
Networking@SecOpsMX:~$ sudo systemctl enable nftables
Networking@SecOpsMX:~$ sudo systemctl start nftables
```

El archivo */etc/nftables.conf* es una ubicación habitual en determinadas distribuciones, pero el procedimiento de carga puede variar según el sistema operativo y su servicio de administración de reglas. Antes de utilizar el archivo como configuración de arranque, compruebe que contiene el *ruleset* completo y que su estrategia de carga evita duplicar tablas o cadenas.

> **Nota:** la disponibilidad de tablas, cadenas y *hooks* depende de la familia y del punto de enganche utilizado. En sistemas que utilizan el *backend* nftables, los comandos *iptables* pueden funcionar mediante la capa de compatibilidad *iptables-nft*.

En algunos escenarios se utiliza *flush ruleset* al inicio de un archivo de configuración para reemplazar el conjunto de reglas existente. Sin embargo, esta instrucción elimina todas las tablas y reglas administradas por Netfilter, por lo que puede interferir con servicios que también gestionen el *firewall*. Solo debe utilizarse cuando se conozca y controle el alcance completo de la configuración.

##### <a id="comparación-entre-iptables-y-nftables"></a>Comparación entre iptables y nftables

La Tabla 14.2 contrasta *iptables* y *nftables* en arquitectura, organización, familias de protocolos, evaluación de reglas, administración y situación actual. Debe identificarse qué herramienta o servicio administra realmente las reglas del sistema. La combinación de distintos administradores de *firewall* puede generar interacciones inesperadas, reglas duplicadas o bloqueos de tráfico.

![Tabla 14.2. Comparación entre iptables y nftables.](../assets/figuras/tabla-14-02.svg)

##### <a id="aplicaciones-habituales"></a>Aplicaciones habituales

- *Firewalls* perimetrales.
- NAT y publicación de servicios.
- Protección de servidores *Linux*.
- Control de tráfico en infraestructuras virtualizadas.
- Filtrado de tráfico entre interfaces y redes internas.
- Aplicación de políticas de seguridad en servidores y *routers*.

Aunque *iptables* continúa presente en numerosos sistemas heredados, *nftables* representa la evolución de la interfaz de administración de Netfilter y es una opción recomendada para numerosos despliegues modernos. La Figura 14.4 presenta la arquitectura de procesamiento de paquetes mediante los puntos de enganche de Netfilter. La organización de las reglas y las cadenas de *nftables* se desarrolla también en el **Anexo IX**.

### <a id="diagnóstico-de-red-en-linux"></a>14.5 DIAGNÓSTICO DE RED EN LINUX

La capacidad para diagnosticar problemas de red de forma rápida y sistemática es una de las habilidades más importantes para administradores de sistemas e ingenieros de redes. *Linux* incorpora un amplio conjunto de herramientas que permiten analizar el funcionamiento de la red desde la capa física hasta la capa de aplicación.

Un proceso de diagnóstico eficaz debe seguir una metodología estructurada y utilizar la evidencia obtenida en cada prueba para decidir el siguiente paso. Este enfoque reduce el tiempo de resolución y evita diagnósticos incorrectos basados en suposiciones. La Tabla 14.3 resume la verificación por capas y los comandos recomendados, que se desarrollan en los apartados siguientes.

Los comandos ping, traceroute, tcpdump e iperf3 ya se explicaron en el Tema 13; en este tema se aplican como parte del método por capas y no se repite su fundamento.

#### <a id="ethtool"></a>ETHTOOL

*Ethtool* es una utilidad especializada en interfaces Ethernet. Permite consultar y modificar determinados parámetros físicos y de enlace, así como obtener estadísticas avanzadas del adaptador de red.

###### <a id="mostrar-información-general-de-una-interfaz"></a>Mostrar información general de una interfaz:

```bash
Networking@SecOpsMX:~$ ethtool eth0
Settings for eth0:
Supported ports: [ TP ]
Supported link modes: 10baseT/Half 10baseT/Full
100baseT/Half 100baseT/Full
1000baseT/Full
Supported pause frame use: No
Supports auto-negotiation: Yes
Advertised link modes: 10baseT/Half 10baseT/Full
100baseT/Half 100baseT/Full
1000baseT/Full
Advertised pause frame use: No
Advertised auto-negotiation: Yes
Speed: 1000Mb/s
Duplex: Full
Port: Twisted Pair
PHYAD: 1
Transceiver: internal
Auto-negotiation: on
MDI-X: on (auto)
Link detected: yes
```

###### <a id="consultar-estadísticas-avanzadas"></a>Consultar estadísticas avanzadas:

```bash
Networking@SecOpsMX:~$ ethtool -S eth0
NIC statistics:
tx_packets: 1045321
rx_packets: 985643
tx_errors: 0
rx_errors: 0
rx_missed: 0
align_errors: 0
tx_single_collisions: 0
tx_multi_collisions: 0
rx_crc_errors: 3
rx_frame_errors: 0
rx_over_errors: 0
tx_aborted_errors: 0
```

La salida de *ethtool -S* depende del controlador y del adaptador de red.

Los nombres de los contadores no son necesariamente iguales en todos los dispositivos, por lo que deben interpretarse de acuerdo con la documentación del fabricante y del controlador utilizado.

###### <a id="consultar-capacidades-de-offloading"></a>Consultar capacidades de offloading:

```bash
Networking@SecOpsMX:~$ ethtool -k eth0
Features for eth0:
rx-checksumming: on
tx-checksumming: on
tx-checksum-ipv4: off [fixed]
tx-checksum-ip-generic: on
tx-checksum-ipv6: off [fixed]
tcp-segmentation-offload: on
tx-tcp-segmentation: on
tx-tcp6-segmentation: on
generic-segmentation-offload: on
generic-receive-offload: on
large-receive-offload: off [fixed]
```

Los mecanismos de *offloading* permiten delegar determinadas operaciones de procesamiento de paquetes al adaptador de red, reduciendo la carga de trabajo del procesador principal. Su disponibilidad depende del dispositivo, el controlador y la configuración del sistema.

#### <a id="netcat"></a>NETCAT

*Netcat* (*nc*) es una herramienta multipropósito utilizada para realizar pruebas de conectividad TCP y UDP, así como para establecer conexiones sencillas entre sistemas.

> **Uso responsable.** Los ejemplos de *listener* y cliente deben ejecutarse como pruebas en un entorno controlado. Conviene indicar siempre el puerto y la interfaz en la que se escucha, y cerrar el *listener* al terminar.

###### <a id="verificar-si-un-puerto-tcp-está-accesible"></a>Verificar si un puerto TCP está accesible:

```bash
Networking@SecOpsMX:~$ nc -zv 192.168.1.1 22
Connection to 192.168.1.1 22 port [tcp/ssh] succeeded!
```

La opción *-z* realiza una comprobación sin intercambiar datos de aplicación y *-v* muestra información detallada sobre el resultado.

###### <a id="comprobar-un-rango-de-puertos-tcp"></a>Comprobar un rango de puertos TCP:

```bash
Networking@SecOpsMX:~$ nc -zv 192.168.1.1 20-25
Connection to 192.168.1.1 22 port [tcp/ssh] succeeded!
nc: connect to 192.168.1.1 port 20 (tcp) failed: Connection refused
nc: connect to 192.168.1.1 port 21 (tcp) failed: Connection refused
nc: connect to 192.168.1.1 port 23 (tcp) failed: Connection refused
nc: connect to 192.168.1.1 port 24 (tcp) failed: Connection refused
nc: connect to 192.168.1.1 port 25 (tcp) failed: Connection refused
```

Un resultado *Connection refused* suele indicar que el destino respondió, pero no hay un servicio aceptando conexiones en ese puerto o existe una política que las rechaza. Un tiempo de espera agotado puede indicar filtrado, pérdida de conectividad o ausencia de respuesta.

###### <a id="crear-un-servidor-temporal"></a>Crear un servidor temporal:

```bash
Networking@SecOpsMX:~$ nc -l 9000
```

El comando queda en espera de conexiones entrantes al puerto 9000, según las características de la implementación de Netcat instalada.

###### <a id="conectar-desde-otro-equipo"></a>Conectar desde otro equipo:

```bash
Networking@SecOpsMX:~$ nc 192.168.1.1 9000
```

Una vez establecida la conexión, ambos extremos pueden intercambiar datos.

> **Nota:** la sintaxis de escucha de *nc* puede variar entre implementaciones. En versiones modernas de OpenBSD Netcat, *nc -l 9000* es una forma habitual; otras implementaciones pueden requerir opciones diferentes.

Para realizar pruebas UDP se utiliza la opción *-u*.

Sin embargo, UDP no establece una conexión mediante un intercambio de SYN y ACK como TCP, por lo que una prueba con Netcat no siempre permite determinar de manera concluyente si una aplicación UDP está disponible. resulta especialmente útil para comprobar conectividad de capa de transporte sin depender de una aplicación específica.

Notas:

*nc -zv* realiza una prueba TCP de forma predeterminada; para UDP se utiliza *-u*.

*ss -tulpn* puede requerir privilegios elevados para mostrar los procesos asociados.

*bridge link* muestra información sobre los puertos de los puentes de red; *bridge vlan show* consulta la configuración VLAN y *bridge fdb show* permite inspeccionar la base de datos de direcciones MAC.

Debe consultarse el *backend* de *firewall* activo antes de elegir entre *nft* e *iptables*.

#### <a id="metodología-de-diagnóstico"></a>Metodología de diagnóstico

La resolución eficiente de incidencias debe seguir una secuencia lógica basada en las capas del modelo OSI y en la evidencia obtenida durante las pruebas.

##### <a id="capa-física"></a>Capa física

Verificar:

- Estado de los LED de enlace.
- Integridad del cableado.
- Conectores y transceptores.
- Estado operativo de la interfaz.
- Velocidad y modo dúplex negociados.

###### <a id="comandos-recomendados"></a>Comandos recomendados:

```bash
Networking@SecOpsMX:~$ ethtool eth0
Networking@SecOpsMX:~$ ip link show eth0
Settings for eth0:
Speed: 1000Mb/s
Duplex: Full
Link detected: yes

2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc pfifo_fast state UP mode DEFAULT group default qlen 1000
link/ether 08:00:27:3e:4f:a1 brd ff:ff:ff:ff:ff:ff
```

###### <a id="indicadores-de-problemas"></a>Indicadores de problemas:

- *Link detected: no*.
- Velocidad incorrecta, por ejemplo, 10 Mb/s en lugar de 1000 Mb/s.
- Errores CRC elevados.
- Fluctuaciones o interrupciones repetidas del estado del enlace (*link flapping*).

##### <a id="capa-de-enlace-1"></a>Capa de enlace

Verificar:

- Estado de la interfaz.
- Direcciones MAC.
- Resolución ARP y NDP.
- VLAN configuradas.
- Estado de los puertos de puente.
- Posibles bucles de red.

###### <a id="comandos-recomendados-1"></a>Comandos recomendados:

```bash
Networking@SecOpsMX:~$ ip link show eth0
Networking@SecOpsMX:~$ ip neigh show
Networking@SecOpsMX:~$ ethtool -S eth0 | grep -E "err|drop"
Networking@SecOpsMX:~$ bridge vlan show
Networking@SecOpsMX:~$ bridge fdb show
tx_errors: 0
rx_errors: 0
rx_dropped: 0
tx_dropped: 0

port vlan-id
eth0 1 PVID Egress Untagged

00:11:22:33:44:55 dev eth0 vlan 1 master br0
```

###### <a id="indicadores-de-problemas-1"></a>Indicadores de problemas:

- Paquetes descartados.
- Errores de transmisión.
- Inconsistencias en VLAN.
- Resolución ARP/NDP incorrecta.
- Direcciones MAC que aparecen en ubicaciones inesperadas.
- Cambios frecuentes en las asociaciones de puertos y direcciones MAC.

##### <a id="capa-de-red"></a>Capa de red

###### <a id="verificar"></a>Verificar:

- Dirección IP.
- Máscara de red o longitud del prefijo.
- *Gateway*.
- Tabla de enrutamiento.
- Alcanzabilidad de los destinos.

###### <a id="comandos-recomendados-2"></a>Comandos recomendados:

```bash
Networking@SecOpsMX:~$ ip addr show eth0
Networking@SecOpsMX:~$ ip route show
Networking@SecOpsMX:~$ ip route get 8.8.8.8
Networking@SecOpsMX:~$ ping -c 3 192.168.1.1
2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc pfifo_fast state UP group default qlen 1000
inet 192.168.1.20/24 scope global eth0
valid_lft forever preferred_lft forever

default via 192.168.1.1 dev eth0
192.168.1.0/24 dev eth0 proto kernel scope link src 192.168.1.20

8.8.8.8 via 192.168.1.1 dev eth0 src 192.168.1.20 uid 1000

PING 192.168.1.1 (192.168.1.1) 56(84) bytes of data.
64 bytes from 192.168.1.1: icmp_seq=1 ttl=64 time=0.321 ms
64 bytes from 192.168.1.1: icmp_seq=2 ttl=64 time=0.298 ms
64 bytes from 192.168.1.1: icmp_seq=3 ttl=64 time=0.305 ms

--- 192.168.1.1 ping statistics ---
3 packets transmitted, 3 received, 0% packet loss, time 2000ms
```

###### <a id="indicadores-de-problemas-2"></a>Indicadores de problemas:

- Dirección IP incorrecta.
- *Gateway* inaccesible.
- Ruta por defecto ausente.
- Rutas mal configuradas.
- Conflictos de direccionamiento.
- Diferencias entre la ruta esperada y la seleccionada por el sistema.

##### <a id="capa-de-transporte"></a>Capa de transporte

###### <a id="verificar-1"></a>Verificar:

- Servicios en escucha.
- Puertos accesibles.
- Estado de las conexiones.
- Reglas de *firewall*.
- Correspondencia entre puertos y procesos.

###### <a id="comandos-recomendados-3"></a>Comandos recomendados:

```bash
Networking@SecOpsMX:~$ sudo ss -tulpn
Networking@SecOpsMX:~$ nc -zv 192.168.1.1 80
Networking@SecOpsMX:~$ sudo iptables -L -n -v
tcp LISTEN 0 128 0.0.0.0:22 0.0.0.0:* users:(("sshd",pid=1270,fd=3))
tcp LISTEN 0 128 *:80 *:* users:(("nginx",pid=1453,fd=6))

Connection to 192.168.1.1 80 port [tcp/http] succeeded!

Chain INPUT (policy DROP 0 packets, 0 bytes)
Chain FORWARD (policy DROP 0 packets, 0 bytes)
Chain OUTPUT (policy ACCEPT 0 packets, 0 bytes)
```

Si el sistema utiliza *nftables* como herramienta principal, la consulta de las reglas puede realizarse mediante *sudo nft list ruleset*.

###### <a id="indicadores-de-problemas-3"></a>Indicadores de problemas:

- Servicio no iniciado.
- Puerto bloqueado.
- Servicio asociado a una dirección o interfaz incorrecta.
- Reglas de filtrado incorrectas.
- Conexiones rechazadas o que agotan el tiempo de espera.

##### <a id="capa-de-aplicación"></a>Capa de aplicación

###### <a id="verificar-2"></a>Verificar:

- Resolución DNS.
- Respuesta del servicio.
- Códigos de respuesta HTTP.
- Registros de eventos.
- Problemas de autenticación y configuración de la aplicación.

###### <a id="comandos-recomendados-4"></a>Comandos recomendados:

```bash
Networking@SecOpsMX:~$ dig google.com
Networking@SecOpsMX:~$ curl -v http://192.168.1.100
Networking@SecOpsMX:~$ journalctl -u nginx -n 5
; <<>> DiG 9.16.1-Ubuntu <<>> google.com
;; ->>HEADER<<- opcode: QUERY, status: NOERROR, id: 12345
;; flags: qr rd ra; QUERY: 1, ANSWER: 1, AUTHORITY: 0, ADDITIONAL: 0

;; ANSWER SECTION:
google.com. 300 IN A 142.250.185.46

;; Query time: 23 msec
;; SERVER: 8.8.8.8#53(8.8.8.8)

* Connected to 192.168.1.100 (192.168.1.100) port 80
> GET / HTTP/1.1
> Host: 192.168.1.100
< HTTP/1.1 200 OK

Jul 09 14:28:55 host systemd[1]: Started A high performance web server and a reverse proxy server.
```

En el ejemplo, el servidor DNS indicado en la salida de *dig* corresponde al resolutor configurado en el sistema.

Los resultados reales dependen de la configuración DNS, las cachés y la respuesta obtenida durante la consulta.

###### <a id="indicadores-de-problemas-4"></a>Indicadores de problemas:

- Fallos DNS.
- Errores HTTP, como respuestas 4xx o 5xx.
- Problemas de autenticación.
- Servicios detenidos.
- Respuestas incorrectas o incompatibles con el comportamiento esperado de la aplicación.

##### <a id="diagnóstico-de-rutas"></a>Diagnóstico de rutas

Cuando existe conectividad parcial o pérdida de paquetes, es necesario identificar los tramos donde podría estar produciéndose el problema.

###### <a id="traceroute"></a>Traceroute:

```bash
Networking@SecOpsMX:~$ traceroute -n 8.8.8.8
192.168.1.1 0.321 ms 0.289 ms 0.264 ms
10.0.0.1 1.123 ms 1.087 ms 1.145 ms
203.0.113.1 5.678 ms 5.543 ms 5.612 ms
72.14.237.130 10.234 ms 10.198 ms 10.256 ms
8.8.8.8 9.876 ms 9.811 ms 9.789 ms
```

![Tabla 14.3. Verificación por capas con herramientas de Linux.](../assets/figuras/tabla-14-03.svg)

Una respuesta sin pérdida en un salto intermedio no demuestra por sí misma que no exista pérdida posterior.

Algunos dispositivos pueden limitar o priorizar las respuestas a sondas con TTL expirado, sin que ello implique una pérdida equivalente del tráfico de datos.

###### <a id="mtr-1"></a>MTR:

```bash
Networking@SecOpsMX:~$ mtr -n -r -c 10 8.8.8.8
HOST: workstation Loss% Snt Last Avg Best Wrst StDev
1.|-- 192.168.1.1 0.0% 10 0.3 0.4 0.3 0.6 0.1
2.|-- 10.0.0.1 0.0% 10 1.1 1.2 1.0 1.5 0.2
3.|-- 203.0.113.1 0.0% 10 5.6 5.7 5.4 6.0 0.2
4.|-- 72.14.237.130 0.0% 10 10.2 10.5 10.1 11.2 0.4
5.|-- 8.8.8.8 0.0% 10 9.8 10.0 9.7 10.4 0.2
```

##### <a id="captura-y-análisis-de-tráfico"></a>Captura y análisis de tráfico

###### <a id="tcpdump-1"></a>TCPDUMP

*Tcpdump* es una herramienta estándar para la captura y el análisis de paquetes en *Linux*.

###### <a id="capturar-tráfico-en-una-interfaz"></a>Capturar tráfico en una interfaz:

```bash
Networking@SecOpsMX:~$ sudo tcpdump -i eth0
tcpdump: verbose output suppressed, use -v or -vv for full protocol decode
listening on eth0, link-type EN10MB (Ethernet), capture size 262144 bytes
10:23:45.123456 IP 192.168.1.20.ssh > 10.0.0.5.52234: Flags [P.], seq 1234:1450, ack 5678, win 288, length 216
10:23:45.123512 IP 10.0.0.5.52234 > 192.168.1.20.ssh: Flags [.], ack 1450, win 512, length 0
10:23:45.123598 IP 192.168.1.20.ssh > 10.0.0.5.52234: Flags [P.], seq 1450:1600, ack 5679, win 288, length 150
```

###### <a id="capturar-tráfico-hacia-un-host-específico"></a>Capturar tráfico hacia un host específico:

```bash
Networking@SecOpsMX:~$ sudo tcpdump -i eth0 host 192.168.1.10
10:23:46.123456 IP 192.168.1.20 > 192.168.1.10: ICMP echo request, id 12345, seq 1, length 64
10:23:46.123512 IP 192.168.1.10 > 192.168.1.20: ICMP echo reply, id 12345, seq 1, length 64
```

###### <a id="guardar-una-captura-para-análisis-posterior"></a>Guardar una captura para análisis posterior:

```bash
Networking@SecOpsMX:~$ sudo tcpdump -i eth0 -w captura.pcap
tcpdump: listening on eth0, link-type EN10MB (Ethernet), capture size 262144 bytes
^C
150 packets captured
150 packets received by filter
0 packets dropped by kernel
```

Los archivos *.pcap* generados pueden examinarse posteriormente mediante *Wireshark* u otras herramientas compatibles.

> **Nota:** las direcciones y latencias mostradas son ejemplos ilustrativos, no resultados de una prueba real. El prefijo *203.0.113.0/24* pertenece a un bloque reservado para documentación y no representa una dirección de tránsito pública válida en Internet.

#### <a id="herramientas-complementarias"></a>Herramientas complementarias

###### <a id="dig"></a>DIG

*dig* permite realizar consultas DNS y obtener información detallada de los registros y las respuestas recibidas.

```bash
Networking@SecOpsMX:~$ dig ejemplo.com MX
; <<>> DiG 9.16.1-Ubuntu <<>> ejemplo.com MX
;; global options: +cmd
;; Got answer:
;; ->>HEADER<<- opcode: QUERY, status: NOERROR, id: 54321
;; flags: qr rd ra; QUERY: 1, ANSWER: 1, AUTHORITY: 0, ADDITIONAL: 1

;; ANSWER SECTION:
ejemplo.com. 300 IN MX 10 mail.ejemplo.com.

;; ADDITIONAL SECTION:
mail.ejemplo.com. 300 IN A 93.184.216.34

;; Query time: 23 msec
;; SERVER: 8.8.8.8#53(8.8.8.8)
```

###### 

###### <a id="arping"></a>ARPING

*arping* envía solicitudes ARP para comprobar la respuesta de un dispositivo IPv4 dentro del segmento de red local.

```bash
Networking@SecOpsMX:~$ sudo arping -I eth0 192.168.1.1
ARPING 192.168.1.1 from 192.168.1.20 eth0
Unicast reply from 192.168.1.1 [00:11:22:33:44:55] 0.654ms
Unicast reply from 192.168.1.1 [00:11:22:33:44:55] 0.612ms
Unicast reply from 192.168.1.1 [00:11:22:33:44:55] 0.589ms
^C
Sent 3 probes (3 broadcast(s))
Received 3 response(s)
```

Esta herramienta se utiliza para investigar problemas de resolución ARP y comprobar si una dirección IPv4 responde en el segmento local.

No sustituye las herramientas de diagnóstico NDP para IPv6.

###### 

###### <a id="nmap"></a>NMAP

*Nmap* es una herramienta de exploración de redes que permite identificar equipos, puertos abiertos y servicios disponibles.

También puede intentar determinar las versiones de los servicios detectados.

```bash
Networking@SecOpsMX:~$ nmap -sV 192.168.1.10
Starting Nmap 7.80 at 10:23 UTC
Nmap scan report for 192.168.1.10
Host is up (0.0012s latency).
Not shown: 997 closed ports

PORT STATE SERVICE VERSION
22/tcp open ssh OpenSSH 8.2p1 Ubuntu 4ubuntu0.3 (Ubuntu Linux; protocol 2.0)
80/tcp open http nginx 1.18.0 (Ubuntu)
443/tcp open ssl/http nginx 1.18.0 (Ubuntu)

Service Info: OS: Linux
```

La opción *-sV* intenta identificar los servicios y sus versiones mediante sondas específicas. Los resultados son estimaciones basadas en las respuestas recibidas y no garantizan la identificación exacta del servicio.

###### <a id="iperf3"></a>IPERF3

*Iperf3* permite medir el rendimiento entre dos extremos mediante pruebas activas. Opera en un modelo cliente-servidor y utiliza normalmente el puerto TCP 5201, salvo que se especifique otro.

###### <a id="servidor"></a>Servidor:

```bash
Networking@SecOpsMX:~$ iperf3 -s
-----------------------------------------------------------
Server listening on 5201
-----------------------------------------------------------
Accepted connection from 192.168.1.20, port 45678
[ 5] local 192.168.1.10 port 5201 connected to 192.168.1.20 port 45679
[ ID] Interval Transfer Bitrate
[ 5] 0.00-10.00 sec 1.10 GBytes 942 Mbits/sec receiver
```

> **Nota de seguridad:** los escaneos de puertos y las pruebas de detección deben realizarse únicamente sobre sistemas propios o sobre los que se tenga autorización expresa para evaluar.

###### <a id="cliente"></a>Cliente:

```bash
Networking@SecOpsMX:~$ iperf3 -c 192.168.1.10
Connecting to host 192.168.1.10, port 5201
[ 5] local 192.168.1.20 port 45679 connected to 192.168.1.10 port 5201
[ ID] Interval Transfer Bitrate Retr Cwnd
[ 5] 0.00-10.00 sec 1.10 GBytes 943 Mbits/sec 0 1.04 MBytes
- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
[ ID] Interval Transfer Bitrate Retr
[ 5] 0.00-10.00 sec 1.10 GBytes 943 Mbits/sec 0 sender
```

El resultado muestra el rendimiento obtenido durante la prueba.

Las cifras dependen de las capacidades de ambos extremos, de la configuración de los flujos, del protocolo utilizado y de las condiciones de la red.

#### <a id="flujo-recomendado-de-troubleshooting"></a>Flujo recomendado de troubleshooting

Ante una incidencia de red, el orden recomendado es:

- Verificar el enlace físico.
- Confirmar la configuración IP.
- Validar el *gateway* y las rutas.
- Comprobar la resolución DNS.
- Verificar los puertos y servicios.
- Revisar las políticas de *firewall*.
- Analizar la ruta.
- Capturar tráfico si el problema persiste.
- Documentar los resultados y las acciones realizadas.

El orden puede adaptarse a la naturaleza de la incidencia. Por ejemplo, cuando existe evidencia de un fallo DNS, puede ser conveniente iniciar directamente con consultas de resolución antes de realizar pruebas más amplias.

Seguir una metodología estructurada permite reducir el espacio de búsqueda, aislar posibles causas y minimizar los tiempos de indisponibilidad en entornos de producción. El diagnóstico estructurado de red capa por capa según el modelo OSI se ilustra en el **Anexo X**.

### <a id="simulación-de-redes-gns3-eve-ng"></a>14.6 SIMULACIÓN DE REDES GNS3 / EVE-NG

La simulación y la emulación de redes permiten diseñar, validar y probar infraestructuras complejas sin necesidad de disponer de todo el equipamiento físico.

Estas plataformas son importantes para la formación técnica, la preparación de certificaciones profesionales, el desarrollo de arquitecturas y la validación de cambios antes de su implementación en producción.

Los simuladores reproducen determinados comportamientos de dispositivos mediante modelos de *software*. Las plataformas de emulación, en cambio, pueden ejecutar sistemas operativos reales de red dentro de máquinas virtuales o contenedores, proporcionando un entorno más cercano al funcionamiento de una infraestructura operativa.

La distinción depende de la tecnología utilizada: una misma plataforma puede incluir dispositivos simulados y otros que ejecutan imágenes reales. Dos de las plataformas utilizadas para laboratorios de redes son GNS3 y EVE-NG. La Figura 14.5 compara sus arquitecturas de trabajo.

![Figura 14.5](../assets/figuras/figura-14-05.svg)

#### <a id="gns3"></a>GNS3

GNS3 (*Graphical Network Simulator 3*) es una plataforma de simulación y emulación de redes basada en una arquitectura distribuida. Separa la interfaz gráfica del controlador y de los procesos de cómputo que ejecutan los dispositivos virtualizados.

Permite ejecutar diferentes tipos de dispositivos mediante tecnologías como QEMU, Dynamips, Docker y máquinas virtuales. Según el diseño del laboratorio, el procesamiento puede realizarse localmente o distribuirse entre servidores y entornos de virtualización.

##### <a id="características-principales-3"></a>Características principales

- Ejecución de sistemas operativos de red compatibles.
- Integración con máquinas virtuales y contenedores.
- Captura de tráfico mediante *Wireshark*.
- Conexión con redes físicas.
- Compatibilidad con laboratorios híbridos.
- Soporte para automatización y pruebas avanzadas.
- Posibilidad de utilizar servidores locales o remotos para ejecutar los nodos.

##### <a id="plataformas-compatibles"></a>Plataformas compatibles

La compatibilidad depende de las imágenes, versiones, recursos y licencias disponibles. Entre las plataformas que pueden utilizarse en GNS3 se encuentran:

- Cisco.
- Juniper vJunos.
- Arista vEOS.
- Fortinet FortiGate.
- MikroTik RouterOS.
- Distribuciones *Linux*.

La disponibilidad de cada dispositivo debe comprobarse en el catálogo de equipos compatibles y en la documentación del fabricante.

La inclusión de una plataforma en esta lista no significa que todas sus versiones o imágenes funcionen automáticamente en cualquier instalación de GNS3.

##### <a id="arquitectura-de-trabajo"></a>Arquitectura de trabajo

La interfaz gráfica permite diseñar topologías mediante nodos conectados entre sí. El controlador administra el estado de los proyectos y coordina los recursos de cómputo que ejecutan los dispositivos.

Una vez iniciados los nodos, cada uno opera utilizando la imagen y el método de virtualización o emulación configurado. Las capturas de paquetes pueden realizarse sobre los enlaces de la topología para analizar protocolos y flujos de tráfico.

GNS3 permite separar la interfaz gráfica del servidor que ejecuta los dispositivos, lo que facilita la construcción de laboratorios distribuidos. En determinadas configuraciones, se recomienda utilizar la máquina virtual de GNS3 para ejecutar imágenes basadas en QEMU y topologías de mayor complejidad.

#### <a id="eve-ng"></a>EVE-NG

EVE-NG (*Emulated Virtual Environment – Next Generation*) es una plataforma de emulación orientada a laboratorios centralizados y a entornos de formación y pruebas.

Su administración se realiza principalmente mediante una interfaz web, por lo que los laboratorios pueden gestionarse desde un navegador compatible.

Esta arquitectura facilita el acceso centralizado y el trabajo colaborativo cuando la edición y la licencia utilizadas admiten las funciones correspondientes.

#### <a id="requisitos-de-hardware"></a>Requisitos de hardware

La cantidad de recursos necesarios depende del número y tipo de dispositivos virtualizados, así como de la plataforma de virtualización utilizada. La Tabla 14.4 presenta valores orientativos para un laboratorio básico y otro de mayor tamaño.

![Tabla 14.4. Requisitos de hardware orientativos para un laboratorio.](../assets/figuras/tabla-14-04.svg)

> **Nota:** los requisitos son orientativos. Las necesidades reales dependen de la plataforma, las imágenes de *routers* y *firewalls*, el número de nodos, los servicios ejecutados y el tráfico generado. En determinados escenarios pueden ser significativamente mayores que los valores de la tabla.

Las imágenes de *routers*, *firewalls* y sistemas operativos avanzados pueden consumir varios gigabytes de almacenamiento y una cantidad considerable de memoria RAM. Por ello, los recursos deben calcularse según las necesidades del laboratorio y las características de cada dispositivo virtualizado.

Las capacidades multiusuario y de administración basada en roles también dependen de la edición y de las condiciones de licencia de EVE-NG.

![Tabla 14.5. Comparación entre GNS3 y EVE-NG.](../assets/figuras/tabla-14-05.svg)

##### <a id="características-principales-4"></a>Características principales

- Interfaz web centralizada.
- Administración centralizada de laboratorios.
- Compatibilidad con imágenes de múltiples fabricantes.
- Integración con tecnologías de virtualización.
- Capacidad para ejecutar diferentes tipos de dispositivos virtualizados.
- Funciones multiusuario según la edición y la licencia.
- Posibilidad de construir topologías complejas para formación y validación.

#### <a id="casos-de-uso-profesionales"></a>Casos de uso profesionales

##### <a id="automatización-1"></a>Automatización

Las plataformas de simulación y emulación constituyen entornos adecuados para desarrollar y probar soluciones basadas en:

- Python.
- Ansible.
- Netmiko.
- Automatización de infraestructura.
- Interfaces de programación y herramientas de gestión.

##### <a id="preparación-de-certificaciones"></a>Preparación de certificaciones

Estas plataformas permiten recrear laboratorios para certificaciones y procesos de formación. Los estudiantes pueden configurar dispositivos, practicar protocolos y reproducir escenarios de red sin depender de una infraestructura física completa.

##### <a id="pruebas-de-resiliencia"></a>Pruebas de resiliencia

Los laboratorios virtuales permiten simular fallos controlados para verificar el comportamiento de los protocolos de convergencia. Entre las pruebas más habituales se encuentran:

- Caída de enlaces.
- Reinicio de *routers*.
- Pérdida de vecinos OSPF.
- Cambios en rutas y enlaces disponibles.
- Recuperación de dispositivos.

#### <a id="selección-de-plataforma"></a>Selección de plataforma

La elección entre GNS3 y EVE-NG depende de la arquitectura, la interfaz, la orientación del proyecto, los recursos disponibles y las necesidades de colaboración. La Tabla 14.5 presenta una comparación general. GNS3 suele resultar adecuado para:

- Laboratorios personales.
- Formación individual.
- Pruebas rápidas.
- Entornos de aprendizaje.
- Topologías que requieran integración con recursos locales y remotos.
- Laboratorios que necesiten combinar dispositivos simulados y emulados.

EVE-NG suele resultar adecuado para:

- Centros de formación.
- Laboratorios corporativos.
- Entornos de trabajo centralizados.
- Laboratorios multiusuario cuando la edición lo permita.
- Topologías que requieran administración desde una interfaz web.

La selección debe considerar el tipo de dispositivos que se desea ejecutar, las imágenes disponibles, los requisitos de virtualización, los recursos de cómputo y las condiciones de licenciamiento.
