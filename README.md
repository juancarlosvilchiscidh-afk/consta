# CONSTA

Registro fechado de hechos, mediciones y cadena de custodia.
Documenta, no concluye. Funciona sin internet. No manda nada a ningun servidor.

CONSTA es una aplicacion de una sola pagina, sin instalacion obligatoria, que sirve para
que una persona comun pueda dejar constancia ordenada de lo que le esta pasando: que hecho,
que dia, a que hora, en que lugar, con que testigo, con que documento y con que huella
digital, de modo que el registro se pueda revisar despues por un juez, un perito o un
periodista sin depender de la memoria de nadie.

Nacio en Oaxaca, Mexico, para acompanar casos reales de acoso laboral, omision de
autoridad y discriminacion, en manos de una persona que no tiene dinero para un despacho.
Por eso es gratis para quien no puede pagar.

## Que hace

1. Guarda registros fechados de hechos, con lugar, personas presentes y notas.
2. Convierte la repeticion en serie: si el mismo hecho se repite, lo muestra como patron.
3. Guarda el catalogo de instrumentos que se usaron para medir, con marca, modelo, numero
   de serie y calibracion, porque un numero sin aparato identificado no sirve de prueba.
4. Sostiene una cadena de custodia de archivos: cada archivo entra con su huella SHA-256 y
   la cadena se verifica de punta a punta. Si alguien cambia un byte, se nota.
5. Muestra figuras juridicas probables con el elemento que hay que probar en cada una y
   marca lo que falta, sin calificar delitos por su cuenta.
6. Registra comunicaciones con autoridades y su estado: con folio, sin respuesta, vencida.
7. Calcula el semáforo de la denuncia: diez reglas fijas, sin opiniones y sin inteligencia
   artificial, que dicen si el registro está completo. Verde con nueve o diez, amarillo de
   cinco a ocho, rojo por debajo de cinco, y con la lista de lo que falta en cada regla.
8. Exporta todo en un archivo con su propia huella, para entregar o imprimir.

## Que NO hace

1. No afirma causas. No dice que a alguien le hayan hecho dano: eso lo dice la autoridad.
2. No califica delitos como ciertos. Muestra figuras que podrian caber y lo que falta.
3. No firma, no sella, no tramita y no envia nada por internet.
4. No sustituye a un abogado, a un perito ni a una institucion.
5. No inventa datos: lo que falta se queda marcado como PENDIENTE DE CONFIRMAR.
6. No pide correo, telefono ni cuenta. No tiene servidor. Todo vive en el navegador.

## Como se usa

1. Descarga el archivo `app/CONSTA-V2.html` y abrelo con cualquier navegador moderno.
2. O entra a la version publicada como pagina instalable y agregala a la pantalla de inicio.
3. Los datos se quedan en el navegador de ese aparato. Si borras los datos del navegador,
   se borran los registros: por eso la app exporta respaldos con huella.

## Como se verifica que no esta alterado

Cada registro y cada archivo llevan la huella SHA-256 calculada en el propio aparato.
La cadena de custodia encadena cada huella con la anterior. Para revisar que nada se
cambio, se usa la autoprueba de la app y se compara la huella del archivo exportado.

## Estado del proyecto

Version dos, en construccion abierta. Lo que ya funciona esta en la app y se puede probar.
Lo que falta esta en `ROADMAP.md`, en orden, con el criterio de que primero va lo que
protege a la persona y despues lo que se ve bonito.

## Como ayudar

Sin dinero tambien se ayuda, y hace falta de todo:

1. Probar la app con un caso real y reportar que se rompio.
2. Traducir textos al ingles, al mixteco o a otra lengua.
3. Escribir plantillas de escritos por materia: laboral, administrativo, penal, familiar.
4. Revisar los articulos de ley: la app no inventa derecho, y cada figura necesita su
   articulo, su texto literal y su pena, tomados de la fuente oficial vigente.
5. Disenar o mejorar la accesibilidad: la app se usa con lector de voz y con teclado.
6. Revisar el codigo y abrir discusiones tecnicas.

Antes de escribir codigo, lee `CONTRIBUTING.md`. Las tareas marcadas con
`buen primer paso` estan pensadas para quien llega por primera vez.


## Verifica que tu copia es la oficial

La app se puede copiar y modificar: la licencia lo permite. Por eso conviene comprobar la huella.

Huella SHA-256 de la version 2.1 (14 de diciembre de 2026), archivo `app/CONSTA-V2.html`:

```
5F861EE015625F6629EBA626BB22E5F600E590F35A9098FF46991786A0DD19F9
```

En Windows: `certutil -hashfile CONSTA-V2.html SHA256`. En Linux o Mac: `sha256sum CONSTA-V2.html`.
La app muestra su version en la pestana Datos. Si la huella no coincide, no uses esa copia.

## Que protege hoy la app, sin adornos

1. El libro se puede guardar cifrado con una frase suya (AES-GCM, llave derivada con PBKDF2).
   Si la frase se olvida, el libro no se recupera: por eso la app insiste en exportar el respaldo.
2. Cada archivo de la cadena de custodia lleva su huella y se encadena con el anterior, y hay un ancla
   de cantidad y cabeza que delata que borren eslabones o rehagan la cadena.
3. La libreta completa, o sea los hechos, el cuerpo, las comunicaciones, los delitos y las notas,
   se sella aparte con una huella propia que se saca del aparato en un archivo de sello.
4. El respaldo se puede volver a cargar y la app comprueba su huella antes de tocar el libro.
5. Si el navegador no puede guardar, la app lo dice con una franja roja en lugar de mentir.

Lo que sigue sin resolverse: la huella no lleva llave, asi que quien tenga el aparato puede rehacer
la cadena. Lo que la vuelve prueba es sacar el sello fuera del aparato con fecha, por correo a otra
cuenta propia o impreso. Eso lo hace la persona, no la app.

## Licencia

GNU Affero General Public License, version 3. Ver `LICENSE`.

Se eligio esa licencia a proposito: cualquiera puede usar, copiar, modificar y mejorar la
app, y si la publica como servicio tiene que compartir las mejoras. Lo que se construye
con dinero publico o con trabajo de la comunidad no se puede cerrar despues.

## Aviso legal

CONSTA no es un despacho juridico, no da asesoria legal personalizada y no sustituye la
opinion de una persona abogada. Tampoco es una prueba por si misma: es un registro
ordenado que puede servir de base para una prueba. La valoracion final siempre es de la
autoridad.
