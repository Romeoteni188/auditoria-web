# Informe Técnico de Auditoría Web
**Dominio auditado:** Igeneniero RT2
**Autor:** Auditor técnico independiente
**Fecha:** 11 de noviembre de 2025

---

## 1. Introducción y Alcance

Durante la auditoría técnica realizada sobre el dominio **XXX.com**, se llevó a cabo un análisis orientado a la exposición de recursos internos del frontend y la distribución de activos web.
El objetivo fue identificar configuraciones inadecuadas, fuga de código fuente y componentes de terceros integrados que puedan afectar la seguridad o confidencialidad del sistema.

El alcance se limitó a la revisión pasiva de recursos públicos, principalmente los contenidos servidos desde:
- `webpack://resources/`
- `d3smg0hrzogi7w.cloudfront.net`
- `app.chatwoot.com`

No se realizaron pruebas intrusivas ni de explotación activa.

---

## 2. Estructura Técnica Observada

Durante el análisis se identificó que el sitio utiliza **Vue.js** como framework principal, junto con un **empaquetador Webpack** y un **sistema de despliegue mixto** que incluye recursos distribuidos vía **CDN de CloudFront** y el servicio de **Chatwoot** para mensajería embebida.

Se extrajeron las siguientes estructuras relevantes:

**Webpack (xxx.ai)**

```bash
resources/
├── api/
├── components/
├── layouts/
├── models/
├── pages/
├── plugins/
├── router/
├── store/
├── utils/
└── vendor/
```

**CDN CloudFront**


```bash
app/javascript/
├── dashboard/
├── entrypoints/
├── share/
├── widget/
└── vite/assets/
```


**Chatwoot (Integración externa)**

```bash
app.chatwoot.com/
└── brand-assets/
```


---

## 3. Hallazgos Documentados

### Hallazgo 1: Exposición de código fuente mediante Webpack
**Descripción:**
El sitio publica el mapeo completo de su código fuente a través de la ruta `webpack://`, exponiendo archivos `.vue` y `.js` legibles (por ejemplo, `resources/components/job/ApplicationVideoActions.vue`).
Esta configuración permite acceder al código original de la aplicación cliente, incluyendo estructuras internas, nombres de funciones y lógica de negocio.

**Riesgo:**
Medio–Alto.
La exposición facilita la ingeniería inversa, el descubrimiento de rutas internas, estructuras de API y posibles claves o tokens mal gestionados en código fuente.

**Evidencia técnica:**

```bash
webpack/resources/app.js
webpack/resources/components/job/*.vue
webpack/resources/api/connector.js
```


**Recomendación:**
Deshabilitar la generación de mapas de fuente (`sourceMap: false`) en los entornos de producción de Webpack/Vite.
Verificar que no se incluya el prefijo `webpack://` en los archivos desplegados públicamente.

---

### Hallazgo 2: Dependencias y librerías externas desde CDN sin control de integridad
**Descripción:**
Se detectó la carga de múltiples recursos externos desde `d3smg0hrzogi7w.cloudfront.net`, incluyendo scripts y módulos Vue.
No se observan medidas de integridad (`SRI` – Subresource Integrity) ni políticas CSP que restrinjan la ejecución de scripts externos.

**Riesgo:**
Medio.
El uso de un CDN externo sin control de integridad puede permitir la inyección de código malicioso en caso de una brecha en el proveedor.

**Evidencia técnica:**

```bash
https://d3smg0hrzogi7w.cloudfront.net/app/javascript/widget/api/*.js

https://d3smg0hrzogi7w.cloudfront.net/app/javascript/share/helpers/*.js
```

**Recomendación:**
Implementar políticas CSP (Content Security Policy) restrictivas y aplicar SRI a todos los scripts externos.
Considerar la autohospedación de recursos críticos.

---

### Hallazgo 3: Integración directa con Chatwoot sin anonimización
**Descripción:**
Se evidenció la inclusión de la librería de Chatwoot (`app.chatwoot.com/widget...`) que gestiona el chat de atención al usuario.
No se observan medidas de anonimización ni control de tokens del widget, lo cual podría permitir rastreo de usuarios o exponer el token de configuración del widget.

**Riesgo:**
Medio.
El token del widget puede ser reutilizado por terceros para generar integraciones falsas o suplantar instancias del chat.

**Evidencia técnica:**

```bash
app.chatwoot.com/widget?website_token=+1hnAfimeq
```


**Recomendación:**
Regenerar el token del widget y limitar su uso por dominio en la configuración del panel de Chatwoot.
Aplicar controles de origen (`Access-Control-Allow-Origin`) estrictos.

---

## 4. Conclusiones

El dominio **XXX.com** presenta configuraciones típicas de un entorno de desarrollo parcialmente expuesto en producción.
Los hallazgos detectados no representan una brecha directa de seguridad crítica, pero sí **riesgos de fuga de información técnica y exposición innecesaria del código fuente y dependencias**.

**Nivel general de riesgo:** Medio.

---

## 5. Recomendaciones Generales

1. Revisar la configuración de despliegue para eliminar mapas de código (`.map`) y rutas `webpack://`.
2. Implementar una política **CSP** que limite fuentes externas de scripts y estilos.
3. Aplicar **SRI** a todos los recursos de terceros cargados desde CDN.
4. Validar y restringir los tokens de Chatwoot y otros servicios externos.
5. Establecer un proceso de revisión de seguridad antes de cada despliegue público.

---

**Fin del informe.**
