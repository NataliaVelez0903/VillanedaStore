<!-- Pegar estas secciones en el README.md de la raíz, después de "Descripción del proyecto". -->

## Integrantes

| Integrante | Parte del proyecto |
|---|---|
| Natalia Velez Orjuela | Registro, inicio de sesión, guards, cookies y favoritos |
| Sebastian Villaneda Gutierrez | Estructura, navbar, footer, Inicio, Marcas, Blog, Contacto, geolocalización y ventana de detalle |
| Milerick Henao Parra | Catálogo (Relojes), Ofertas, carrito, tarjeta de producto, datos de productos y drag and drop |

## Mockup original

- Prototipo en Figma: https://www.figma.com/proto/ZnjZubFS4J79USQNXg7b1R/Sin-t%C3%ADtulo?node-id=3-3&page-id=0%3A1
- Capturas: carpeta [`mockup/`](mockup/)

## Requisitos implementados

Rutas relativas a `villaneda-store/src/app/`.

| Requisito de la rúbrica | Dónde está |
|---|---|
| 4 menús con rutas propias: Inicio, Relojes, Marcas y Ofertas (más Blog y Contacto) | `app.routes.ts` · `layout/navbar` |
| Un componente por vista y lazy loading | `paginas/*`, cargadas con `loadComponent` en `app.routes.ts` |
| Navbar y footer reutilizables | `layout/navbar` · `layout/footer` |
| Enlace activo resaltado | `routerLinkActive="activo"` en `layout/navbar/navbar.html` |
| Ruta 404 | `paginas/pagina-no-encontrada` (ruta `**`) |
| Formulario de registro (Reactive Forms y validaciones) | `paginas/cuenta/registro` · `nucleo/validadores/contrasenas-coinciden.ts` · `nucleo/servicios/auth.service.ts` |
| Formulario de login | `paginas/cuenta/iniciar-sesion` · `nucleo/servicios/auth.service.ts` |
| Ruta protegida con guard | `nucleo/guards/auth.guard.ts` (protege `/favoritos`) · `nucleo/guards/invitado.guard.ts` |
| Cerrar sesión | Botón del navbar → `AuthService.cerrarSesion()` |
| Cookies: guardar, leer y eliminar | `nucleo/servicios/cookies.service.ts` |
| Banner de aceptación de cookies | `layout/banner-cookies` · `nucleo/servicios/consentimiento-cookies.service.ts` |
| Geolocalización (sede más cercana, mapa, permiso denegado) | `nucleo/servicios/geolocalizacion.service.ts` · `paginas/contacto` |
| Diseño responsive y menú hamburguesa | `styles.css` · `@media` de cada componente · `layout/navbar` |
| Drag and drop: arrastrar al carrito | `paginas/catalogo` (Angular CDK) |
| Drag and drop: ordenar favoritos | `paginas/favoritos` (Angular CDK) |
| Carrito de compras | `paginas/carrito` · `nucleo/servicios/carrito.service.ts` |
| Servicios para la lógica | `nucleo/servicios/*` |
| Interfaces y tipado TypeScript | `compartido/modelos/*` |
| Componentes reutilizables | `compartido/componentes/tarjeta-producto` · `compartido/componentes/estrellas` · `layout/modal-producto` |
| Estilos sin duplicar (variables CSS) | `src/styles.css` |
| Pruebas automatizadas | Archivos `*.spec.ts` (Vitest) |