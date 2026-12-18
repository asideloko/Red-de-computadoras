# <a id="tema-13"></a>TEMA 13

## <a id="monitoreo-y-diagnóstico-de-redes"></a>MONITOREO Y DIAGNÓSTICO DE REDES

El monitoreo y el diagnóstico de redes comprenden el conjunto de técnicas, herramientas y procedimientos destinados a observar, medir, analizar y evaluar el comportamiento de una infraestructura de comunicaciones.

Operar las arquitecturas estudiadas en los temas anteriores exige comprobar que funcionan conforme a su diseño y a los niveles de servicio esperados. El monitoreo y el diagnóstico proporcionan la evidencia necesaria para hacerlo; por ello, las mediciones y observaciones deben preceder a cualquier acción correctiva.

Estas actividades contribuyen a mantener la disponibilidad, el rendimiento, la estabilidad y la seguridad de la red. Permiten detectar anomalías, identificar degradaciones del servicio e investigar incidencias antes de que afecten a los usuarios o a las aplicaciones. La Figura 13.1 presenta el mapa de los subtemas que se estudian.

![Figura 13.1](../assets/figuras/figura-13-01.svg)

El monitoreo puede realizarse de forma pasiva, mediante la observación del tráfico, las métricas y los eventos que genera la infraestructura, o de forma activa, mediante la generación de tráfico de prueba para evaluar el comportamiento de enlaces y dispositivos.

![Tabla 13.1. Métricas comunes de monitoreo.](../assets/figuras/tabla-13-01.svg)

> **Nota:** *ping* permite comprobar la respuesta a mensajes ICMP y medir el tiempo de ida y vuelta (RTT), pero no demuestra por sí solo que una aplicación esté disponible. La disponibilidad debe verificarse mediante pruebas específicas del servicio correspondiente.

El diagnóstico complementa este proceso mediante la investigación sistemática de las causas de los problemas de conectividad, rendimiento o seguridad. La Figura 13.2 compara ambos enfoques.

Desde una perspectiva operativa, el monitoreo consiste en la recolección sistemática, continua o periódica, de métricas, eventos y registros procedentes de dispositivos, aplicaciones y servicios de red.

El diagnóstico utiliza esa información para determinar el origen de una falla o de una desviación respecto al comportamiento esperado. Cuando la evidencia lo permite, el análisis busca identificar la causa raíz y establecer las acciones necesarias para corregir el problema.

Las métricas más comunes, presentadas en la Tabla 13.1, incluyen la utilización de ancho de banda, la latencia, el *jitter*, la pérdida de paquetes, los errores de interfaz, la disponibilidad de dispositivos, el tiempo de respuesta de aplicaciones y los eventos de seguridad.

Una estrategia efectiva de monitoreo combina herramientas de observación en tiempo real, análisis de tráfico, pruebas activas de rendimiento y plataformas centralizadas de recopilación y correlación de eventos.

El monitoreo continuo suele apoyarse en tres fuentes de datos. SNMP (UDP 161, y UDP 162 para las notificaciones *trap*) consulta variables de los dispositivos identificadas por OID y descritas en MIB, como los contadores de interfaz o el uso de CPU y memoria; SNMPv1 y SNMPv2c se autentican solo con una *community string* en texto claro, por lo que se recomienda SNMPv3, que ofrece autenticación y cifrado. Syslog (UDP 514, o TCP con TLS) centraliza los mensajes de eventos, clasificados por facilidad y por severidad (de 0, emergencia, a 7, depuración). NetFlow, IPFIX y sFlow exportan registros de flujos (origen, destino, puertos y bytes) que permiten identificar quién consume el ancho de banda y detectar patrones anómalos.

Estos datos se recogen y se visualizan con plataformas como Zabbix, Nagios, PRTG, LibreNMS o la combinación de Prometheus y Grafana. Su eficacia depende de establecer una línea base del comportamiento normal y de definir umbrales de alerta (por ejemplo, una utilización sostenida superior al 80 % o una pérdida de paquetes mayor al 1 %) para generar alertas útiles sin exceso de falsos positivos. Además, todos los dispositivos deben sincronizarse mediante NTP: sin una referencia de tiempo común no es posible correlacionar eventos de distintos sistemas.

**Flujo general de diagnóstico**

