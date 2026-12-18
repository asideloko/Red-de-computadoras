# <a id="tema-5"></a>TEMA 5

## <a id="conmutación-y-segmentación-de-red"></a>CONMUTACIÓN Y SEGMENTACIÓN DE RED

La eficiencia de la comunicación dentro de una red local depende de la forma en que los datos se distribuyen entre los dispositivos conectados. El direccionamiento estudiado en el Tema 4 permite identificar los dispositivos y las redes a las que pertenecen.

La conmutación y las VLAN determinan cómo se transporta el tráfico dentro de la red local, principalmente en la capa de enlace de datos, antes de que sea necesario encaminarlo hacia otra red.

Para conseguirlo, se utilizan mecanismos de conmutación y segmentación que permiten aprovechar mejor los enlaces, delimitar el alcance del tráfico de difusión y aplicar políticas de administración y seguridad más precisas.

![Figura 5.1](../assets/figuras/figura-5-01.svg)

La **conmutación** permite reenviar tramas de manera selectiva a partir de las direcciones MAC. La **segmentación mediante VLAN** divide lógicamente una red en dominios de difusión independientes, lo que permite organizar el tráfico y controlar su alcance.

En este tema se estudian el funcionamiento de los *switches*, las direcciones MAC, las VLAN, los enlaces troncales IEEE 802.1Q, los protocolos Spanning Tree y los dominios de *broadcast* y de colisión. La Figura 5.1 presenta el mapa de las secciones del tema.

### <a id="switching-y-direcciones-mac"></a>5.1 SWITCHING Y DIRECCIONES MAC

#### <a id="direcciones-mac"></a>Direcciones MAC

Una dirección MAC (*Media Access Control*) identifica una interfaz de red en el ámbito de la capa de enlace de datos.

En Ethernet se utiliza habitualmente el formato de 48 bits, representado mediante seis octetos hexadecimales separados por dos puntos o guiones.

Por ejemplo:

```text
00:1a:2b:3c:4d:5e
```

En el esquema clásico de asignación de direcciones MAC de 48 bits, los primeros 24 bits pueden corresponder a un OUI (*Organizationally Unique Identifier*) asignado por IEEE, mientras que los 24 bits restantes se utilizan para identificar interfaces dentro del bloque correspondiente.

Sin embargo, IEEE administra distintos tamaños de bloques de asignación. Por ello, no todas las direcciones deben interpretarse necesariamente mediante una división fija de 24 bits para el fabricante y 24 bits para la interfaz.

Además, las direcciones administradas localmente no permiten inferir de manera confiable el fabricante. La Figura 5.2 muestra la estructura general de una dirección MAC y los dos bits especiales del primer octeto.

![Figura 5.2](../assets/figuras/figura-5-02.svg)

Los dos bits de interés del primer octeto son:

- **I/G (*****Individual/Group*****):** es el bit menos significativo del primer octeto. Distingue las direcciones individuales (*unicast*) de las direcciones de grupo (*multicast* y *broadcast*).
- **U/L (*****Universal/Local*****):** es el segundo bit menos significativo del primer octeto. Indica si la dirección utiliza una asignación global administrada por IEEE o si ha sido administrada localmente.

Los *switches* Ethernet toman sus decisiones de reenvío en la capa de enlace de datos (capa 2 del modelo OSI), utilizando la dirección MAC de destino completa, la tabla MAC y la configuración de la VLAN.

El OUI puede proporcionar información sobre el bloque de asignación de una dirección, pero no es el campo que utiliza el *switch* para decidir por dónde reenviar una trama.

#### <a id="conmutación-switching"></a>Conmutación (switching)

La conmutación (*switching*) es el proceso mediante el cual un *switch* reenvía, filtra o inunda tramas Ethernet de acuerdo con la dirección MAC de destino, su tabla de direcciones MAC y las reglas de la VLAN a la que pertenece el tráfico.

El comportamiento depende del tipo de dirección de destino:

- Una trama *unicast* conocida suele reenviarse únicamente por el puerto asociado a la dirección de destino.
- Una trama *unicast* desconocida se inunda por los puertos correspondientes a la misma VLAN, excepto por el puerto de entrada.
- Una trama *broadcast* se distribuye dentro del dominio de difusión de la VLAN.
- Una trama *multicast* puede inundarse dentro de la VLAN si no existen mecanismos de control, como IGMP *snooping* para IPv4, MLD *snooping* para IPv6 o filtros estáticos.

A diferencia de los concentradores (*hubs*), que replican las señales recibidas hacia los demás puertos, los *switches* aprenden las direcciones MAC de origen y las asocian con los puertos por los que llegan las tramas.

Esta información se almacena en una tabla de conmutación denominada *MAC Address Table* o tabla MAC. A partir de ella, el dispositivo puede reenviar las tramas de manera selectiva, en lugar de distribuirlas indiscriminadamente por todos los puertos.

#### <a id="características-técnicas-del-switching"></a>Características técnicas del switching

La Figura 5.3 muestra el funcionamiento general de la conmutación y sus principales ventajas.

##### <a id="reducción-de-dominios-de-colisión"></a>Reducción de dominios de colisión

En Ethernet conmutada, cada puerto constituye un segmento independiente de capa 2 y, conceptualmente, un dominio de colisión separado.

En enlaces *full-duplex* no se producen colisiones, porque la transmisión y la recepción se realizan simultáneamente mediante canales independientes. Las colisiones se asocian principalmente con medios compartidos o enlaces *half-duplex*, como los utilizados con *hubs*.

##### <a id="propagación-selectiva-del-tráfico"></a>Propagación selectiva del tráfico

En un *switch*, las tramas *unicast* conocidas se reenvían por el puerto asociado a la dirección MAC de destino. Las tramas *unicast* desconocidas se inundan por los puertos de la VLAN, excepto por el puerto de entrada.

Las tramas *broadcast* se distribuyen dentro de la misma VLAN. El tráfico *multicast* también puede inundarse cuando no se aplican mecanismos de control, como IGMP *snooping* para IPv4, MLD *snooping* para IPv6 o filtros estáticos.

Este comportamiento reduce el tráfico innecesario en comparación con los *hubs*, aunque mantiene la difusión requerida por protocolos como ARP y DHCP.

##### <a id="comunicación-punto-a-punto-eficiente"></a>Comunicación punto a punto eficiente

Un *switch* permite que varios pares de dispositivos se comuniquen simultáneamente mediante puertos diferentes.

A diferencia de un medio compartido, cada enlace conmutado puede disponer de capacidad de transmisión independiente, siempre que la arquitectura del dispositivo y los enlaces de interconexión puedan gestionar el tráfico generado.

![Figura 5.3](../assets/figuras/figura-5-03.svg)

