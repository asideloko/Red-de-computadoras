# <a id="tema-7"></a>TEMA 7

## <a id="protocolos-y-servicios-de-red"></a>PROTOCOLOS Y SERVICIOS DE RED

La comunicación en redes no depende únicamente de la infraestructura física ni del direccionamiento lógico, sino también de un conjunto de reglas estandarizadas que regulan el intercambio de información entre los sistemas. Estas reglas se denominan **protocolos de red** y constituyen la base de la interoperabilidad entre dispositivos de diferentes fabricantes, sistemas operativos y propósitos.

Una vez establecidos el direccionamiento y el enrutamiento, el tráfico puede alcanzar la red de destino. Los protocolos y servicios abordados en este tema determinan cómo se establece la comunicación entre aplicaciones, cómo se transportan los datos y cómo se proporcionan funciones esenciales, como la resolución de nombres, la asignación automática de direcciones y la traducción de direcciones de red.

![Figura 7.1](../assets/figuras/figura-7-01.svg)

Un protocolo define las reglas que deben seguir los dispositivos para intercambiar información. Estas reglas pueden especificar el formato de los mensajes, la sincronización, los mecanismos de control de errores y los procedimientos de inicio, mantenimiento y finalización de la comunicación.

Sobre estos protocolos se construyen los servicios de red, que proporcionan funciones utilizadas por las aplicaciones y los usuarios finales. Entre ellos se encuentran los servicios web, el correo electrónico, la resolución de nombres, la asignación dinámica de direcciones y la comunicación multicast El mapa de los contenidos del tema se presenta en la Figura 7.1.

### <a id="tcp-y-udp"></a>7.1 TCP Y UDP

En la capa de transporte del modelo TCP/IP, equivalente a la capa 4 del modelo OSI, dos protocolos fundamentales ofrecen diferentes mecanismos para transportar datos entre aplicaciones: TCP (*Transmission Control Protocol*) y UDP (*User Datagram Protocol*).

La elección entre ambos depende de los requisitos de la aplicación y de las características que necesita la comunicación.

![Figura 7.2](../assets/figuras/figura-7-02.svg)

**TCP** proporciona un flujo de bytes confiable y ordenado, además de mecanismos de retransmisión, control de flujo y control de congestión.

Para establecer la comunicación utiliza un procedimiento de negociación inicial denominado *three-way handshake*.

**UDP** ofrece un transporte más simple, basado en datagramas independientes. No establece una conexión previa ni garantiza la entrega, el orden o la ausencia de duplicados.

Si una aplicación necesita esas funciones, debe implementarlas mediante mecanismos adicionales.

La Figura 7.2 representa el establecimiento de una conexión TCP mediante los mensajes SYN, SYN-ACK y ACK, en contraste con el envío de datagramas UDP sin establecimiento previo de conexión.

#### <a id="comparación-entre-tcp-y-udp"></a>Comparación entre TCP y UDP

La Tabla 7.1 resume las principales diferencias entre ambos protocolos.

![Tabla 7.1. Comparación entre TCP y UDP.](../assets/figuras/tabla-7-01.svg)

#### <a id="tcp"></a>TCP

TCP es un protocolo de transporte orientado a conexión que proporciona un flujo de bytes confiable y ordenado entre aplicaciones. Sus principales características son:

- **Orientación a conexión:** establece una conexión lógica antes del intercambio ordinario de datos mediante el *three-way handshake*.
- **Entrega confiable:** utiliza números de secuencia, confirmaciones y retransmisiones para recuperar datos que no llegan correctamente.
- **Entrega ordenada:** permite que la aplicación receptora reciba el flujo de bytes en el orden correspondiente.
- **Control de flujo:** regula la cantidad de datos que puede recibir el extremo remoto para evitar saturar sus recursos.
- **Control de congestión:** adapta la transmisión a las condiciones de la red para reducir la congestión.
- **Detección de errores:** utiliza un campo *checksum* para detectar alteraciones en la cabecera y los datos del segmento.

El establecimiento de una conexión TCP se realiza mediante tres mensajes:

- **SYN:** el cliente solicita iniciar la conexión y comunica sus parámetros iniciales.
- **SYN-ACK:** el servidor reconoce la solicitud y responde con sus propios parámetros.
- **ACK:** el cliente confirma la respuesta y la conexión queda establecida.

Este procedimiento se conoce como *three-way handshake*.

TCP se utiliza en numerosas aplicaciones y servicios, entre ellos HTTP/1.1, HTTP/2, FTP, SMTP, SSH, Telnet y conexiones de bases de datos.

Una excepción importante es HTTP/3, que utiliza QUIC sobre UDP en lugar de TCP.

#### <a id="udp"></a>UDP

UDP es un protocolo de transporte no orientado a conexión que permite enviar datagramas sin establecer una sesión previa entre los extremos.

Sus principales características son:

- No realiza un establecimiento de conexión previo.
- No garantiza la entrega de los datagramas.
- No garantiza el orden de recepción.
- No incorpora retransmisiones generales para recuperar datagramas perdidos.
- No proporciona mecanismos generales equivalentes al control de flujo y al control de congestión de TCP.
- Utiliza un campo *checksum* para detectar errores en el segmento. Su obligatoriedad depende de la versión de IP y del contexto de transmisión.

UDP suele utilizarse cuando la aplicación necesita reducir la sobrecarga del transporte, gestionar directamente la oportunidad de los envíos o tolerar la pérdida ocasional de información.

Entre sus aplicaciones se encuentran las consultas DNS habituales, RTP para transporte de medios en tiempo real, VoIP, juegos en línea, SNMP y DHCP.

QUIC, utilizado por HTTP/3, también funciona sobre UDP.

###### <a id="consulta-de-puertos-y-servicios-en-escucha-mediante-ss"></a>Consulta de puertos y servicios en escucha mediante ss

En Linux, el comando *ss* permite inspeccionar los *sockets* de red y consultar los puertos asociados a los servicios activos.

Para mostrar los puertos TCP y UDP en escucha, junto con los procesos asociados, puede utilizarse:

```bash
Networking@SecOpsMX:~$ sudo ss -tulpn
Netid State Recv-Q Send-Q Local Address:Port Peer Address:Port Process
udp UNCONN 0 0 127.0.0.53%lo:53 0.0.0.0:*
users:(("systemd-resolve",pid=567,fd=13))
udp UNCONN 0 0 0.0.0.0:67 0.0.0.0:* users:(("dhcpd",pid=1234,fd=6))
udp UNCONN 0 0 0.0.0.0:123 0.0.0.0:* users:(("ntpd",pid=1567,fd=5))
tcp LISTEN 0 128 0.0.0.0:22 0.0.0.0:* users:(("sshd",pid=789,fd=3))
tcp LISTEN 0 128 0.0.0.0:80 0.0.0.0:*
users:(("nginx",pid=1011,fd=6))
tcp LISTEN 0 128 0.0.0.0:443 0.0.0.0:*
users:(("nginx",pid=1011,fd=7))
tcp LISTEN 0 151 127.0.0.1:3306 0.0.0.0:*
users:(("mysqld",pid=1345,fd=14))
tcp LISTEN 0 4096 127.0.0.53%lo:53 0.0.0.0:*
users:(("systemd-resolve",pid=567,fd=14))
```

Las opciones del comando *ss -tulpn* significan:

- *-t*: muestra *sockets* TCP.
- *-u*: muestra *sockets* UDP.
- *-l*: limita la consulta a los *sockets* en escucha o disponibles para recibir datagramas.
- *-p*: muestra los procesos asociados, cuando se dispone de permisos suficientes.
- *-n*: evita la resolución de nombres y muestra direcciones y puertos en formato numérico.

En la salida de ejemplo pueden identificarse servicios como:

- *UDP 53* (DNS): resolución de nombres.
- *UDP 67* (DHCP): recepción de solicitudes en el servidor DHCPv4.
- *UDP 123* (NTP): sincronización de tiempo.
- *TCP 22* (SSH): administración remota segura.
- *TCP 80* (HTTP): transferencia de recursos web.
- *TCP 443* (HTTPS): comunicación web protegida mediante TLS.
- *TCP 3306* (MySQL): servicio de bases de datos.

La presencia de un puerto en escucha no demuestra por sí sola que el servicio sea accesible desde Internet. La disponibilidad también depende de la dirección de enlace, las rutas, las reglas del *firewall* y otros controles de red.

### <a id="mss"></a>7.2 MSS

El rendimiento de TCP depende, entre otros factores, del tamaño de los segmentos que se transmiten. Si un segmento TCP genera un paquete IP mayor que la MTU (*Maximum Transmission Unit*) admitida por algún enlace del camino, puede producirse fragmentación IP en IPv4 o descarte del paquete cuando no puede fragmentarse. En IPv6, los routers intermedios no fragmentan los paquetes; el origen debe ajustar su tamaño.

Para reducir estos problemas, TCP utiliza el parámetro MSS (*Maximum Segment Size*). El MSS representa la cantidad máxima de datos TCP que un extremo está dispuesto a recibir en un segmento, sin incluir las cabeceras IP y TCP. Cada extremo anuncia su MSS en la opción correspondiente de los segmentos SYN durante el establecimiento de la conexión.

Por tanto, los valores anunciados por ambos extremos pueden ser diferentes. En IPv4, para una MTU de 1500 bytes y encabezados IP y TCP básicos de 20 bytes cada uno, el MSS habitual es de 1460 bytes:

![Fórmula](../assets/figuras/1000324A00001125000001D936188A4C.svg)

![Fórmula](../assets/figuras/10003DCA000019F6000001FCB092BD74.svg)

![Figura 7.3](../assets/figuras/figura-7-03.svg)

En IPv6, con una cabecera básica de 40 bytes y una cabecera TCP de 20 bytes:

![Fórmula](../assets/figuras/10003C28000019D3000001FC84E7033E.svg)

Estos valores suponen que no existen opciones IPv4 ni encabezados de extensión IPv6 que incrementen el tamaño de las cabeceras. La Figura 7.3 ilustra la relación entre MTU y MSS.

#### <a id="determinación-del-mss"></a>Determinación del MSS

El MSS anunciado por un extremo suele derivarse de la MTU que utiliza para transmitir o recibir paquetes IP, de acuerdo con las condiciones del enlace y de la configuración del sistema.

Sin embargo, la MTU de la interfaz local no necesariamente coincide con la MTU máxima que admite todo el camino entre los extremos.

La *Path MTU Discovery* (PMTUD) permite determinar la MTU efectiva del trayecto. Los túneles y las encapsulaciones adicionales pueden reducirla, por lo que en determinados escenarios se requiere ajustar el MSS, por ejemplo mediante *MSS clamping*.

Algunos valores habituales son:

- **Ethernet:** con MTU de 1500 bytes, el MSS típico es de 1460 bytes para IPv4 y 1440 bytes para IPv6.
- **PPPoE:** con MTU de 1492 bytes, el MSS típico es de 1452 bytes para IPv4 y 1432 bytes para IPv6.
- **Jumbo frames:** con MTU de 9000 bytes, el MSS típico es de 8960 bytes para IPv4 y 8940 bytes para IPv6.

La Tabla 7.2 resume estos valores.

![Tabla 7.2. MSS típico según la MTU del enlace.](../assets/figuras/tabla-7-02.svg)

> **Nota:** los valores suponen cabeceras IPv4 de 20 bytes o IPv6 de 40 bytes y una cabecera TCP básica de 20 bytes, sin considerar opciones IPv4 ni encabezados de extensión IPv6. La MTU y el MSS efectivos pueden variar debido a encapsulaciones, túneles y opciones de cabecera.

El ajuste de MSS no sustituye la correcta configuración de MTU ni los mecanismos PMTUD (*Path MTU Discovery*) y PLPMTUD (*Packetization Layer Path MTU Discovery*).