1.  **Definir el síntoma:** qué falla, desde dónde y desde cuándo.
2.  **Establecer el alcance:** a quién y a qué servicios afecta.
3.  **Probar por capa o punto de la ruta:** enlace, IP, enrutamiento, nombres, servicio.
4.  **Recopilar evidencia:** salidas de comandos, capturas y métricas.
5.  **Formular una hipótesis** que explique la evidencia.
6.  **Validar:** realizar una prueba que confirme o descarte la hipótesis, cambiando una variable a la vez.
7.  **Registrar** los hallazgos y las acciones realizadas.
8.  **Confirmar la recuperación** del servicio desde el punto de vista del usuario.

### <a id="ping-traceroute-y-nslookup"></a>13.1 PING, TRACEROUTE Y NSLOOKUP

*Ping*, *traceroute* (o *tracert*, según el sistema operativo) y *nslookup* son herramientas habituales de diagnóstico. Su disponibilidad, sintaxis y opciones pueden variar según la implementación y el sistema; algunas requieren instalar paquetes adicionales.

Estas herramientas permiten comprobar la respuesta de un destino, explorar el camino que siguen las sondas hacia él y consultar la resolución de nombres.

Sus resultados deben interpretarse considerando los filtros, las políticas de ICMP y las particularidades de cada implementación.

#### <a id="ping"></a>Ping

*Ping* utiliza el protocolo ICMP (*Internet Control Message Protocol*) para comprobar la alcanzabilidad de un destino y medir el tiempo necesario para enviar un mensaje y recibir su respuesta.

En IPv4, su funcionamiento se basa en el envío de mensajes ICMP *Echo Request* (tipo 8) y la recepción de respuestas ICMP *Echo Reply* (tipo 0), como se muestra en la Figura 13.3. En IPv6 se utilizan los mensajes equivalentes de ICMPv6: *Echo Request* (tipo 128) y *Echo Reply* (tipo 129).

![Figura 13.2](../assets/figuras/figura-13-02.svg)

##### <a id="proceso-de-operación"></a>Proceso de operación

- El origen envía uno o varios mensajes ICMP al destino.
- Si el destino permite y procesa la solicitud, responde utilizando el identificador y el número de secuencia correspondientes.
- El origen calcula el tiempo transcurrido entre el envío y la recepción de cada respuesta.
- Se registran los paquetes enviados, las respuestas recibidas, las pérdidas observadas y los tiempos de respuesta.

##### <a id="principales-métricas-obtenidas"></a>Principales métricas obtenidas

- Tiempo mínimo, máximo y promedio de ida y vuelta (RTT).
- Variación de los tiempos de respuesta.
- Porcentaje de pérdida de paquetes o de respuestas.
- Confirmación de alcanzabilidad ICMP del destino.

Ejemplo:

```bash
Networking@SecOpsMX:~$ ping 8.8.8.8
```

![Figura 13.3](../assets/figuras/figura-13-03.svg)

##### <a id="consideraciones-importantes"></a>Consideraciones importantes

- Algunos dispositivos bloquean o limitan los mensajes ICMP mediante *firewalls* y políticas de seguridad.
- Un destino puede estar operativo aunque no responda a *ping*.
- La ausencia de respuesta no siempre implica una falla de conectividad.
- El RTT representa el tiempo de ida y vuelta de la sonda; no equivale a una medición directa de la latencia unidireccional.

#### <a id="traceroute-tracert-en-windows"></a>Traceroute (tracert en Windows)

*Traceroute* permite identificar los dispositivos intermedios que responden a las sondas enviadas hacia un destino. Para ello, incrementa progresivamente el TTL (*Time To Live*) en IPv4 o el *Hop Limit* en IPv6. Cuando un *router* descarta un paquete porque ese valor llega a cero, puede generar un mensaje ICMP de tiempo excedido. La Figura 13.4 muestra el procedimiento.

- Se envía una sonda con TTL igual a 1.
- El primer *router* reduce el TTL a cero y, si la política de red lo permite, responde con un mensaje ICMP *Time Exceeded*.
- El origen registra la dirección IP del *router* que respondió.
- Se incrementa progresivamente el TTL o *Hop Limit* y se envían nuevas sondas para identificar los siguientes saltos.
- El proceso continúa hasta alcanzar el destino o hasta llegar al límite de saltos establecido por la herramienta.

