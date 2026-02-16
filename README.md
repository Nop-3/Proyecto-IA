Autor: [Miguel Palomino] Proyecto  - Desarrollo Web con IA
________________________________________
1. Descripción del Proyecto
El objetivo de este desarrollo fue crear una aplicación web SPA (Single Page Application) para gestionar las reservas de una empresa de servicios. El reto principal no fue solo la interfaz visual, sino construir una arquitectura lógica completa (frontend) que simulara el comportamiento de un backend real, utilizando localStorage para la persistencia de datos.
El sistema resuelve tres necesidades puntuales a través de roles diferenciados:
1.	Administración: Control total y visión estadística del negocio.
2.	Operación: Gestión rápida del día a día (agenda).
3.	Cliente: Autogestión de citas y consultas.
2. Decisiones de Arquitectura
Para evitar el "código espagueti" típico de proyectos que crecen rápido, decidí implementar una arquitectura modular basada en el patrón MVC (Modelo-Vista-Controlador), pero adaptado al navegador.
•	Separación de Responsabilidades: En lugar de tener un archivo gigante script.js, dividí la lógica por roles. Tengo un admin.js para la gestión pesada, un operator.js optimizado para la velocidad y un client.js para la experiencia de usuario final.
•	La "Base de Datos" (Storage): Creé una capa de abstracción en el archivo storage.js. Ninguna vista toca el localStorage directamente; todo pasa por funciones como getReservations() o saveUser(). Esto permite que, si mañana quisiéramos conectar una base de datos real (como Firebase), solo tendríamos que cambiar ese archivo y el resto del sistema seguiría funcionando igual.
•	Seguridad Frontend: Implementé un "Guardia" (auth.js) que se ejecuta antes de cargar cualquier HTML. Si intentas entrar al panel de admin sin serlo, el sistema te expulsa al login.
3. Ingeniería de Prompts (Uso de IA)
Para acelerar el desarrollo y asegurar buenas prácticas, utilicé Inteligencia Artificial como un "Arquitecto Senior" de apoyo. A continuación, documento los 10 prompts clave que guiaron la construcción del software:



Prompt inicial : "Hola, voy a desarrollar mi proyecto final: un Sistema de Reservas Empresarial. Tengo como requisito usar tecnologías estándar (HTML5, Bootstrap y JavaScript Vanilla) y debo guardar toda la información en el navegador (localStorage) ya que no usaremos base de datos externa por ahora.
El sistema debe manejar tres roles distintos:
•	Administrador: Puede ver estadísticas, gestionar todas las reservas y crear usuarios.*
•	Operador: Se encarga de la agenda diaria, confirmar citas y reprogramarlas.*
•	Cliente: Debe poder registrarse, iniciar sesión y pedir nuevas reservas.*



1. Estructura y Datos
Prompt 1 (Diseño de la Base de Datos): "Estoy creando un sistema de reservas que guardará todo en el navegador del usuario. ¿Cómo debería organizar la información en formato JSON para guardar los 'usuarios' y las 'reservas' de forma ordenada y que sea fácil de consultar después?"
Prompt 2 (Datos de Prueba): "Necesito que, cuando se abra la aplicación por primera vez, se creen automáticamente unos usuarios de prueba (un administrador y un cliente) si la memoria está vacía. ¿Cómo puedo programar esa verificación inicial en JavaScript?"
2. Reglas y Validaciones
Prompt 3 (Control de Fechas): "Tengo un campo de fecha en mi formulario. ¿Qué condiciones debo poner en mi código JavaScript para impedir que una persona seleccione una fecha que ya pasó o que elija un sábado o domingo?"
Prompt 4 (Validación de Contacto): "Quiero mejorar el formulario de registro. ¿Podrías darme el patrón de texto (Expresión Regular) correcto para validar que un correo sea real y que el teléfono solo tenga números? También necesito saber cómo aplicar esto para mostrar un error en rojo si está mal escrito."
3. Seguridad y Sesiones
Prompt 5 (Protección de Páginas): "¿Cuál es la mejor forma de proteger mis páginas HTML? Necesito un código que se ejecute al inicio y verifique si hay una sesión abierta; si no la hay, debe enviar al usuario de vuelta al inicio de sesión inmediatamente."
Prompt 6 (Manejo de Usuario): "¿Cómo puedo guardar la información del usuario que acaba de ingresar? Necesito una función que busque el correo y la contraseña en mis datos guardados y, si coinciden, guarde sus datos básicos en la memoria del navegador para recordarlo."
4. Cálculos y Filtros
Prompt 7 (Cálculo de Totales): "Necesito mostrar un resumen en el panel del administrador. ¿Cómo puedo recorrer mi lista de reservas una sola vez para contar cuántas hay en total y cuántas están confirmadas o pendientes, sin tener que hacer varios bucles?"
Prompt 8 (Filtrar por Fecha): "Tengo problemas para comparar las fechas. ¿Cómo puedo filtrar mi lista de reservas para mostrarle al operador únicamente las que corresponden al día de hoy, ignorando la hora exacta?"
5. Interfaz Visual
Prompt 9 (Tabla con Colores): "Quiero que la tabla de reservas se genere automáticamente desde JavaScript. ¿Cómo puedo hacer para que cada fila tenga una etiqueta de color diferente (verde, amarillo o rojo) dependiendo del estado en el que se encuentre la reserva?"
Prompt 10 (Mensajes al Usuario): "Para que la aplicación se sienta más moderna, quiero dejar de usar las alertas emergentes del navegador. ¿Qué alternativa sencilla puedo usar en JavaScript para mostrar mensajes de éxito o error dentro de la misma página?"

