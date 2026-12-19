import { Routes } from '@angular/router';
import { ListComponent } from './features/list/list.component';
import { DetailComponent } from './features/detail/detail.component';
import { ProjectComponent } from './features/project/project.component';

export const routes: Routes = [
  { path: '', redirectTo: '/list', pathMatch: 'full' },
  { path: 'list', component: ListComponent },
  { path: 'item/:id', component: DetailComponent },
  { path: 'project4', component: ProjectComponent },
  {
    path: 'activity',
    loadChildren: () =>
      import('./features/activity/activity.module').then((m) => m.ActivityModule),
  },
];