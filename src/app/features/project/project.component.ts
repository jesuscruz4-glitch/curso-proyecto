import {
  ChangeDetectorRef,
  Component,
  NO_ERRORS_SCHEMA,
  OnDestroy,
  OnInit,
  inject,
} from '@angular/core';
import { NativeScriptCommonModule, NativeScriptRouterModule } from '@nativescript/angular';
import { ImageAsset, ImageSource, isIOS } from '@nativescript/core';
import { GoogleMapsModule } from '@nativescript/google-maps/angular';
import { MapReadyEvent } from '@nativescript/google-maps';
import { firebase } from '@nativescript/firebase-core';
import { RemoteMessage } from '@nativescript/firebase-messaging';
import * as camera from '@nativescript/camera';
import { shareImage, shareText } from '@nativescript/social-share';
import { projectStore } from '../../core/project.reducer';

@Component({
  selector: 'ns-project',
  templateUrl: './project.component.html',
  styleUrls: ['./project.component.css'],
  imports: [NativeScriptCommonModule, NativeScriptRouterModule, GoogleMapsModule],
  schemas: [NO_ERRORS_SCHEMA],
})
export class ProjectComponent implements OnInit, OnDestroy {
  private changeDetector = inject(ChangeDetectorRef);
  token = 'Solicitando token de Firebase…';
  firebaseStatus = 'Conectando con Firebase';
  photo: ImageAsset | null = null;
  photosTaken = projectStore.getState().photosTaken;
  toastMessage = '';
  private toastTimer: ReturnType<typeof setTimeout> | null = null;

  ngOnInit(): void {
    void this.initializeMessaging();
  }

  ngOnDestroy(): void {
    if (this.toastTimer) {
      clearTimeout(this.toastTimer);
    }
  }

  onMapReady(event: MapReadyEvent): void {
    event.map.addMarker({
      position: { lat: 19.4326, lng: -99.1332 },
      title: 'Proyecto 4',
      snippet: 'Marcador de ejemplo',
    });
  }

  shareProjectText(): void {
    shareText('Estoy probando las funciones nativas de mi Proyecto 4.', 'Proyecto 4');
  }

  async takePhoto(): Promise<void> {
    if (!camera.isAvailable()) {
      this.showToast('La cámara no está disponible en este dispositivo.');
      return;
    }

    try {
      const permission = await camera.requestCameraPermissions();
      if (!permission.Success) {
        this.showToast('Se necesita permiso para usar la cámara.');
        return;
      }

      this.photo = await camera.takePicture({
        width: 1200,
        height: 1200,
        keepAspectRatio: true,
        saveToGallery: true,
      });
      projectStore.dispatch({ type: 'photo/captured' });
      this.photosTaken = projectStore.getState().photosTaken;
      this.showToast('Foto capturada. Ya puedes compartirla.');
    } catch (error) {
      this.showToast(`No se pudo tomar la foto: ${this.errorMessage(error)}`);
    }
  }

  async sharePhoto(): Promise<void> {
    if (!this.photo) {
      this.showToast('Primero toma una foto con la cámara.');
      return;
    }

    try {
      const imageSource = await ImageSource.fromAsset(this.photo);
      if (!imageSource) {
        throw new Error('No se pudo cargar la imagen capturada.');
      }
      shareImage(imageSource, { caption: 'Foto tomada desde Proyecto 4', fileFormat: 'jpg' });
    } catch (error) {
      this.showToast(`No se pudo compartir la foto: ${this.errorMessage(error)}`);
    }
  }

  private async initializeMessaging(): Promise<void> {
    try {
      await firebase().initializeApp();
      const messaging = firebase().messaging();

      if (isIOS) {
        await messaging.requestPermission({ ios: { alert: true, badge: true, sound: true } });
        await messaging.registerDeviceForRemoteMessages();
      }

      messaging.onToken((token: string) => {
        this.token = token;
        this.firebaseStatus = 'Dispositivo registrado para Firebase Cloud Messaging';
        this.changeDetector.markForCheck();
      });
      messaging.onMessage((message: RemoteMessage) => this.onNotification(message));

      const token = await messaging.getToken();
      if (token) {
        this.token = token;
        this.firebaseStatus = 'Dispositivo registrado para Firebase Cloud Messaging';
      } else {
        this.token = 'Firebase todavía no asignó un token.';
        this.firebaseStatus = 'Esperando el registro de Firebase';
      }
      this.changeDetector.markForCheck();
    } catch (error) {
      this.token = 'No disponible';
      this.firebaseStatus = `Firebase no está configurado: ${this.errorMessage(error)}`;
      this.changeDetector.markForCheck();
    }
  }

  private onNotification(message: RemoteMessage): void {
    const title = message.notification?.title ?? 'Nueva notificación';
    const body = message.notification?.body ?? Object.values(message.data ?? {}).join(' ');
    const text = body ? `${title}: ${body}` : title;
    projectStore.dispatch({ type: 'notification/received', payload: text });
    this.showToast(text);
  }

  private showToast(message: string): void {
    this.toastMessage = message;
    if (this.toastTimer) {
      clearTimeout(this.toastTimer);
    }
    this.toastTimer = setTimeout(() => {
      this.toastMessage = '';
      this.toastTimer = null;
      this.changeDetector.markForCheck();
    }, 3500);
    this.changeDetector.markForCheck();
  }

  private errorMessage(error: unknown): string {
    return error instanceof Error ? error.message : String(error);
  }
}
