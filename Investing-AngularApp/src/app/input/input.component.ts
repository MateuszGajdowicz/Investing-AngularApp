import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NgModel } from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { Task } from '../Types/types';

@Component({
  selector: 'app-input',
  imports: [FormsModule],
  standalone: true,
  templateUrl: './input.component.html',
  styleUrl: './input.component.css',
})
export class userInput {
  TaskName: string = '';
  TaskSummary: string = '';
  TaskDate: string = '';
  TaskImportance: number = 0;

  @Output() newtask = new EventEmitter<Task>();

  addNewTaskEmit() {
    this.newtask.emit({
      name: this.TaskName,
      date: this.TaskDate,
      summary: this.TaskSummary,
      importance: this.TaskImportance,
    });
  }
}