Un MSS adecuado ayuda a evitar que los paquetes TCP excedan la MTU efectiva del camino. De esta manera, reduce la probabilidad de fragmentación IPv4 o descarte de paquetes y puede evitar retransmisiones asociadas a problemas de MTU.

Sin embargo, no garantiza por sí solo un mayor rendimiento: también influyen la congestión, la latencia, la capacidad del enlace y los mecanismos de control de congestión de TCP.

En la práctica, una configuración incorrecta de MTU o MSS puede provocar conexiones que se establecen correctamente, pero que no transfieren determinados datos. Esto puede ocurrir, por ejemplo, en VPN o túneles GRE cuya encapsulación reduce la MTU disponible.

Una medida habitual para mitigar estos problemas es el ajuste de MSS (*MSS clamping*), aunque debe utilizarse como complemento de una configuración correcta de MTU y de los mecanismos de descubrimiento de la MTU del camino.

> **Relación con la MTU.** Los valores habituales de MSS suponen cabeceras IP y TCP sin opciones. Las opciones TCP y las encapsulaciones (túneles, VPN, PPPoE) reducen el MSS efectivo. Véase el Tema 3.

### <a id="http-https-ftp-y-smtp"></a>7.3 HTTP, HTTPS, FTP Y SMTP

En la capa de aplicación, distintos protocolos proporcionan servicios específicos y utilizan los mecanismos de transporte que mejor se ajustan a sus requisitos.

Muchos servicios tradicionales operan sobre TCP, mientras que otros utilizan UDP. HTTP/3, por ejemplo, utiliza QUIC sobre UDP. Los protocolos de aplicación permiten intercambiar información entre sistemas mediante reglas comunes que definen los mensajes, las operaciones y las respuestas.

La relación entre los protocolos de aplicación y TLS se representa en la Figura 7.4; el funcionamiento de TLS se desarrolla en el Tema 8 (Figura 8.6).

#### <a id="http"></a>HTTP

HTTP (*Hypertext Transfer Protocol*) es un protocolo cliente-servidor utilizado para transferir recursos en la *World Wide Web*.

Funciona mediante un modelo de solicitud-respuesta: el cliente envía una solicitud y el servidor devuelve una respuesta con un código de estado y, cuando corresponde, el recurso solicitado.

Sus principales versiones presentan las siguientes características:

- **HTTP/1.1:** incorpora conexiones persistentes (*keep-alive*), transferencia fragmentada (*chunked transfer encoding*) y mecanismos de caché. También admite *pipelining*, aunque su uso práctico ha sido limitado.
- **HTTP/2:** introduce la multiplexación de múltiples solicitudes y respuestas dentro de una misma conexión TCP, compresión de encabezados mediante HPACK y *server push*, mecanismo que actualmente se encuentra en desuso en los principales entornos de implementación.
- **HTTP/3:** utiliza QUIC sobre UDP, de acuerdo con RFC 9114 y RFC 9000. QUIC integra seguridad basada en TLS 1.3 y permite transportar múltiples flujos independientes. Esto evita que la pérdida de un paquete de un flujo bloquee necesariamente la entrega de datos de los demás flujos en la capa de transporte.

![Figura 7.4](../assets/figuras/figura-7-04.svg)

#### <a id="https"></a>HTTPS

HTTPS (*Hypertext Transfer Protocol Secure*) es HTTP transportado sobre TLS (*Transport Layer Security*).

TLS proporciona mecanismos de:

- **Confidencialidad:** cifra los datos para evitar que terceros no autorizados puedan interpretarlos.
- **Integridad:** permite detectar modificaciones no autorizadas de la información transmitida.
- **Autenticación:** permite verificar la identidad del servidor mediante certificados digitales correctamente validados.

HTTPS utiliza habitualmente TCP 443 en HTTP/1.1 y HTTP/2. HTTP/3 utiliza normalmente UDP 443 porque funciona sobre QUIC.

La protección depende de una configuración adecuada de TLS, de la validación de certificados y de la seguridad de los extremos de la comunicación.

#### <a id="ftp"></a>FTP

FTP (*File Transfer Protocol*) es un protocolo de transferencia de archivos que opera sobre TCP y utiliza dos canales separados:

- **Canal de control:** utiliza normalmente el puerto TCP 21.
- **Canal de datos:** utiliza el puerto TCP 20 como puerto de origen del servidor en el modo activo; en modo pasivo, utiliza puertos negociados por el servidor.

Una de sus principales debilidades es que FTP tradicional no cifra de forma nativa las credenciales ni los datos. Por ello, su uso en redes no confiables puede exponer información sensible.

Entre sus alternativas se encuentran:

- **FTPS:** es FTP protegido mediante TLS.
- **SFTP:** es el protocolo de transferencia de archivos que funciona sobre SSH. No es una variante de FTP ni utiliza su mismo mecanismo de canales.

![Tabla 7.3. Protocolos de aplicación y puertos habituales.](../assets/figuras/tabla-7-03.svg)

> **Precaución.** El número de puerto no demuestra por sí solo qué servicio está activo, y un servicio puede utilizar un puerto distinto del convencional.

#### <a id="smtp"></a>SMTP

SMTP (*Simple Mail Transfer Protocol*) es el protocolo utilizado para el envío de correos electrónicos entre servidores de correo (MTA) y desde los clientes de correo (MUA) hacia los servidores de envío.

Opera sobre TCP y utiliza principalmente los siguientes puertos:

- **TCP 25:** comunicación entre servidores de correo (MTA-MTA).
- **TCP 587:** envío autenticado de mensajes desde clientes hacia servidores de correo, normalmente con STARTTLS cuando se requiere cifrado.
- **TCP 465:** envío de mensajes mediante TLS implícito.

SMTP utiliza un modelo de almacenamiento y reenvío (*store and forward*). Los mensajes siguen el formato definido por RFC 5322 y pueden incorporar archivos adjuntos y otros contenidos mediante MIME.

