import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { StudentService } from '../../services/student';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css',
})
export class StudentListComponent implements OnInit {
  students: any[] = [];

  constructor(
    private studentService: StudentService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.studentService.getStudents().subscribe((data) => {
      console.log('FINAL DATA:', data);
      this.students = [...data];     // 🔥 force new reference
      this.cdr.detectChanges();      // 🔥 force UI update
    });
  }

  logout() {
    localStorage.removeItem('user');
    location.href = '/login';
  }

  deleteStudent(id: number) {
    if (confirm('Are you sure you want to delete this student?')) {
      this.studentService.deleteStudent(id).subscribe(() => {
        this.studentService.getStudents().subscribe((data) => {
          this.students = [...data];
          this.cdr.detectChanges();
        });
      });
    }
  }
}
