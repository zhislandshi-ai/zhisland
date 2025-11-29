
import { Component, ChangeDetectionStrategy, signal, computed, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { participantsData, Participant } from '../../data';
import { FormsModule } from '@angular/forms';

type FilterType = 'all' | 'Organizer & Partner' | 'Company';

@Component({
  selector: 'app-participants',
  templateUrl: './participants.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, FormsModule],
})
export class ParticipantsComponent {
  allParticipants = participantsData;
  activeFilter = signal<FilterType>('all');
  searchTerm = signal<string>('');
  
  filteredParticipants = computed(() => {
    const filter = this.activeFilter();
    const term = this.searchTerm().toLowerCase();
    
    return this.allParticipants.filter(p => {
      const typeMatch = filter === 'all' 
        || (filter === 'Organizer & Partner' && (p.type === 'Organizer' || p.type === 'Partner'))
        || (filter === 'Company' && p.type === 'Company');
        
      const termMatch = term === '' 
        || p.name.toLowerCase().includes(term)
        || p.description.toLowerCase().includes(term)
        || (p.collaboration && p.collaboration.toLowerCase().includes(term));

      return typeMatch && termMatch;
    });
  });

  setFilter(filter: FilterType): void {
    this.activeFilter.set(filter);
  }

  onSearch(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchTerm.set(input.value);
  }
}