El resultado muestra la secuencia de dispositivos intermedios que respondieron, el tiempo de respuesta de cada salto y posibles indicios de problemas de conectividad o rendimiento. Ejemplos:

```bash
Networking@SecOpsMX:~$ traceroute 8.8.8.8 # Linux/macOS
tracert 8.8.8.8 # Windows
```

> **Nota técnica:** en Linux y macOS, *traceroute* suele utilizar sondas UDP a puertos altos de forma predeterminada, aunque puede utilizar ICMP o TCP según la implementación y las opciones. En Windows, *tracert* utiliza sondas ICMP.

Algunas implementaciones envían tres sondas por cada valor de TTL o *Hop Limit*, aunque el número y el tipo de sondas pueden configurarse.

Un salto marcado con *\** indica que no se recibió una respuesta dentro del tiempo de espera establecido. Esto no demuestra por sí solo una falla, porque algunos *routers* limitan o priorizan la generación de mensajes ICMP.

Del mismo modo, una latencia elevada en un salto intermedio no demuestra congestión en ese punto. Debe compararse con las mediciones de los saltos posteriores y del destino final. También debe considerarse que las rutas pueden ser asimétricas y que algunas redes distribuyen las sondas entre caminos diferentes.

![Figura 13.4](../assets/figuras/figura-13-04.svg)

##### <a id="aplicaciones-prácticas"></a>Aplicaciones prácticas

- Localizar posibles fallas de conectividad.
- Detectar rutas ineficientes o inesperadas.
- Analizar incrementos de latencia.
- Identificar posibles problemas de enrutamiento.
- Observar qué dispositivos intermedios responden a las sondas.

#### <a id="nslookup"></a>Nslookup

*Nslookup* es una herramienta de consulta DNS utilizada para verificar la resolución de nombres y diagnosticar problemas relacionados con los servidores DNS.

Permite consultar distintos tipos de registros directamente desde un servidor DNS específico o utilizando la configuración de resolución del sistema.

> **Nota:** *nslookup* continúa disponible en numerosos sistemas. En entornos Unix y Linux, *dig* suele utilizarse para diagnósticos DNS más detallados, porque permite controlar de forma explícita los tipos de consulta, los servidores y otras opciones. La disponibilidad de ambas herramientas depende del sistema y de los paquetes instalados.

Las consultas habituales son:

- *nslookup www.ejemplo.com*: consulta el registro A (IPv4) de un nombre de dominio.
- *nslookup -type=AAAA www.ejemplo.com*: consulta el registro AAAA (IPv6).
- *nslookup -type=MX ejemplo.com*: consulta los registros MX, que identifican los servidores de correo del dominio.
- *nslookup 8.8.8.8*: realiza una consulta de resolución inversa para obtener el registro PTR asociado a la dirección IP, si existe.

##### <a id="aplicaciones-de-diagnóstico-dns"></a>Aplicaciones de diagnóstico DNS

- Verificar el funcionamiento de servidores DNS.
- Detectar errores de resolución de nombres.
- Validar los registros DNS publicados.
- Comprobar la disponibilidad de los cambios DNS desde distintos servidores de consulta.

![Tabla 13.2. Herramientas de monitoreo y diagnóstico.](../assets/figuras/tabla-13-02.svg)

> **Nota:** *iperf3* mide el rendimiento entre los extremos y bajo las condiciones de la prueba. No mide directamente la capacidad física nominal del enlace ni la utilización global de la red de producción.

La comprobación de cambios DNS debe considerar los tiempos de vida (TTL), las cachés de los servidores y la configuración de delegación. Por ello, un cambio no necesariamente será visible de forma inmediata desde todos los puntos de consulta.

*Ping*, *traceroute* y *nslookup* siguen siendo herramientas básicas para administradores de red, ingenieros de infraestructura y especialistas en soporte, porque permiten investigar problemas de conectividad, rutas y resolución de nombres antes de recurrir a herramientas de análisis más avanzadas.

La Tabla 13.2 resume las herramientas de monitoreo y diagnóstico que se estudian.

El uso combinado de *ping*, *traceroute* y *nslookup* para investigar problemas de conectividad, rutas y resolución de nombres se ilustra en el **Anexo VI**.

### <a id="mtr"></a>13.2 MTR