##### <a id="soporte-de-comunicación-full-duplex"></a>Soporte de comunicación full-duplex

Los puertos de un *switch* pueden operar en modo *full-duplex*, transmitiendo y recibiendo datos de forma simultánea.

Por ejemplo, un enlace de 1 Gb/s en modo *full-duplex* puede transmitir hasta 1 Gb/s en cada dirección al mismo tiempo. Por tanto, el tráfico agregado bidireccional puede alcanzar hasta 2 Gb/s, pero la velocidad nominal en una sola dirección no se duplica.

#### <a id="proceso-de-conmutación"></a>Proceso de conmutación

El funcionamiento básico de un *switch* puede describirse mediante los siguientes pasos:

- El *switch* recibe una trama por uno de sus puertos de entrada.
- Extrae la dirección MAC de origen y la asocia al puerto por el que llegó la trama.
- Actualiza su tabla MAC con la información aprendida.
- Lee la dirección MAC de destino.
- Consulta la tabla MAC y determina cómo procesar la trama:
- Si la dirección de destino está registrada en un puerto diferente al de entrada, reenvía la trama únicamente por ese puerto.
- Si la dirección de destino está asociada al mismo puerto por el que llegó la trama, la filtra y no la reenvía.
- Si la dirección de destino no aparece en la tabla, inunda la trama por los puertos correspondientes a la VLAN, excepto por el puerto de entrada.

La tabla MAC se construye dinámicamente mediante el aprendizaje de las direcciones de origen de las tramas recibidas.

![Tabla 5.1. Ejemplo de tabla de direcciones MAC.](../assets/figuras/tabla-5-01.svg)

Las entradas dinámicas caducan después de un intervalo configurable, que depende del fabricante y de la configuración del dispositivo. Si una dirección MAC de origen aparece por un puerto distinto, el switch puede actualizar la asociación de esa dirección con el nuevo puerto. Cuando la misma MAC alterna repetidamente entre puertos —por ejemplo, por un bucle, una conexión redundante mal configurada o una movilidad frecuente— puede observarse *MAC flapping*. Este fenómeno puede provocar aprendizaje inestable y pérdida o inundación de tráfico; debe investigarse la topología, los enlaces redundantes, STP y la posible existencia de direcciones duplicadas.

Un tiempo de 300 segundos es habitual en muchos equipos, pero no constituye un requisito universal. La Tabla 5.1 presenta un ejemplo de una tabla de direcciones MAC.

###### <a id="consulta-de-la-tabla-de-vecinos-desde-linux"></a>Consulta de la tabla de vecinos desde Linux

En Linux, la caché de vecinos del sistema operativo relaciona direcciones de capa de red con direcciones de capa de enlace cuando corresponde.

En IPv4, esta información suele asociarse con ARP (*Address Resolution Protocol*).

En IPv6, se utiliza el mecanismo de descubrimiento de vecinos (*Neighbor Discovery Protocol*).

Puede consultarse mediante el siguiente comando:

```bash
Networking@SecOpsMX:~$ ip neigh show
192.168.1.1 dev eth0 lladdr 00:25:9c:5f:3a:01 REACHABLE
192.168.1.20 dev eth0 lladdr a0:b1:c2:d3:e4:f5 STALE
fe80::1 dev eth0 lladdr 00:25:9c:5f:3a:01 router STALE
```

En el resultado:

- La primera columna muestra la dirección IP del vecino.
- *dev* identifica la interfaz de red.
- *lladdr* muestra la dirección de capa de enlace asociada.
- El estado indica la condición de la entrada en la caché.

También puede utilizarse el comando tradicional para consultar entradas ARP de IPv4:

```bash
Networking@SecOpsMX:~$ arp -n
Address         HWtype  HWaddress           Flags Mask  Iface
192.168.1.1     ether   00:25:9c:5f:3a:01   C           eth0
192.168.1.20    ether   a0:b1:c2:d3:e4:f5   C           eth0
```

Es importante distinguir esta información de la tabla MAC de un *switch*. La tabla de vecinos del sistema operativo relaciona direcciones IP con direcciones de capa de enlace; la tabla MAC de un puente o *switch* relaciona direcciones MAC con los puertos por los que se alcanzan.

En un puente Linux, la tabla de reenvío de capa 2 puede consultarse mediante:

```bash
Networking@SecOpsMX:~$ bridge fdb show br br0
```

El comando muestra las entradas de la base de datos de reenvío (*Forwarding Database*, FDB) asociadas al puente *br0*.

### <a id="vlan"></a>5.2 VLAN

En una red conmutada sin segmentación mediante VLAN, los dispositivos conectados al mismo *switch* o a varios *switches* interconectados suelen pertenecer a un único dominio de *broadcast*.

Esto significa que una trama de difusión enviada por un dispositivo puede llegar a los demás dispositivos que pertenecen al mismo dominio de capa 2.

A medida que la red crece, el tráfico de difusión puede consumir ancho de banda y recursos de procesamiento en los dispositivos finales. Además, una red sin segmentación lógica puede resultar más difícil de administrar y controlar. Para resolver estos problemas se utilizan las VLAN (*Virtual Local Area Networks*).

Una VLAN permite segmentar lógicamente una red física y agrupar dispositivos en dominios de *broadcast* independientes, sin importar que se encuentren conectados a diferentes *switches*, siempre que la infraestructura esté configurada para transportar esa VLAN. La Figura 5.4 muestra un *switch* dividido lógicamente mediante VLAN.

![Figura 5.4](../assets/figuras/figura-5-04.svg)

#### <a id="características-de-las-vlan"></a>Características de las VLAN

##### <a id="aislamiento-del-tráfico"></a>Aislamiento del tráfico

Cada VLAN constituye un dominio de *broadcast* independiente. El tráfico de difusión y las tramas *unicast* desconocidas quedan restringidos a la VLAN correspondiente.

El tráfico *multicast* también puede limitarse mediante mecanismos de administración específicos. La comunicación entre dispositivos de VLAN diferentes requiere normalmente un mecanismo de enrutamiento de capa 3.

##### <a id="flexibilidad-en-la-organización"></a>Flexibilidad en la organización

Los miembros de una misma VLAN pueden estar distribuidos en diferentes *switches*, siempre que estos tengan configurada la VLAN correspondiente y utilicen enlaces capaces de transportar ese tráfico.

Los enlaces troncales (*trunks*) permiten transportar varias VLAN a través de un mismo enlace físico. Este mecanismo se aborda en la sección 5.3.

##### <a id="identificación-mediante-vlan-id"></a>Identificación mediante VLAN ID

Cada VLAN se identifica mediante un número denominado VLAN ID.