Para recuperar el correo, los clientes utilizan POP3 (TCP 110, o TCP 995 con TLS), que descarga los mensajes del servidor, o IMAP (TCP 143, o TCP 993 con TLS), que los conserva en el servidor y sincroniza varios dispositivos. Para el envío autenticado se emplean TCP 587 (con STARTTLS) y TCP 465 (con TLS implícito).

La Tabla 7.3 resume los puertos y las consideraciones de seguridad de los protocolos estudiados.

### <a id="dns"></a>7.4 DNS

La interacción de los usuarios con las redes suele apoyarse en nombres de dominio fáciles de recordar, mientras que los protocolos de red utilizan direcciones IP y otros identificadores estructurados.

El DNS (*Domain Name System*) es un sistema de nombres distribuido y jerárquico que permite consultar distintos tipos de registros asociados a nombres de dominio.

Una de sus funciones más conocidas consiste en resolver nombres de *host* a direcciones IP, aunque también permite localizar servidores de correo, consultar servidores autoritativos y realizar otras operaciones relacionadas con la administración de nombres.

#### <a id="funcionamiento-de-una-resolución-dns-típica"></a>Funcionamiento de una resolución DNS típica

Cuando un usuario solicita un nombre de dominio, el sistema realiza una consulta a través del resolvedor DNS configurado.

El procedimiento general es el siguiente:

- El cliente utiliza el *stub resolver* del sistema operativo para enviar la consulta a un resolvedor recursivo. Si este dispone de una respuesta válida en caché, puede devolverla directamente.
- Si no existe una respuesta válida en caché, el resolvedor recursivo puede iniciar una resolución iterativa.
- El resolvedor consulta a un servidor raíz, que proporciona una referencia a los servidores del dominio de nivel superior (TLD) correspondiente.
- El resolvedor consulta a un servidor TLD, que devuelve una referencia a los servidores DNS autoritativos del dominio solicitado.
- El resolvedor consulta al servidor autoritativo, que proporciona el registro solicitado o la información necesaria para continuar la resolución.
- El resolvedor puede almacenar la respuesta en caché durante el tiempo indicado por el TTL (*Time To Live*) y devuelve el resultado al cliente.

![Figura 7.5](../assets/figuras/figura-7-05.svg)

Por tanto, el servidor raíz y el servidor TLD normalmente no proporcionan la dirección IP final del nombre consultado: ayudan al resolvedor a localizar los servidores responsables de la información solicitada.

La Figura 7.5 representa el recorrido de la consulta desde el cliente hasta el servidor autoritativo y de regreso, e indica la intervención de la caché del resolvedor.

###### <a id="consulta-dns-mediante-la-herramienta-dig"></a>Consulta DNS mediante la herramienta dig

El comando *dig* (*Domain Information Groper*) permite realizar consultas DNS desde la línea de comandos y examinar los registros recibidos.

Para consultar un registro A:

```bash
Networking@SecOpsMX:~$ dig google.com
```

Ejemplo ilustrativo de salida:

```text
; <<>> DiG 9.16.1-Ubuntu <<>> google.com
;; ->>HEADER<<- opcode: QUERY, status: NOERROR, id: 12345
;; flags: qr rd ra; QUERY: 1, ANSWER: 1, AUTHORITY: 0, ADDITIONAL: 0

;; QUESTION SECTION:
;google.com. IN A

;; ANSWER SECTION:
google.com. 300 IN A 142.250.185.46

;; Query time: 23 msec
;; SERVER: 8.8.8.8#53(8.8.8.8)
;; MSG SIZE rcvd: 55
```

La salida permite identificar los siguientes elementos:

- **QUESTION SECTION:** muestra el nombre y el tipo de registro consultado.
- **ANSWER SECTION:** contiene la respuesta, que en el ejemplo corresponde a una dirección IPv4.
- **Status:** indica el resultado de la consulta. *NOERROR* significa que la consulta se procesó sin un error de protocolo DNS.
- **Flags:** muestra indicadores del intercambio. *qr* identifica un mensaje de respuesta; *rd* indica que se solicitó recursión y *ra* que el servidor admite recursión.
- **Query time:** muestra el tiempo que tardó la consulta.
- **SERVER:** identifica el servidor DNS que respondió.
- **MSG SIZE rcvd:** indica el tamaño del mensaje recibido.

En el ejemplo no aparece el indicador *aa*, por lo que la respuesta no se identifica como autoritativa. Esto es habitual cuando responde un resolvedor recursivo.

Los valores de direcciones, tiempos y respuestas pueden cambiar debido a la distribución de servidores, la ubicación del cliente y las políticas DNS. La salida debe interpretarse como un ejemplo de consulta, no como un resultado permanente.

#### <a id="principales-tipos-de-registros-dns"></a>Principales tipos de registros DNS

Cada tipo de registro DNS responde a una necesidad diferente, como asociar nombres con direcciones, identificar servidores de correo o realizar consultas inversas. En los registros MX, un valor de preferencia numérico menor representa una prioridad mayor.

El registro CNAME apunta a otro nombre de dominio, no directamente a una dirección IP.

###### <a id="consulta-de-registros-mx"></a>Consulta de registros MX

Para consultar los registros MX de un dominio mediante *dig*, se utiliza la opción *-t* para especificar el tipo de registro:

```bash
Networking@SecOpsMX:~$ dig -t MX gmail.com
```

Ejemplo ilustrativo de salida:

```text
; <<>> DiG 9.16.1-Ubuntu <<>> -t MX gmail.com
;; ->>HEADER<<- opcode: QUERY, status: NOERROR, id: 54321
;; flags: qr rd ra; QUERY: 1, ANSWER: 5, AUTHORITY: 0, ADDITIONAL: 0

;; QUESTION SECTION:
;gmail.com. IN MX
```

Véase la Tabla 7.4.

```text
;; ANSWER SECTION:
gmail.com. 3600 IN MX 30 alt3.gmail-smtp-in.l.google.com.
gmail.com. 3600 IN MX 20 alt2.gmail-smtp-in.l.google.com.
gmail.com. 3600 IN MX 10 alt1.gmail-smtp-in.l.google.com.
gmail.com. 3600 IN MX 40 alt4.gmail-smtp-in.l.google.com.
gmail.com. 3600 IN MX 5 gmail-smtp-in.l.google.com.
```

