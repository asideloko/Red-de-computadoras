# <a id="tema-9"></a>TEMA 9

## <a id="vpn-y-tunelización"></a>VPN Y TUNELIZACIÓN

Una VPN (*Virtual Private Network* o red privada virtual) permite establecer una conexión protegida entre dispositivos o redes que se comunican a través de una infraestructura pública o no confiable, normalmente Internet.

Para conseguirlo, combina mecanismos de tunelización, encapsulación y protección criptográfica. De esta manera, una organización puede extender su red privada sobre infraestructuras que no controla, protegiendo las comunicaciones frente a la observación y la modificación no autorizadas.

Para extender una red a través de otra, una VPN puede combinar los mecanismos de encapsulación estudiados en el Tema 1, el enrutamiento del Tema 6 y los controles criptográficos del Tema 8.

![Figura 9.1](../assets/figuras/figura-9-01.svg)

Las VPN se utilizan principalmente en tres escenarios:

- **Conexión entre sedes:** permite interconectar oficinas, sucursales y centros de datos mediante túneles protegidos.
- **Acceso remoto:** permite que usuarios individuales se conecten de forma segura a los recursos corporativos desde ubicaciones externas.
- **Protección de comunicaciones:** protege el tráfico cuando se utilizan redes públicas o infraestructuras que no ofrecen garantías suficientes de seguridad.

Este tema presenta las principales tecnologías que permiten construir estas conexiones. El recorrido comienza con GRE en el contexto de una VPN y con IPsec; continúa con SSL VPN, OpenVPN y WireGuard; después aborda los escenarios de sitio a sitio y acceso remoto, y finaliza con una comparación entre IPsec y SSL VPN para facilitar la selección de una solución de acuerdo con sus características y necesidades de uso. La Figura 9.1 presenta el mapa general del tema.

### <a id="gre-en-contexto-vpn"></a>9.1 GRE EN CONTEXTO VPN

En la sección 6.8 se presentó GRE (*Generic Routing Encapsulation*) como un mecanismo de encapsulación que permite transportar distintos protocolos de capa de red sobre una infraestructura IP.

En el contexto de una VPN, GRE puede utilizarse como un túnel lógico sobre el cual se aplica IPsec para incorporar protección criptográfica.

Esta combinación, conocida como **GRE sobre IPsec**, es habitual en entornos empresariales que necesitan conectividad segura entre sedes y soporte para protocolos de enrutamiento dinámico.

Un túnel GRE punto a punto funciona como una interfaz virtual que permite encapsular paquetes de un protocolo de capa de red dentro de paquetes GRE transportados mediante IP. Puede transportar tráfico IP unicast y, con el soporte de enrutamiento y configuración correspondiente, también paquetes IP multicast. Determinados escenarios de difusión pueden transportarse igualmente, pero el comportamiento depende del tipo de tráfico y de la implementación.

Debe distinguirse esta función de un puente de capa 2: un túnel GRE sobre IP no convierte automáticamente la conexión en un enlace Ethernet ni transporta por sí mismo cualquier trama de difusión de capa 2.

Sobre el túnel GRE se aplica IPsec para proteger la información transportada mediante mecanismos de confidencialidad, integridad y autenticación.

La ventaja de esta combinación es que GRE proporciona una interfaz lógica de túnel sobre la que pueden funcionar protocolos de enrutamiento dinámico, mientras IPsec protege los paquetes que atraviesan la infraestructura pública.

En implementaciones convencionales de IPsec basadas en asociaciones de seguridad unicast y políticas de tráfico, el transporte transparente de multicast y de determinados protocolos de enrutamiento puede requerir mecanismos adicionales. GRE permite encapsular esos paquetes dentro de un paquete IP exterior dirigido al extremo remoto del túnel.

Por ello, protocolos como OSPF o EIGRP pueden funcionar sobre una interfaz GRE cuando la configuración de la red y de los extremos lo permite.

#### <a id="encapsulación-gre-sobre-ipsec"></a>Encapsulación GRE sobre IPsec

El proceso de encapsulación se realiza en dos pasos:

- **Encapsulación GRE:** el paquete original se introduce dentro de un encabezado GRE y se genera un paquete IP exterior dirigido al extremo remoto del túnel.
- **Protección IPsec:** IPsec aplica ESP al paquete GRE para protegerlo durante su tránsito por la infraestructura pública.

![Figura 9.2](../assets/figuras/figura-9-02.svg)

En el caso habitual de GRE protegido mediante IPsec en modo transporte, la estructura lógica, de afuera hacia adentro, es la siguiente:

- Encabezado IP exterior, con las direcciones de los extremos GRE.
- Encabezado ESP.
- Contenido protegido por ESP:
- Encabezado GRE.
- Paquete original.
- Información de cierre y autenticación de ESP.

El encabezado IP exterior permanece visible, mientras que el encabezado GRE y el paquete original quedan protegidos por ESP.

Cuando el paquete llega al extremo remoto ocurre el proceso inverso:

- IPsec verifica la integridad y autenticidad del paquete protegido y, si todo es correcto, descifra su contenido.
- GRE elimina la encapsulación y entrega el paquete original a la red correspondiente.

La Figura 9.2 representa el orden de los encabezados y la sobrecarga que introduce la combinación GRE sobre IPsec.

#### <a id="sobrecarga-y-mtu"></a>Sobrecarga y MTU

La combinación de GRE e IPsec introduce encabezados adicionales que incrementan el tamaño de los paquetes transmitidos.

El encabezado GRE básico añade cuatro bytes. A ello se suman el encabezado IP exterior y los campos propios de ESP, entre ellos:

- Encabezado ESP.
- Vector de inicialización o nonce explícito, según el algoritmo.
- Relleno y campos de cierre cuando corresponda.
- Etiqueta de autenticación o datos de integridad.

Si se utiliza NAT Traversal (NAT-T), también se añade un encabezado UDP de ocho bytes para encapsular ESP.

Por tanto, la sobrecarga total depende de factores como:

- Uso de IPv4 o IPv6 en el transporte exterior.
- Modo de IPsec.
- Algoritmo criptográfico negociado.
- Tamaño de la información de autenticación.
- Uso de NAT-T.
- Características de la implementación.

En una infraestructura Ethernet con MTU de 1500 bytes puede ser necesario reducir la MTU de la interfaz GRE para evitar fragmentación y problemas de transmisión.

Valores como 1400, 1430 o 1436 bytes pueden servir como puntos de partida en determinados escenarios, pero no son valores universales. La MTU debe calcularse o comprobarse teniendo en cuenta la sobrecarga real del túnel y la MTU del trayecto.

##### <a id="ejemplo-básico-en-linux-túnel-gre-protegido-con-ipsec"></a>Ejemplo básico en Linux: túnel GRE protegido con IPsec

La creación de la interfaz GRE es similar a la presentada en la sección 6.8. A continuación se muestra la configuración del extremo local y, posteriormente, su protección con IPsec.

Los siguientes comandos utilizan direcciones reservadas para documentación y ejemplos. Deben sustituirse por las direcciones reales de los extremos en un laboratorio o despliegue.

###### <a id="crear-el-túnel"></a>Crear el túnel

```bash
Networking@SecOpsMX:~$ sudo ip tunnel add gre1 mode gre local 203.0.113.1 remote 198.51.100.1 ttl 255
```

###### <a id="asignar-dirección-ip"></a>Asignar dirección IP

```bash
Networking@SecOpsMX:~$ sudo ip addr add 10.100.0.1/30 dev gre1
```

