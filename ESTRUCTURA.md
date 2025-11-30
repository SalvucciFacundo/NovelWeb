# 📁 Estructura de Carpetas del Proyecto

## 🗂️ Organización de Features

### `/features/auth` - Autenticación

**Propósito:** Componentes de login, registro y autenticación

- `login.component.*` - Inicio de sesión
- `register.component.*` - Registro de usuarios
- `_auth-shared.scss` - Estilos compartidos de auth

### `/features/dashboard` - Panel de Autor

**Propósito:** Dashboard principal para autores

- `dashboard.component.*` - Vista principal del dashboard
- `novel-create/` - Creación de novelas
- `publish-form.*` - Formulario de publicación

### `/features/editor` - Editor de Texto

**Propósito:** Editor de capítulos y contenido

- `editor.component.*` - Editor principal de texto

### `/features/home` - Página de Inicio

**Propósito:** Landing page pública

- `home.component.*` - Página principal con novelas destacadas

### `/features/library` - Biblioteca

**Propósito:** Exploración y catálogo de novelas

- `library.component.*` - Vista de biblioteca con filtros

### `/features/monetization` - Sistema de Monetización

**Propósito:** Gestión de pagos, precios y tokens

- `author-monetization.component.*` - Dashboard de ganancias
- `novel-pricing.component.*` - Configuración de precios
- `token-wallet.component.*` - Billetera de tokens

### `/features/reader` - Funcionalidad de Lectura

**Propósito:** Componentes específicos de lectura

- `chapter-comments.component.*` - Sistema de comentarios por capítulo
- `reading-history.component.*` - Historial de lectura
- `reader-dashboard.component.*` - Dashboard principal de lector
- `immersive-reader.component.*` - Lector inmersivo con personalización

### `/features/search` - Búsqueda

**Propósito:** Buscador avanzado de novelas

- `novel-search.component.*` - Buscador con filtros avanzados

### `/features/notifications` - Notificaciones

**Propósito:** Sistema de notificaciones

- `user-notifications.component.*` - Panel de notificaciones

### `/features/user` - Perfil de Usuario

**Propósito:** Gestión de perfiles y configuración

- `user-profile.component.*` - Perfil general (autor/lector)
- `user-achievements.component.*` - Sistema de logros e insignias
- `reader-profile.component.*` - Perfil específico de lector

### `/shared/components` - Componentes Compartidos

**Propósito:** Componentes reutilizables en toda la aplicación

- `navbar.component.ts` - Barra de navegación global
- `content-report.component.*` - Sistema de reportes (modal/dialog)

## 🛣️ Rutas Principales

```
/                    → Home (Landing)
/library             → Biblioteca
/search              → Buscador
/dashboard           → Panel de Autor
/editor/new          → Editor
/publish             → Publicar
/profile             → Perfil de Usuario
/achievements        → Sistema de Logros
/notifications       → Notificaciones
/reading-history     → Historial de Lectura
/reader-dashboard    → Dashboard de Lector
/reader/:id/chapter/:chapterId → Lector Inmersivo
/monetization        → Dashboard de Monetización
/monetization/pricing → Configuración de Precios
/monetization/wallet  → Billetera de Tokens
/login               → Inicio de Sesión
/register            → Registro
```

## 📊 Modelos de Datos

### `/core/models/`

- `novel.model.ts` - Modelos de novelas y capítulos
- `monetization.model.ts` - Modelos de monetización
- `reader.model.ts` - Modelos de funcionalidad de lectura

## 🎨 Estilos Globales

### `/styles.scss`

Variables globales, temas, y estilos compartidos:

- Paleta de colores neón
- Tipografía (Orbitron + Inter)
- Glassmorphism
- Animaciones globales

## 📝 Convenciones

### Nomenclatura de Componentes

- `feature-name.component.ts` - Lógica
- `feature-name.component.html` - Template
- `feature-name.component.scss` - Estilos

### Estructura de Carpetas

```
features/
  ├── feature-name/
  │   ├── component-name.component.ts
  │   ├── component-name.component.html
  │   ├── component-name.component.scss
  │   └── sub-feature/ (si es necesario)
```

## 🔄 Estado del Proyecto

### Componentes Completados ✅

- [x] `chapter-comments` - Sistema de comentarios
- [x] `user-notifications` - Panel de notificaciones
- [x] `reading-history` - Historial de lectura
- [x] `novel-search` - Buscador avanzado
- [x] `user-achievements` - Sistema de logros
- [x] `immersive-reader` - Lector inmersivo
- [x] `reader-dashboard` - Dashboard de lector
- [x] `content-report` - Sistema de reportes

### Optimizaciones Futuras

- [ ] Lazy loading de módulos
- [ ] Service workers
- [ ] State management (NgRx/Akita)
- [ ] Internacionalización (i18n)
- [ ] Backend integration (Firebase/API)
- [ ] Real-time notifications (WebSockets)
- [ ] Image optimization y CDN