![Tabla 7.4. Tipos de registros DNS principales.](../assets/figuras/tabla-7-04.svg)

La salida muestra los servidores de correo asociados al dominio y sus prioridades. Los valores de prioridad y los nombres de los servidores son ilustrativos y pueden variar según la configuración DNS vigente.

Otros registros relevantes son NS (servidores de nombres autoritativos de una zona), SOA (parámetros administrativos de la zona), TXT (texto libre, usado por SPF, DKIM y verificaciones de dominio) y SRV (ubicación de servicios). El tiempo que una respuesta puede conservarse en caché lo define el TTL del registro. Para detectar respuestas falsificadas, DNSSEC firma criptográficamente los registros y permite al resolvedor validar su autenticidad; no cifra las consultas, función que cumplen DNS sobre TLS (DoT) y DNS sobre HTTPS (DoH).

Además de UDP 53, DNS puede utilizar TCP 53. Este último se emplea, entre otros casos, en transferencias de zona y cuando una respuesta necesita transmitirse mediante TCP.

### <a id="dhcp"></a>7.5 DHCP

La asignación manual de direcciones IP en redes de gran tamaño resulta poco eficiente y aumenta la probabilidad de errores de configuración y conflictos de direccionamiento. DHCP (*Dynamic Host Configuration Protocol*) automatiza la configuración de los dispositivos, permitiéndoles obtener parámetros de red cuando se conectan.

![Figura 7.6](../assets/figuras/figura-7-06.svg)

En IPv4, DHCP puede asignar automáticamente:

- Dirección IP.
- Máscara de subred.
- Puerta de enlace predeterminada.
- Servidores DNS.
- Tiempo de concesión de la dirección.
- Otros parámetros de configuración.

DHCPv4 utiliza UDP, con el puerto 67 para el servidor y el puerto 68 para el cliente.

El proceso habitual de asignación inicial se conoce como DORA y consta de cuatro mensajes:

- Discover.
- Offer.
- Request.
- Acknowledge (ACK).

La Figura 7.6 representa el intercambio de estos mensajes.

##### <a id="métodos-de-asignación"></a>Métodos de asignación

DHCPv4 contempla diferentes métodos de asignación de direcciones:

- **Dinámica:** el servidor asigna una dirección IP de un conjunto disponible (*pool*) durante un período limitado, denominado concesión o *lease*. La dirección puede renovarse o volver a utilizarse cuando termina la concesión.
- **Automática:** el servidor asigna una dirección de manera permanente al cliente, de acuerdo con su implementación y las reglas de asignación.
- **Manual o reserva:** el administrador asocia una dirección IP específica con un identificador de cliente, habitualmente la dirección MAC en redes Ethernet. El servidor entrega esa dirección mediante DHCP.

La asignación manual o reserva permite mantener una dirección predecible sin tener que configurar manualmente todos los parámetros del dispositivo.

![Tabla 7.5. Métodos de asignación de DHCP.](../assets/figuras/tabla-7-05.svg)

###### <a id="observación-del-intercambio-dhcp-mediante-tcpdump"></a>Observación del intercambio DHCP mediante tcpdump

El intercambio de mensajes puede observarse mediante una captura de tráfico:

```bash
Networking@SecOpsMX:~$ sudo tcpdump -i eth0 port 67 or port 68 -n -v
tcpdump: listening on eth0, link-type EN10MB (Ethernet), capture size 262144 bytes

10:23:45.123456 IP 0.0.0.0.68 > 255.255.255.255.67: BOOTP/DHCP, Request
from 08:00:27:3e:4f:a1, length 300, xid 0x12345678, Flags [none]
DHCP-Message Option 53, length 1: Discover

10:23:45.123789 IP 192.168.1.1.67 > 255.255.255.255.68: BOOTP/DHCP,
Reply, length 300, xid 0x12345678, Flags [none]
Your-IP 192.168.1.100
Server-IP 192.168.1.1
DHCP-Message Option 53, length 1: Offer
Server-ID Option 54, length 4: 192.168.1.1
Lease-Time Option 51, length 4: 3600
Subnet-Mask Option 1, length 4: 255.255.255.0
Default-Gateway Option 3, length 4: 192.168.1.1
Domain-Name-Server Option 6, length 4: 8.8.8.8

10:23:45.124012 IP 0.0.0.0.68 > 255.255.255.255.67: BOOTP/DHCP, Request
from 08:00:27:3e:4f:a1, length 300, xid 0x12345678, Flags [none]
DHCP-Message Option 53, length 1: Request
Requested-IP Option 50, length 4: 192.168.1.100
Server-ID Option 54, length 4: 192.168.1.1

10:23:45.124234 IP 192.168.1.1.67 > 255.255.255.255.68: BOOTP/DHCP,
Reply, length 300, xid 0x12345678, Flags [none]
Your-IP 192.168.1.100
Server-IP 192.168.1.1
DHCP-Message Option 53, length 1: ACK
Server-ID Option 54, length 4: 192.168.1.1
Lease-Time Option 51, length 4: 3600
Subnet-Mask Option 1, length 4: 255.255.255.0
Default-Gateway Option 3, length 4: 192.168.1.1
Domain-Name-Server Option 6, length 4: 8.8.8.8
```

En la captura, *tcpdump* puede mostrar los mensajes como *Request* o *Reply* debido al formato BOOTP. El tipo específico de mensaje DHCP se identifica mediante la opción 53.

La secuencia observada es la siguiente:

- **Discover:** el cliente, identificado por la dirección *0.0.0.0*, envía un mensaje de difusión para localizar servidores DHCP.
- **Offer:** el servidor *192.168.1.1* ofrece la dirección *192.168.1.100* y proporciona otros parámetros de red.
- **Request:** el cliente solicita formalmente la dirección ofrecida.
- **ACK:** el servidor confirma la asignación y los parámetros correspondientes.