En el extremo remoto debe configurarse una dirección de la misma subred, por ejemplo, *10.100.0.2/30*.

###### <a id="activar-la-interfaz"></a>Activar la interfaz

```bash
Networking@SecOpsMX:~$ sudo ip link set gre1 up
```

###### <a id="ajustar-la-mtu-del-túnel"></a>Ajustar la MTU del túnel

```bash
Networking@SecOpsMX:~$ sudo ip link set gre1 mtu 1436
```

El valor *1436* es ilustrativo. Debe comprobarse que resulte compatible con la sobrecarga real de GRE e IPsec, la utilización de NAT-T y la MTU disponible en el trayecto.

Una MTU incorrecta puede producir fragmentación, pérdida de paquetes o problemas con aplicaciones que transmiten paquetes de gran tamaño.

Nota: el número 1436 también aparece en el Tema 6 como MSS de un túnel GRE básico (1476 − 40). Aquí se usa solo como valor de MTU de ejemplo; la MTU real del túnel y el MSS correspondiente (MTU − 40 para TCP sobre IPv4) deben calcularse con la sobrecarga de GRE e IPsec.

###### <a id="verificar-el-túnel"></a>Verificar el túnel

```bash
Networking@SecOpsMX:~$ ip tunnel show gre1
gre1: gre/ip remote 198.51.100.1 local 203.0.113.1 ttl 255
```

###### <a id="comprobar-conectividad"></a>Comprobar conectividad

```bash
Networking@SecOpsMX:~$ ping -c 4 10.100.0.2
PING 10.100.0.2 (10.100.0.2) 56(84) bytes of data.
64 bytes from 10.100.0.2: icmp_seq=1 ttl=64 time=1.23 ms
64 bytes from 10.100.0.2: icmp_seq=2 ttl=64 time=1.18 ms
64 bytes from 10.100.0.2: icmp_seq=3 ttl=64 time=1.25 ms
64 bytes from 10.100.0.2: icmp_seq=4 ttl=64 time=1.20 ms

--- 10.100.0.2 ping statistics ---
4 packets transmitted, 4 received, 0% packet loss, time 3005ms
rtt min/avg/max/mdev = 1.180/1.215/1.250/0.027 ms
```

La respuesta permite comprobar la conectividad entre las direcciones internas del túnel.

El valor TTL que aparece en la salida de *ping* corresponde al paquete recibido y no permite determinar por sí solo el número exacto de saltos recorridos.

###### <a id="agregar-una-ruta-remota"></a>Agregar una ruta remota

```bash
Networking@SecOpsMX:~$ sudo ip route add 10.0.0.0/24 via 10.100.0.2 dev gre1
```

Esta ruta indica que la red remota *10.0.0.0/24* se alcanza a través del extremo remoto del túnel GRE.

En el otro extremo debe configurarse la ruta correspondiente hacia las redes locales. También deben habilitarse el reenvío de paquetes y las políticas de filtrado necesarias.

##### <a id="proteger-el-tráfico-gre-con-ipsec"></a>Proteger el tráfico GRE con IPsec

El tráfico GRE utiliza el protocolo IP número 47.

En este ejemplo, IPsec protege ese tráfico mediante ESP en modo transporte entre las mismas direcciones públicas de los extremos.

La siguiente configuración utiliza strongSwan y el formato *swanctl.conf*.

Se presenta como un ejemplo de laboratorio: la clave precompartida debe sustituirse por una clave aleatoria de alta entropía o por un mecanismo de autenticación basado en certificados para un despliegue real.

```text
# /etc/swanctl/conf.d/gre-ipsec.conf

connections {
gre-ipsec {
version = 2

local_addrs = 203.0.113.1
remote_addrs = 198.51.100.1

local {
auth = psk
id = 203.0.113.1
}

remote {
auth = psk
id = 198.51.100.1
}

children {
gre {
local_ts = 203.0.113.1/32[47]
remote_ts = 198.51.100.1/32[47]
mode = transport
esp_proposals = aes256gcm16
start_action = start
}
}
}
}

secrets {
ike-gre {
id-1 = 203.0.113.1
id-2 = 198.51.100.1
secret = "CambiarEstaClaveDeLaboratorio"
}
}
```

Los selectores *local_ts* y *remote_ts* limitan la asociación de seguridad al tráfico GRE entre las direcciones de los extremos. El número *47* identifica el protocolo GRE en la cabecera IP.

En las instalaciones que utilizan la estructura habitual de strongSwan, los archivos de *conf.d* se incluyen desde *swanctl.conf*. En instalaciones o configuraciones personalizadas debe comprobarse que el archivo se encuentre incluido para que strongSwan pueda cargarlo.

En el extremo remoto deben invertirse las direcciones locales y remotas y configurarse los selectores correspondientes.

Consideraciones de seguridad y conectividad:

- La clave mostrada es un marcador didáctico y no debe utilizarse en producción.
- Una PSK débil puede quedar expuesta a ataques de diccionario sin conexión si un atacante captura los mensajes de autenticación IKEv2.
- En entornos reales debe utilizarse una PSK de alta entropía o preferirse autenticación mediante certificados cuando la infraestructura lo permita.
- Los dos extremos deben negociar parámetros criptográficos compatibles.
- Las políticas de filtrado deben permitir el tráfico IKE y ESP necesario. IKE utiliza normalmente UDP 500 y, cuando se detecta NAT, puede utilizar UDP 4500. ESP sin encapsulación UDP utiliza el protocolo IP número 50.
- Deben comprobarse las rutas, el reenvío de paquetes y la MTU de todo el trayecto.

###### <a id="cargar-la-configuración-y-verificar-la-asociación-de-seguridad"></a>Cargar la configuración y verificar la asociación de seguridad

```bash
Networking@SecOpsMX:~$ sudo swanctl --load-all
Networking@SecOpsMX:~$ sudo swanctl --list-sas
```

El primer comando carga las conexiones y credenciales definidas en la configuración.

El segundo permite comprobar el estado de las asociaciones de seguridad negociadas.

La aparición de una asociación activa confirma que se ha establecido la negociación correspondiente, pero también deben comprobarse el tráfico GRE, las rutas y la comunicación entre las redes internas.

### <a id="ipsec-1"></a>9.2 IPSEC

IPsec (*Internet Protocol Security*) es un conjunto de protocolos y mecanismos desarrollados por la IETF para proporcionar seguridad en la capa de red.

Protege las comunicaciones mediante autenticación, integridad, cifrado y mecanismos de protección contra la repetición de paquetes, según los protocolos y parámetros que se negocien.

A diferencia de las soluciones que protegen una aplicación específica, IPsec actúa sobre los paquetes IP. Esto permite proteger el tráfico de diferentes aplicaciones sin necesidad de modificar su funcionamiento, siempre que coincida con las políticas y los selectores definidos.

IPsec se utiliza ampliamente en VPN sitio a sitio, conexiones entre centros de datos y comunicaciones empresariales. También está soportado por numerosos *routers*, *firewalls* y sistemas operativos.

Sus objetivos principales son:

- **Confidencialidad:** evita que terceros puedan interpretar el contenido protegido mediante cifrado.
- **Integridad:** permite detectar modificaciones no autorizadas de los datos.
- **Autenticación:** permite verificar la identidad o el origen de los extremos y de los paquetes protegidos.
- **Protección contra repetición:** utiliza números de secuencia y mecanismos de control para detectar paquetes repetidos.

Para conseguirlo, IPsec se apoya principalmente en AH, ESP e IKE.