En IEEE 802.1Q, el campo VID dispone de 12 bits. Los valores 0 y 4095 están reservados, por lo que el rango habitual de identificadores de VLAN de usuario es de 1 a 4094.

La clasificación de rangos utilizada por Cisco se resume en la Tabla 5.2. La clasificación anterior corresponde a la terminología y al funcionamiento de plataformas Cisco compatibles.

Otros fabricantes pueden utilizar criterios de administración distintos.

![Tabla 5.2. Rangos de VLAN ID y clasificación utilizada por Cisco.](../assets/figuras/tabla-5-02.svg)

##### <a id="mejora-de-la-seguridad"></a>Mejora de la seguridad

La segmentación mediante VLAN permite separar lógicamente los dispositivos y restringir la comunicación directa entre segmentos de capa 2.

Un dispositivo de una VLAN no puede comunicarse directamente con otro dispositivo de una VLAN diferente mediante conmutación de capa 2. Para establecer esa comunicación se requiere un dispositivo de capa 3, como un *router* o un *switch* multicapa.

En ese punto pueden aplicarse políticas de control, listas de control de acceso (ACL) y reglas de *firewall*. No obstante, las VLAN por sí solas no constituyen un mecanismo de seguridad completo.

Existen ataques como *VLAN hopping*, además de errores de configuración que pueden permitir comunicaciones no deseadas. Por ello, deben complementarse con ACL, *firewalls*, controles de acceso y una configuración segura de los puertos de acceso y troncales.

##### <a id="reducción-del-tráfico-broadcast"></a>Reducción del tráfico broadcast

Cada VLAN define un dominio de *broadcast* independiente. Al dividir una red extensa en varias VLAN, se reduce el alcance de las tramas de difusión y se limita la cantidad de dispositivos que deben procesarlas.

Esto puede mejorar el rendimiento y facilitar la administración del tráfico.

#### <a id="tipos-de-vlan-según-su-propósito"></a>Tipos de VLAN según su propósito

Las VLAN pueden clasificarse de acuerdo con la función que desempeñan dentro de la red. Los tipos de VLAN no son excluyentes entre sí, ya que clasifican el propósito del segmento y no una tecnología diferente de implementación. Véase la Tabla 5.3.

![Tabla 5.3. Tipos de VLAN según su propósito.](../assets/figuras/tabla-5-03.svg)

##### <a id="vlan-de-datos"></a>VLAN de datos

Transporta el tráfico generado por los dispositivos finales de los usuarios, como computadoras, impresoras y otros equipos de la red. Puede utilizarse para separar departamentos, funciones o grupos de dispositivos.

##### <a id="vlan-de-voz"></a>VLAN de voz

Se utiliza para separar el tráfico generado por los teléfonos IP y otros dispositivos de comunicación de voz.

Esta separación facilita la aplicación de políticas de calidad de servicio (QoS), marcado y priorización del tráfico. Sin embargo, la VLAN de voz no proporciona prioridad por sí misma: es necesario configurar los mecanismos de QoS correspondientes.

##### <a id="vlan-nativa"></a>VLAN nativa

En un enlace troncal IEEE 802.1Q, la VLAN nativa es la VLAN asociada a las tramas que se transmiten sin etiqueta, de acuerdo con la configuración habitual del equipo. La posibilidad de etiquetar también el tráfico de la VLAN nativa depende del fabricante y de la configuración. La VLAN nativa debe configurarse de manera coherente en ambos extremos del enlace troncal.

Una discrepancia puede producir problemas de comunicación y errores de segmentación.

Como medida de administración y seguridad, se recomienda no utilizar la VLAN predeterminada para el tráfico de usuario y asignar una VLAN nativa específica que no se utilice para dispositivos finales.

##### <a id="vlan-de-administración"></a>VLAN de administración

Se utiliza para transportar el tráfico de gestión de *switches*, *routers* y otros dispositivos de infraestructura. Debe mantenerse separada del tráfico de usuario y protegerse mediante mecanismos de autenticación, control de acceso y administración segura.

#### <a id="implementación-de-vlan-en-linux"></a>Implementación de VLAN en Linux

En sistemas Linux, las interfaces VLAN pueden crearse mediante el comando *ip* del paquete *iproute2*.

Para utilizar el etiquetado 802.1Q, el módulo correspondiente del *kernel* debe estar disponible y cargado.

###### <a id="verificar-si-el-módulo-está-cargado"></a>Verificar si el módulo está cargado

```bash
Networking@SecOpsMX:~$ lsmod | grep 8021q
```

###### <a id="cargar-el-módulo-si-es-necesario"></a>Cargar el módulo si es necesario

```bash
Networking@SecOpsMX:~$ sudo modprobe 8021q
```

###### <a id="crear-una-interfaz-vlan"></a>Crear una interfaz VLAN

Para crear una interfaz VLAN con ID 10 sobre la interfaz física *eth0*:

```bash
Networking@SecOpsMX:~$ sudo ip link add link eth0 name eth0.10 type vlan id 10
```

###### <a id="asignar-una-dirección-ip-a-la-interfaz-vlan"></a>Asignar una dirección IP a la interfaz VLAN

```bash
Networking@SecOpsMX:~$ sudo ip addr add 192.168.10.1/24 dev eth0.10
```

> La dirección utilizada es un ejemplo.

En una red real debe seleccionarse una dirección compatible con el plan de direccionamiento y evitar conflictos con otros dispositivos.

###### <a id="activar-la-interfaz-vlan"></a>Activar la interfaz VLAN

```bash
Networking@SecOpsMX:~$ sudo ip link set dev eth0.10 up
```

Para que la comunicación funcione, la interfaz física *eth0* debe estar conectada a un puerto configurado para transportar la VLAN 10.

Si se conecta a un *switch*, el puerto correspondiente debe permitir esa VLAN mediante la configuración de acceso o troncal adecuada.

Los comandos anteriores crean una configuración operativa en el sistema.

Para conservarla después de reiniciar, debe establecerse mediante el gestor de red o el mecanismo de configuración persistente utilizado por la distribución Linux.

###### <a id="consultar-las-interfaces-vlan-desde-la-terminal"></a>Consultar las interfaces VLAN desde la terminal

Para verificar las interfaces VLAN creadas:

```bash
Networking@SecOpsMX:~$ ip -d link show type vlan
4: eth0.10@eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc noqueue state UP mode DEFAULT group default qlen 1000
    link/ether 00:1a:2b:3c:4d:5e brd ff:ff:ff:ff:ff:ff
    vlan protocol 802.1Q id 10 <REORDER_HDR> addrgenmode eui64 numtxqueues 1 numrxqueues 1 gso_max_size 65536 gso_max_segs 65535
```

También puede consultarse información específica en el sistema de archivos */proc*:

```bash
Networking@SecOpsMX:~$ cat /proc/net/vlan/config
VLAN Dev name | VLAN ID
Name-Type: VLAN_NAME_TYPE_RAW_PLUS_VID_NO_PAD
eth0.10 | 10 | eth0
```

Los dispositivos de una misma VLAN comparten el dominio de *broadcast* y pueden comunicarse en la capa 2, aunque estén conectados a *switches* diferentes, siempre que la VLAN se transporte correctamente entre ellos.

Para comunicarse con dispositivos de otra VLAN se requiere enrutamiento mediante un *router* o un *switch* de capa 3. La diferencia entre una red segmentada y una no segmentada se observa en el **Anexo III**.

### <a id="trunking-ieee-802.1q"></a>5.3 TRUNKING IEEE 802.1Q

Cuando varias VLAN deben viajar por un mismo enlace físico entre dos *switches*, o entre un *switch* y un *router*, el dispositivo receptor necesita identificar a qué VLAN pertenece cada trama. IEEE 802.1Q define el etiquetado de VLAN y el funcionamiento de los puentes virtuales.

En Ethernet, el etiquetado habitual añade un campo de 4 bytes (32 bits) entre la dirección MAC de origen y el campo EtherType/Length de la trama. Un enlace que transporta varias VLAN mediante este mecanismo se denomina enlace troncal (*trunk*).

El *trunking* permite transportar tráfico de distintas VLAN por un mismo enlace físico, sin tener que instalar un enlace independiente para cada una.

De esta manera, se facilita la expansión de redes segmentadas y se reduce la complejidad de la infraestructura. La estructura de la trama Ethernet etiquetada y el funcionamiento del enlace troncal se muestran en la Figura 5.5.

![Figura 5.5](../assets/figuras/figura-5-05.svg)

#### <a id="estructura-de-la-etiqueta-802.1q"></a>Estructura de la etiqueta 802.1Q

La etiqueta 802.1Q tiene una longitud de 32 bits y se divide en dos campos principales: TPID y TCI.

##### <a id="tpid-tag-protocol-identifier"></a>TPID (Tag Protocol Identifier)

Es un campo de 16 bits que identifica el tipo de etiqueta. En el etiquetado habitual de VLAN de cliente (C-tag), el valor es *0x8100*. En contextos de proveedor, como IEEE 802.1ad, puede utilizarse *0x88A8* para la etiqueta S-tag.

##### <a id="tci-tag-control-information"></a>TCI (Tag Control Information)

Es un campo de 16 bits que se subdivide en tres componentes:

- **PCP (*****Priority Code Point*****):** utiliza 3 bits para representar niveles de prioridad asociados a mecanismos de calidad de servicio (QoS).
- **DEI (*****Drop Eligible Indicator*****):** utiliza 1 bit para indicar si la trama puede considerarse elegible para descarte ante determinadas condiciones de congestión. Anteriormente, este bit se denominaba CFI (*Canonical Format Indicator*).
- **VID (*****VLAN Identifier*****):** utiliza 12 bits para identificar la VLAN. Los valores 0 y 4095 están reservados; el rango habitual de VLAN de usuario es de 1 a 4094.

Cuando una trama etiquetada llega al *switch* receptor, este procesa el identificador de VLAN y aplica la configuración del puerto de salida.

En un puerto de acceso configurado para esa VLAN, normalmente se envía la trama sin etiqueta. En un enlace troncal, la etiqueta suele mantenerse para que el siguiente dispositivo pueda identificar la VLAN de pertenencia. La excepción habitual es la VLAN nativa de un troncal 802.1Q, cuyo tráfico puede transmitirse sin etiqueta según la configuración de ambos extremos. El tratamiento de tramas sin etiqueta y de etiquetas inesperadas depende de la plataforma y de la configuración; ambos extremos deben coincidir en la VLAN nativa para evitar clasificación incorrecta del tráfico.

Algunas tarjetas de red (NIC) y sistemas operativos también pueden interpretar etiquetas VLAN. Por tanto, el etiquetado no es necesariamente invisible para los dispositivos finales.

#### <a id="vlan-pruning"></a>VLAN pruning

En un enlace troncal entre dos *switches* no siempre es necesario transportar todas las VLAN definidas en ambos dispositivos.

La poda manual (*pruning*) consiste en limitar la lista de VLAN permitidas en el enlace troncal mediante una lista de VLAN autorizadas (*allowed VLAN list*).

Por ejemplo, si el *switch* A solo necesita transportar las VLAN 10, 20 y 30 hacia el *switch* B, puede configurarse el enlace para permitir únicamente esos identificadores.

En equipos Cisco también existe VTP *pruning*, un mecanismo dinámico que permite controlar la propagación de determinadas VLAN de acuerdo con la información de membresía y la configuración del protocolo VTP.

#### <a id="configuración-típica-de-trunking"></a>Configuración típica de trunking

En los equipos Cisco que admiten la selección de encapsulación, puede ser necesario establecer primero IEEE 802.1Q. Este comando depende de la plataforma y no está disponible en todos los modelos.

###### <a id="en-los-dispositivos-que-lo-admiten"></a>En los dispositivos que lo admiten:

```text
switchport trunk encapsulation dot1q
```

Después, dentro de la interfaz correspondiente, por ejemplo *GigabitEthernet0/1*, se configura el modo troncal:

```text
switchport mode trunk
```

El otro extremo del enlace también debe estar configurado de manera compatible.

Algunos equipos permiten negociar el modo mediante DTP (*Dynamic Trunking Protocol*), pero no debe suponerse que todos los fabricantes o modelos admiten ese mecanismo. Para una configuración estática, ambos extremos deben estar preparados para operar como enlaces troncales y utilizar parámetros compatibles.

**DTP y VTP cumplen funciones diferentes.** DTP negocia dinámicamente el establecimiento de un enlace troncal entre dispositivos compatibles; no distribuye la base de datos de VLAN. VTP (*VLAN Trunking Protocol*) distribuye información de configuración de VLAN entre switches que pertenecen al mismo dominio VTP y utilizan versiones y parámetros compatibles; no negocia por sí mismo el modo troncal del puerto. La poda VTP, cuando está disponible y habilitada, limita la propagación de determinadas VLAN, pero no sustituye la lista de VLAN permitidas configurada en el troncal.

En la práctica, cuando no se necesita negociación, se recomienda configurar los puertos de forma estática (modo acceso o modo troncal), deshabilitar DTP cuando la plataforma lo permita y limitar explícitamente las VLAN permitidas. Un puerto que negocia dinámicamente puede facilitar el ataque de *switch spoofing*, en el que un equipo simula ser un *switch* para obtener un troncal. Otro vector clásico de *VLAN hopping* es el *double tagging*: una trama lleva dos etiquetas 802.1Q y puede aprovechar determinadas condiciones de VLAN nativa y configuración para alcanzar otra VLAN. La mitigación requiere, entre otras medidas, configurar de forma coherente la VLAN nativa, no utilizarla para usuarios, limitar las VLAN permitidas y evitar que puertos de acceso negocien troncales.

