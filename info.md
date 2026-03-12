# Admin 2.0

## Tecnologías
- **Next.js**: 16.1.6
- **React**: 19.2.3
- **Node**: node:24-alpine
- **TypeScript/JavaScript**:
- **Tailwindcss**: 4
- **MySQL**: mysql:8
- **Docker**: test

## Descripción General
Admin 2.0 es un CMS (Sistema de Gestión de Contenidos) basado en **Next.js** con un constructor visual de páginas. Está diseñado como un panel administrativo para gestionar contenido, medios y construir páginas con una interfaz sencilla.

## Pasos para iniciar el server
```
Incluir pasos aquí
```

## Características de la Aplicación

### 1. **Constructor de Páginas** (`/board`)
- Constructor visual de arrastrar y soltar
- Jerarquía de módulos padre-hijo
- Modos de vista responsive (Escritorio, Tablet, Móvil)
- Recorte de imágenes con integración Thumbor
- Selectores de contenido y medios
- Editor de propiedades para personalización de módulos
- Funcionalidad de auto-guardado
- Persistencia de páginas basada en JSON

### 2. **Dashboard** (`/dashboard`)
- Interfaz de gestión de contenido
- Gestión de noticias/artículos
- Tarjetas de estadísticas
- Diseño de tabla responsive
- Navegación por pestañas

### 3. **Endpoints de API**
Ubicados en `src/app/api/`:
- `/api/content-types` - Gestión de tipos de contenido
- `/api/contents` - Operaciones CRUD de contenido
- `/api/medias` - Biblioteca de medios
- `/api/page` - Persistencia de datos de página
- `/api/proxy-image` - Proxy de imágenes con headers CORS

### 4. **Sistema de Módulos**
Arquitectura de componentes sofisticada:
- **Módulos Padre**: Módulos contenedores
- **Módulos Hijo**: Módulos de contenido con plantillas
- **Propiedades**: Propiedades configurables de módulos
- **Plantillas**: Plantillas de módulos reutilizables
- **Configuración de Listas**: Generación automática/manual de listas