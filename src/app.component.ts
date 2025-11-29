
import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HomeComponent } from './components/home/home.component';
import { ScheduleComponent } from './components/schedule/schedule.component';
import { ParticipantsComponent } from './components/participants/participants.component';

type View = 'home' | 'schedule' | 'participants';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, HomeComponent, ScheduleComponent, ParticipantsComponent],
})
export class AppComponent {
  currentView = signal<View>('home');

  changeView(view: View): void {
    this.currentView.set(view);
  }
}
