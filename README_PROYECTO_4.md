# Proyecto 4: capacidades nativas, Firebase y pruebas

La pantalla **Proyecto 4** integra Firebase Cloud Messaging, un toast para mensajes recibidos con la app abierta, compartir texto e imagen, captura con cámara, un mapa de Google con marcador y un reducer Redux con pruebas Jasmine/Karma.

## Configuración de cuentas propias

### Firebase Cloud Messaging

1. Crea un proyecto Firebase y registra la app Android con el identificador `org.nativescript.cursoproyecto`.
2. Descarga `google-services.json` y colócalo en `App_Resources/Android/src/google-services.json`.
3. Para iOS, registra el bundle id de la app, coloca `GoogleService-Info.plist` en `App_Resources/iOS/` y configura APNs/Push Notifications en Apple Developer y Firebase.
4. Ejecuta la app en un dispositivo real con internet. La pantalla muestra el token FCM que devuelve Firebase; copia ese token en Firebase Console para enviarle una notificación.
5. El toast se presenta cuando el mensaje llega mientras la app está abierta. Con la app en segundo plano, la visualización depende del sistema operativo y de los permisos de notificación.

Los archivos de Firebase los proporciona el propietario del proyecto. No se incluyen credenciales ajenas en este repositorio.

### Google Maps

Obtén una API key propia en Google Cloud, habilita Maps SDK for Android y Maps SDK for iOS, y restringe la key al identificador de esta aplicación. Reemplaza el valor de `google_maps_api_key` en `App_Resources/Android/src/main/res/values/strings.xml` y el valor `TNSGoogleMapsAPIKey` en `App_Resources/iOS/Info.plist`.

## Pruebas unitarias

`npm run test:unit` ejecuta la suite Jasmine con Karma en jsdom y genera el reporte JUnit en `reports/junit/karma-junit.xml`.
