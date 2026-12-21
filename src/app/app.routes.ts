import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { CandidateHomeComponent } from './candidate/candidate-home/candidate-home.component';
import { NotFoundComponent } from './pages/not-found/not-found.component';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
// import { NewHomeComponent } from './pages/new-home/new-home.component';
import { CandidateChagepassComponent } from './candidate/candidate-changepass/candidate-changepass.component';
import { CandidateProfileComponent } from './candidate/candidate-profile/candidate-profile.component';
import { AppliedJobsComponent } from './candidate/applied-jobs/applied-jobs.component';
import { CandidateSettingComponent } from './candidate/candidate-setting/candidate-setting.component';
import { CompanyHomeComponent } from './Employeer/company-home/company-home.component';
import { JobDescriptionComponent } from './pages/job-description/job-description.component';
import { PostJobComponent } from './Employeer/post-job/post-job.component';
import { PostedJobsComponent } from './Employeer/posted-jobs/posted-jobs.component'
import { ApplicantListComponent } from './Employeer/applicant-list/applicant-list.component'
import { AllApplicantWiseJobsComponent } from './Employeer/all-applicant-wise-jobs/all-applicant-wise-jobs.component'
import { EmployerLoginComponent } from './Employeer/employer-login/employer-login.component'
import { EmployerRegistrationComponent } from './Employeer/employer-registration/employer-registration.component';
import { EmployerChangePasswordComponent } from './Employeer/employer-change-password/employer-change-password.component';
import { EmployerProfileComponent } from './Employeer/employer-profile/employer-profile.component';






import { authGuard } from './guards/auth.guard';
import { EmployerSettingComponent } from './Employeer/employer-setting/employer-setting.component';
import { EmployerCandidateViewComponent } from './Employeer/employer-candidate-view/employer-candidate-view.component';







export const routes: Routes = [
  // { path: 'c', component: HomeComponent },
  //================================App routs================================
  { path: '', component: HomeComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'companyLogin', component: EmployerLoginComponent },
  // { path: 'company Regostration', component: Company Registration },
  { path: 'companyRegistration', component: EmployerRegistrationComponent },
  { path: 'job/:id', component: JobDescriptionComponent },
  //Demo change to push code from git hub codespace

  //================================Candidate routs================================     
  { path: 'JsHome', component: CandidateHomeComponent, canActivate: [authGuard] },
  { path: 'JSProfile', component: CandidateProfileComponent, canActivate: [authGuard] },
  { path: 'applied-jobs', component: AppliedJobsComponent, canActivate: [authGuard] },
  { path: 'CandidateSettings', component: CandidateSettingComponent, canActivate: [authGuard] },
  { path: 'CandidateChangePass', component: CandidateChagepassComponent, canActivate: [authGuard] },


  //================================Employer routs================================     

  // { path: 'comapnyHome', component: CompanyHomeComponent},
  // { path: 'comapnyHome', component: CompanyHomeComponent, canActivate: [authGuard]},,
  // { path: 'postJob', component: PostJobComponent,canActivate: [authGuard] },
  // { path: 'postedJobs', component: PostedJobsComponent, canActivate: [authGuard] },
  // { path: 'allAllicantsofperticularjobd', component: ApplicantListComponent, canActivate: [authGuard]},
  // { path: 'allJob', component: AllApplicantWiseJobsComponent,canActivate: [authGuard] },


  //================================Employer routes================================

  {
    path: 'companyHome',
    component: CompanyHomeComponent,

    children: [

      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },

      //     {
      //       path: 'dashboard',
      //       component: CompanyDashboardComponent,
      //       canActivate: [authGuard]
      //     },

      {
        path: 'postJob',
        component: PostJobComponent,
        canActivate: [authGuard]
      },

      {
        path: 'postedJobs',
        component: PostedJobsComponent,
        canActivate: [authGuard]
      },

      {
        path: 'employerProfile',
        component: EmployerProfileComponent,
        canActivate: [authGuard]
      },

      {
        path: 'employerChangePass',
        component: EmployerChangePasswordComponent,
        canActivate: [authGuard]
      },

      {
        path: 'employerSettings',
        component: EmployerSettingComponent,
        canActivate: [authGuard]
      },

      {
        path: 'allApplicants/:jobId',
        component: ApplicantListComponent,
        canActivate: [authGuard]
      },

      {
        path: 'empcndview/:cndId',
        component: EmployerCandidateViewComponent,
        canActivate: [authGuard]
      },

      {
        path: 'allJob',
        component: AllApplicantWiseJobsComponent,
        canActivate: [authGuard]
      },


    ]
  },




  // { path: 'changePass', component: CandidateChagepassComponent},
  // { path: 'changePass', component: CandidateChagepassComponent},
  // { path: 'changePass', component: CandidateChagepassComponent},
  // { path: 'changePass', component: CandidateChagepassComponent},
  // { path: 'changePass', component: CandidateChagepassComponent},
  // { path: 'changePass', component: CandidateChagepassComponent},
  // { path: 'changePass', component: CandidateChagepassComponent},
  // { path: 'changePass', component: CandidateChagepassComponent},

  { path: 'notfound', component: NotFoundComponent },
];