Como las VLAN aíslan el tráfico en la capa 2, la comunicación entre ellas requiere un dispositivo de capa 3. Existen dos formas habituales: el *router-on-a-stick*, en el que un único enlace troncal conecta el *switch* con un router que define una subinterfaz por VLAN, y las interfaces virtuales conmutadas (SVI) de un *switch* multicapa, que enrutan internamente y ofrecen mayor rendimiento. Para limitar el abuso de puertos de acceso se emplea la seguridad de puerto (*port security*), que restringe cuántas y cuáles direcciones MAC puede aprender cada puerto, y el control de acceso 802.1X, que autentica al dispositivo antes de habilitar el puerto.

##### <a id="configurar-puertos-de-acceso"></a>Configurar puertos de acceso

Los puertos de acceso conectan habitualmente dispositivos finales y pertenecen a una sola VLAN.

###### <a id="para-configurar-un-puerto-de-acceso-y-asignarlo-a-una-vlan-determinada"></a>Para configurar un puerto de acceso y asignarlo a una VLAN determinada:

```text
switchport mode access
switchport access vlan X
```

Donde *X* representa el identificador de la VLAN a la que pertenecerá el dispositivo conectado.

###### <a id="especificar-las-vlan-permitidas-en-un-enlace-troncal"></a>Especificar las VLAN permitidas en un enlace troncal

Para permitir únicamente las VLAN 10, 20 y 30:

```text
switchport trunk allowed vlan 10,20,30
```

La siguiente instrucción permite todas las VLAN admitidas por la plataforma:

```text
switchport trunk allowed vlan all
```

Estas instrucciones representan alternativas de configuración. La lista permitida debe ajustarse a las necesidades de comunicación entre los dispositivos conectados.

###### <a id="definir-la-vlan-nativa"></a>Definir la VLAN nativa

Para establecer la VLAN 999 como nativa:

```text
switchport trunk native vlan 999
```

La VLAN nativa debe existir y estar configurada de manera coherente en ambos extremos del enlace troncal.

Como medida de administración, se recomienda utilizar una VLAN distinta de la predeterminada y evitar que se emplee para conectar dispositivos finales.

###### <a id="verificación-de-enlaces-troncales-desde-cisco"></a>Verificación de enlaces troncales desde Cisco

Para consultar el estado de los enlaces troncales:

```text
show interfaces trunk
Port Mode Encapsulation Status Native vlan
Gi0/1 on 802.1q trunking 999
Port Vlans allowed on trunk
Gi0/1 10,20,30
Port Vlans allowed and active in management domain
Gi0/1 10,20,30
Port Vlans in spanning tree forwarding state and not pruned
Gi0/1 10,20,30
```

###### 

###### <a id="para-consultar-las-vlan-configuradas-y-los-puertos-asociados"></a>Para consultar las VLAN configuradas y los puertos asociados:

```text
show vlan brief
VLAN Name                 Status    Ports
---- -------------------- --------- ----------------
1    default              active    Gi0/2, Gi0/3, Gi0/4
10   Datos                active    Gi0/5, Gi0/6
20   Voz                  active    Gi0/7, Gi0/8
30   Administracion       active    Gi0/9
999  Nativa               active
1002 fddi-default         act/unsup
1003 token-ring-default   act/unsup
1004 fddinet-default      act/unsup
1005 trnet-default        act/unsup
```

Los nombres y estados mostrados pueden variar según el modelo del equipo y la versión del sistema operativo.

###### <a id="verificación-de-trunking-802.1q-con-tcpdump"></a>Verificación de trunking 802.1Q con tcpdump

En sistemas Linux, puede capturarse tráfico de una interfaz troncal para verificar las etiquetas VLAN.

```bash
Networking@SecOpsMX:~$ sudo tcpdump -i eth0 -e vlan -c 10
```

Ejemplo de salida:

```text
12:34:56.789012 a0:b1:c2:d3:e4:f5 > ff:ff:ff:ff:ff:ff, ethertype 802.1Q (0x8100), length 46: vlan 10, p 0, ethertype ARP, Request who-has 192.168.10.1 tell 192.168.10.100, length 28

12:34:56.789123 00:1a:2b:3c:4d:5e > a0:b1:c2:d3:e4:f5, ethertype 802.1Q (0x8100), length 46: vlan 10, p 0, ethertype ARP, Reply 192.168.10.1 is-at 00:1a:2b:3c:4d:5e, length 28
```

En el ejemplo, *vlan 10* indica que la trama pertenece a la VLAN 10, mientras que *p 0* muestra el valor de prioridad PCP.

La visibilidad de las etiquetas en una captura puede depender de la interfaz utilizada, la configuración del controlador y los mecanismos de descarga de procesamiento de la tarjeta de red. Véase la Tabla 5.4.

![Tabla 5.4. Comandos de acceso y trunk en Cisco IOS.](../assets/figuras/tabla-5-04.svg)

> **Nota.** La sintaxis exacta depende de la plataforma y la versión del sistema operativo del equipo.

### <a id="stp-rstp-y-mstp"></a>5.4 STP, RSTP Y MSTP

En redes conmutadas que requieren redundancia para evitar puntos únicos de falla, es habitual implementar enlaces adicionales entre *switches*.

Estos enlaces permiten mantener la conectividad cuando falla una conexión o un dispositivo. Sin embargo, la existencia de varios caminos activos entre equipos puede generar bucles de capa 2.

Los bucles pueden provocar:

- Tormentas de *broadcast*.
- Duplicación de tramas.
- Inestabilidad en el aprendizaje de direcciones MAC.
- Consumo excesivo de ancho de banda y recursos de procesamiento.
- Degradación o interrupción del servicio.

Para evitar estos problemas sin eliminar la redundancia física se utilizan protocolos de árbol de expansión, conocidos como *Spanning Tree Protocol* (STP).

STP construye una topología lógica libre de bucles, bloqueando determinados puertos mientras mantiene disponibles los enlaces redundantes para utilizarlos cuando sea necesario. La Figura 5.6 resume las principales decisiones que intervienen en la construcción de esta topología.

##### <a id="elección-del-switch-raíz"></a>Elección del switch raíz

Todos los *switches* que participan en STP intercambian mensajes BPDU (*Bridge Protocol Data Units*), que contienen información utilizada para determinar la topología. El *switch* con el identificador de puente más bajo se convierte en el *Root Bridge*.

