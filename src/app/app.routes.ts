import { Routes } from '@angular/router';

import { LoginComponent } from './auth/login/login';
import { RegisterComponent } from './auth/register/register';

import { StudentListComponent } from './students/student-list/student-list';
import { StudentAddComponent } from './students/student-add/student-add';
import { StudentEditComponent } from './students/student-edit/student-edit';

import { authGuard } from './auth/auth-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },

  {
    path: 'students',
    component: StudentListComponent,
    canActivate: [authGuard]
  },
  {
    path: 'add-student',
    component: StudentAddComponent,
    canActivate: [authGuard]
  },
  {
    path: 'edit-student/:id',
    component: StudentEditComponent,
    canActivate: [authGuard]
  },

  { path: '**', redirectTo: 'login' }
];
