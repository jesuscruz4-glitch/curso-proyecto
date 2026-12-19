import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { RouterExtensions } from '@nativescript/angular';
import {
  CourseService,
  LearningTip,
} from '../../core/services/course.service';

@Component({
  selector: 'ns-activity-detail',
  standalone: false,
  templateUrl: './activity-detail.component.html',
  styleUrls: ['./activity-detail.component.css'],
})
export class ActivityDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private courseService = inject(CourseService);
  private router = inject(RouterExtensions);

  tip: LearningTip | undefined;

  ngOnInit(): void {
    const id = Number(this.route.snapshot.params.id);
    this.tip = this.courseService.getLearningTip(id);
  }

  goBack(): void {
    this.router.navigate(['/activity']);
  }
}
