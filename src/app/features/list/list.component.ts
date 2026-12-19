import { Component, NO_ERRORS_SCHEMA, inject } from '@angular/core';
import {
  NativeScriptCommonModule,
  NativeScriptFormsModule,
  RouterExtensions,
} from '@nativescript/angular';
import { Dialogs, isAndroid, Utils } from '@nativescript/core';
import { ItemService } from '../../core/services/item.service';
import { Item } from '../../core/item.model';
import { MinLengthDirective } from '../../directives/min-length.directive';

@Component({
  selector: 'ns-list',
  templateUrl: './list.component.html',
  imports: [NativeScriptCommonModule, NativeScriptFormsModule, MinLengthDirective],
  schemas: [NO_ERRORS_SCHEMA],
})
export class ListComponent {
  private itemService = inject(ItemService);
  private router = inject(RouterExtensions);

  items: Item[] = this.itemService.getItems();
  searchText: string = '';
  androidPlatformMessage = '';

  constructor() {
    if (isAndroid) {
      this.androidPlatformMessage = 'Modo Android activo';
    }
  }

  private showFeedback(title: string, message: string): void {
    if (isAndroid) {
      android.widget.Toast.makeText(
        Utils.android.getApplicationContext(),
        `${title}: ${message}`,
        android.widget.Toast.LENGTH_SHORT
      ).show();
      return;
    }
    void Dialogs.alert({ title, message, okButtonText: 'Aceptar' });
  }

  onItemTap(args: any): void {
    const item = this.items[args.index];
    this.router.navigate(['/item', item.id]);
  }

  onRefresh(args: any): void {
    const pullRefresh = args.object;
    setTimeout(() => {
      const newItem = this.itemService.addRandomItem();
      this.items = [...this.itemService.getItems()];
      pullRefresh.refreshing = false;

      this.showFeedback('Elemento agregado', newItem.title);
    }, 1000);
  }

  onChangeCategory(item: Item, args?: any): void {
    void args?.object?.animate({ rotate: 360, duration: 300 });
    Dialogs.action({
      title: 'Seleccionar categoría',
      message: `Elige categoría para "${item.title}"`,
      cancelButtonText: 'Cancelar',
      actions: ['Trabajo', 'Personal', 'Estudio', 'Favoritos'],
    }).then((result) => {
      if (result && result !== 'Cancelar') {
        item.category = result;
        this.showFeedback('Categoría cambiada', `Nueva categoría: ${result}`);
      }
    });
  }

  onDoubleTap(item: Item): void {
    this.showFeedback('Doble tap detectado', `Hiciste doble tap en "${item.title}"`);
  }

  onLongPress(item: Item): void {
    this.showFeedback('Long press detectado', `Mantuviste presionado "${item.title}"`);
  }

  get filteredItems(): Item[] {
    if (!this.searchText.trim()) return this.items;
    const keyword = this.searchText.toLowerCase();
    return this.items.filter(
      i => i.title.toLowerCase().includes(keyword) || i.category.toLowerCase().includes(keyword)
    );
  }
}