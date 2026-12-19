# Evermore

Un espacio de celebracion en una sola pagina donde familiares y amistades comparten recuerdos y recetas para alguien especial. Construido con Next.js, SQLite y un estilo calido y acogedor.

## Primeros pasos

```bash
npm install
npm run dev
```

El sitio estara disponible en [http://localhost:3000](http://localhost:3000).

## Variables de entorno

Configura un archivo `.env.local` (no se sube a git) con las variables necesarias:

```bash
EVERMORE_PASSWORD="cambia-esta-contrasena"
EVERMORE_SESSION_SECRET="cadena-larga-y-aleatoria"
```

- `EVERMORE_PASSWORD`: Contrasena que compartirás con quienes pueden acceder al espacio.
- `EVERMORE_SESSION_SECRET`: Cadena larga y aleatoria usada para firmar las sesiones (minimo 32 caracteres).

Reinicia el servidor de desarrollo cada vez que cambies estas variables.

## Personalizar la pagina

Actualiza `lib/profile.js` para adaptar la pagina a la persona homenajeada:

- `name`: Nombre completo.
- `tagline`: Frase corta que define el tono.
- `description`: Parrafo de bienvenida para quienes visitan.
- `googlePhotosLink`: Enlace al album compartido de Google Photos para subir fotos y videos.
- `heroImageUrl`: URL de la imagen destacada que aparece en la portada.

## Almacenamiento de datos

- Los recuerdos y las recetas se guardan en `data/evermore.sqlite`.
- El archivo y el esquema de la base se crean automaticamente en el primer arranque.
- Cada recuerdo almacena autor opcional, titulo opcional y el contenido libre.
- Cada receta guarda titulo, autor opcional, ingredientes separados por saltos de linea e instrucciones paso a paso.

Para comenzar desde cero, borra el archivo `data/evermore.sqlite` (la aplicacion lo creara nuevamente al reiniciar).

## Estructura del proyecto

- `app/` - Paginas y server actions del App Router de Next.js.
- `components/` - Componentes de cliente para formularios y piezas reutilizables.
- `lib/` - Conexion a la base, consultas y datos del perfil homenajeado.
- `data/` - Base de datos SQLite generada (no se versiona en git).

## Notas de despliegue

- El proyecto usa el runtime de Node.js (requerido para SQLite).
- Al desplegar en Vercel u otra plataforma, elige el runtime de servidor Node.js o aloja la app en tu propio proceso para que la base SQLite persista en disco.
