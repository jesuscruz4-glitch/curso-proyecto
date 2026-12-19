import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class DrawerService {
  drawerOpen = false;

  open(): void {
    this.drawerOpen = true;
  }

  close(): void {
    this.drawerOpen = false;
  }

  toggle(): void {
    this.drawerOpen = !this.drawerOpen;
  }
}
