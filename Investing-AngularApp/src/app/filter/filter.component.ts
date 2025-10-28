import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-filter',
  imports: [FormsModule],
  templateUrl: './filter.component.html',
  styleUrl: './filter.component.css',
})
export class FilterComponent {
  filterValue: string = 'Data';

  @Output() filterSelect = new EventEmitter<string>();

  emitFilterSelectValue(filterSelect: string) {
    this.filterSelect.emit(filterSelect);
  }
}
