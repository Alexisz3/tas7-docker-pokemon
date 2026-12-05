# Informe — TAS7: Dockerizar una app de tarjetas

## Objetivo

Construir una aplicación React que consume la PokeAPI y presenta exactamente diez Pokémon en tarjetas con nombre, imagen y descripción. La aplicación se compila dentro de Docker y se publica localmente con Docker Compose.

## Desarrollo realizado

1. Se creó una aplicación React con Vite.
2. La dirección base de la API se definió en `.env` mediante `VITE_POKEAPI_BASE_URL`; el archivo `.env.example` permite replicar la configuración sin compartir valores locales.
3. La aplicación consulta `pokemon?limit=10`; para cada resultado consulta sus detalles y especie, para obtener imagen y descripción.
4. Se creó `.dockerignore` para excluir `node_modules`, compilaciones previas, `.env` y archivos no necesarios en la imagen.
5. El `Dockerfile` usa dos etapas: Node compila React y Nginx publica los archivos estáticos generados.
6. Docker Compose pasa la variable de entorno como argumento de construcción y expone el servicio en el puerto `8081`.

## Ejecución

Desde la carpeta del proyecto se ejecuta:

```bash
docker compose up --build -d
```

Luego se abre `http://localhost:8081` en el navegador y se verifica que aparezcan diez tarjetas. Para detener el entorno se ejecuta:

```bash
docker compose down
```

## Evidencia sugerida

Adjuntar una captura del navegador donde se vean las diez tarjetas cargadas y una captura de la terminal mostrando que el servicio está activo.

## Aprendizajes

La práctica permitió diferenciar la compilación de una aplicación React del servidor que entrega sus archivos estáticos. También mostró que las variables con prefijo `VITE_` se incorporan durante la compilación, por lo que Docker Compose debe enviarlas como argumentos de construcción. Finalmente, el uso de un Dockerfile multi-etapa mantiene la imagen final más pequeña, porque Nginx solo recibe los archivos compilados y no las dependencias de Node.
