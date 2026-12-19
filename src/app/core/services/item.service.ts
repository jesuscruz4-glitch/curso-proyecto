import { Injectable } from '@angular/core';
import { Item } from '../item.model';

@Injectable({ providedIn: 'root' })
export class ItemService {
  private items: Item[] = [
    { id: 1, title: 'Elemento uno', category: 'Default', description: 'Descripción uno', color: '#FF6B6B' },
    { id: 2, title: 'Elemento dos', category: 'Default', description: 'Descripción dos', color: '#4ECDC4' },
    { id: 3, title: 'Elemento tres', category: 'Default', description: 'Descripción tres', color: '#FFE66D' },
  ];

  getItems(): Item[] {
    return this.items;
  }

  getItemById(id: number): Item | undefined {
    return this.items.find(i => i.id === id);
  }

  addRandomItem(): Item {
    const id = this.items.length + 1;
    const colors = ['#FF6B6B', '#4ECDC4', '#FFE66D', '#A8E6CF', '#DDA0DD'];
    const newItem: Item = {
      id,
      title: `Elemento aleatorio ${id}`,
      category: 'Default',
      description: `Este es el elemento aleatorio número ${id}`,
      color: colors[Math.floor(Math.random() * colors.length)],
    };
    this.items.push(newItem);
    return newItem;
  }
}