Los valores de dirección, concesión e identificadores mostrados son ilustrativos y pueden variar según la configuración del servidor.

> **DHCP y** ***relay*****.** Los mensajes DISCOVER se envían por *broadcast* y, por defecto, no atraviesan *routers*. Cuando el servidor se encuentra en otra red, un agente *relay* (por ejemplo, *ip helper-address* en equipos Cisco) reenvía las solicitudes al servidor por unicast.

DHCP no autentica ni a servidores ni a clientes. Un servidor falso (*rogue*) puede entregar puertas de enlace o DNS maliciosos, y una inundación de solicitudes puede agotar el *pool* (*DHCP starvation*). Como contramedida, los *switches* administrados ofrecen *DHCP snooping*, que solo acepta respuestas de servidor desde puertos de confianza. Además de la dirección y la máscara, el servidor entrega opciones como la puerta de enlace (opción 3), los servidores DNS (opción 6) y el nombre de dominio (opción 15).

#### <a id="dhcp-para-ipv6"></a>DHCP para IPv6

DHCPv6 proporciona mecanismos de configuración para redes IPv6 y contempla dos modalidades principales:

- **DHCPv6 stateful:** el servidor asigna direcciones IPv6 y mantiene información de las concesiones.
- **DHCPv6 stateless:** complementa SLAAC (*Stateless Address Autoconfiguration*) proporcionando información adicional, como las direcciones de servidores DNS. En esta modalidad, el *host* obtiene su dirección IPv6 mediante SLAAC y no mediante una asignación de dirección realizada por DHCPv6.

Los puertos UDP de DHCPv6 son:

- UDP 546: cliente.
- UDP 547: servidor.

En IPv6, la puerta de enlace predeterminada se obtiene mediante los mensajes RA (*Router Advertisements*) de ICMPv6, no mediante DHCPv6. El cliente DHCPv6 utiliza un identificador DUID (*DHCP Unique Identifier*), que no equivale necesariamente a una dirección MAC. La Tabla 7.5 resume los métodos de asignación.

##### <a id="funcionamiento-detallado-de-dhcpv4"></a>Funcionamiento detallado de DHCPv4

El procedimiento DORA se desarrolla de la siguiente manera:

- **Discover:** el cliente envía un mensaje *DHCPDISCOVER*, normalmente mediante *broadcast*, para localizar servidores DHCP disponibles.
- **Offer:** el servidor responde con un mensaje *DHCPOFFER* que contiene una dirección IP propuesta, la máscara, el tiempo de concesión y otros parámetros.
- **Request:** el cliente selecciona una oferta y envía un mensaje *DHCPREQUEST* para solicitar formalmente la dirección propuesta.
- **ACK:** el servidor confirma la asignación mediante un mensaje *DHCPACK*.

Después de recibir la confirmación, el cliente configura la dirección IP y los demás parámetros entregados por el servidor.

##### <a id="renovación-de-la-concesión"></a>Renovación de la concesión

La dirección asignada mediante DHCP tiene un período de validez. El cliente debe renovar la concesión antes de que expire.

Los tiempos de renovación habituales son:

- **T1:** por defecto, al alcanzar el 50 % del tiempo de concesión. El cliente intenta renovar la dirección, normalmente mediante un mensaje unicast dirigido al servidor que concedió la dirección.
- **T2:** por defecto, al alcanzar el 87.5 % del tiempo de concesión. Si no ha recibido respuesta, el cliente entra en la fase de *rebinding* y puede enviar solicitudes mediante *broadcast* para localizar cualquier servidor DHCP disponible.
- **Expiración:** si no se renueva la concesión antes de su vencimiento, el cliente debe dejar de utilizar la dirección y reiniciar el proceso de configuración.

Los valores T1 y T2 son los valores predeterminados habituales, pero pueden modificarse mediante la configuración del servidor.

### <a id="nat-y-pat"></a>7.6 NAT Y PAT

La escasez de direcciones IPv4 públicas disponibles ha impulsado el uso de mecanismos de traducción que permiten que múltiples dispositivos de una red privada compartan una o varias direcciones públicas. NAT (*Network Address Translation*) permite modificar determinadas direcciones IP de los paquetes cuando atraviesan un dispositivo de traducción, como un *router* situado en el límite de una red.

PAT (*Port Address Translation*) es una modalidad de NAT que permite que múltiples direcciones privadas compartan una misma dirección IPv4 pública mediante la utilización de diferentes identificadores de conexión, normalmente números de puerto TCP o UDP.

En equipos Cisco, esta modalidad también suele denominarse NAT sobrecargado (*NAT overload*). Los principales tipos de traducción se resumen en la Tabla 7.6.

#### <a id="nat-estático-11"></a>NAT estático (1:1)

El NAT estático establece una traducción fija entre una dirección IP privada y una dirección IP pública. Esta modalidad puede utilizarse para publicar servicios internos que necesitan mantener una asociación de direccionamiento estable.

La traducción estática no significa que el servicio quede automáticamente accesible desde Internet. La disponibilidad también depende de las rutas, las reglas de filtrado y los controles de seguridad.

#### <a id="nat-dinámico-nm"></a>NAT dinámico (n:m)

El NAT dinámico asigna direcciones privadas a direcciones públicas disponibles en un conjunto definido por el administrador. La traducción se mantiene mientras existe la asociación correspondiente. Cuando se libera una dirección pública, puede volver a utilizarse para otra conexión.

A diferencia de PAT, el NAT dinámico tradicional no necesita distinguir múltiples conexiones mediante diferentes puertos de una misma dirección pública.

#### <a id="pat-nat-sobrecargado"></a>PAT (NAT sobrecargado)

PAT permite que múltiples dispositivos con direcciones privadas compartan una misma dirección IPv4 pública. Para distinguir las conexiones simultáneas, el dispositivo de traducción modifica normalmente el puerto de origen TCP o UDP y mantiene una tabla con las asociaciones correspondientes.

Este mecanismo permite aprovechar una cantidad reducida de direcciones IPv4 públicas para proporcionar conectividad a numerosos dispositivos internos.

