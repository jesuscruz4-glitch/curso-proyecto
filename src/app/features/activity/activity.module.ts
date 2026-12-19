import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { NativeScriptCommonModule } from '@nativescript/angular';
import { ActivityRoutingModule } from './activity-routing.module';
import { ActivityOverviewComponent } from './activity-overview.component';
import { ActivityDetailComponent } from './activity-detail.component';

@NgModule({
  imports: [NativeScriptCommonModule, ActivityRoutingModule],
  declarations: [ActivityOverviewComponent, ActivityDetailComponent],
  schemas: [NO_ERRORS_SCHEMA],
})
export class ActivityModule {}