El Bridge ID se construye a partir de la prioridad de puente (incluido el identificador extendido de sistema cuando se utiliza), y la dirección MAC del puente. Se elige como raíz el Bridge ID numéricamente más bajo; por tanto, una prioridad efectiva menor favorece la elección, y la dirección MAC permite desempatar cuando los demás componentes coinciden. La prioridad suele configurarse en incrementos definidos por el estándar o la plataforma, por lo que no cualquier valor entero es necesariamente aceptado.

![Figura 5.6](../assets/figuras/figura-5-06.svg)

##### <a id="determinación-del-puerto-raíz"></a>Determinación del puerto raíz

Cada *switch* que no es raíz selecciona un puerto raíz (*Root Port*). Este puerto proporciona la ruta de menor costo hacia el *Root Bridge*. Si existen varias rutas con el mismo costo, STP aplica criterios de desempate ordenados: menor Bridge ID del emisor de la BPDU, menor Port ID del puerto emisor y, cuando todavía es necesario resolver un empate local, el identificador del puerto receptor. El orden exacto y los campos comparados deben interpretarse conforme a la versión del protocolo y la implementación, pero no basta con comparar únicamente el costo de ruta.

El *Root Bridge* no necesita seleccionar un puerto raíz, porque es el punto de referencia de la topología.

##### <a id="selección-de-puertos-designados"></a>Selección de puertos designados

En cada segmento de red se selecciona un puerto designado (*Designated Port*). Este puerto representa la mejor ruta hacia el *Root Bridge* para ese segmento y es el encargado de reenviar las tramas a través de él. La elección compara la información de ruta anunciada por los puentes conectados al segmento: menor costo hacia la raíz, menor Bridge ID del puente emisor y menor Port ID emisor cuando se requiere desempatar. En el propio *Root Bridge*, todos los puertos operativos que participan en la topología son puertos designados.

Los demás puertos que no desempeñan una función de reenvío quedan bloqueados o en un estado equivalente, de acuerdo con la versión del protocolo. En RSTP, los roles *Alternate* y *Backup* describen puertos que proporcionan caminos alternativos o redundantes, pero permanecen sin reenviar tráfico de usuario mientras no sean necesarios.

##### <a id="bloqueo-de-los-puertos-restantes"></a>Bloqueo de los puertos restantes

En STP clásico, los puertos que no son puertos raíz ni puertos designados se colocan en estado *Blocking*.

En ese estado no reenvían tráfico de usuario, pero pueden procesar información de control necesaria para mantener la topología libre de bucles.

#### <a id="estados-y-temporizadores-de-stp-ieee-802.1d"></a>Estados y temporizadores de STP (IEEE 802.1D)

STP clásico utiliza temporizadores para controlar el intercambio de información y las transiciones entre estados.

Los principales temporizadores predeterminados son:

- **Hello Time:** intervalo entre el envío de BPDU. Su valor predeterminado habitual es de 2 segundos.
- **Forward Delay:** duración de los estados *Listening* y *Learning*. Su valor predeterminado habitual es de 15 segundos para cada estado.
- **Max Age:** tiempo máximo durante el cual se considera válida determinada información BPDU recibida. Su valor predeterminado habitual es de 20 segundos.

En un escenario clásico de fallo indirecto, el tiempo de convergencia puede estimarse mediante:

![Fórmula](../assets/figuras/100045B3000019B0000002434DB48347.svg)

Sustituyendo los valores predeterminados:

![Fórmula](../assets/figuras/10003839000010DE0000021F76388D9E.svg)

Cuando el fallo es directo y se detecta inmediatamente la pérdida del enlace, puede no ser necesario esperar el temporizador Max Age.

En un escenario simplificado, el paso por *Listening* y *Learning* requiere:

![Fórmula](../assets/figuras/1000321400000ACE0000021FAF87A913.svg)

![Tabla 5.5. Estados de puerto de STP clásico (IEEE 802.1D).](../assets/figuras/tabla-5-05.svg)

Estos valores son estimaciones basadas en los temporizadores predeterminados de STP clásico. El tiempo real depende de la topología, del tipo de fallo, de la configuración y de la implementación.RSTP reduce considerablemente estos tiempos en condiciones compatibles, mediante mecanismos de negociación y detección de puertos de borde. La Tabla 5.5 resume los estados de puerto de STP clásico.

STP puede ser manipulado: un equipo conectado a un puerto de acceso podría enviar BPDU con una prioridad baja y convertirse en *Root Bridge*, desviando el tráfico. Para evitarlo, los *switches* ofrecen *PortFast* (los puertos de acceso pasan directamente a reenvío), *BPDU Guard* (deshabilita un puerto de acceso que recibe BPDU) y *Root Guard* (impide que un puerto reciba una BPDU superior y se convierta en raíz).

Para aumentar el ancho de banda entre *switches* sin que STP bloquee enlaces redundantes se agrupan varios enlaces físicos en uno lógico mediante *EtherChannel* o agregación de enlaces (IEEE 802.1AX, antes 802.3ad). El protocolo LACP negocia la agrupación y distribuye las tramas por *hash* de direcciones, de modo que cada flujo usa un único enlace miembro y se conserva el orden de las tramas.

#### <a id="tiempo-de-convergencia-de-stp"></a>Tiempo de convergencia de STP

En STP clásico, los temporizadores predeterminados pueden producir tiempos de convergencia del orden de 30 a 50 segundos en determinados escenarios.

El resultado real depende de la topología, del tipo de fallo, de los temporizadores configurados y de la implementación.

Por tanto, no debe interpretarse como un tiempo fijo garantizado.

Aunque estos tiempos eran aceptables en redes tradicionales, pueden resultar excesivos para aplicaciones sensibles a la latencia o que requieren una recuperación rápida ante fallos.

###### <a id="verificación-de-stp-en-linux"></a>Verificación de STP en Linux

```bash
Networking@SecOpsMX:~$ sudo brctl showstp br0
```

Ejemplo de salida:

```text
br0
bridge id 8000.001a2b3c4d5e
designated root 8000.000102030405
root port 1 path cost 4
max age 20.00 bridge max age 20.00
hello time 2.00 bridge hello time 2.00
forward delay 15.00 bridge forward delay 15.00
ageing time 300.00
hello timer 0.00 tcn timer 0.00
topology change timer 0.00 gc timer 0.00
flags

eth0 (1)
port id 8001 state forwarding
designated root 8000.000102030405 path cost 4
designated bridge 8000.000102030405 message age timer 0.00
designated port 8001 forward delay timer 0.00
designated cost 0 hold timer 0.00
flags

eth1 (2)
port id 8002 state blocking
designated root 8000.000102030405 path cost 4
designated bridge 8000.001122334455 message age timer 0.00
designated port 8002 forward delay timer 0.00
designated cost 4 hold timer 0.00
flags
```

