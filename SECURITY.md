# Politica de seguridad

## Lo que protege CONSTA

1. La app no tiene servidor y no manda datos a ninguna parte.
2. Los registros viven en el navegador del aparato.
3. Cada archivo y cada registro llevan huella SHA-256 calculada en el aparato.
4. La cadena de custodia permite detectar si alguien cambio un byte.

## Lo que hay que saber

1. Si se borran los datos del navegador, se pierden los registros. Hay que exportar.
2. Un aparato comprometido puede leer lo que hay en el navegador. La app no cifra el
   almacenamiento local: eso esta en la ruta de trabajo.
3. La huella detecta cambios, no prueba quien los hizo ni cuando.

## Como reportar un problema de seguridad

Escribe a juancarlos.cidh@pm.me con el asunto SEGURIDAD CONSTA, sin datos de casos reales.
Se responde y se corrige antes de contarlo en publico.
