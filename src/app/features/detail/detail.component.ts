import { Component, OnInit, NO_ERRORS_SCHEMA, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NativeScriptCommonModule, RouterExtensions } from '@nativescript/angular';
import { ItemService } from '../../core/services/item.service';
import { Item } from '../../core/item.model';

@Component({
  selector: 'ns-detail',
  templateUrl: './detail.component.html',
  imports: [NativeScriptCommonModule],
  schemas: [NO_ERRORS_SCHEMA],
})
export class DetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private itemService = inject(ItemService);
  private router = inject(RouterExtensions);

  item: Item | undefined;

  ngOnInit(): void {
    const id = +this.route.snapshot.params.id;
    this.item = this.itemService.getItemById(id);
  }

  goBack(): void {
    this.router.back();
  }
}