El comando *brctl* pertenece al paquete *bridge-utils*, considerado obsoleto en muchas distribuciones modernas.

En sistemas actuales pueden utilizarse las herramientas *iproute2*, como:

```bash
Networking@SecOpsMX:~$ ip -d link show br0
Networking@SecOpsMX:~$ bridge link show
```

Además, puede consultarse el estado de STP mediante el sistema de archivos *sysfs*:

```bash
Networking@SecOpsMX:~$ cat /sys/class/net/br0/bridge/stp_state
1
```

La interpretación habitual es:

- *0*: STP deshabilitado.
- *1*: STP administrado por el propio puente del *kernel*.
- *2*: STP administrado por un proceso en espacio de usuario.

La disponibilidad y el comportamiento de estos mecanismos dependen de la configuración del puente y de las herramientas instaladas.

#### <a id="rstp"></a>RSTP

RSTP (*Rapid Spanning Tree Protocol*), definido originalmente en IEEE 802.1w e integrado posteriormente en IEEE 802.1D, fue desarrollado para mejorar los tiempos de convergencia de STP.

Puede converger en pocos segundos o incluso menos en determinadas topologías, aunque el resultado depende de la configuración, la topología y la compatibilidad de los equipos. Las principales mejoras introducidas por RSTP son:

- Incorporación de nuevos roles de puerto, como *Alternate* y *Backup*.
- Implementación de un mecanismo explícito de negociación entre *switches* adyacentes mediante el proceso *Proposal/Agreement*.
- Reducción de la dependencia de temporizadores durante determinadas transiciones controladas.
- Identificación de puertos de borde (*edge ports*), conectados directamente a dispositivos finales, que pueden pasar rápidamente al estado *Forwarding*.

RSTP mantiene compatibilidad con STP. Sin embargo, cuando un puerto RSTP detecta que el dispositivo conectado utiliza el protocolo STP clásico, puede adaptar su comportamiento para interoperar con él.

En ese enlace se pierden las ventajas de convergencia rápida que dependen del funcionamiento RSTP, aunque otros segmentos de la red pueden continuar operando con el protocolo rápido. Véase la Figura 5.7.

**Ejemplo de selección de puertos en una topología triangular.** Considérense tres switches A, B y C conectados entre sí formando un triángulo, con el mismo costo de enlace en los tres segmentos. Si A tiene el Bridge ID más bajo, se convierte en Root Bridge. B y C seleccionan como Root Port sus enlaces directos hacia A, porque ofrecen el menor costo de ruta a la raíz. En el segmento B–C, ambos anuncian el mismo costo hacia A; si el Bridge ID de B es menor que el de C, el puerto de B se convierte en Designated Port y el puerto de C queda como Alternate (o bloqueado en STP clásico). Si falla el enlace directo A–B, B puede utilizar el camino alternativo a través de C, sujeto al proceso de convergencia del protocolo. El ejemplo muestra que la selección no depende solo de la proximidad física, sino de los costos y los identificadores contenidos en las BPDU.

![Figura 5.7](../assets/figuras/figura-5-07.svg)

#### <a id="mstp"></a>MSTP

MSTP (*Multiple Spanning Tree Protocol*) es una evolución que permite mantener múltiples instancias de árbol de expansión independientes. Fue definido originalmente en IEEE 802.1s y posteriormente integrado en el estándar IEEE 802.1Q. Cada instancia MSTI (*Multiple Spanning Tree Instance*) puede asociarse con un grupo de VLAN y mantener una topología lógica propia.

La instancia 0, denominada IST (*Internal Spanning Tree*), forma parte del CIST (*Common and Internal Spanning Tree*) y proporciona la estructura común de árbol de expansión para la región MST.

Las VLAN que no se asignan explícitamente a otra instancia pueden permanecer asociadas a la instancia 0, según la configuración. Por ejemplo:

- MSTI 1 puede agrupar las VLAN 1–500.
- MSTI 2 puede agrupar las VLAN 501–1000.

De esta manera, pueden aprovecharse distintos enlaces redundantes para grupos diferentes de VLAN, en lugar de depender de una única topología de reenvío para todas ellas. La configuración de MSTP es más compleja que la de STP y RSTP, pero resulta útil en redes empresariales de gran escala que necesitan administrar numerosas VLAN y distribuir el tráfico mediante varias topologías lógicas. STP, RSTP y MSTP contribuyen a la estabilidad de las redes con redundancia física al evitar los bucles de capa 2 sin necesidad de retirar los enlaces redundantes.

![Tabla 5.6. Roles de puerto en STP y RSTP.](../assets/figuras/tabla-5-06.svg)

> **Nota.** Los estados y los temporizadores dependen del protocolo (STP, RSTP o MSTP) y de la implementación del fabricante.

Para comprender su funcionamiento y configuración es necesario considerar las prioridades, los costos de puerto, los roles de los puertos y la selección del *Root Bridge*. Véase la Tabla 5.6.

### <a id="dominios-de-broadcast"></a>5.5 DOMINIOS DE BROADCAST

En una red Ethernet, un dominio de *broadcast* es el conjunto de dispositivos que reciben una trama de difusión enviada por cualquiera de sus miembros, sin que esta deba atravesar un dispositivo que actúe como límite de capa 3.

En términos generales, las VLAN y los dispositivos que realizan enrutamiento delimitan los dominios de *broadcast*.

Un *switch* propaga las tramas de difusión dentro de la VLAN correspondiente.

En cambio, un *router* que enruta entre redes no reenvía normalmente las tramas Ethernet de *broadcast* de capa 2 a otra interfaz.

###### <a id="observación-de-tráfico-broadcast-en-linux"></a>Observación de tráfico broadcast en Linux

Para visualizar el tráfico de difusión que circula por una interfaz de red puede utilizarse *tcpdump*:

```bash
Networking@SecOpsMX:~$ sudo tcpdump -i eth0 broadcast -c 10
```

Ejemplo de salida:

```text
12:34:56.789012 00:1a:2b:3c:4d:5e > ff:ff:ff:ff:ff:ff, ethertype ARP (0x0806), length 42: Request who-has 192.168.1.1 tell 192.168.1.100, length 28

12:34:57.123456 00:1a:2b:3c:4d:5e > ff:ff:ff:ff:ff:ff, ethertype IPv4 (0x0800), length 342: 0.0.0.0.bootpc > 255.255.255.255.bootps: BOOTP/DHCP, Request from 00:1a:2b:3c:4d:5e, length 300
```

En el primer ejemplo se observa una solicitud ARP enviada mediante difusión para conocer la dirección MAC asociada a una dirección IPv4.

