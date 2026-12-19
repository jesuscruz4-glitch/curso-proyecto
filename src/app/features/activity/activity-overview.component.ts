import { Component, inject } from '@angular/core';
import { RouterExtensions } from '@nativescript/angular';
import {
  CourseService,
  LearningTip,
} from '../../core/services/course.service';

@Component({
  selector: 'ns-activity-overview',
  standalone: false,
  templateUrl: './activity-overview.component.html',
  styleUrls: ['./activity-overview.component.css'],
})
export class ActivityOverviewComponent {
  private courseService = inject(CourseService);
  private router = inject(RouterExtensions);

  activityName = this.courseService.getActivityName();
  tips: LearningTip[] = this.courseService.getLearningTips();

  openTip(tip: LearningTip): void {
    this.router.navigate(['/activity', tip.id]);
  }
}