En la práctica, la traducción se describe según el campo que modifica. SNAT (*source NAT*) traduce la dirección de origen de los paquetes salientes, como hacen PAT y *masquerade*; DNAT (*destination NAT*) traduce la dirección o el puerto de destino de los paquetes entrantes y se usa para el reenvío de puertos (*port forwarding*) hacia servidores internos. Los operadores aplican además CGNAT (*Carrier-Grade NAT*), que comparte una misma dirección pública entre muchos clientes usando el bloque 100.64.0.0/10 (RFC 6598), lo que dificulta alojar servicios y complica algunas aplicaciones entre pares.

![Tabla 7.6. Tipos de NAT.](../assets/figuras/tabla-7-06.svg)

##### <a id="funcionamiento-de-pat"></a>Funcionamiento de PAT

El funcionamiento básico puede describirse mediante los siguientes pasos:

- Un *host* interno, por ejemplo *192.168.1.100:12345*, envía un paquete hacia un destino externo.
- El *router* NAT sustituye la dirección IP privada de origen por su dirección IPv4 pública.
- También puede modificar el puerto de origen, por ejemplo, de *12345* a *54321*.
- El dispositivo registra la asociación en su tabla de traducción.
- Cuando recibe la respuesta, consulta la tabla NAT, recupera la dirección y el puerto internos originales y reenvía el paquete al dispositivo correspondiente.

La Figura 7.7 representa el proceso de traducción en ambos sentidos: en la salida se sustituyen la dirección y, cuando corresponde, el puerto de origen; en el retorno, la tabla NAT permite recuperar la asociación con el dispositivo interno.

##### <a id="ventajas-y-limitaciones-de-natpat"></a>Ventajas y limitaciones de NAT/PAT

Entre sus principales ventajas se encuentran:

- Conserva direcciones IPv4 públicas.
- Permite que varios dispositivos compartan una dirección pública mediante PAT.
- Facilita la conexión de redes privadas a Internet.
- Permite mantener determinadas asociaciones de direccionamiento mediante traducciones estáticas o dinámicas.

![Figura 7.7](../assets/figuras/figura-7-07.svg)

Sin embargo, también presenta limitaciones:

- Modifica el modelo de comunicación extremo a extremo de Internet.
- Puede complicar las comunicaciones entrantes hacia dispositivos internos.
- Algunos protocolos que incluyen direcciones IP o puertos dentro de sus propios mensajes pueden requerir mecanismos adicionales, como un ALG (*Application Layer Gateway*).
- Puede añadir complejidad al diagnóstico de conexiones.
- Puede requerir configuraciones especiales en VPN y aplicaciones de tiempo real.

NAT puede ocultar parte de la estructura de direccionamiento interno, pero **no constituye por sí mismo un mecanismo de seguridad** ni sustituye a un *firewall*. La protección de la red requiere reglas explícitas de filtrado, control de conexiones y administración segura.

### <a id="igmp"></a>7.7 IGMP

En las redes donde la información debe llegar a varios receptores simultáneamente, enviar una copia independiente mediante *unicast* puede resultar ineficiente.

Por otra parte, utilizar *broadcast* para distribuir el contenido a todos los dispositivos de una red provocaría tráfico innecesario en aquellos equipos que no necesitan recibirlo.

Una alternativa es la multidifusión (*multicast*), que permite enviar tráfico a un grupo específico de receptores.

IGMP (*Internet Group Management Protocol*) es el protocolo utilizado en IPv4 para gestionar la pertenencia de los dispositivos a grupos *multicast* en una red local.

Los *hosts* informan a los *routers* locales qué grupos desean recibir. Los routers utilizan esta información, junto con los protocolos de enrutamiento *multicast*, para distribuir el tráfico hacia las redes en las que existen receptores interesados.

El proceso básico se representa en la Figura 7.8.

![Figura 7.8](../assets/figuras/figura-7-08.svg)

#### <a id="direcciones-multicast"></a>Direcciones multicast

En IPv4, el tráfico *multicast* utiliza direcciones del bloque *224.0.0.0/4*, que comprende desde *224.0.0.0* hasta *239.255.255.255*.

Dentro de este bloque existen direcciones reservadas para protocolos y funciones de control. Algunas de las más importantes son:

- **224.0.0.1:** identifica a todos los *hosts* del segmento local.
- **224.0.0.2:** identifica a todos los *routers* del segmento local.
- **224.0.0.5:** utilizada por OSPF para identificar a todos los routers OSPF.
- **224.0.0.6:** utilizada por OSPF para identificar a los routers designados y de respaldo designado.
- **224.0.0.9:** utilizada por RIPv2.
- **224.0.0.251:** utilizada por DNS *multicast* (mDNS).
- **239.0.0.0/8:** rango de ámbito administrativo destinado a aplicaciones internas de una organización, bajo las reglas de direccionamiento de alcance administrativo.

Las direcciones del bloque *224.0.0.0/24* se utilizan para tráfico de control de alcance de enlace local y no deben reenviarse mediante enrutamiento multicast convencional a otras redes.

###### <a id="correspondencia-entre-direcciones-ipv4-multicast-y-mac-ethernet"></a>Correspondencia entre direcciones IPv4 multicast y MAC Ethernet

Cada dirección IPv4 *multicast* se corresponde con una dirección MAC *multicast* Ethernet dentro del rango:

```text
01:00:5e:00:00:00 a 01:00:5e:7f:ff:ff
```

La correspondencia no es uno a uno.

Para formar la dirección MAC, se utilizan los 23 bits menos significativos de la dirección IPv4 *multicast*. Como la dirección IPv4 dispone de 28 bits de identificador de grupo después de los primeros cuatro bits del bloque multicast, cinco bits no participan en la correspondencia.

Por ello, varias direcciones IPv4 *multicast* pueden corresponder a una misma dirección MAC Ethernet.

Esta limitación implica que los *switches* no pueden identificar de manera completamente precisa a los grupos IPv4 únicamente mediante la dirección MAC. Para mejorar el tratamiento del tráfico se utilizan mecanismos como IGMP *snooping*, que examinan la pertenencia de los dispositivos a los grupos.

