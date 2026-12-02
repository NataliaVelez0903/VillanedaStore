
# Villaneda Store

## Descripción del proyecto

Villaneda Store es una aplicación web de comercio electrónico enfocada en la comercialización de relojes. El proyecto permite consultar productos, marcas y ofertas, gestionar favoritos, registrar usuarios, iniciar sesión y acceder a las diferentes secciones de la tienda.

El proyecto fue desarrollado con Angular como parte de un trabajo académico.

## Integrantes

| Integrante | Parte del proyecto |
|---|---|
| Natalia Velez Orjuela | Registro, inicio de sesión, guards, cookies y favoritos |
| Sebastian Villaneda Gutierrez | Estructura, navbar, footer, Inicio, Marcas, Blog, Contacto, geolocalización y ventana de detalle |
| Milerick Henao Parra | Catálogo (Relojes), Ofertas, carrito, tarjeta de producto, datos de productos y drag and drop |

## Mockup original

- Prototipo en Figma: https://www.figma.com/proto/ZnjZubFS4J79USQNXg7b1R/Sin-t%C3%ADtulo?node-id=3-3&page-id=0%3A1
- Capturas: [`villaneda-store/public/mockup/`](villaneda-store/public/mockup/) — `imagen1Mockup.jpg` (Inicio) e `imagenProductoMockup.jpg` (detalle del producto)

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
| Componentes reutilizables | `compartido/componentes/tarjeta-producto` · `layout/modal-producto` · `layout/notificacion-toast` |
| Estilos sin duplicar (variables CSS) | `src/styles.css` |
| Pruebas automatizadas | Archivos `*.spec.ts` (Vitest) |

## Tecnologías utilizadas

- Angular 22
- TypeScript
- HTML5
- CSS3
- Angular CDK
- Angular Router
- Reactive Forms
- LocalStorage
- Cookies
- Vitest
- Git y GitHub

## Instalación y ejecución

Ingresar a la carpeta de la aplicación:

```bash
cd villaneda-store
```

Instalar las dependencias:

```bash
npm install
```

Ejecutar el servidor de desarrollo:

```bash
npm start
```

Abrir en el navegador:

http://localhost:4200/

## Funcionalidades del proyecto

- Página de inicio.
- Catálogo de relojes.
- Consulta de marcas y ofertas.
- Blog.
- Contacto.
- Carrito de compras.
- Registro de usuarios.
- Inicio y cierre de sesión.
- Gestión de favoritos.
- Gestión de preferencias de cookies.

## Módulo de cuenta y autenticación

### Registro de usuarios

Permite crear una cuenta mediante un formulario con los siguientes campos:

- Nombre completo.
- Correo electrónico.
- Contraseña.
- Confirmación de contraseña.

Se implementaron validaciones para campos obligatorios, formato del correo electrónico, longitud mínima de contraseña y coincidencia de contraseñas.

También se controla el registro de correos duplicados.

### Inicio y cierre de sesión

Permite ingresar utilizando las credenciales de una cuenta registrada.

Incluye:

- Validación de credenciales.
- Mensajes de error.
- Persistencia de sesión.
- Opción de recordar sesión.
- Recuperación del correo electrónico recordado.
- Navegación entre registro e inicio de sesión.
- Cierre de sesión.

### Protección de rutas

Se implementaron dos guards:

- `authGuard`: restringe el acceso a páginas privadas cuando el usuario no ha iniciado sesión.
- `invitadoGuard`: evita que usuarios autenticados ingresen nuevamente a las páginas de registro e inicio de sesión.

Cuando un usuario intenta acceder a favoritos sin iniciar sesión, se redirige al formulario de ingreso conservando la ruta de destino.

## Módulo de favoritos

Permite que cada usuario administre su propia lista de productos favoritos.

Funcionalidades:

- Agregar productos.
- Eliminar productos.
- Consultar favoritos.
- Cambiar el orden mediante botones.
- Cambiar el orden mediante arrastrar y soltar.
- Conservar el orden después de recargar la página.
- Mantener listas independientes para cada usuario.

Para el sistema de arrastrar y soltar se utiliza Angular CDK.

## Gestión de cookies

La aplicación cuenta con un banner que permite aceptar o rechazar las cookies de preferencias.

Se implementaron las siguientes cookies:

| Cookie | Función | Duración |
|---|---|---|
| vs_consentimiento | Guardar la decisión del usuario | 180 días |
| vs_sesion | Mantener la sesión iniciada | 7 días al seleccionar recordar sesión; de lo contrario, cookie de sesión |
| vs_recordar_correo | Recordar el correo electrónico | 30 días |

El correo únicamente se guarda cuando el usuario acepta las cookies de preferencias y selecciona la opción de recordar sesión.

Desde el footer se pueden restablecer las preferencias de cookies sin cerrar la sesión activa.

## Diseño responsive