*MTR* combina las funciones de *ping* y *traceroute*, proporcionando estadísticas continuas sobre los saltos de una ruta de red. Esta herramienta de diagnóstico envía sondas a distintos valores de TTL o *Hop Limit* y recopila las respuestas de los dispositivos intermedios y del destino. Según la implementación y las opciones utilizadas, puede emplear paquetes ICMP, UDP o TCP.

A partir de las respuestas recibidas, calcula estadísticas como pérdida de respuestas, RTT mínimo, máximo y promedio, así como desviación estándar. Estas mediciones permiten observar el comportamiento de la ruta a lo largo del tiempo. Las métricas de un salto intermedio deben interpretarse con cautela, porque algunos *routers* limitan o priorizan las respuestas de los mensajes de control sin afectar necesariamente al tráfico que reenvían.

#### <a id="funcionamiento-1"></a>Funcionamiento

- Ejecuta un seguimiento inicial de la ruta mediante sondas con valores de TTL o *Hop Limit* progresivos.
- Envía nuevas sondas para obtener mediciones de los saltos identificados.
- Registra las respuestas recibidas y calcula estadísticas de latencia y pérdida.
- Actualiza los resultados dinámicamente durante la prueba.

![Figura 13.5](../assets/figuras/figura-13-05.svg)

#### <a id="interpretación"></a>Interpretación

La Tabla 13.3 asocia cada resultado de *MTR* con una interpretación posible y con la consideración que debe acompañar su análisis.

La Figura 13.5 contrasta dos patrones de pérdida: el que se limita a un salto y el que continúa en los saltos posteriores.

> **Lectura de la pérdida.** Si la pérdida aparece solo en un salto intermedio y no persiste en los saltos posteriores ni en el destino, suele reflejar una limitación de la tasa de respuestas ICMP (*rate limiting*) de ese equipo y no necesariamente una pérdida de tránsito.

![Tabla 13.3. Interpretación de los resultados de MTR.](../assets/figuras/tabla-13-03.svg)

#### <a id="ventaja-principal"></a>Ventaja principal

Permite realizar un análisis temporal continuo de la ruta, a diferencia de una ejecución aislada de *traceroute*.

Esto facilita la observación de variaciones y anomalías que pueden aparecer durante una prueba prolongada.

### <a id="wireshark"></a>13.3 WIRESHARK

*Wireshark* es un analizador de protocolos de red que permite capturar y examinar paquetes en tiempo real o analizar capturas almacenadas en archivos *pcap*. Ofrece una inspección detallada de los protocolos que intervienen en las distintas capas de comunicación.

#### <a id="capacidades"></a>Capacidades

- Captura de tráfico de red en vivo.
- Filtros de visualización para localizar paquetes específicos (por ejemplo, *ip.src == 192.168.1.1* o *tcp.port == 443*).
- Decodificación y análisis de protocolos.
- Seguimiento de flujos TCP y UDP.
- Estadísticas de tráfico y conversaciones entre dispositivos.
- Inspección de campos de protocolos y secuencias de comunicación.

> **Precauciones de captura.** Antes de capturar deben considerarse el punto de observación, los permisos necesarios, la presencia de datos sensibles, el efecto del cifrado y del *offloading* de la NIC (véase el Tema 3) y la posible pérdida de paquetes durante la captura.

#### <a id="aplicaciones"></a>Aplicaciones

- Diagnóstico de retransmisiones TCP, pérdidas observadas y errores de comunicación.
- Análisis de seguridad, como actividad de escaneo, consultas DNS anómalas y tráfico sospechoso.
- Depuración de aplicaciones y servicios.
- Estudio del funcionamiento de protocolos de red.
- Análisis de archivos de captura obtenidos mediante herramientas como *tcpdump*.

#### <a id="limitaciones-5"></a>Limitaciones

- La captura de tráfico requiere privilegios suficientes o permisos específicos, según el sistema operativo y la configuración de la herramienta. El análisis de archivos de captura existentes puede realizarse sin los privilegios necesarios para capturar tráfico en vivo.
- Puede perder paquetes en redes de alto tráfico cuando los recursos o los mecanismos de captura resultan insuficientes.
- La visibilidad del tráfico depende del punto donde se realiza la captura y de las interfaces o mecanismos de observación disponibles.
- El tráfico cifrado puede permitir observar metadatos y características de la comunicación, pero no necesariamente su contenido. La inspección del contenido requiere condiciones adicionales, como disponer de los mecanismos o las claves de descifrado correspondientes.
- Existe riesgo de exposición de datos sensibles cuando se capturan comunicaciones sin cifrar o se almacenan archivos de captura sin controles adecuados.

