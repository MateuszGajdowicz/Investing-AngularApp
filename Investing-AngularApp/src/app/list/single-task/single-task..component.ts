import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Task } from '../../Types/types';

@Component({
  selector: 'app-single-investment',
  imports: [],
  templateUrl: './single-task.component.html',
  styleUrl: './single-task.component.css',
})
export class SingleInvestment {
  @Input({ required: true }) task!: Task;
  @Output() taskToDelte = new EventEmitter<Task>();
  @Output() selectedTask = new EventEmitter<Task>();

  expandedTask!: Task | null;

  deleteTaskEmit() {
    this.taskToDelte.emit(this.task);
  }

  expandTask() {
    if (this.expandedTask === this.task) {
      this.expandedTask = null;
    } else {
      this.expandedTask = this.task;
    }
  }

  selectedTaskEmit() {
    this.selectedTask.emit(this.task);
  }
}
