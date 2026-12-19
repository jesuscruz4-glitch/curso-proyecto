import { NgModule } from '@angular/core';
import { Routes } from '@angular/router';
import { NativeScriptRouterModule } from '@nativescript/angular';
import { ActivityOverviewComponent } from './activity-overview.component';
import { ActivityDetailComponent } from './activity-detail.component';

const routes: Routes = [
  { path: '', component: ActivityOverviewComponent },
  { path: ':id', component: ActivityDetailComponent },
];

@NgModule({
  imports: [NativeScriptRouterModule.forChild(routes)],
  exports: [NativeScriptRouterModule],
})
export class ActivityRoutingModule {}