#### <a id="funcionamiento-básico-de-igmp"></a>Funcionamiento básico de IGMP

El proceso general de administración de grupos *multicast* comprende las siguientes operaciones:

- Un *host* envía un mensaje IGMP *report* para indicar su interés en recibir tráfico de un grupo.
- El *router* local mantiene información sobre la pertenencia de los dispositivos a los grupos *multicast* a partir de los mensajes IGMP.
- Periódicamente, el *router* envía mensajes IGMP *query* para comprobar qué grupos continúan teniendo receptores interesados.
- Los *hosts* responden mediante mensajes *report* cuando mantienen su interés en los grupos.
- Cuando debe incorporarse una red al árbol de distribución *multicast*, los routers utilizan protocolos de enrutamiento como PIM (*Protocol Independent Multicast*) para establecer las rutas correspondientes.

IGMP y PIM cumplen funciones complementarias, pero no son el mismo protocolo:

- IGMP administra la pertenencia de los *hosts* a los grupos multicast en la red local.
- PIM permite que los routers construyan y mantengan las rutas de distribución del tráfico multicast entre redes.

#### <a id="versiones-de-igmp"></a>Versiones de IGMP

Existen tres versiones principales:

- **IGMPv1 (RFC 1112):** primera versión del protocolo. Utiliza mensajes *query* y *report*, pero no dispone de un mecanismo explícito para abandonar un grupo. La pertenencia expira mediante temporizadores.
- **IGMPv2 (RFC 2236):** incorpora el mensaje *Leave Group*, que permite informar al router de que un *host* desea abandonar un grupo. Esto facilita comprobar si todavía existen otros receptores interesados.
- **IGMPv3 (RFC 3376, sustituido por el RFC 9776):** incorpora filtros por origen y permite especificar de qué fuentes desea recibir tráfico un dispositivo. Este mecanismo facilita la implementación de *source-specific multicast* (SSM).

Para IPv6 se utiliza MLD (*Multicast Listener Discovery*), que cumple una función equivalente a IGMP para la administración de la pertenencia a grupos multicast.

Entre sus especificaciones se encuentran:

- MLDv1: RFC 2710.
- MLDv2: RFC 3810.

### <a id="igmp-snooping"></a>7.8 IGMP SNOOPING

En una red Ethernet, un *switch* de capa 2 convencional reenvía las tramas *multicast* de acuerdo con su dirección MAC de destino. Si no dispone de mecanismos de control como IGMP *snooping*, puede inundar las tramas *multicast* por los puertos de la VLAN, de manera similar a determinadas tramas de difusión.

Este comportamiento puede desperdiciar ancho de banda en puertos donde no existen dispositivos interesados en recibir el tráfico. La solución es la inspección IGMP (*IGMP snooping*), una funcionalidad de los *switches* de capa 2 que examina los mensajes IGMP intercambiados entre *hosts* y routers.

A partir de esa información, el *switch* aprende en qué puertos existen receptores interesados en cada grupo *multicast* y limita el reenvío del tráfico a los puertos correspondientes.

De esta manera, evita que todos los dispositivos de una VLAN reciban indiscriminadamente flujos multicast que no necesitan.

![Figura 7.9](../assets/figuras/figura-7-09.svg)

> **Delimitación.** IGMP gestiona la membresía de grupos *multicast* IPv4 en el segmento. IGMP *snooping* observa esos mensajes en los *switches* para restringir la distribución de tramas *multicast* en capa 2, pero no reemplaza el enrutamiento *multicast* entre redes.

#### <a id="funcionamiento-de-igmp-snooping"></a>Funcionamiento de IGMP snooping

El funcionamiento básico comprende las siguientes operaciones:

- **Escucha de mensajes IGMP:** el *switch* examina los mensajes IGMP que atraviesan sus puertos, como *queries*, *reports* y *leaves*.
- **Registro de receptores:** cuando un *host* envía un IGMP *report* para unirse a un grupo, por ejemplo *239.1.1.1*, el *switch* registra que el puerto de entrada tiene un receptor interesado en ese grupo.
- **Identificación de puertos de routers multicast:** el *switch* identifica los puertos conectados a routers multicast. Estos se conocen como puertos *mrouter* (*multicast router ports*). La identificación puede realizarse mediante la recepción de mensajes IGMP *query*, tráfico PIM u otros mecanismos de detección, según la implementación.
- **Distribución de consultas:** cuando el router envía un mensaje IGMP *query*, el *switch* lo distribuye hacia los puertos pertinentes de la VLAN para que los dispositivos puedan responder.
- **Reenvío selectivo:** cuando llega una trama multicast, el *switch* consulta su tabla de *snooping* y la reenvía por los puertos registrados para ese grupo, además de los puertos de router multicast que correspondan.
- **Actualización de membresías:** cuando recibe un mensaje *Leave Group*, el *switch* no debe eliminar automáticamente una entrada únicamente por la recepción de ese mensaje. Según la versión de IGMP y la implementación, puede utilizar consultas específicas y temporizadores para verificar si todavía existen receptores interesados.

Cuando vence el estado de pertenencia sin recibirse informes que lo renueven, la entrada correspondiente puede eliminarse de la tabla de *snooping*.

La Figura 7.9 contrasta los dos escenarios: sin *snooping*, el *switch* puede entregar el tráfico *multicast* a todos los puertos de la VLAN; con *snooping*, lo distribuye hacia los puertos que registraron interés en el grupo.

IGMP *snooping* permite reducir el consumo de ancho de banda al evitar que el tráfico *multicast* se propague por puertos sin receptores interesados.

También puede disminuir la congestión en redes con numerosos grupos y flujos multicast, y limitar la exposición de dispositivos a tráfico que no necesitan recibir.

Sin embargo, IGMP *snooping* no es un mecanismo de autenticación ni de control de acceso. Su función principal es optimizar la distribución del tráfico multicast dentro de la red de capa 2.
