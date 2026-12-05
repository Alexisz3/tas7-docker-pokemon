# Guion para audio (aprox. 70–80 segundos)

En esta semana aprendí a Dockerizar una aplicación web creada con React. La aplicación consulta la PokeAPI y muestra diez Pokémon en tarjetas, incluyendo su nombre, imagen y descripción. Primero configuré la URL base de la API en un archivo `.env`, para evitar escribir esa dirección directamente en el código. También elaboré un archivo `.env.example`, que sirve como referencia para que otra persona pueda configurar el proyecto.

Después utilicé un Dockerfile multi-etapa. En la primera etapa se usa Node para instalar las dependencias y compilar la aplicación React. En la segunda etapa se utiliza Nginx, que es un servidor web ligero, para publicar los archivos estáticos generados. Esto permite que la imagen final sea más pequeña y no incluya herramientas innecesarias de desarrollo.

Finalmente, con Docker Compose configuré el puerto 8081 para abrir la aplicación desde el navegador. Lo más importante que aprendí es que Docker permite crear un entorno reproducible: cualquier persona que tenga el proyecto y Docker puede construir y ejecutar la aplicación usando la misma configuración.
