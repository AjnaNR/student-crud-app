import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { StudentService } from '../../services/student';

@Component({
  selector: 'app-student-edit',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './student-edit.html',
  styleUrl: './student-edit.css',
})
export class StudentEditComponent implements OnInit {
  studentForm!: FormGroup;
  studentId!: number;

  constructor(
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private studentService: StudentService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.studentId = Number(this.route.snapshot.paramMap.get('id'));

    this.studentService.getStudentById(this.studentId).subscribe((data) => {
      this.studentForm = this.fb.group({
        name: [data.name, Validators.required],
        email: [data.email, [Validators.required, Validators.email]],
        department: [data.department, Validators.required],
      });
    });
  }

  onSubmit() {
    if (this.studentForm.invalid) {
      return;
    }

    this.studentService
      .updateStudent(this.studentId, this.studentForm.value)
      .subscribe(() => {
        this.router.navigate(['/students']);
      });
  }
}
