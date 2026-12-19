import { Injectable } from '@angular/core';

export interface LearningTip {
  id: number;
  title: string;
  description: string;
}

@Injectable({ providedIn: 'root' })
export class CourseService {
  readonly activityName = 'Actividad final de NativeScript';

  private readonly tips: LearningTip[] = [
    {
      id: 1,
      title: 'Ecosistema NativeScript',
      description: 'Explora módulos, CLI y recursos disponibles para crear aplicaciones nativas.',
    },
    {
      id: 2,
      title: 'Mobile y web',
      description: 'Organiza el proyecto para compartir lógica y experiencias Angular.',
    },
    {
      id: 3,
      title: 'Drawer modular',
      description: 'Separa las pantallas en features con rutas propias y navegación lateral.',
    },
  ];

  getActivityName(): string {
    return this.activityName;
  }

  getLearningTips(): LearningTip[] {
    return this.tips;
  }

  getLearningTip(id: number): LearningTip | undefined {
    return this.tips.find((tip) => tip.id === id);
  }
}
