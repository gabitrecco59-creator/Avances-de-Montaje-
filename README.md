# Montaje de aerogeneradores

App web para seguir el montaje de un parque eólico:

- **Mapa** con las turbinas, los circuitos y la SET. Se puede hacer zoom, mover el mapa, bloquear las posiciones y editar el recorrido, grosor y tipo de cada línea de circuito (incluida una línea de alta tensión con torres).
- **Montaje por pieza**: Base, T1–T5, Nacelle, Power train, Radiador, Hub y Palas A/B/C.
  - Un toque registra el inicio del izaje; otro toque registra el fin.
  - Las piezas se montan en orden.
- **Alarmas del supervisor**, con su tiempo perdido.
- **Registro** del avance y bitácora, con exportación a CSV.

Está hecha en HTML/JS sin build. Los datos se guardan en **Firestore** y la página se publica en **Vercel** (o en Firebase Hosting).

```
public/
  index.html          ← la app completa
  db-firebase.js      ← conexión a Firestore (auth anónima + caché offline)
  firebase-config.js  ← COMPLETAR con los datos de tu proyecto Firebase
  manifest.json, icon.svg
firestore.rules       ← reglas de seguridad
firebase.json, .firebaserc
vercel.json
```

Si `firebase-config.js` no está completo, la app funciona en **modo local**: guarda los datos sólo en ese navegador. Sirve para probar.

---

## 1. Firebase

1. Entrá a <https://console.firebase.google.com>. Creá un proyecto o usá uno existente. Como las colecciones llevan el prefijo `montaje_`, no se pisan con las que ya tengas.
2. **Firestore Database**: creá la base en modo producción. Se recomienda la región `southamerica-east1`.
3. **Authentication**: en *Sign-in method*, habilitá **Anónimo**.
4. **Configuración del proyecto**: en *Tus apps*, agregá una **app web**. Copiá el objeto `firebaseConfig` y pegalo en `public/firebase-config.js`.
5. **Reglas**: elegí una de estas dos opciones.
   - Pegá el contenido de `firestore.rules` en *Firestore → Reglas* y publicá.
   - Usá la terminal:
     ```bash
     # Poné el ID de tu proyecto en .firebaserc
     npx firebase-tools login
     npm run deploy:rules
     ```

## 2. GitHub

```bash
cd wtg-montaje
git init
git add .
git commit -m "App de montaje de aerogeneradores"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/wtg-montaje.git
git push -u origin main
```

## 3. Vercel

1. En <https://vercel.com/new>, importá el repo `wtg-montaje`.
2. Configurá el proyecto así:
   - **Framework Preset**: *Other*
   - **Build Command**: vacío
   - **Output Directory**: `public` (ya está en `vercel.json`)
3. Hacé el deploy. Cada `git push` a `main` vuelve a publicar la app solo.
4. Por las dudas, agregá el dominio de Vercel (por ejemplo `wtg-montaje.vercel.app`) en Firebase. Está en *Authentication → Settings → Authorized domains*.

### Alternativa: Firebase Hosting

```bash
npm run deploy:firebase
```

## Probar en la compu

```bash
npm run dev     # abre http://localhost:5173
```

---

## Datos en Firestore

| Ruta | Contenido |
|---|---|
| `montaje_parque/config` | Turbinas (nombre, circuito, x/y), circuitos (nombre, color, grosor, tipo, recorrido), SET y bloqueo |
| `montaje_turbinas/{id}` | `parts.{pieza}.inicio` / `parts.{pieza}.fin` (ISO) |
| `montaje_alarmas/{id}` | turbina, motivo, detalle, supervisor, inicio, fin |

## Funcionamiento sin señal

La app usa la caché offline de Firestore. Si en el parque no hay señal, los registros se guardan en el teléfono y se sincronizan solos al volver la conexión.

## Pendiente / próximos ajustes

- Usuarios con email y roles (supervisor / lectura) para limitar quién puede escribir.
- Coordenadas reales (lat/long) de las WTG.
- Secuencia de montaje configurable.

## Apariencia: cristal líquido
Botón 🎨 en el encabezado (junto al modo claro/nocturno): estilo (Cristal líquido / Clásico), modo, paleta de colores, intensidad de la luz, desenfoque y transparencia del vidrio, fondo animado y **Mover tarjetas** (arrastrar para reordenar; se guarda por pantalla en el dispositivo). Archivos: `lq.css`, `lq.js`.

## Seguridad y modo seguro

**Qué trae la app ya publicada**
- Cabeceras de seguridad en `vercel.json` (CSP, HSTS, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy) y `noindex`: es una app interna, no se indexa en Google.
- Librerías (QR, Excel, mapas) servidas desde `vendor/`, sin depender de CDN externos.
- Páginas `/privacidad`, `/terminos` y `404`. **Completá los textos entre corchetes** (`[Razón social / titular]`, `[correo de contacto]`, jurisdicción) y hacelos revisar por un abogado antes de vender: son un modelo, no asesoramiento legal.
- Datos locales y de la nube validados al cargar (no se rompe con datos corruptos) y textos escapados contra XSS.
- Límite de uso para la lectura por IA (`api/aceite.js`, solo Service).

**Limitación conocida:** la CSP mantiene `'unsafe-inline'` en scripts porque la app es de un solo archivo con scripts en línea.

**Modo seguro (opcional, recomendado antes de vender)**
Por defecto la clave de entrada se valida en el navegador y Firebase usa sesión anónima: sirve para uso interno, pero cualquiera con conocimientos puede leer la base. El modo seguro exige una cuenta real de Firebase (correo + contraseña). Pasos, **en este orden** (si publicás las reglas antes, el equipo queda bloqueado):
1. Firebase → Authentication → Users → *Add user*: correo del equipo (el mismo que figura en `firestore.rules.seguro`) y una contraseña larga y única.
2. En `firebase-config.js` poné `TEAM_EMAIL` con ese correo y subí el cambio (push a `main`). Probá que se entre con la contraseña nueva.
3. Firebase → Firestore → Rules: pegá el contenido de `firestore.rules.seguro` (con tu correo) y *Publish*.
4. Firebase → Authentication → Sign-in method: deshabilitá *Anonymous*.
5. (Commissioning) el documento `admins/{uid}` pasa a usar el uid de la cuenta del equipo.
Para volver atrás: reglas anteriores (`firestore.rules`) y `TEAM_EMAIL = ""`.