#### <a id="componentes-de-ipsec-1"></a>Componentes de IPsec

##### <a id="ah-authentication-header-1"></a>AH (Authentication Header)

AH proporciona integridad y autenticación del origen para los paquetes IP. También puede proporcionar protección contra la repetición cuando se habilita.

Protege la carga útil y determinados campos de la cabecera IP, incluidos los campos que no cambian durante el tránsito o cuyo valor puede predecirse.

AH no cifra el contenido, por lo que no proporciona confidencialidad.

Actualmente se utiliza mucho menos que ESP. Una de sus limitaciones prácticas es su incompatibilidad con las modificaciones de determinados campos de la cabecera IP que pueden producirse durante la traducción de direcciones mediante NAT.

![Figura 9.3](../assets/figuras/figura-9-03.svg)

##### <a id="esp-encapsulating-security-payload-1"></a>ESP (Encapsulating Security Payload)

ESP es el componente más utilizado de IPsec para proteger el tráfico de usuario. Puede proporcionar:

- Confidencialidad mediante cifrado.
- Integridad de los datos protegidos.
- Autenticación del origen.
- Protección contra la repetición.

Las funciones disponibles dependen de los algoritmos y parámetros negociados. Entre los algoritmos utilizados se encuentran AES-GCM y ChaCha20-Poly1305, que proporcionan cifrado autenticado con datos asociados (AEAD).

Cuando se utiliza un algoritmo AEAD, la autenticación y la integridad se integran en el mecanismo de cifrado.

##### <a id="ike-internet-key-exchange-1"></a>IKE (Internet Key Exchange)

IKE es el protocolo encargado de negociar los parámetros criptográficos, autenticar los extremos y establecer las asociaciones de seguridad (SA) que protegen las comunicaciones. La versión moderna es IKEv2, definida en el RFC 7296.

IKEv2 permite establecer una asociación de seguridad para el propio protocolo de negociación (IKE SA) y crear una o varias asociaciones de seguridad de datos (Child SA), que se utilizan para proteger el tráfico IP mediante ESP.

Las asociaciones de seguridad IPsec son unidireccionales. Por ello, una comunicación bidireccional suele utilizar asociaciones independientes para cada sentido del tráfico.

La Figura 9.3 sitúa AH, ESP e IKE dentro de la arquitectura IPsec: IKE negocia los parámetros y AH o ESP protegen el tráfico. La Tabla 9.1 detalla la función de cada componente.

![Tabla 9.1. Componentes de IPsec.](../assets/figuras/tabla-9-01.svg)

#### <a id="modos-de-funcionamiento-de-ipsec"></a>Modos de funcionamiento de IPsec

IPsec puede operar en dos modos principales: transporte y túnel.

##### <a id="modo-transporte"></a>Modo transporte

Protege la carga útil del paquete IP original, mientras que la cabecera IP original permanece visible.

El encabezado ESP se inserta después de la cabecera IP y protege el contenido transportado.

Este modo se utiliza principalmente en comunicaciones *host* a *host*. También puede emplearse para proteger protocolos de tunelización como GRE, como se explicó en la sección 9.1.

##### <a id="modo-túnel"></a>Modo túnel

Encapsula el paquete IP original completo dentro de un nuevo paquete IP.

El paquete original queda protegido por ESP y se añade una nueva cabecera IP exterior, que contiene las direcciones de los extremos del túnel. De esta manera, las direcciones internas del paquete original quedan protegidas por el túnel, mientras que las direcciones exteriores permanecen visibles para que los dispositivos intermedios puedan entregar el paquete al extremo remoto.

Es el modo más habitual en las VPN sitio a sitio, donde los *gateways* protegen el tráfico intercambiado entre dos redes.

#### <a id="establecimiento-de-una-conexión-ipsec-mediante-ikev2"></a>Establecimiento de una conexión IPsec mediante IKEv2

Para proteger el tráfico, IPsec utiliza asociaciones de seguridad (*Security Associations*, SA), que contienen los parámetros necesarios para procesar los paquetes.

IKEv2 negocia los algoritmos, autentica los extremos, intercambia material criptográfico y establece las asociaciones correspondientes.

El proceso se desarrolla mediante los siguientes intercambios:

##### <a id="ike_sa_init-1"></a>IKE_SA_INIT

El iniciador y el respondedor negocian los parámetros criptográficos de la IKE SA.

Durante este intercambio:

- Se negocian las propuestas criptográficas.
- Se intercambian valores nonce.
- Se intercambian los valores necesarios para el acuerdo de claves Diffie-Hellman.
- Los extremos obtienen el material criptográfico inicial para proteger los siguientes mensajes IKE.

##### <a id="ike_auth-1"></a>IKE_AUTH

Una vez establecido el material criptográfico inicial, los extremos realizan la autenticación correspondiente. Durante este intercambio:

- Se comprueban las identidades de los extremos.
- Se validan los certificados o las credenciales utilizadas, según el método de autenticación.
- Se negocian los parámetros de la primera Child SA.
- Se establecen los selectores de tráfico que determinan qué comunicaciones serán protegidas.

La primera Child SA queda establecida como parte del intercambio IKE_AUTH.

##### <a id="create_child_sa"></a>CREATE_CHILD_SA

El intercambio *CREATE_CHILD_SA* permite establecer asociaciones de seguridad adicionales y renovar las asociaciones existentes. Puede utilizarse para:

- Crear Child SA adicionales.
- Renovar una Child SA.
- Renovar una IKE SA.
- Negociar nuevo material criptográfico.

Los selectores de tráfico permiten definir las redes, direcciones y protocolos que quedarán protegidos por las asociaciones correspondientes.

**Nota:** los modos principal (*Main Mode*) y agresivo (*Aggressive Mode*) pertenecen a IKEv1. No deben confundirse con los intercambios de IKEv2.

#### <a id="nat-traversal"></a>NAT Traversal

ESP utiliza el protocolo IP número 50 y no dispone de puertos TCP o UDP propios.

Por esta razón, el tránsito a través de ciertos dispositivos NAT puede presentar dificultades, especialmente cuando se requiere traducción de puertos.

NAT Traversal (NAT-T) resuelve este problema encapsulando los paquetes ESP dentro de datagramas UDP, normalmente mediante el puerto 4500.

IKEv2 utiliza inicialmente UDP 500 y puede pasar a UDP 4500 cuando se detecta una traducción NAT en el trayecto.

La encapsulación UDP permite que los paquetes ESP atraviesen dispositivos que realizan traducción de direcciones y puertos.

##### <a id="ventajas-de-ipsec"></a>Ventajas de IPsec

Entre las principales ventajas de IPsec se encuentran:

- Seguridad sólida a nivel de red.
- Transparencia para las aplicaciones.
- Protección de distintos protocolos que utilizan IP.
- Amplio soporte en *routers*, *firewalls* y sistemas operativos.
- Interoperabilidad mediante estándares abiertos.
- Posibilidad de utilizar aceleración criptográfica mediante *hardware* especializado.
- Adecuación para conexiones permanentes entre redes.

La elección de IPsec debe considerar la arquitectura de la red, los mecanismos de autenticación, las políticas de tráfico, la compatibilidad entre los extremos y los requisitos de rendimiento.