Uno de los mayores desafíos fue manejar la integridad de los datos. Al usar localStorage, existía el riesgo de que al borrar una reserva quedaran "huecos" o referencias rotas.
•	Solución: Implementé borrado lógico en lugar de físico para ciertos casos (cambiar estado a cancelled en vez de eliminar el objeto) y usé filter para re-generar los arrays limpios cuando era necesario eliminar definitivamente.
Otro reto fue la UX del Operador. Al principio la tabla era confusa.
•	Solución: Rediseñé la interfaz basándome en la "Ley de Hick", simplificando las opciones. Agregué filtros de fecha por defecto para que el operador solo vea lo que tiene que atender hoy, reduciendo su carga cognitiva.
5. Reflexión Técnica
4. Reflexión: Impacto de la IA en el Flujo de Desarrollo
El desarrollo de este sistema bajo una arquitectura Local-First presentó desafíos interesantes que, sin el uso de asistentes de IA, habrían consumido un tiempo considerable en tareas repetitivas. La integración de la Inteligencia Artificial redefinió mi rol durante el ciclo de vida del proyecto en dos aspectos fundamentales:
1. De "Picacódigo" a Auditor de Software: Tradicionalmente, gran parte del tiempo de desarrollo se invierte en escribir sintaxis (boilerplate) y conectar elementos del DOM. Con la IA, mi rol evolucionó de ser quien escribe cada línea a ser quien diseña y audita la solución. En lugar de redactar manualmente las funciones CRUD o las validaciones de expresiones regulares (Regex), pude delegar esa implementación técnica a la IA. Esto me permitió centrarme en la arquitectura del sistema y la lógica de negocio, actuando más como un Arquitecto que revisa y ensambla componentes, garantizando que el código generado cumpliera con los principios de separación de responsabilidades (MVC) que definí inicialmente.
2. Aceleración de la Lógica Compleja: La IA funcionó como una capa de abstracción sobre la complejidad algorítmica. Por ejemplo, al implementar el módulo de estadísticas, en lugar de iterar manualmente sobre arrays y manejar contadores, pude solicitar patrones optimizados (como el uso de .reduce() para agregaciones en una sola pasada). Esto no eliminó la necesidad de entender el código —al contrario, exigió un criterio técnico más agudo para validar que la lógica sugerida no tuviera bugs o alucinaciones— pero aceleró drásticamente el paso de la "idea" a la "implementación funcional", permitiéndome construir un sistema robusto con manejo de estados y persistencia simulada en un tiempo récord.
Conclusión: Este proyecto evidencia que la IA no reemplaza al desarrollador, sino que eleva su nivel de abstracción. Permite que nos enfoquemos en qué debe hacer el software (las reglas del negocio y la experiencia de usuario) mientras la herramienta se encarga del cómo (la sintaxis específica), siempre bajo una supervisión técnica rigurosa.