El 2 de diciembre de 2026 se comprobaron en navegador los anchos de Inicio, Relojes, Marcas, Ofertas, Blog, Contacto, Registro, Inicio de sesión, Favoritos, Carrito y 404, sin detectar desbordamiento horizontal en los siguientes tamaños:

- 360 px: dispositivos móviles.
- 768 px: tabletas.
- 1280 px: computadores.

## Pruebas automatizadas

El proyecto utiliza Vitest y Angular TestBed para realizar pruebas automatizadas.

Para ejecutar todas las pruebas:

```bash
npm test -- --watch=false
```

### Resultados del módulo de cuenta, favoritos y cookies

| Módulo | Pruebas exitosas |
|---|---:|
| Registro de usuarios | 13/13 |
| Inicio de sesión | 13/13 |
| Servicio de autenticación | 11/11 |
| Componente de favoritos | 2/2 |
| Servicio de favoritos | 8/8 |
| Consentimiento de cookies | 10/10 |
| Auth Guard | 3/3 |
| Invitado Guard | 4/4 |
| Total | 64/64 |

Todas las pruebas correspondientes a estos módulos fueron superadas correctamente.

### Resultados generales

Última ejecución: 2 de diciembre de 2026.

- Total de pruebas: 88, distribuidas en 19 archivos.
- Pruebas exitosas: 88.
- Pruebas fallidas: 0.

Todas las pruebas automatizadas del proyecto fueron superadas correctamente.

La revisión incluye la búsqueda desde el navbar hasta los resultados del catálogo y la eliminación del filtro; la selección de sede y actualización del mapa con coordenadas simuladas; permiso denegado, ubicación no disponible, tiempo agotado y navegador sin geolocalización; eventos de arrastre al carrito y de ordenación de favoritos; persistencia y botones alternativos.

Estas pruebas usan Angular TestBed y un DOM simulado. No sustituyen la comprobación visual a 360, 768 y 1280 px, el gesto real de arrastre ni el permiso de ubicación en un navegador.

### Comprobación en navegador del 2 de diciembre de 2026

- Búsqueda de `Curren 8023` desde el menú móvil: un resultado; al quitar la búsqueda se recupera el catálogo.
- Registro de una cuenta de prueba, login, redirección a favoritos y persistencia de sesión al recargar.
- Arrastre real de un reloj al carrito; dos productos y total de $189.900 después de combinar el botón y el arrastre.
- Arrastre real para reordenar favoritos, persistencia al recargar y alternativa con los botones en móvil.
- Restablecimiento y rechazo de cookies: el banner desaparece al recargar y la sesión se conserva; después del cierre de sesión, favoritos vuelve a redirigir al login.
- Contacto: cambio manual a Pereira y carga de su mapa. La solicitud de ubicación automática agotó el tiempo de espera y mostró el mensaje correspondiente, habilitando de nuevo el botón.
- Inspección visual de Inicio en escritorio y móvil, Registro y detalle de producto en móvil, Favoritos en escritorio y Contacto en tableta.

La estructura y los colores de Inicio y el detalle mantienen el diseño del mockup, con diferencias de tipografía, espaciado y algunas fotografías/precios de productos. La comparación no implica fidelidad exacta.

Pendiente de comprobar en el navegador del equipo antes de sustentar: obtención de una ubicación real al conceder permiso y mensaje al rechazarlo. Ambos caminos se verificaron con datos simulados en las pruebas automatizadas; la ejecución real disponible solo permitió verificar el tiempo de espera y la selección manual.

## Compilación de producción

Para generar la compilación:

```bash
npm run build
```

Los archivos generados se encuentran en:

```text
dist/villaneda-store/
```

La compilación de producción fue ejecutada correctamente el 2 de diciembre de 2026.

## Control de versiones

El proyecto utiliza Git y GitHub para el trabajo colaborativo.

- `main`: rama destinada a la entrega final; integrar la versión validada antes de entregar.
- `develop`: rama de integración del equipo.
- `natalia-cuenta`: cuenta, autenticación, favoritos y cookies (Natalia).
- `feature/estilo-inicial` y `feature/img-principales`: estructura, estilos e imágenes (Sebastián).
- `feature/productos-modelo-servicio`, `feature/detalle-producto-carrito` y `feature/catalogo-drag-drop`: productos, carrito, catálogo y drag and drop (Milerick).

Los cambios se organizan mediante commits separados por funcionalidad y se integran mediante Pull Requests.

## Consideraciones

La aplicación utiliza almacenamiento local y cookies para simular la autenticación y persistencia de datos.

Las contraseñas se almacenan como hashes SHA-256 y no como texto plano.

Esta implementación tiene fines académicos. Para un entorno real de producción se requiere un backend, una base de datos y mecanismos de autenticación y almacenamiento de contraseñas seguros.

## Estado del proyecto

Los módulos de registro, autenticación, favoritos, protección de rutas y consentimiento de cookies se encuentran implementados y probados.