IPsec puede configurarse de dos formas. En las VPN basadas en políticas, los selectores de tráfico (listas de control de acceso) definen qué paquetes se protegen; es sencilla, pero no admite enrutamiento dinámico. En las VPN basadas en rutas, el túnel es una interfaz virtual (VTI, o GRE protegido con IPsec) y se cifra el tráfico que el enrutamiento dirige por esa interfaz, lo que permite ejecutar OSPF o BGP sobre el túnel. IPsec incluye además mecanismos de robustez: PFS (*Perfect Forward Secrecy*) repite el intercambio Diffie-Hellman al renovar las claves para que el compromiso de una clave no exponga el tráfico anterior, y DPD (*Dead Peer Detection*) detecta que el extremo remoto dejó de responder. En acceso remoto se usó L2TP/IPsec, hoy poco recomendado frente a IKEv2, y en redes con muchas sedes DMVPN combina túneles mGRE, NHRP e IPsec para crear túneles dinámicos entre sucursales.

### <a id="ssl-vpn"></a>9.3 SSL VPN

Las llamadas SSL VPN utilizan TLS (*Transport Layer Security*) para establecer comunicaciones seguras entre usuarios remotos y recursos corporativos a través de Internet. El nombre es histórico: las implementaciones actuales utilizan TLS, sucesor de SSL. Las versiones de SSL están obsoletas y no deben utilizarse para nuevas implementaciones.

A diferencia de IPsec, que protege paquetes IP en la capa de red, las VPN basadas en TLS pueden funcionar de distintas maneras, según la implementación:

- Como portal web que da acceso a aplicaciones.
- Como *proxy* que intermedia las comunicaciones con servicios corporativos.
- Como túnel de red que transporta tráfico de varias aplicaciones.

Su objetivo es proporcionar acceso seguro a los recursos corporativos sin necesidad de extender siempre toda la red interna hasta el usuario remoto.

Existen dos modalidades principales de funcionamiento, representadas en la Figura 9.4.

#### <a id="portal-ssl-vpn"></a>Portal SSL VPN

El usuario accede desde un navegador web a una dirección HTTPS publicada por la organización. Después de autenticarse, el sistema presenta un portal que puede ofrecer acceso a:

- Aplicaciones web.
- Escritorios remotos.
- Recursos compartidos.
- Servicios corporativos específicos.
- Otros recursos publicados mediante mecanismos de intermediación.

En esta modalidad, el navegador establece una conexión protegida mediante TLS con el portal o la pasarela VPN.

El acceso a los servicios corporativos puede realizarse mediante mecanismos de *proxy* o intermediación. Por tanto, no debe interpretarse que el navegador siempre establece un túnel IP completo hacia la red interna.

#### <a id="túnel-ssl-vpn"></a>Túnel SSL VPN

En esta modalidad se utiliza un cliente ligero o una aplicación específica que establece un túnel cifrado entre el dispositivo remoto y la infraestructura corporativa.

A diferencia del portal web, el túnel permite transportar tráfico de varias aplicaciones y protocolos por una misma conexión protegida.

Dependiendo de la plataforma, el túnel puede utilizar TLS sobre TCP o DTLS sobre UDP.

Muchas soluciones empresariales combinan las modalidades de portal y túnel para atender distintos perfiles de usuario y necesidades de acceso.

#### <a id="características-técnicas-1"></a>Características técnicas

Las VPN basadas en TLS utilizan mecanismos criptográficos para proteger la comunicación y verificar la identidad de los extremos.

Entre sus características habituales se encuentran:

- Uso frecuente de TCP 443 para conexiones TLS.
- Uso de DTLS sobre UDP en determinadas implementaciones.
- Compatibilidad con mecanismos de autenticación multifactor.
- Acceso granular a aplicaciones y servicios.
- Integración con sistemas de identidad corporativos.
- Capacidad para reducir la exposición de la red interna completa.
- Posibilidad de acceso desde navegadores o clientes específicos.

El uso del puerto TCP 443 ofrece una ventaja operativa porque suele estar permitido en muchas redes para el tráfico HTTPS.

Sin embargo, no garantiza que todas las redes permitan estas conexiones: las políticas de salida, los *proxies* y los mecanismos de inspección pueden restringirlas.

![Figura 9.4](../assets/figuras/figura-9-04.svg)

> **Nomenclatura.** «SSL VPN» es un término comercial e histórico. El protocolo actual es TLS; las versiones antiguas de SSL están obsoletas y no deben considerarse una base recomendada para nuevos despliegues.

Entre los mecanismos de autenticación habituales se encuentran:

- Usuario y contraseña.
- Certificados digitales.
- *Tokens* OTP.
- Aplicaciones de autenticación multifactor.
- Integración con Active Directory.
- LDAP.
- Servicios de identidad federada.

Por estas características, las SSL VPN son adecuadas para el teletrabajo, el acceso de terceros y proveedores externos, y los usuarios que necesitan conectarse a aplicaciones corporativas desde ubicaciones no confiables.

##### <a id="limitaciones"></a>Limitaciones

Entre sus principales limitaciones se encuentran:

- Dependencia de TLS y de los mecanismos de implementación del fabricante.
- Necesidad de instalar un cliente específico en las modalidades de túnel que así lo requieren.
- Restricciones de compatibilidad con algunos dispositivos o sistemas operativos.
- Costos de procesamiento asociados a la inspección y el cifrado.
- Posibles problemas de rendimiento cuando se encapsula TCP sobre TCP.

El problema de TCP sobre TCP aparece cuando el tráfico TCP de las aplicaciones se transporta dentro de un túnel que también utiliza TCP. Los mecanismos de retransmisión y control de congestión de ambos niveles pueden interferir entre sí y degradar el rendimiento.

Este problema no es inherente a todas las SSL VPN: depende de que el transporte del túnel utilice TCP y de la naturaleza del tráfico transportado. Las implementaciones que utilizan DTLS sobre UDP evitan esa interacción específica.

La escalabilidad también depende del *hardware*, la arquitectura, la capacidad de la pasarela VPN y el número de usuarios concurrentes.

##### <a id="ventajas"></a>Ventajas

Entre las principales ventajas se encuentran:

- Facilidad de implementación para los usuarios finales.
- Adecuación para el acceso remoto desde redes públicas.
- Posibilidad de utilizar el navegador en modalidades de portal.
- Menor complejidad inicial para determinados escenarios que una VPN IPsec.
- Acceso granular a aplicaciones específicas.
- Adaptación a entornos BYOD (*Bring Your Own Device*).
- Integración con mecanismos modernos de autenticación y control de acceso.

Las VPN basadas en TLS siguen siendo habituales para acceso remoto y pueden formar parte de arquitecturas de seguridad basadas en *Zero Trust* y ZTNA.

### <a id="openvpn"></a>9.4 OPENVPN

OpenVPN es una solución VPN de código abierto utilizada en entornos corporativos, académicos y domésticos.

Combina mecanismos criptográficos basados en TLS con un protocolo propio de transporte que permite encapsular y transmitir paquetes IP a través de Internet.

Ofrece una alternativa flexible y configurable frente a tecnologías como IPsec y WireGuard.

Aunque suele clasificarse como una VPN basada en TLS, es importante distinguir sus dos canales principales:

- **Canal de control:** utiliza TLS para autenticar los extremos y negociar los parámetros y las claves que protegerán la comunicación.
- **Canal de datos:** transporta los paquetes del túnel mediante mecanismos criptográficos establecidos durante la negociación. Puede utilizar algoritmos AEAD, como AES-GCM o ChaCha20-Poly1305.

Por tanto, el tráfico de datos no debe describirse simplemente como si fuera una sesión TLS convencional: OpenVPN establece un canal de control protegido y un canal de datos independiente.

