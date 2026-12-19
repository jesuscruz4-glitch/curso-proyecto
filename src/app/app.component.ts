import { Component, NO_ERRORS_SCHEMA, inject } from '@angular/core';
import {
  NativeScriptCommonModule,
  NativeScriptRouterModule,
  PageRouterOutlet,
  RouterExtensions,
} from '@nativescript/angular';
import { DrawerService } from './core/services/drawer.service';

@Component({
  selector: 'ns-app',
  templateUrl: './app.component.html',
  imports: [NativeScriptCommonModule, NativeScriptRouterModule, PageRouterOutlet],
  schemas: [NO_ERRORS_SCHEMA],
})
export class AppComponent {
  private drawerService = inject(DrawerService);
  private router = inject(RouterExtensions);

  get drawerOpen(): boolean {
    return this.drawerService.drawerOpen;
  }

  toggleDrawer(): void {
    this.drawerService.toggle();
  }

  navigate(path: string): void {
    this.drawerService.close();
    this.router.navigate([path]);
  }
}
