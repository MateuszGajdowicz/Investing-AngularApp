import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './Header/header.component';
import { userInput } from './input/input.component';
import { ListComponent } from './list/list.component';
import { UserTasks } from './tasks';
import { Task } from './Types/types';
import { FilterComponent } from './filter/filter.component';
import { EditComponent } from './edit/edit.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeaderComponent, userInput, ListComponent, FilterComponent, EditComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  tasks: Task[] = [...UserTasks];

  addNewTask(task: Task) {
    this.tasks.unshift(task);
  }

  filterTasks(selectValue: string) {
    switch (selectValue) {
      case 'Data':
        this.tasks.sort(
          (a: Task, b: Task) => new Date(a.date).getDate() - new Date(b.date).getDate()
        );
        break;
      case 'Priorytet':
        this.tasks.sort((a: Task, b: Task) => a.importance - b.importance);
    }
  }
}
