### <a id="sistema-gráfico"></a>SISTEMA GRÁFICO

#### <a id="justificación-del-sistema-gráfico"></a>Justificación del sistema gráfico

La familia de diagramas de esta obra responde a un sistema de diseño desarrollado mediante un proceso iterativo, orientado a establecer un lenguaje visual coherente, reconocible y funcional para la representación de conceptos, componentes, arquitecturas y procesos propios de las redes de computadoras.

Su construcción no se limita a criterios estéticos. Cada recurso gráfico cumple una función dentro de la comunicación técnica: organizar la información, diferenciar los elementos representados, establecer relaciones entre ellos y facilitar la comprensión de los escenarios descritos. La identidad visual común permite reconocer los diagramas como parte de un mismo sistema, incluso cuando sus estructuras y objetivos de representación son diferentes.

El sistema se fundamenta en cuatro principios: consistencia, diferenciación, jerarquía y legibilidad. La consistencia mantiene una identidad visual compartida; la diferenciación permite distinguir funciones y categorías; la jerarquía orienta la lectura hacia los elementos relevantes; y la legibilidad favorece la interpretación de la información en el contexto de la página impresa.

##### <a id="estructura-y-coherencia-visual"></a>Estructura y coherencia visual

Los diagramas se construyen a partir de criterios modulares que permiten adaptar su composición a la naturaleza de cada contenido sin perder la continuidad visual del conjunto. Por ello, la unidad de la familia no depende de que todas las representaciones compartan una disposición idéntica, sino de la aplicación coordinada de recursos gráficos y convenciones comunes.

La organización espacial establece niveles de importancia entre los componentes principales, los elementos secundarios y las relaciones que los vinculan. La disposición de los elementos, los conectores y las etiquetas contribuye a expresar estructuras, dependencias, secuencias operativas y flujos de información. Estos recursos se emplean de acuerdo con su función comunicativa, evitando que los elementos ornamentales interfieran con la lectura técnica.

El color, la iconografía y la tipografía actúan como recursos complementarios. El color permite establecer asociaciones visuales; los símbolos facilitan el reconocimiento de dispositivos, servicios y funciones; y la tipografía proporciona continuidad formal a los textos incorporados en los diagramas. La combinación de estos recursos distribuye la información entre distintos códigos visuales, de manera que su interpretación no dependa exclusivamente de uno de ellos.

La iconografía se desarrolla mediante gráficos vectoriales SVG y geometría básica, con el propósito de mantener un tratamiento visual homogéneo y controlar directamente la construcción de los símbolos. Este procedimiento permite prescindir de bibliotecas externas de iconos y adaptar cada representación a las necesidades específicas del contenido técnico.

##### <a id="criterios-de-representación-técnica"></a>Criterios de representación técnica

La familia gráfica toma como referencia las convenciones de representación utilizadas en el ámbito de las redes de computadoras y la documentación de infraestructuras tecnológicas.

Los diagramas representan componentes, conexiones, topologías, flujos de operación y escenarios de diagnóstico mediante composiciones ajustadas a la información que se desea comunicar.

La intención es favorecer una lectura técnica ordenada, en la que los elementos representados y sus relaciones puedan identificarse sin ambigüedad visual innecesaria.

Las decisiones de composición buscan equilibrar la densidad de información con la claridad de lectura, manteniendo la función explicativa del diagrama por encima de cualquier propósito decorativo. Estas referencias constituyen un marco de coherencia y familiaridad visual; no implican que la familia reproduzca íntegramente un único estándar de representación. Cada diagrama se adapta al objetivo didáctico y técnico correspondiente, dentro de los criterios comunes establecidos para el conjunto.

##### <a id="tipografía-y-continuidad-visual"></a>Tipografía y continuidad visual

La familia tipográfica Chakra Petch forma parte de la identidad visual de los diagramas. Su incorporación proporciona continuidad entre las etiquetas, los encabezados y los demás textos integrados en las representaciones.

La tipografía procede de la distribución de Chakra Petch disponible a través de Google Fonts y está sujeta a la licencia SIL Open Font License, versión 1.1 (OFL-1.1). Durante el proceso de producción gráfica se emplean mecanismos de incorporación de la fuente destinados a preservar su disponibilidad y su representación en los recursos exportados.

El uso de Chakra Petch no implica afiliación ni respaldo por parte de sus autores o de Google Fonts.

##### <a id="construcción-y-preparación-para-la-publicación"></a>Construcción y preparación para la publicación

Los diagramas se construyen originalmente en formato SVG, que permite definir sus elementos mediante geometría vectorial y mantener un control preciso sobre su composición. Para su incorporación al documento se generan versiones PNG a partir de los originales, mediante un proceso de rasterización que establece las dimensiones de salida y aplica criterios de suavizado para la representación de los elementos gráficos.

Este procedimiento permite disponer de recursos gráficos independientes para su integración editorial, conservando los archivos SVG como originales de construcción. La incorporación de la tipografía durante la exportación reduce la dependencia de que la fuente se encuentre instalada en el entorno de conversión.

La exportación se realiza mediante JavaScript y las API estándar del navegador, sin recurrir a bibliotecas externas para la serialización del SVG y su rasterización. Esta solución mantiene el procedimiento de producción autocontenido y facilita la generación de los recursos gráficos destinados a la publicación.

En conjunto, la familia de diagramas constituye un sistema de representación concebido para integrar precisión técnica, organización visual y continuidad gráfica. Su función es complementar las explicaciones de la obra, hacer visibles las relaciones entre los componentes de una infraestructura y facilitar la interpretación de arquitecturas, procedimientos y escenarios de operación de redes.

##### 
