Integrante: Nicolas Fuensalida
DNI: 46072297

Ejercicio 1

Parte A

Considera el lenguaje JavaScript acotado al paradigma de programación
estructurada y analízalo en términos de los cuatro componentes de un paradigma
mencionados por Kuhn.
1. Generalización simbólica: ¿Cuáles son las reglas escritas del lenguaje?
2. Creencias de los profesionales: ¿Qué características particulares del
lenguaje se cree que sean "mejores" que en otros lenguajes?
Respuestas:
1:
¿Cuáles son las reglas escritas del lenguaje JavaScript?
En este contexto, las “reglas escritas” son las reglas sintácticas y semánticas
del lenguaje JavaScript. Algunas de las principales incluyen:
Sintaxis formal del lenguaje:
Uso de var, let, y const para declarar variables.
Estructura de funciones (function nombre() {} o funciones flecha () => {}).
Uso de estructuras de control (if, for, while, switch, etc.).
Manejo de objetos ({ clave: valor }) y arrays ([valor1, valor2]).
Reglas del ECMAScript:
JavaScript sigue el estándar ECMAScript (por ejemplo, ES6/ES2015 en
adelante), que define su evolución y actualización.
Coerción de tipos, hoisting, closures, etc.:
Son reglas internas que definen el comportamiento del lenguaje, como la
conversión automática de tipos, el levantamiento de declaraciones (hoisting),
o el cierre léxico de funciones (closures).
Estas reglas están documentadas formalmente y se enseñan como base para
escribir código válido.
2: ¿Qué características particulares del lenguaje JavaScript se cree que sean
"mejores" que en otros lenguajes?
Entre la comunidad de desarrolladores, JavaScript es valorado por varias
características consideradas "ventajosas":
Lenguaje interpretado y multiplataforma: Corre directamente en el
navegador, sin necesidad de compilación.
Asincronía nativa con Promises y async/await: Permite escribir código no
bloqueante de manera legible.
Flexibilidad tipada: No requiere declarar tipos, lo que lo hace ágil para
prototipado rápido.
Gran ecosistema y comunidad: Con librerías como React, Vue, Node.js,
etc., JavaScript puede usarse para front-end, back-end, y más.
Actualización constante (ES6+): El lenguaje evoluciona rápidamente con
nuevas funciones modernas.
Facilidad de aprendizaje inicial: En comparación con otros lenguajes,
muchos lo encuentran más accesible para empezar a programar.
Parte B
Considera el lenguaje JavaScript acotado al paradigma de programación
estructurada y analízalo en términos de los ejes propuestos para la elección de un
lenguaje de programación (¿Cómo elegir un lenguaje? ) y responde:
1. ¿Tiene una sintaxis y una semántica bien definida? ¿Existe documentación
oficial?
2. ¿Es posible comprobar el código producido en ese lenguaje?
3. ¿Es confiable?
4. ¿Es ortogonal?
5. ¿Cuáles son sus características de consistencia y uniformidad?
6. ¿Es extensible? ¿Hay subconjuntos de ese lenguaje?
7. El código producido, ¿es transportable?
Respuestas:
1. ¿Tiene una sintaxis y una semántica bien definida? ¿Existe documentación
oficial?
Sí.
• Sintaxis: Está claramente especificada en el estándar ECMAScript,
mantenido por ECMA International.
• Semántica: También definida, aunque algunas características del lenguaje
(como la coerción de tipos o el hoisting) pueden dar lugar a
comportamientos inesperados si no se conocen bien.
• Documentación oficial:
o El estándar ECMAScript (ES6, ES2021, etc.) es público.
o Mozilla Developer Network (MDN) es ampliamente reconocida
como una fuente oficial de referencia, aunque no sea un organismo
oficial.
Conclusión: JavaScript tiene una sintaxis y semántica formalmente especificadas,
aunque algunas decisiones del lenguaje han sido criticadas por inconsistencias
históricas.
2. ¿Es posible comprobar el código producido en ese lenguaje?
Sí, parcialmente.
• JavaScript no es fuertemente tipado ni compilado, por lo tanto, no se
puede hacer comprobación formal de tipos o errores en tiempo de
compilación, como en C++ o Java.
• Sin embargo, existen herramientas que ayudan a comprobar el código:
o Linters como ESLint para verificar estilo y errores comunes.
o Pruebas unitarias con Jest, Mocha, etc.
o TypeScript añade verificación de tipos, aunque no es JavaScript
puro.
Conclusión: Aunque no tiene verificación formal estricta, existen mecanismos
suficientes para comprobar y validar código estructurado con herramientas
adicionales.
3. ¿Es confiable?
Depende del uso, pero generalmente sí.
• En programación estructurada (con if, while, for, funciones puras, etc.),
JavaScript se comporta de manera predecible y confiable.
• Los errores suelen surgir más por mal uso del lenguaje (como asignaciones
implícitas de tipo, undefined, etc.) que por fallos del lenguaje en sí.
• La confiabilidad aumenta enormemente con buenas prácticas y
herramientas (por ejemplo, usar strict mode o TypeScript).
Conclusión: Para aplicaciones estructuradas bien diseñadas, JavaScript es
confiable, aunque hay que ser consciente de sus “quirks”.
4. ¿Es ortogonal?
No del todo.
• Ortogonalidad implica que las características del lenguaje se puedan
combinar de manera coherente sin producir ambigüedad o errores
inesperados.
• JavaScript tiene varias excepciones y particularidades:
o Coerción de tipos puede causar resultados inesperados: '5' + 1 vs '5'
- 1.
o El uso de == (comparación débil) vs === (comparación estricta) es
fuente común de confusión.
o El uso implícito del this en funciones tradicionales no es ortogonal.
Conclusión: JavaScript no es completamente ortogonal; ciertas combinaciones
de características pueden producir comportamientos no intuitivos.
5. ¿Cuáles son sus características de consistencia y uniformidad?
Mejoró con el tiempo, pero no es completamente consistente.
• Desde ES6 en adelante, el lenguaje ha mejorado en consistencia,
introduciendo let, const, funciones flecha, clases, etc.
• Sin embargo, todavía existen inconsistencias históricas:
o Declaraciones var con hoisting frente a let/const sin hoisting.
o Sintaxis de funciones tradicional vs funciones flecha.
o Manejo de errores inconsistente (try/catch vs callbacks vs
promesas).
Conclusión: Tiene elementos consistentes y modernos, pero arrastra
inconsistencias por compatibilidad con versiones anteriores.
6. ¿Es extensible? ¿Hay subconjuntos de ese lenguaje?
Sí, claramente.
• Extensible:
o Se pueden añadir nuevas funciones, prototipos, objetos globales,
etc.
o Frameworks y bibliotecas (React, Vue, etc.) son extensiones
naturales del ecosistema.
• Subconjuntos:
o Strict Mode ("use strict";) es un subconjunto más estricto del
lenguaje.
o TypeScript es un superconjunto tipado que compila a JavaScript.
o ASM.js fue un subconjunto optimizado para alto rendimiento.
Conclusión: JavaScript es altamente extensible y admite subconjuntos para
mejorar seguridad, rendimiento o mantenimiento.
7. ¿El código producido es transportable?
Sí, en gran medida.
• JavaScript es uno de los lenguajes más portables del mundo:
o Funciona en cualquier navegador moderno.
o Puede correr en servidores (Node.js).
o Se puede usar en apps móviles, de escritorio y hasta hardware (IoT).
• Hay diferencias mínimas entre entornos (navegadores, sistemas
operativos), pero son manejables con polyfills o transpilers.
Conclusión: El código JavaScript es muy transportable y multiplataforma,
especialmente en aplicaciones estructuradas y no dependientes de librerías
específicas.