# Etapa 1: compilación de la aplicación React
FROM node:22-alpine AS build

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

# Vite reemplaza estas variables en los archivos estáticos durante la compilación.
ARG VITE_POKEAPI_BASE_URL
ENV VITE_POKEAPI_BASE_URL=$VITE_POKEAPI_BASE_URL

RUN npm run build

# Etapa 2: servidor web ligero para los archivos compilados
FROM nginx:1.27-alpine

COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