OpenVPN permite crear redes privadas virtuales sobre Internet utilizando UDP o TCP como protocolo de transporte. Admite distintos mecanismos de autenticación, entre ellos:

- Certificados X.509.
- Claves precompartidas en modalidades compatibles.
- Usuario y contraseña.
- Mecanismos de autenticación multifactor.
- Integración con directorios y servicios de identidad corporativos, como LDAP o Active Directory.

#### <a id="modos-de-operación"></a>Modos de operación

OpenVPN puede trabajar en dos modos principales, que se distinguen por la capa de red que transportan. La Figura 9.5 representa ambos modos.

##### <a id="modo-tun"></a>Modo TUN

Opera en la capa 3 y transporta paquetes IP. Se utiliza ampliamente en conexiones VPN porque permite enrutar tráfico entre redes y dispositivos sin necesidad de extender directamente un segmento Ethernet.

Generalmente presenta menor sobrecarga que el modo TAP cuando solo se necesita transportar tráfico IP.

##### <a id="modo-tap"></a>Modo TAP

Opera en la capa 2 y transporta tramas Ethernet completas.

Permite extender determinados segmentos de red y transportar tráfico de capa 2, incluidos protocolos que dependen de tramas Ethernet y mecanismos de difusión.

Puede introducir mayor sobrecarga y generar más tráfico de difusión, por lo que debe utilizarse cuando exista una necesidad concreta de conectividad de capa 2.

![Figura 9.5](../assets/figuras/figura-9-05.svg)

#### <a id="protocolos-de-transporte"></a>Protocolos de transporte

##### <a id="udp-1"></a>UDP

UDP es la opción recomendada en la mayoría de los escenarios de OpenVPN. Sus principales ventajas son:

- Menor sobrecarga de transporte.
- Menor latencia en numerosos escenarios.
- Ausencia de retransmisiones propias de TCP en el transporte del túnel.
- Mejor comportamiento habitual cuando se transportan aplicaciones que ya utilizan TCP.

Sin embargo, la pérdida de paquetes puede afectar a la comunicación, por lo que deben configurarse adecuadamente los mecanismos de control, retransmisión y protección de los datos.

##### <a id="tcp-1"></a>TCP

TCP puede utilizarse cuando las políticas de red impiden el tráfico UDP o cuando se requiere compatibilidad con redes restrictivas.

En determinadas configuraciones puede utilizarse TCP 443 para facilitar el tránsito por redes que permiten conexiones HTTPS salientes. Su principal inconveniente aparece cuando el túnel TCP transporta tráfico TCP de las aplicaciones. Las retransmisiones y el control de congestión de ambos niveles pueden interferir y provocar el fenómeno conocido como TCP sobre TCP.

Por esta razón, UDP suele ofrecer un comportamiento más eficiente para el transporte de tráfico IP en una VPN. Véase la Tabla 9.2.

![Tabla 9.2. Modos y transportes de OpenVPN.](../assets/figuras/tabla-9-02.svg)

La elección depende del escenario y no constituye una recomendación universal.

#### <a id="algoritmos-y-mecanismos-criptográficos"></a>Algoritmos y mecanismos criptográficos

OpenVPN admite diferentes mecanismos criptográficos, cuya disponibilidad depende de la versión, la biblioteca utilizada y la configuración de la conexión. Entre los algoritmos modernos que pueden utilizarse en el canal de datos se encuentran:

- AES-256-GCM.
- AES-128-GCM.
- ChaCha20-Poly1305.

Estos algoritmos proporcionan cifrado autenticado con datos asociados (AEAD), por lo que la confidencialidad y la integridad se protegen de forma conjunta.

También pueden utilizarse mecanismos basados en SHA-2 y HMAC en configuraciones que los requieran. Sin embargo, no debe presentarse una función *hash* independiente como un requisito universal de integridad del canal de datos cuando se utilizan algoritmos AEAD.

La autenticación mediante certificados y la negociación criptográfica del canal de control TLS constituyen elementos centrales de la arquitectura.

##### <a id="ventajas-1"></a>Ventajas

Entre las principales ventajas de OpenVPN se encuentran:

- Es *software* libre y cuenta con una comunidad amplia.
- Dispone de documentación extensa.
- Ofrece flexibilidad de configuración.
- Es compatible con múltiples sistemas operativos.
- Proporciona buen soporte para NAT y redes complejas.
- Permite utilizar distintos mecanismos de autenticación.
- Admite configuraciones de túnel en capa 2 y capa 3.
- Puede integrarse con servicios de identidad corporativos.

##### <a id="limitaciones-1"></a>Limitaciones

Entre sus principales limitaciones se encuentran:

- Requiere instalar y administrar un cliente en las modalidades correspondientes.
- La gestión de certificados y credenciales puede aumentar la complejidad administrativa.
- Las configuraciones avanzadas requieren conocimientos técnicos.
- El rendimiento depende del *hardware*, la biblioteca criptográfica y los parámetros de configuración.
- Puede presentar menor rendimiento que otras soluciones en determinados escenarios.

En algunas implementaciones WireGuard puede alcanzar un mayor rendimiento que OpenVPN, aunque la comparación depende del *hardware*, la configuración y el entorno de prueba. Aun con estas consideraciones, OpenVPN sigue siendo una solución madura, flexible y ampliamente utilizada.

### <a id="wireguard"></a>9.5 WIREGUARD

WireGuard representa una generación moderna de tecnologías VPN, orientada a la simplicidad operativa, el rendimiento y el uso de mecanismos criptográficos contemporáneos. Su diseño busca reducir la complejidad que tradicionalmente acompaña a tecnologías como IPsec y OpenVPN, mediante una arquitectura más pequeña y un conjunto reducido de opciones criptográficas.

Su base de código es considerablemente menor que la de algunas soluciones VPN tradicionales. Esto facilita su revisión y reduce la cantidad de componentes que deben mantenerse, aunque una implementación pequeña no constituye por sí sola una garantía de seguridad. WireGuard opera mediante interfaces virtuales de capa 3 y encapsula paquetes IP sobre UDP.

![Figura 9.6](../assets/figuras/figura-9-06.svg)

Utiliza un conjunto fijo de algoritmos criptográficos, entre los que destacan:

- **X25519 (Curve25519):** intercambio de claves basado en Diffie-Hellman sobre curva elíptica.
- **ChaCha20:** cifrado simétrico.
- **Poly1305:** autenticación de mensajes.
- **BLAKE2s:** función *hash* criptográfica.
- **SipHash-2-4:** función *hash* con clave utilizada en estructuras internas.
- **HKDF:** función de derivación de claves basada en HMAC.

En WireGuard, cada dispositivo se identifica mediante una clave pública. La Figura 9.6 representa el intercambio de claves entre pares (*peers*) y la Tabla 9.3 resume los algoritmos utilizados.

#### <a id="identificación-de-pares-y-cryptokey-routing"></a>Identificación de pares y Cryptokey Routing

Uno de los principios fundamentales de WireGuard es la asociación entre las claves públicas de los pares y las direcciones IP que tienen permitido utilizar dentro del túnel.

Este mecanismo se conoce como *Cryptokey Routing*.

Cada interfaz WireGuard dispone de una clave privada y mantiene una lista de pares autorizados, identificados mediante sus claves públicas.

Para cada par se define el parámetro *AllowedIPs*, que cumple dos funciones:

- **Al transmitir:** permite determinar a qué par se envía un paquete según su dirección IP de destino.
- **Al recibir:** permite comprobar que la dirección IP de origen del paquete descifrado está autorizada para ese par.

