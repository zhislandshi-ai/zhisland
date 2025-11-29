import { Component, ChangeDetectionStrategy, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { scheduleData, ScheduleEvent } from '../../data';

interface EventViewModel extends ScheduleEvent {
  date: string;
  dayOfWeek: string;
}

@Component({
  selector: 'app-schedule',
  templateUrl: './schedule.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, FormsModule],
})
export class ScheduleComponent {
  searchTerm = signal('');
  selectedTopic = signal('all');

  // Flatten all events from the nested data structure for easier processing
  private allEvents = computed<EventViewModel[]>(() => {
    return scheduleData.flatMap(day => 
      day.tracks.flatMap(track => 
        track.events.map(event => ({
          ...event,
          date: day.date,
          dayOfWeek: day.dayOfWeek,
          topic: event.topic || track.title || 'General Event'
        }))
      )
    );
  });
  
  // Create a unique list of topics for the filter dropdown
  topics = computed(() => {
    const allTopics = this.allEvents()
      .map(e => e.topic)
      .filter((t): t is string => !!t && t.trim() !== '');
    return ['all', ...new Set(allTopics)];
  });

  // Filter events based on search term and selected topic, then group them by date
  private filteredAndGroupedEvents = computed(() => {
    const term = this.searchTerm().toLowerCase();
    const topic = this.selectedTopic();

    const filtered = this.allEvents().filter(event => {
      const topicMatch = topic === 'all' || event.topic === topic;
      const termMatch = !term || 
                        event.title.toLowerCase().includes(term) ||
                        (event.description && event.description.toLowerCase().includes(term)) ||
                        (event.speakers && event.speakers.join(' ').toLowerCase().includes(term)) ||
                        (event.location && event.location.toLowerCase().includes(term));
      return topicMatch && termMatch;
    });

    // Group the filtered events by date for display
    return filtered.reduce((acc, event) => {
      const dateKey = `${event.date} (${event.dayOfWeek})`;
      if (!acc[dateKey]) {
        acc[dateKey] = [];
      }
      acc[dateKey].push(event);
      return acc;
    }, {} as Record<string, EventViewModel[]>);
  });
  
  // Convert the grouped object into an array for use in the @for block
  groupedEventsArray = computed(() => Object.entries(this.filteredAndGroupedEvents()));

  onSearch(event: Event) {
    this.searchTerm.set((event.target as HTMLInputElement).value);
  }

  onTopicChange(event: Event) {
    this.selectedTopic.set((event.target as HTMLSelectElement).value);
  }
}
