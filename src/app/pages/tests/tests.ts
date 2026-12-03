import { DatePipe } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { StudyTest, Subject, TestPayload } from '../../models';
import { ApiService } from '../../services/api.service';
import { formatCountdown, useNow } from '../../shared/countdown';

@Component({
  selector: 'app-tests',
  imports: [FormsModule, DatePipe],
  templateUrl: './tests.html',
  styleUrl: './tests.css',
})
export class Tests implements OnInit {
  private api = inject(ApiService);
  private now = useNow();

  tests = signal<StudyTest[]>([]);
  subjects = signal<Subject[]>([]);
  error = signal('');

  form: TestPayload = { title: '', subjectId: 0, testDate: '' };

  ngOnInit() {
    this.api.getSubjects().subscribe((s) => {
      this.subjects.set(s);
      if (s.length > 0) this.form.subjectId = s[0].id;
    });
    this.load();
  }

  load() {
    this.api.getTests().subscribe((t) => this.tests.set(t));
  }

  countdown(date: string) {
    return formatCountdown(date, this.now());
  }

  save() {
    this.error.set('');
    if (!this.form.title.trim() || !this.form.testDate || !this.form.subjectId) {
      this.error.set('Please fill in the name, subject and date/time.');
      return;
    }

    this.api.addTest(this.form).subscribe({
      next: () => {
        this.form = { title: '', subjectId: this.subjects()[0]?.id ?? 0, testDate: '' };
        this.load();
      },
      error: () => this.error.set('Could not save the test.'),
    });
  }

  remove(test: StudyTest) {
    this.api.deleteTest(test.id).subscribe(() => this.load());
  }
}