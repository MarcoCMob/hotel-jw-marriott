# Hotel JW Marriott — Sistema de reservas

**Aplicación web académica para la gestión de reservas hoteleras**, desarrollada con React, Node.js y Express, y una base de datos MySQL compatible con TiDB Cloud.

El proyecto permite que un huésped realice una reserva sin crear una cuenta, consulte habitaciones disponibles, simule el pago con tarjeta y obtenga un e-ticket en PDF.

Además, incorpora un flujo de trabajo profesional con **Git y GitHub**, mediante ramas, Pull Requests, GitHub Actions, integración continua (CI) y despliegue continuo (CD).

---

## Índice

1. [Descripción general](#1-descripción-general)
2. [Funcionalidades de la aplicación](#2-funcionalidades-de-la-aplicación)
3. [Manual de usuario](#3-manual-de-usuario)
4. [Tecnologías utilizadas](#4-tecnologías-utilizadas)
5. [Arquitectura y estructura del proyecto](#5-arquitectura-y-estructura-del-proyecto)
6. [Instalación y ejecución local](#6-instalación-y-ejecución-local)
7. [Gestión del proyecto con Git y GitHub](#7-gestión-del-proyecto-con-git-y-github)
8. [Integración continua (CI)](#8-integración-continua-ci)
9. [Despliegue continuo (CD)](#9-despliegue-continuo-cd)
10. [Configuración de GitHub Actions](#10-configuración-de-github-actions)
11. [API REST](#11-api-rest)
12. [Pruebas y consideraciones](#12-pruebas-y-consideraciones)

---

## 1. Descripción general

El sistema reproduce el flujo de reservas de un hotel, tomando como referencia al JW Marriott Hotel Lima, ubicado en Miraflores.

Está diseñado para que un usuario invitado pueda completar todo el proceso de reserva desde una interfaz web, sin necesidad de registrarse ni iniciar sesión.

### Objetivos del proyecto

- Implementar una aplicación web Full Stack.
- Desarrollar un sistema de consulta de habitaciones y disponibilidad.
- Gestionar reservas y datos de huéspedes.
- Simular el procesamiento de pagos con tarjeta.
- Generar comprobantes de reserva en formato PDF.
- Aplicar buenas prácticas de control de versiones con Git y GitHub.
- Automatizar la validación y el despliegue mediante GitHub Actions.

> **Nota:** Este es un proyecto académico. Los datos, precios y pagos son simulados. La pasarela implementada no realiza cobros bancarios reales y el e-ticket generado no tiene valor fiscal.

---

## 2. Funcionalidades de la aplicación

| Módulo | Descripción |
|---|---|
| Página principal | Presenta el hotel, las habitaciones, los precios y los horarios. |
| Gestión de huéspedes | Permite registrar los datos personales y de contacto del huésped. |
| Gestión de estadías | Permite seleccionar fechas, cantidad de huéspedes y horario estimado de llegada. |
| Disponibilidad | Consulta las habitaciones disponibles según las fechas y capacidad solicitadas. |
| Reservas | Registra una reserva y genera un código de identificación único. |
| Pagos | Simula el procesamiento de pagos con tarjeta. |
| Confirmación | Muestra los datos de la reserva confirmada. |
| E-ticket | Genera un documento PDF con los detalles de la reserva y un código QR. |

### Tipos de habitación disponibles

El sistema contiene cinco tipos de habitación de ejemplo:

- Deluxe King.
- Deluxe Twin.
- Junior Suite Mar.
- Suite Ejecutiva.
- Suite Familiar.

Los precios se expresan en soles peruanos (PEN) e incluyen IGV, según los datos de ejemplo de la base de datos.

---

## 3. Manual de usuario

Esta sección explica cómo utilizar el sistema de reservas desde la perspectiva de un huésped.

### 3.1. Acceder a la página principal

Al ingresar a la aplicación, el usuario encontrará la página de bienvenida del hotel.

Desde esta pantalla puede:

- Consultar los tipos de habitación.
- Revisar sus características y precios.
- Consultar los horarios y servicios del hotel.
- Iniciar una reserva mediante el botón **Reservar ahora**.

### 3.2. Registrar los datos del huésped

El proceso comienza con un formulario en el que se solicitan:

- Nombres y apellidos.
- Correo electrónico.
- Número de teléfono.
- Tipo de documento.
- Número de documento.

El sistema valida los datos antes de permitir continuar.

No es necesario crear una cuenta ni iniciar sesión.

### 3.3. Seleccionar las fechas de estadía

El usuario debe indicar:

- Fecha de entrada (check-in).
- Fecha de salida (check-out).
- Cantidad de huéspedes.
- Hora estimada de llegada.
- Peticiones especiales (opcional).

**Consideraciones:**

- La fecha de entrada no puede ser anterior al día actual.
- La fecha de salida debe ser posterior a la entrada.
- La estadía no puede superar las 30 noches.
- Se permite un máximo de 6 huéspedes.
- Los horarios de llegada disponibles comprenden desde las 15:00 hasta las 23:00, en intervalos de una hora.

### 3.4. Elegir una habitación

Una vez ingresados los datos de la estadía, el sistema consulta la disponibilidad.

El usuario visualizará las habitaciones que cumplen con la capacidad solicitada, junto con:

- Nombre y descripción.
- Tipo y cantidad de camas.
- Superficie en metros cuadrados.
- Capacidad máxima.
- Disponibilidad para las fechas seleccionadas.
- Precio por noche.
- Importe total de la estadía.

Las habitaciones sin disponibilidad no pueden seleccionarse.

### 3.5. Revisar el resumen de la reserva

Antes de confirmar, el sistema presenta un resumen con:

- Datos del huésped.
- Fechas de entrada y salida.
- Horario estimado de llegada.
- Habitación seleccionada.
- Número de huéspedes.
- Cantidad de noches.
- Importe total.

El usuario puede regresar a los pasos anteriores para corregir la información.

Al seleccionar **Confirmar y pagar**, se registra la reserva y se genera un código único.

### 3.6. Realizar el pago de prueba

El sistema utiliza una pasarela de pago simulada denominada PasarelaPay.

En esta pantalla se solicitan:

- Titular de la tarjeta.
- Número de tarjeta.
- Fecha de vencimiento.
- CVV.

Para facilitar las pruebas, existe un botón denominado **Usar tarjeta de prueba**.

**Datos para simular un pago aprobado:**

| Campo | Valor |
|---|---|
| Titular | HUESPED DE PRUEBA |
| Número | 4111 1111 1111 1111 |
| Vencimiento | 12/30 |
| CVV | 123 |

**Simulación de pago rechazado:**

Se puede utilizar un número de tarjeta válido en formato cuyo último grupo de cuatro dígitos sea `0002`. El sistema devolverá un mensaje de pago rechazado.

> La pasarela es exclusivamente demostrativa. No se debe ingresar información de tarjetas reales.

**Tiempo para completar el pago:** las reservas pendientes bloquean temporalmente una habitación durante 15 minutos. Si no se completa el pago dentro de ese plazo, la reserva expira y la habitación vuelve a estar disponible.

### 3.7. Consultar la confirmación y descargar el e-ticket

Cuando el pago de prueba es aprobado, el sistema cambia el estado de la reserva a `CONFIRMED` y redirige al usuario a la pantalla de confirmación.

En esta sección se muestra:

- Código de reserva.
- Nombre del huésped.
- Habitación asignada.
- Número de habitación y piso.
- Fechas de entrada y salida.
- Cantidad de noches.
- Información del pago.
- Importe total pagado.

Finalmente, el usuario puede:

1. Seleccionar **Descargar e-ticket (PDF)** para obtener su comprobante.
2. Seleccionar **Imprimir** para imprimir la confirmación.
3. Regresar a la página principal.

El e-ticket incluye los datos de la reserva y un código QR que contiene el código de identificación.

---

## 4. Tecnologías utilizadas

### Frontend

| Tecnología | Utilización |
|---|---|
| React 18 | Construcción de la interfaz mediante componentes. |
| React Router DOM | Navegación entre las páginas de la aplicación. |
| Vite | Entorno de desarrollo y herramienta de compilación. |
| JavaScript | Lógica e interactividad del cliente. |
| CSS3 | Diseño y estilos de la interfaz. |

### Backend

| Tecnología | Utilización |
|---|---|
| Node.js | Entorno de ejecución de JavaScript. |
| Express 4 | Implementación de la API REST. |
| mysql2 | Conexión y consultas a la base de datos. |
| PDFKit | Generación del e-ticket en PDF. |
| QRCode | Generación del código QR del comprobante. |
| Jest | Pruebas automatizadas del backend. |
| Supertest | Pruebas de los endpoints HTTP. |
| ESLint | Análisis estático y revisión de calidad del código. |

### Base de datos

- MySQL 8 / TiDB Cloud (compatible con el protocolo MySQL).
- Esquema relacional para huéspedes, habitaciones, reservas, pagos y horarios.
- Consultas parametrizadas para las operaciones de datos.

### Control de versiones y despliegue

| Herramienta | Utilización |
|---|---|
| Git | Control de versiones del código fuente. |
| GitHub | Repositorio remoto y colaboración. |
| GitHub Actions | Automatización de CI y CD. |
| Vercel | Despliegue del frontend. |
| Render | Despliegue del backend. |
| OIDC | Autenticación entre GitHub Actions y Vercel sin almacenar un token permanente. |
| Deploy Hooks | Activación del despliegue del backend en Render. |

---

## 5. Arquitectura y estructura del proyecto

El proyecto utiliza una arquitectura Full Stack dividida en tres componentes principales:

1. **Frontend:** interfaz web desarrollada con React.
2. **Backend:** API REST desarrollada con Node.js y Express.
3. **Base de datos:** almacenamiento persistente mediante MySQL/TiDB.

El frontend realiza solicitudes HTTP al backend, que procesa las operaciones y consulta la base de datos cuando corresponde.

### Estructura del repositorio

```text
hotel-jw-marriott/
│
├── .github/
│   └── workflows/
│       ├── ci.yml
│       └── cd.yml
│
├── backend/
│   ├── src/
│   │   ├── routes/
│   │   │   ├── info.js
│   │   │   └── reservations.js
│   │   │
│   │   ├── services/
│   │   │   ├── reservationService.js
│   │   │   └── ticketPdf.js
│   │   │
│   │   ├── scripts/
│   │   │   └── initDb.js
│   │   │
│   │   ├── tests/
│   │   │   ├── reserva.test.js
│   │   │   └── reservaEndpoint.test.js
│   │   │
│   │   ├── utils/
│   │   │   ├── validate.js
│   │   │   └── wrap.js
│   │   │
│   │   ├── db.js
│   │   └── index.js
│   │
│   └── package.json
│
├── database/
│   └── schema.sql
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Landing.jsx
│   │   │   ├── Booking.jsx
│   │   │   ├── Payment.jsx
│   │   │   └── Confirmation.jsx
│   │   │
│   │   ├── api.js
│   │   ├── App.jsx
│   │   ├── format.js
│   │   ├── main.jsx
│   │   └── styles.css
│   │
│   ├── vercel.json
│   ├── vite.config.js
│   └── package.json
│
├── .gitignore
├── package.json
└── README.md
```

### Organización de los módulos

| Directorio o archivo | Responsabilidad |
|---|---|
| `frontend/src/pages/` | Contiene las páginas de la aplicación. |
| `frontend/src/api.js` | Centraliza las solicitudes HTTP al backend. |
| `backend/src/routes/` | Define las rutas y endpoints de la API. |
| `backend/src/services/` | Implementa la lógica de negocio de las reservas y la generación de PDF. |
| `backend/src/utils/` | Contiene las validaciones y utilidades del servidor. |
| `backend/src/tests/` | Contiene las pruebas automatizadas. |
| `backend/src/db.js` | Configura el acceso a la base de datos. |
| `database/schema.sql` | Define la estructura y los datos iniciales de la base de datos. |
| `.github/workflows/` | Contiene los archivos de automatización de GitHub Actions. |

---

## 6. Instalación y ejecución local

### 6.1. Requisitos previos

Para ejecutar el proyecto localmente se necesita:

- Node.js 22.x (versión utilizada en el entorno de CI).
- npm.
- MySQL 8 o una instancia compatible con MySQL, como TiDB Cloud.
- Git.
- Un editor de código, como Visual Studio Code.

### 6.2. Clonar el repositorio

Desde una terminal, ejecutar:

```bash
git clone https://github.com/MarcoCMob/hotel-jw-marriott.git
cd hotel-jw-marriott
```

### 6.3. Instalar las dependencias

Desde la raíz del proyecto:

```bash
npm run install:all
```

Este comando instala las dependencias de la raíz, del frontend y del backend.

### 6.4. Configurar la conexión a la base de datos

Crear un archivo llamado `.env` dentro de la carpeta `backend/`.

Para una instalación local de MySQL, puede utilizarse esta configuración:

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=hotel_jw_marriott
DB_SSL=false
```

Los valores deben ajustarse según las credenciales y la configuración del servidor de base de datos.

Para una conexión a TiDB Cloud, se deben utilizar las credenciales correspondientes y habilitar SSL:

```env
DB_HOST=TU_HOST
DB_PORT=4000
DB_USER=TU_USUARIO
DB_PASSWORD=TU_PASSWORD
DB_NAME=hotel_jw_marriott
DB_SSL=true
```

No se deben publicar las credenciales ni subir archivos `.env` al repositorio.

### 6.5. Inicializar la base de datos

Ejecutar:

```bash
npm run db:init
```

El comando utiliza el esquema ubicado en `database/schema.sql` para inicializar la base de datos y sus datos de ejemplo.

**Importante:** ejecutar este procedimiento únicamente en una base de datos destinada a pruebas o inicialización. No utilizarlo sobre una base de datos de producción que contenga información que deba conservarse.

### 6.6. Iniciar la aplicación

Desde la raíz del proyecto:

```bash
npm run dev
```

Se iniciarán simultáneamente:

| Componente | Dirección |
|---|---|
| Backend | `http://localhost:4000` |
| Frontend | `http://localhost:5173` |

Para acceder a la aplicación, abrir:

```text
http://localhost:5173
```

El frontend utiliza el proxy configurado en Vite para redirigir las solicitudes `/api` al backend local.

---

## 7. Gestión del proyecto con Git y GitHub

Esta sección documenta cómo se organiza y administra el repositorio mediante Git y GitHub.

### 7.1. Repositorio remoto

El código fuente se encuentra alojado en GitHub:

**Repositorio:** [MarcoCMob/hotel-jw-marriott](https://github.com/MarcoCMob/hotel-jw-marriott)

Desde el repositorio se pueden consultar:

- Archivos y directorios del proyecto.
- Historial de commits.
- Ramas de desarrollo.
- Pull Requests.
- Ejecuciones de GitHub Actions.
- Configuración de secretos y variables.

### 7.2. Organización de ramas

Se utilizan ramas para separar el desarrollo del código y evitar realizar todos los cambios directamente sobre la rama principal.

Las ramas principales consideradas en el flujo de trabajo son:

| Rama | Propósito |
|---|---|
| `main` | Contiene la versión principal del proyecto y activa el despliegue de producción cuando CI termina correctamente. |
| `develop` | Permite integrar y validar cambios durante el desarrollo. |

También se pueden utilizar ramas específicas para funcionalidades o correcciones:

```text
feature/modulo-habitaciones
feature/modulo-reservas
feature/modulo-pagos
feature/modulo-huespedes
fix/correccion-validaciones
```

Estas últimas son convenciones de trabajo recomendadas; no representan necesariamente ramas que deban existir permanentemente en el repositorio.

### 7.3. Flujo de trabajo con Git

El procedimiento recomendado para incorporar cambios es:

**Paso 1. Actualizar el repositorio local**

```bash
git checkout develop
git pull origin develop
```

**Paso 2. Crear una rama de trabajo**

```bash
git checkout -b feature/nueva-funcionalidad
```

**Paso 3. Realizar cambios y comprobar el código**

```bash
npm run lint
npm --prefix backend test
npm run build
```

**Paso 4. Registrar los cambios**

```bash
git add .
git commit -m "feat: descripción de la funcionalidad"
```

**Paso 5. Publicar la rama**

```bash
git push -u origin feature/nueva-funcionalidad
```

**Paso 6. Crear un Pull Request**

Desde GitHub:

1. Ingresar al repositorio.
2. Abrir la sección **Pull requests**.
3. Seleccionar **New pull request**.
4. Elegir la rama de origen y la rama de destino.
5. Revisar los cambios.
6. Crear el Pull Request.
7. Verificar el resultado de las validaciones automáticas.

Una vez revisados y aprobados los cambios, se puede realizar el merge hacia la rama correspondiente.

### 7.4. Historial y seguimiento

GitHub permite consultar la evolución del proyecto mediante:

- **Commits:** muestran los cambios registrados.
- **Branches:** permiten visualizar las ramas disponibles.
- **Pull requests:** documentan las propuestas de integración.
- **Actions:** muestra las ejecuciones de los workflows.
- **Settings:** permite administrar variables, secretos y configuraciones del repositorio.

---

## 8. Integración continua (CI)

La integración continua se implementa mediante GitHub Actions.

Su objetivo es comprobar automáticamente la calidad del código y detectar errores antes de incorporar cambios a las ramas principales.

### 8.1. Ubicación del workflow

El archivo responsable de CI se encuentra en:

```text
.github/workflows/ci.yml
```

Nombre del workflow:

```text
CI - Full-Stack Quality & Tests
```

### 8.2. Cuándo se ejecuta

El workflow se activa automáticamente cuando:

- Se realiza un `push` a `main` o `develop`.
- Se crea o actualiza un Pull Request cuyo destino sea `main` o `develop`.

### 8.3. Etapas de ejecución

| Orden | Etapa | Descripción |
|---|---|---|
| 1 | Checkout | Descarga el código del repositorio. |
| 2 | Configuración de Node.js | Prepara el entorno con Node.js 22.x. |
| 3 | Instalación | Instala las dependencias de la raíz, frontend y backend. |
| 4 | ESLint | Analiza el código para detectar problemas de calidad. |
| 5 | Jest | Ejecuta las pruebas automatizadas del backend. |
| 6 | Build | Compila el frontend mediante Vite. |

### 8.4. Pruebas automatizadas

El backend dispone de dos archivos de pruebas:

- `reserva.test.js`: comprueba las validaciones de fechas, huéspedes, horarios, datos personales y tarjetas.
- `reservaEndpoint.test.js`: comprueba el comportamiento de los endpoints de reservas mediante mocks y Supertest.

Las pruebas no necesitan conectarse a la base de datos de producción. Los servicios utilizados por las pruebas de endpoints se simulan mediante mocks.

### 8.5. Resultado de CI

En GitHub, ingresar a:

**Repositorio → Actions → CI - Full-Stack Quality & Tests**

Los resultados permiten identificar si las validaciones fueron satisfactorias o si alguna etapa presentó errores.

Un resultado exitoso significa que el código superó las comprobaciones definidas en el workflow. No equivale a una prueba integral de todos los servicios externos ni de la base de datos de producción.

---

## 9. Despliegue continuo (CD)

El despliegue continuo también se gestiona mediante GitHub Actions.

Su finalidad es automatizar la publicación de las nuevas versiones de la aplicación después de que la integración continua haya finalizado correctamente en `main`.

### 9.1. Ubicación del workflow

```text
.github/workflows/cd.yml
```

Nombre del workflow:

```text
CD - Deployment Pipeline
```

### 9.2. Condición de ejecución

El workflow utiliza el evento `workflow_run`.

Esto significa que se activa cuando finaliza el workflow de CI asociado a la rama `main`.

El job de despliegue solamente se ejecuta cuando la conclusión del workflow de CI es `success`.

De esta forma, un CI fallido no activa el despliegue.

### 9.3. Etapas del despliegue

| Orden | Etapa | Descripción |
|---|---|---|
| 1 | Checkout | Recupera el commit exacto que superó CI. |
| 2 | Autenticación OIDC | Establece la autenticación con Vercel mediante GitHub Actions. |
| 3 | Instalación de Vercel CLI | Instala la herramienta de despliegue. |
| 4 | Despliegue del frontend | Publica la aplicación React en Vercel mediante `vercel deploy --prod --yes`. |
| 5 | Despliegue del backend | Envía una solicitud HTTP POST al Deploy Hook de Render. |

### 9.4. Plataformas de despliegue

**Frontend — Vercel**

La aplicación React se publica en Vercel.

La autenticación se realiza mediante OIDC, evitando almacenar un token permanente de Vercel como secreto en GitHub.

El archivo `frontend/vercel.json` deshabilita los despliegues automáticos por integración Git para que el workflow de CD controle la publicación.

**Backend — Render**

El backend se despliega mediante un Deploy Hook configurado en Render.

El workflow realiza una solicitud HTTP POST utilizando el secreto `RENDER_DEPLOY_HOOK` y especifica el commit que debe desplegarse.

La configuración de despliegue automático por commit en Render se mantiene desactivada para evitar despliegues independientes del pipeline.

### 9.5. Flujo general de CI/CD

```text
             DESARROLLO
                  |
                  v
        Push / Pull Request
                  |
                  v
          GitHub Actions
                  |
                  v
         CI - Integración
             Continua
                  |
          +-------+-------+
          |               |
          v               v
       FALLIDO          EXITOSO
          |               |
          v               v
     No continúa      ¿Rama main?
     el despliegue         |
                     +-----+-----+
                     |           |
                     v           v
                    NO          SÍ
                     |           |
                     v           v
                No despliega   CD - Despliegue
                               Continuo
                                   |
                         +---------+---------+
                         |                   |
                         v                   v
                       Vercel              Render
                      Frontend            Backend
```

---

## 10. Configuración de GitHub Actions

Los workflows utilizan variables y secretos almacenados en la configuración del repositorio.

No es necesario incluir credenciales directamente en los archivos YAML.

### 10.1. Ruta de administración

Para administrar estos valores:

1. Abrir el repositorio en GitHub.
2. Seleccionar **Settings**.
3. Ingresar a **Secrets and variables**.
4. Seleccionar **Actions**.

Desde esta sección se administran dos categorías:

- **Variables:** valores de configuración que no son secretos.
- **Secrets:** credenciales y valores sensibles que no deben exponerse.

### 10.2. Variables requeridas

En la pestaña **Variables** deben configurarse:

| Nombre | Descripción |
|---|---|
| `VERCEL_ORG_ID` | Identificador canónico del equipo de Vercel. |
| `VERCEL_PROJECT_ID` | Identificador del proyecto de Vercel. |

### 10.3. Secreto requerido

En la pestaña **Secrets** debe configurarse:

| Nombre | Descripción |
|---|---|
| `RENDER_DEPLOY_HOOK` | URL privada del Deploy Hook del servicio backend en Render. |

No se deben publicar los valores de estas variables o secretos en el README ni en el código fuente.

### 10.4. Autenticación OIDC con Vercel

La autenticación utiliza una política OIDC configurada en Vercel para reconocer la identidad de GitHub Actions.

El workflow incluye:

```yaml
permissions:
  contents: read
  id-token: write
```

El permiso `id-token: write` permite que GitHub Actions solicite el token OIDC.

La acción `vercel/authenticate-cli-action` realiza el intercambio de identidad con Vercel y obtiene credenciales temporales para ejecutar el despliegue.

Por tanto, no es necesario copiar manualmente un token OIDC a un archivo `.env` ni almacenarlo como secreto de GitHub.

### 10.5. Gestión de los workflows

Los archivos YAML que controlan la automatización se encuentran en:

```text
.github/workflows/
```

| Archivo | Responsabilidad |
|---|---|
| `ci.yml` | Ejecuta las validaciones y pruebas del proyecto. |
| `cd.yml` | Gestiona el despliegue del frontend y backend. |

Para consultar sus ejecuciones:

**GitHub → Repositorio → Actions**

Desde allí se pueden revisar los logs de cada etapa, identificar errores y volver a ejecutar un workflow cuando corresponda.

---

## 11. API REST

El backend expone una API REST bajo el prefijo `/api`.

### 11.1. Información del hotel

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/api/room-types` | Obtiene los tipos de habitación. |
| GET | `/api/hotel-info` | Obtiene la información del hotel, horarios y servicios. |
| GET | `/api/availability?checkIn&checkOut&guests` | Consulta disponibilidad según las fechas y cantidad de huéspedes. |

### 11.2. Gestión de reservas

| Método | Endpoint | Descripción |
|---|---|---|
| POST | `/api/reservations` | Crea una reserva en estado `PENDING`. |
| GET | `/api/reservations/:code` | Consulta una reserva mediante su código. |
| POST | `/api/reservations/:code/pay` | Procesa el pago simulado. |
| GET | `/api/reservations/:code/ticket` | Genera el e-ticket PDF de una reserva confirmada. |

### 11.3. Estados de las reservas

| Estado | Descripción |
|---|---|
| `PENDING` | Reserva creada que todavía no ha sido pagada. |
| `CONFIRMED` | Reserva cuyo pago fue aprobado en la simulación. |
| `CANCELLED` | Reserva cancelada o liberada por expiración. |

El sistema permite consultar el estado de una reserva utilizando su código de identificación.

---

## 12. Pruebas y consideraciones

### 12.1. Ejecutar las validaciones localmente

Desde la raíz del repositorio:

```bash
npm run lint
```

### 12.2. Ejecutar las pruebas del backend

```bash
npm --prefix backend test
```

### 12.3. Compilar el frontend

```bash
npm run build
```

Estos comandos corresponden a las comprobaciones principales que también ejecuta el workflow de CI.

### 12.4. Consideraciones importantes

- Los pagos son simulados y no representan transacciones bancarias reales.
- El e-ticket es un documento demostrativo sin valor fiscal.
- Las reservas pendientes tienen un tiempo de bloqueo de 15 minutos.
- Las pruebas automatizadas del backend no necesitan acceder a la base de datos de producción.
- Las credenciales de base de datos y despliegue deben mantenerse fuera del repositorio.
- El despliegue de producción está condicionado al resultado satisfactorio de CI en `main`.
- La inicialización de la base de datos debe realizarse con precaución y nunca sobre una base de datos con información que se deba preservar.

---

**Proyecto académico — Hotel JW Marriott · Sistema de reservas**

Desarrollado con fines educativos para aplicar desarrollo Full Stack, control de versiones, colaboración mediante GitHub y automatización de integración y despliegue continuo.
