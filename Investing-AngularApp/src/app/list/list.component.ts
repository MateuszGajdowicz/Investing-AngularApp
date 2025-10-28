import { Component, Input } from '@angular/core';
import { SingleInvestment } from './single-task/single-task..component';
import { Task } from '../Types/types';
import { UserTasks } from '../tasks';
import { EditComponent } from '../edit/edit.component';
@Component({
  selector: 'app-list',
  imports: [SingleInvestment, EditComponent],
  templateUrl: './list.component.html',
  styleUrl: './list.component.css',
})
export class ListComponent {
  @Input({ required: true }) tasks!: Task[];

  selectedTaskInfo: Task | null = null;

  DeleteTask(task: Task) {
    const index = this.tasks.findIndex((t) => t.name === task.name);
    if (index !== -1) {
      this.tasks.splice(index, 1);
    }
  }

  getSelectedTaskInfo(taskInfo: Task) {
    this.selectedTaskInfo = taskInfo;
    console.log(this.selectedTaskInfo);
  }

  editTask(task: Task) {
    let editedTask = this.tasks.find((element) => element.name === this.selectedTaskInfo?.name);
    editedTask!.name = task.name;
    editedTask!.summary = task.summary;
    editedTask!.date = task.date;
    editedTask!.importance = task.importance;
  }

  closeEditor() {
    this.selectedTaskInfo = null;
  }
}
