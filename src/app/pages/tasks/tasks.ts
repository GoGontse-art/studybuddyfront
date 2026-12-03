import { DatePipe } from '@angular/common';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Observable } from 'rxjs';
import { Priority, StudyTask, Subject, TaskPayload } from '../../models';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-tasks',
  imports: [FormsModule, DatePipe],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})
export class Tasks implements OnInit {
  private api = inject(ApiService);

  tasks = signal<StudyTask[]>([]);
  subjects = signal<Subject[]>([]);
  filter = signal<'all' | 'pending' | 'done'>('all');
  error = signal('');

  visibleTasks = computed(() => {
    const f = this.filter();
    return this.tasks().filter(
      (t) => f === 'all' || (f === 'done' ? t.isCompleted : !t.isCompleted),
    );
  });

  editingId: number | null = null;
  form: TaskPayload = this.blankForm();
  newSubject = { name: '', color: '#4f46e5' };

  ngOnInit() {
    this.loadSubjects();
    this.loadTasks();
  }

  private blankForm(): TaskPayload {
    return {
      title: '',
      description: '',
      deadline: new Date().toLocaleDateString('en-CA'), // yyyy-MM-dd in local time
      priority: 'Medium' as Priority,
      subjectId: 0,
    };
  }

  loadSubjects() {
    this.api.getSubjects().subscribe((s) => {
      this.subjects.set(s);
      if (this.form.subjectId === 0 && s.length > 0) this.form.subjectId = s[0].id;
    });
  }

  loadTasks() {
    this.api.getTasks().subscribe((t) => this.tasks.set(t));
  }

  addSubject() {
    const name = this.newSubject.name.trim();
    if (!name) return;
    this.api.addSubject({ name, color: this.newSubject.color }).subscribe(() => {
      this.newSubject.name = '';
      this.loadSubjects();
    });
  }

  removeSubject(event: Event, subject: Subject) {
    event.preventDefault();
    if (!confirm(`Delete "${subject.name}" and all its tasks and tests?`)) return;
    this.api.deleteSubject(subject.id).subscribe(() => {
      this.loadSubjects();
      this.loadTasks();
    });
  }

  save() {
    this.error.set('');
    if (!this.form.title.trim()) {
      this.error.set('Please enter a title.');
      return;
    }
    if (!this.form.subjectId) {
      this.error.set('Please add and choose a subject first.');
      return;
    }

    const request: Observable<unknown> =
      this.editingId === null
        ? this.api.addTask(this.form)
        : this.api.updateTask(this.editingId, this.form);

    request.subscribe({
      next: () => {
        this.cancelEdit();
        this.loadTasks();
      },
      error: () => this.error.set('Something went wrong saving the task.'),
    });
  }

  edit(task: StudyTask) {
    this.editingId = task.id;
    this.form = {
      title: task.title,
      description: task.description ?? '',
      deadline: task.deadline.substring(0, 10),
      priority: task.priority,
      subjectId: task.subjectId,
    };
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  cancelEdit() {
    this.editingId = null;
    const subjectId = this.subjects()[0]?.id ?? 0;
    this.form = { ...this.blankForm(), subjectId };
  }

  toggle(task: StudyTask) {
    this.api.toggleTask(task.id).subscribe(() => this.loadTasks());
  }

  remove(task: StudyTask) {
    if (!confirm(`Delete "${task.title}"?`)) return;
    this.api.deleteTask(task.id).subscribe(() => this.loadTasks());
  }

  isOverdue(task: StudyTask): boolean {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return !task.isCompleted && new Date(task.deadline) < today;
  }
}