En el segundo se muestra una solicitud DHCP enviada a la dirección de difusión IPv4.

#### <a id="características-de-los-dominios-de-broadcast"></a>Características de los dominios de broadcast

Los dominios de difusión presentan las siguientes características:

- Los dispositivos que pertenecen al mismo dominio reciben las tramas *broadcast* que se distribuyen dentro de ese dominio.
- Los *switches* propagan las tramas *broadcast* por los puertos pertenecientes a la misma VLAN, excepto por el puerto de entrada.
- Sin segmentación mediante VLAN, los puertos de una misma red de capa 2 suelen pertenecer al mismo dominio de *broadcast*.
- Un *router* que realiza enrutamiento entre redes no reenvía normalmente una trama Ethernet *broadcast* de capa 2 a otra interfaz.
- Un *relay*, como un *relay* DHCP, puede recibir una solicitud local y retransmitir la información mediante otro mecanismo. Esto no equivale a propagar sin cambios la trama *broadcast* original.
- Los *firewalls* pueden funcionar en modo enrutado o transparente de capa 2, por lo que su comportamiento frente al tráfico de difusión depende de su modo de operación y de las reglas configuradas.

Cuanto mayor es un dominio de *broadcast*, mayor puede ser la cantidad de tráfico de difusión generado por protocolos como ARP, DHCP y algunos protocolos heredados, como NetBIOS.

Un volumen elevado de tráfico de difusión puede incrementar el consumo de ancho de banda y los recursos de procesamiento de los dispositivos finales.

#### <a id="segmentación-de-dominios-de-broadcast"></a>Segmentación de dominios de broadcast

Las VLAN constituyen el principal mecanismo de segmentación lógica para controlar y reducir el tamaño de los dominios de *broadcast*.

Como se explicó en la sección 5.2, cada VLAN constituye un dominio de difusión independiente.

El efecto de la segmentación sobre la seguridad y el rendimiento se representa en el **Anexo III**.

Al dividir una red física en varias VLAN, se reemplaza un único dominio de *broadcast* de gran tamaño por varios dominios más pequeños y controlados.

Esta segmentación puede aportar las siguientes ventajas:

- Reducir la propagación innecesaria de tramas de difusión.
- Limitar el impacto de determinadas tormentas de *broadcast*.
- Mejorar la organización lógica de la red.
- Facilitar la aplicación de políticas de seguridad.
- Simplificar la administración de grupos de dispositivos.

#### <a id="dominios-de-broadcast-y-dominios-de-colisión"></a>Dominios de broadcast y dominios de colisión

Aunque ambos conceptos están relacionados con el funcionamiento de las redes Ethernet, representan fenómenos diferentes.

Comparación entre dominio de broadcast y dominio de colisión Véase la Tabla 5.7.

Se puede utilizar *ip* para consultar la dirección de *broadcast* asociada a una interfaz:

```bash
Networking@SecOpsMX:~$ ip addr show eth0
2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc fq_codel state UP group default qlen 1000
    link/ether 00:1a:2b:3c:4d:5e brd ff:ff:ff:ff:ff:ff
    inet 192.168.1.100/24 brd 192.168.1.255 scope global dynamic noprefixroute eth0
       valid_lft 86395sec preferred_lft 86395sec
    inet6 fe80::21a:2bff:fe3c:4d5e/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
```

En este resultado:

- *ff:ff:ff:ff:ff:ff* es la dirección MAC de difusión Ethernet.
- *192.168.1.255* es la dirección de *broadcast* IPv4 correspondiente a la subred *192.168.1.0/24*.

![Tabla 5.7. Dominios de broadcast y dominios de colisión.](../assets/figuras/tabla-5-07.svg)

##### <a id="dominio-de-colisión"></a>Dominio de colisión

Un dominio de colisión es el conjunto de dispositivos que comparten un mismo medio de transmisión y en el que pueden producirse colisiones de tramas.

En redes modernas basadas en *switches* y enlaces *full-duplex*, cada puerto constituye un dominio de colisión independiente y no se producen colisiones en condiciones normales de operación.

En medios compartidos o enlaces *half-duplex*, varios dispositivos pueden competir por utilizar el mismo medio, por lo que sí pueden producirse colisiones.

###### <a id="verificación-del-modo-dúplex-y-la-velocidad-de-una-interfaz-en-linux"></a>Verificación del modo dúplex y la velocidad de una interfaz en Linux

Para comprobar la velocidad y el modo de operación de una interfaz de red puede utilizarse *ethtool*.

```bash
Networking@SecOpsMX:~$ ethtool eth0
```

Ejemplo de salida:

```text
Settings for eth0:
    Supported ports: [ TP ]
    Supported link modes: 10baseT/Half 10baseT/Full
                          100baseT/Half 100baseT/Full
                          1000baseT/Full
    Supported pause frame use: Symmetric
    Supports auto-negotiation: Yes
    Advertised auto-negotiation: Yes
    Speed: 1000Mb/s
    Duplex: Full
    Port: Twisted Pair
    Auto-negotiation: on
    Link detected: yes
```

Las líneas más importantes para esta verificación son:

- **Speed:** muestra la velocidad de enlace negociada.
- **Duplex:** indica si la interfaz funciona en modo *full-duplex* o *half-duplex*.
- **Auto-negotiation:** indica si se encuentra habilitada la negociación automática.
- **Link detected:** indica si el sistema detecta un enlace físico activo.

En el ejemplo, la interfaz opera a 1000 Mb/s en modo *full-duplex*. Este modo permite transmitir y recibir simultáneamente y elimina las colisiones en ese enlace.

![Figura 5.8](../assets/figuras/figura-5-08.svg)

##### <a id="dominio-de-broadcast"></a>Dominio de broadcast

Un dominio de *broadcast* es el conjunto de dispositivos que reciben las tramas de difusión dentro de una misma VLAN. Su alcance está definido por la segmentación lógica de la red y no por la existencia de un medio físico compartido.

Por este motivo, dentro de un mismo dominio de *broadcast* pueden existir múltiples dominios de colisión. Esta situación es habitual en las redes Ethernet conmutadas. La Figura 5.8 contrasta ambos tipos de dominio.

Mantener un tamaño adecuado de los dominios de *broadcast* es importante para el rendimiento y la administración de la red. Las VLAN y el *subnetting* IP suelen implementarse de manera conjunta.

Habitualmente, cada VLAN se asocia con una subred IP diferente, mientras que el *router* o *gateway* proporciona el enrutamiento entre ellas. Sin embargo, una VLAN y una subred IP no son conceptos equivalentes: la VLAN delimita un dominio de capa 2 y la subred define un espacio de direccionamiento de capa 3.

###### 