Por tanto, *AllowedIPs* funciona de manera similar a una tabla de enrutamiento para el tráfico saliente y como una lista de control de acceso para el tráfico entrante.

La asignación de direcciones IP a las interfaces y la configuración de las rutas del sistema operativo se realizan mediante las herramientas habituales de administración de red. WireGuard no sustituye por sí mismo esos mecanismos ni incorpora un servicio general de distribución automática de configuraciones.

##### <a id="características-técnicas-2"></a>Características técnicas

WireGuard destaca por las siguientes características:

- Arquitectura ligera.
- Encapsulación IP sobre UDP.
- Conjunto reducido y fijo de algoritmos criptográficos.
- Soporte integrado para *roaming*.
- Bajo nivel de complejidad de configuración.
- Intercambio de claves basado en criptografía de clave pública.
- Implementación eficiente, especialmente en sistemas como Linux, donde puede funcionar dentro del *kernel*.

Utiliza un intercambio de claves basado en el protocolo *Noise_IK* y establece claves simétricas para proteger el tráfico.

Las claves de sesión se renuevan periódicamente para limitar la exposición del material criptográfico utilizado durante una comunicación.

#### <a id="roaming"></a>Roaming

Una característica destacada de WireGuard es su soporte para *roaming*.

Cuando un dispositivo cambia de dirección IP o de red, puede continuar utilizando el túnel sin requerir una renegociación administrativa compleja.

El extremo remoto puede actualizar el *endpoint* asociado a un par cuando recibe paquetes que han sido autenticados correctamente.

Esto resulta especialmente útil en:

- Dispositivos móviles.
- Conexiones residenciales.
- Redes inalámbricas.
- Usuarios que cambian entre diferentes redes.
- Entornos donde las direcciones IP cambian con frecuencia.

La actualización del *endpoint* se basa en paquetes autenticados; no consiste en aceptar arbitrariamente una nueva dirección de origen.

![Tabla 9.3. Algoritmos criptográficos de WireGuard.](../assets/figuras/tabla-9-03.svg)

#### <a id="verificar-el-estado-de-wireguard"></a>Verificar el estado de WireGuard

El comando *wg show* permite consultar el estado detallado de las interfaces WireGuard activas:

```bash
Networking@SecOpsMX:~$ sudo wg show
```

Una salida ilustrativa puede ser la siguiente:

```text
interface: wg0
public key: 8PvX9yZ5...=
private key: (hidden)
listening port: 51820
fwmark: 0xca6c

peer: 5bKjLzQ8...=
endpoint: 198.51.100.1:51820
allowed ips: 10.0.0.0/24, 192.168.1.0/24
latest handshake: 1 minute, 34 seconds ago
transfer: 45.12 MiB received, 32.45 MiB sent
```

En la salida se observa:

- **interface:** nombre de la interfaz WireGuard.
- **public key:** clave pública de la interfaz local.
- **private key:** clave privada, que permanece oculta en la salida.
- **listening port:** puerto UDP utilizado para escuchar conexiones.
- **fwmark:** marca de filtrado utilizada en determinadas configuraciones de enrutamiento.
- **peer:** clave pública del par remoto.
- **endpoint:** dirección IP y puerto UDP del extremo remoto conocido.
- **allowed ips:** direcciones y redes autorizadas para ese par.
- **latest handshake:** tiempo transcurrido desde el último intercambio de claves satisfactorio.
- **transfer:** cantidad de datos enviados y recibidos.

Esta información permite verificar el estado de la conexión y comprobar si existe intercambio reciente de tráfico.

##### <a id="ventajas-2"></a>Ventajas

Entre sus principales ventajas se encuentran:

- Configuración sencilla.
- Alto rendimiento en numerosos entornos.
- Arquitectura ligera.
- Uso de algoritmos criptográficos modernos.
- Integración nativa con Linux.
- Disponibilidad multiplataforma.
- Soporte para cambios de dirección IP y movilidad.
- Menor complejidad de configuración que algunas alternativas tradicionales.

El rendimiento real depende del *hardware*, del sistema operativo, de la implementación y de las condiciones de red. No debe asumirse que WireGuard será siempre más rápido que IPsec u OpenVPN en cualquier entorno.

##### <a id="limitaciones-2"></a>Limitaciones

Entre sus principales limitaciones se encuentran:

- No transporta tráfico Ethernet de capa 2 de manera nativa.
- No incorpora mecanismos propios de autenticación multifactor.
- No incluye un sistema general de distribución de usuarios y configuraciones.
- Requiere gestionar las claves públicas y privadas de los pares.
- Dispone de menos funciones empresariales integradas que algunas plataformas VPN comerciales.
- La administración de grandes despliegues puede requerir herramientas externas para gestión de identidades, distribución de claves y automatización.

Aun con estas limitaciones, WireGuard ha alcanzado un alto grado de adopción y constituye una alternativa relevante para conexiones entre redes y acceso remoto.

### <a id="vpn-sitio-a-sitio"></a>9.6 VPN SITIO A SITIO

Una VPN sitio a sitio establece una conexión protegida entre dos o más redes privadas a través de una infraestructura pública, normalmente Internet. Los extremos del túnel son dispositivos de red, como *routers*, *firewalls* o *gateways* VPN, que actúan en representación de los equipos de cada ubicación.

A diferencia de una VPN de acceso remoto, los dispositivos finales de cada sede no necesitan establecer individualmente un túnel VPN. Son los *gateways* los que encapsulan, protegen y enrutan el tráfico entre las redes autorizadas.

La conexión suele mantenerse disponible de forma permanente, aunque su estado depende de la conectividad, la configuración y los mecanismos de disponibilidad de los extremos. Para los usuarios, los recursos de las sedes remotas quedan accesibles mediante el enrutamiento entre las redes autorizadas. El cifrado y la encapsulación ocurren de forma transparente en los dispositivos que terminan el túnel.

Esta arquitectura se utiliza para interconectar:

- Oficinas y sucursales.
- Centros de datos.
- Redes corporativas distribuidas.
- Infraestructura local con servicios en la nube.
- Entornos híbridos y multinube.

Uno de los mecanismos más habituales es IPsec en modo túnel. Cada *gateway* establece asociaciones de seguridad con el extremo remoto y protege el tráfico que coincide con las políticas y los selectores definidos.

Cuando además se necesita utilizar protocolos de enrutamiento dinámico o transportar tráfico multicast, puede recurrirse a GRE sobre IPsec, siempre que los dispositivos y las políticas de seguridad soporten esa arquitectura.

También pueden utilizarse OpenVPN o WireGuard para interconectar redes completas, aunque IPsec sigue siendo una tecnología ampliamente utilizada en infraestructuras empresariales tradicionales.

#### <a id="componentes-principales"></a>Componentes principales

Una VPN sitio a sitio se apoya en los siguientes componentes:

- **Gateway VPN:** dispositivo o servidor que termina el túnel en cada sede.
- **Direcciones de los extremos:** direcciones públicas o mecanismos de conectividad que permiten establecer la comunicación.
- **Políticas de seguridad:** determinan qué tráfico se protege y bajo qué condiciones.
- **Autenticación:** permite verificar la identidad de los extremos.
- **Rutas:** pueden ser estáticas o dinámicas y permiten dirigir el tráfico hacia las redes remotas.
- **Asociaciones de seguridad:** contienen los parámetros criptográficos necesarios para proteger la comunicación.
- **Alta disponibilidad:** permite mantener o recuperar la conectividad cuando falla un dispositivo o enlace, si la arquitectura incorpora redundancia.