La captura y el análisis de tráfico con *Wireshark*, incluyendo filtros y decodificación por protocolo, se representa en el **Anexo VII**.

### <a id="tcpdump"></a>13.4 TCPDUMP

*Tcpdump* es una herramienta de captura de paquetes desde la línea de comandos, basada en la biblioteca *libpcap*. Permite realizar capturas de manera eficiente en sistemas sin interfaz gráfica y seleccionar el tráfico mediante expresiones de filtrado. Los archivos de captura generados pueden analizarse posteriormente con herramientas como *Wireshark*.

###### <a id="sintaxis"></a>Sintaxis

```bash
Networking@SecOpsMX:~$ tcpdump -i eth0 -c 1000 -w captura.pcap
Networking@SecOpsMX:~$ tcpdump -i any -n host 8.8.8.8
Networking@SecOpsMX:~$ tcpdump -i eth0 tcp port 443
```

![Tabla 13.4. Opciones principales de tcpdump.](../assets/figuras/tabla-13-04.svg)

> **Reproducibilidad.** Las capturas requieren privilegios elevados. Debe identificarse la interfaz correcta; la interfaz *any* no está disponible en todas las plataformas y cambia el tipo de encabezado de enlace capturado.

En estos ejemplos:

- El primer comando captura hasta 1 000 paquetes desde la interfaz *eth0* y los guarda en *captura.pcap*.
- El segundo captura tráfico relacionado con la dirección IP *8.8.8.8*, sin realizar conversión de direcciones y puertos a nombres. La interfaz *any* está disponible en Linux y en otras plataformas compatibles.
- El tercero captura tráfico TCP relacionado con el puerto 443 desde la interfaz *eth0*.

#### <a id="opciones-y-filtros"></a>Opciones y filtros

Las opciones de *tcpdump* determinan desde dónde se captura el tráfico, qué paquetes se procesan y cómo se presenta o almacena la información. La Tabla 13.4 resume las opciones principales.

La herramienta también admite expresiones de filtrado para seleccionar paquetes según direcciones IP, protocolos, puertos y otros campos. La captura requiere los permisos necesarios sobre la interfaz de red y debe realizarse de acuerdo con las políticas de seguridad correspondientes.

### <a id="iperf"></a>13.5 IPERF

*Iperf3* es una herramienta de medición activa del rendimiento de red que permite evaluar el *throughput* entre dos extremos. Opera mediante un modelo cliente-servidor, como se representa en la Figura 13.6. El servidor se inicia con *iperf3 -s*, mientras que el cliente establece la conexión con *iperf3 -c* y especifica la dirección del servidor.

La herramienta permite realizar pruebas TCP, UDP y, según la versión y la compilación, SCTP. Las mediciones representan el rendimiento obtenido bajo las condiciones de la prueba, por lo que dependen de los extremos, la configuración, el protocolo y el estado de la red.

![Figura 13.6](../assets/figuras/figura-13-06.svg)

#### <a id="aplicaciones-1"></a>Aplicaciones

- Validación del rendimiento de enlaces WAN.
- Pruebas de rendimiento disponible entre dos extremos.
- Comparación del comportamiento de rutas o tecnologías de red.
- Evaluación de la transmisión mediante TCP y UDP.
- Comprobación de la capacidad de respuesta de una conexión bajo condiciones controladas.

#### <a id="parámetros"></a>Parámetros

Los parámetros de *iperf3* definen el rol de cada extremo y las condiciones de la prueba, como el protocolo utilizado, la tasa objetivo, la duración y el número de flujos paralelos. La Tabla 13.5 resume los principales.

![Tabla 13.5. Parámetros principales de iperf3.](../assets/figuras/tabla-13-05.svg)

##### <a id="métricas"></a>Métricas

- **TCP:** *throughput* medido, cantidad de datos transferidos y retransmisiones. La salida puede incluir otras métricas según la versión y la plataforma.
- **UDP:** tasa de transmisión, pérdida de datagramas, *jitter* y *throughput* recibido.

#### <a id="limitaciones-6"></a>Limitaciones

