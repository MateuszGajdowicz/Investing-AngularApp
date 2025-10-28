import { Component, EventEmitter, Input, Output, OnChanges, SimpleChanges } from '@angular/core';
import { Task } from '../Types/types';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-edit',
  imports: [FormsModule],
  templateUrl: './edit.component.html',
  styleUrl: './edit.component.css',
})
export class EditComponent {
  @Input({ required: true }) selectedTaskInfo!: Task;
  @Output() editedTaskInfo = new EventEmitter<Task>();
  @Output() closeEditor = new EventEmitter();
  editedName = '';
  editedSummary = '';
  editedDate = '';
  editedPriority = 0;
  ngOnChanges(changes: SimpleChanges) {
    if (changes['selectedTaskInfo'] && this.selectedTaskInfo) {
      this.editedName = this.selectedTaskInfo.name;
      this.editedSummary = this.selectedTaskInfo.summary;
      this.editedDate = this.selectedTaskInfo.date;
      this.editedPriority = this.selectedTaskInfo.importance;
    }
  }
  closeEditorEmit() {
    this.closeEditor.emit();
  }
  editTaskEmit() {
    this.editedTaskInfo.emit({
      name: this.editedName,
      summary: this.editedSummary,
      date: this.editedDate,
      importance: this.editedPriority,
    });
    this.editedName = '';
    this.editedSummary = '';
    this.editedDate = '';
    this.editedPriority = 0;

    this.closeEditor.emit();
  }
}