Los *gateways* establecen el túnel y enrutan el tráfico entre ambas redes, de modo que los usuarios de cada sede pueden acceder a los recursos remotos sin configurar un cliente VPN individual.

También debe planificarse el direccionamiento para evitar conflictos entre las redes conectadas. Si dos sedes utilizan las mismas subredes, puede ser necesario renumerar, traducir direcciones o utilizar mecanismos específicos de coexistencia.

#### <a id="nat-traversal-1"></a>NAT Traversal

Si existen dispositivos NAT en el trayecto, puede utilizarse NAT Traversal (NAT-T). Este mecanismo encapsula los paquetes ESP dentro de datagramas UDP, normalmente mediante el puerto 4500, lo que permite que el tráfico IPsec atraviese dispositivos que realizan traducción de direcciones y puertos.

IKE utiliza normalmente UDP 500 para iniciar la negociación y puede utilizar UDP 4500 cuando se detecta NAT. La configuración también debe permitir el tráfico necesario en los *firewalls* de ambos extremos.

![Figura 9.7](../assets/figuras/figura-9-07.svg)

##### <a id="ejemplo-de-conexión-entre-sedes"></a>Ejemplo de conexión entre sedes

En el ejemplo de la Figura 9.7:

- La Sede A utiliza la red interna *192.168.1.0/24* y la dirección pública *203.0.113.1*.
- La Sede B utiliza la red interna *10.0.0.0/24* y la dirección pública *198.51.100.1*.

Ambas sedes se interconectan mediante sus respectivos *gateways* VPN.

Las direcciones públicas mostradas están reservadas para documentación y ejemplos; no representan direcciones de uso público en Internet.

##### <a id="ventajas-3"></a>Ventajas

Entre las principales ventajas se encuentran:

- Protección transparente del tráfico para los usuarios.
- Conectividad entre redes completas.
- Administración centralizada en los *gateways*.
- Integración con infraestructuras empresariales.
- Adecuación para conexiones permanentes entre sucursales y centros de datos.
- Compatibilidad con arquitecturas híbridas y multinube.

##### <a id="limitaciones-3"></a>Limitaciones

Entre sus principales limitaciones se encuentran:

- La complejidad aumenta con el número de sedes.
- Depende de la conectividad de los enlaces entre extremos.
- Exige planificar cuidadosamente el direccionamiento y el enrutamiento.
- Requiere gestionar las políticas criptográficas y las asociaciones de seguridad.
- Puede demandar un esfuerzo operativo considerable en arquitecturas de gran escala.
- Necesita mecanismos de redundancia y recuperación cuando la continuidad es crítica.

En redes corporativas más complejas, tecnologías como SD-WAN, que se estudian en el Tema 10, incorporan automatización, selección dinámica de rutas y administración centralizada de enlaces.

Aun así, las VPN sitio a sitio continúan siendo uno de los mecanismos fundamentales para interconectar redes corporativas de forma segura.

### <a id="vpn-de-acceso-remoto"></a>9.7 VPN DE ACCESO REMOTO

Una VPN de acceso remoto permite que usuarios individuales se conecten de forma segura a los recursos corporativos desde ubicaciones externas.

A diferencia de una VPN sitio a sitio, donde el túnel termina en dispositivos de red que representan a una sede completa, en el acceso remoto uno de los extremos del túnel es el propio equipo del usuario.

Este tipo de VPN constituye un componente importante del teletrabajo, la movilidad empresarial y los modelos operativos distribuidos.

Entre las tecnologías utilizadas se encuentran:

- IPsec con IKEv2.
- VPN basadas en TLS.
- OpenVPN.
- WireGuard.

Una vez establecida la conexión, el dispositivo remoto obtiene acceso a los recursos corporativos autorizados mediante un túnel cifrado.

El tráfico que atraviesa el túnel depende de las rutas, los selectores y las políticas configuradas. Por ello, no debe suponerse que todas las comunicaciones del dispositivo quedan protegidas por la VPN: esto depende de que se utilice túnel completo o túnel dividido.

#### <a id="componentes-principales-1"></a>Componentes principales

##### <a id="cliente-vpn"></a>Cliente VPN

Es la aplicación instalada en el dispositivo del usuario o la funcionalidad integrada en el sistema operativo.

Algunos ejemplos son:

- OpenVPN.
- WireGuard.
- Cisco Secure Client, anteriormente conocido como AnyConnect.
- Clientes nativos de IKEv2.

##### <a id="concentrador-vpn"></a>Concentrador VPN

Es el dispositivo o servidor que administra las conexiones de los usuarios remotos.

Entre sus funciones se encuentran:

- Autenticar a los usuarios.
- Establecer y mantener los túneles.
- Asignar direcciones IP virtuales cuando corresponda.
- Aplicar las políticas de acceso.
- Enrutar el tráfico hacia los recursos corporativos.
- Supervisar el estado de las conexiones.

##### <a id="sistema-de-autenticación"></a>Sistema de autenticación

Permite verificar la identidad de los usuarios y, cuando corresponde, de los dispositivos que intentan conectarse.

Puede utilizar:

- Credenciales tradicionales.
- Certificados digitales.
- *Tokens* OTP.
- Autenticación multifactor.
- Integración con directorios corporativos.
- Servicios de identidad federada.

La Figura 9.8 presenta las etapas habituales de establecimiento de una VPN de acceso remoto.

![Figura 9.8](../assets/figuras/figura-9-08.svg)

El proceso general puede resumirse en cinco etapas:

- **Autenticación del usuario:** se verifica su identidad mediante los mecanismos configurados.
- **Verificación de políticas:** se comprueba si el usuario y el dispositivo cumplen las condiciones de acceso.
- **Establecimiento del túnel:** se negocian los parámetros y se crea la conexión cifrada.
- **Asignación de dirección IP virtual:** se proporciona una dirección interna cuando la tecnología y la configuración lo requieren.
- **Acceso a los recursos autorizados:** se habilita la comunicación de acuerdo con las rutas y políticas establecidas.

#### <a id="control-del-flujo-de-tráfico"></a>Control del flujo de tráfico

Las VPN de acceso remoto permiten decidir, mediante políticas de enrutamiento, qué tráfico del usuario atraviesa el túnel. La Figura 9.9 representa las dos modalidades principales.

##### <a id="túnel-completo"></a>Túnel completo

En un esquema de túnel completo (*Full Tunnel*), todo el tráfico IP del usuario se dirige a través de la VPN, incluido el tráfico destinado a Internet.

De esta manera, la organización puede centralizar la aplicación de políticas de seguridad, el filtrado, el monitoreo y otros controles sobre las comunicaciones.

Entre sus ventajas se encuentran:

- Mayor visibilidad del tráfico.
- Aplicación centralizada de políticas.
- Posibilidad de inspeccionar las conexiones de salida.
- Reducción de la exposición directa de los dispositivos a redes externas.

Como contrapartida, aumenta el consumo de ancho de banda de la infraestructura corporativa y puede incrementar la latencia, ya que el tráfico de Internet debe pasar primero por la organización.

![Figura 9.9](../assets/figuras/figura-9-09.svg)

##### <a id="túnel-dividido"></a>Túnel dividido

En un esquema de túnel dividido (*Split Tunnel*), solo el tráfico destinado a recursos corporativos utiliza la VPN.

El tráfico restante, por ejemplo, el acceso a sitios públicos de Internet, sale directamente por la conexión local del usuario.