El modo estándar realiza la transmisión en una sola dirección. La opción *-R* invierte el sentido de la prueba, mientras que *–bidir* permite realizar pruebas simultáneas en ambos sentidos, siempre que la versión instalada admita esta opción.

Los resultados no representan necesariamente el rendimiento de todas las aplicaciones ni la capacidad física nominal del enlace. También pueden verse afectados por la capacidad de procesamiento de los equipos, la configuración de la prueba, el tráfico concurrente y otros factores de la infraestructura.

Las pruebas deben planificarse de forma que su volumen de tráfico no afecte indebidamente a los servicios de producción.

**Lista de verificación para una prueba con iperf**

- [ ] Servidor iniciado y alcanzable desde el cliente (puerto y *firewall*).
- [ ] Cliente configurado: protocolo (TCP o UDP), dirección del flujo y duración.
- [ ] Número de flujos paralelos definido.
- [ ] Carga concurrente en el enlace identificada.
- [ ] Prueba repetida varias veces para evaluar la variación.
- [ ] Resultados, condiciones y versión de la herramienta registrados.

### <a id="siem"></a>13.6 SIEM

SIEM (*Security Information and Event Management*) es una plataforma que centraliza la recolección, normalización, correlación y análisis de eventos de seguridad generados por la infraestructura de red, los servidores y las aplicaciones.

El concepto combina funciones de SIM (*Security Information Management*) y SEM (*Security Event Management*). Su objetivo es reunir información procedente de distintas fuentes para identificar patrones, detectar actividades sospechosas y facilitar la investigación de incidentes.

#### <a id="funcionalidades"></a>Funcionalidades

- Recolección de *logs* y eventos mediante mecanismos como *syslog*, agentes, conectores y APIs.
- Integración de eventos de infraestructura, incluidas notificaciones SNMP cuando se incorporan mediante los mecanismos compatibles.
- Normalización de eventos para facilitar su análisis conjunto.
- Correlación de patrones de actividad potencialmente maliciosa.
- *Dashboards* y herramientas de visualización.
- Generación de alertas y notificaciones.
- Almacenamiento histórico de registros para auditoría e investigación.
- Búsqueda y análisis de eventos procedentes de distintas fuentes.

La normalización permite presentar los datos de diferentes sistemas con estructuras consistentes. Para correlacionar correctamente eventos de distintas fuentes, también es importante mantener una referencia temporal coherente mediante mecanismos de sincronización de reloj.

###### <a id="ejemplos-de-correlación"></a>Ejemplos de correlación

Un SIEM aporta valor cuando relaciona eventos que, por separado, podrían parecer inocuos. La Tabla 13.6 presenta ejemplos de patrones que pueden investigarse mediante correlación.

#### <a id="limitaciones-7"></a>Limitaciones

- La implementación y configuración pueden presentar una complejidad elevada.
- Los costos de licenciamiento, almacenamiento y procesamiento pueden ser importantes y dependen del volumen de eventos y de la solución utilizada.
- Requiere personal con conocimientos especializados para configurar reglas, analizar alertas e investigar incidentes.
- La calidad de los resultados depende de la cobertura, integridad y calidad de los registros recibidos.
- Una configuración inadecuada puede generar alertas excesivas, falsos positivos o eventos relevantes que no se detecten.

![Tabla 13.6. Ejemplos de correlación en un SIEM.](../assets/figuras/tabla-13-06.svg)

La arquitectura de un SIEM y su integración con fuentes de red, servidores y aplicaciones se muestra en el **Anexo VIII**.

**Nota:** los eventos son indicadores que requieren correlación y contexto. Un incremento de tráfico ICMP o una conexión a un dominio desconocido no demuestra por sí solo un ataque o un compromiso. La identificación de incidentes exige contrastar las alertas con otras fuentes de información y con el comportamiento esperado de la infraestructura.

**Ciclo de atención de una alerta**

1.  **Triage:** priorizar según el activo afectado y el contexto.
2.  **Correlación:** relacionar el evento con otros registros.
3.  **Validación:** confirmar si es un incidente real o un falso positivo.
4.  **Documentación:** registrar la evidencia y las decisiones.
5.  **Escalamiento:** derivar al equipo responsable cuando corresponda.

Una alerta es un indicador, no una conclusión; el análisis debe apoyarse en evidencia y evitar atribuciones especulativas.