Sus principales ventajas son:

- Menor consumo del ancho de banda corporativo.
- Reducción de carga en el concentrador VPN.
- Mejor rendimiento para determinadas aplicaciones.
- Menor latencia para el tráfico que no necesita acceder a recursos internos.

Sin embargo, añade consideraciones de seguridad. Parte del tráfico no pasa por los controles de la organización, por lo que deben definirse políticas específicas para proteger el dispositivo y limitar los riesgos de comunicación entre redes.

La elección entre túnel completo y dividido depende de los requisitos de seguridad, rendimiento, administración y acceso de cada organización.

![Tabla 9.4. VPN sitio a sitio y VPN de acceso remoto.](../assets/figuras/tabla-9-04.svg)

##### <a id="ventajas-4"></a>Ventajas

Entre las principales ventajas de las VPN de acceso remoto se encuentran:

- Acceso seguro desde distintas ubicaciones.
- Protección de las comunicaciones en redes públicas.
- Integración con las políticas corporativas de autenticación y autorización.
- Posibilidad de controlar el acceso a recursos específicos.
- Compatibilidad con modelos de trabajo distribuido y movilidad empresarial.

##### <a id="limitaciones-4"></a>Limitaciones

Entre sus principales limitaciones se encuentran:

- Dependencia de la calidad de la conexión del usuario.
- Necesidad de administrar clientes y credenciales.
- Requisitos de capacidad y disponibilidad del concentrador VPN.
- Posibles conflictos de direccionamiento.
- Riesgos asociados a dispositivos no administrados o comprometidos.
- Necesidad de supervisar las conexiones y revisar periódicamente los permisos.

La Tabla 9.4 contrasta ambas modalidades y permite distinguir su alcance y aplicación. Aunque las VPN de acceso remoto siguen siendo una herramienta central para el trabajo distribuido, muchas organizaciones evolucionan hacia arquitecturas *Zero Trust* y ZTNA, donde el acceso se concede de forma más granular y se basa en la identidad, el contexto y las políticas de seguridad.

### <a id="comparación-ipsec-ssl-vpn"></a>9.8 COMPARACIÓN IPSEC / SSL VPN

IPsec y SSL VPN son dos tecnologías ampliamente utilizadas para establecer conexiones seguras sobre redes públicas. Ambas pueden proporcionar cifrado, autenticación e integridad, pero difieren en su arquitectura, alcance operativo, administración y casos de uso. La elección depende de factores como:

- Tipo de usuario.
- Infraestructura existente.
- Alcance del acceso requerido.
- Nivel de granularidad de las políticas.
- Necesidades de rendimiento.
- Compatibilidad con los dispositivos.
- Capacidad de administración y mantenimiento.

La Tabla 9.5 resume las diferencias principales.

#### <a id="capa-de-operación"></a>Capa de operación

IPsec funciona en la capa de red y protege directamente paquetes IP. Por ello, puede asegurar diferentes aplicaciones y protocolos sin necesidad de modificarlos, siempre que el tráfico coincida con las políticas y los selectores establecidos.

Las VPN basadas en TLS utilizan mecanismos de protección de nivel superior. Según la implementación, pueden proporcionar acceso a aplicaciones concretas mediante un portal o *proxy*, o establecer un túnel que transporte tráfico de varias aplicaciones.

La diferencia principal no consiste únicamente en la capa en la que opera cada tecnología, sino también en el alcance de la conexión y en la forma en que se aplica el control de acceso.

![Tabla 9.5. Comparación entre IPsec y SSL VPN.](../assets/figuras/tabla-9-05.svg)

##### <a id="facilidad-de-despliegue"></a>Facilidad de despliegue

Las VPN basadas en TLS suelen simplificar el acceso para los usuarios finales. Algunas permiten conectarse mediante un navegador, sin necesidad de configurar manualmente una interfaz de red o una asociación Ipsec.

También pueden atravesar determinadas políticas de red con mayor facilidad cuando utilizan TCP 443, ya que este puerto suele estar permitido para conexiones HTTPS. IPsec normalmente requiere una configuración más detallada de las asociaciones de seguridad, la autenticación, las rutas y los selectores de tráfico. En entornos con NAT puede necesitar NAT Traversal y las reglas de filtrado correspondientes.

La complejidad real depende del producto, de la arquitectura y de la experiencia de administración disponible.

##### <a id="casos-de-uso-habituales"></a>Casos de uso habituales

- **IPsec:** se emplea habitualmente en VPN sitio a sitio, interconexión de centros de datos, conectividad entre sucursales, infraestructuras empresariales permanentes e integración con *routers* y *firewalls* corporativos.
- **SSL VPN:** se utiliza habitualmente en teletrabajo, acceso remoto de terceros, entornos BYOD, acceso seguro a aplicaciones específicas y conexión de usuarios externos.

#### <a id="rendimiento-1"></a>Rendimiento

Ninguna tecnología ofrece siempre el mejor rendimiento en todos los escenarios.

El resultado depende de factores como:

- Capacidad de procesamiento de los extremos.
- Algoritmos criptográficos.
- Disponibilidad de aceleración por *hardware*.
- Sobrecarga de encapsulación.
- MTU y fragmentación.
- Calidad y latencia de los enlaces.
- Inspección y procesamiento adicional.
- Número de usuarios y conexiones concurrentes.

IPsec se utiliza con frecuencia en túneles permanentes de alto volumen y en conexiones entre sedes. Las soluciones basadas en TLS suelen priorizar la flexibilidad del acceso remoto y pueden proporcionar acceso a aplicaciones concretas o a redes completas, según el producto y la modalidad configurada.

#### <a id="seguridad"></a>Seguridad

Ambas tecnologías pueden proporcionar mecanismos criptográficos sólidos cuando se implementan correctamente.

La seguridad efectiva depende principalmente de:

- La selección y configuración de los algoritmos.
- La autenticación de los extremos.
- La gestión de credenciales y claves.
- La actualización de los dispositivos y programas.
- Las políticas de acceso.
- La segmentación de las redes.
- El monitoreo de las conexiones.
- La respuesta ante incidentes.

El hecho de utilizar IPsec o TLS no garantiza automáticamente que una red sea segura. Una configuración incorrecta, credenciales comprometidas o políticas de acceso excesivamente permisivas pueden comprometer la protección.

> **Nota final.** IPsec y SSL VPN no son productos ni protocolos equivalentes. La seguridad real de cualquier solución depende de su configuración, su implementación, su actualización y la política de acceso aplicada.

##### <a id="comparación-general"></a>Comparación general

IPsec destaca por su integración con la infraestructura de red, su soporte para conexiones permanentes, su capacidad de proteger diferentes protocolos IP y su amplia adopción empresarial.

Las VPN basadas en TLS destacan por la flexibilidad del acceso remoto, su compatibilidad con determinadas redes restrictivas, la posibilidad de utilizar navegadores y el acceso granular a aplicaciones y recursos.

Muchas organizaciones utilizan ambas tecnologías de forma complementaria:

- IPsec para interconectar sedes, sucursales y centros de datos.
- VPN basadas en TLS para usuarios remotos, proveedores y socios que necesitan acceso controlado a los recursos corporativos.

WireGuard y OpenVPN también pueden desempeñar funciones en ambos escenarios, dependiendo de los requisitos de la arquitectura.

La decisión final debe apoyarse en los requisitos operativos, el modelo de seguridad de la organización, la infraestructura existente y la capacidad de administración disponible.
