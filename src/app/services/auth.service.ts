import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { CandidateLogin, CandidateRegistration, Job } from '../Interface/models';
import { CandidateChangePassword } from '../Interface/Canditate/candidate-chagepass';
import { AppliedJob, Candidate, Certification, Education, Experience, JobApplication, language, Project } from '../Interface/Canditate/candidate';
import { ApplicantWiseJob, ChangeCandidateStatus, ChangeJobStatus, Employer, PostedJob, PostJob } from '../Interface/employerModel';
import { HttpParams } from '@angular/common/http';
import { registerEmployer } from '../Interface/employerModel';
import { JobSearchDTO } from '../Interface/Application/job_search';
import { CandidateProfileEdit } from '../candidate/profile-form/profile-form.component';




@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private baseUrl = 'http://localhost:8080';

  private candidateUrl = 'http://localhost:8080/Hireflow/candidate'

  private employerUrl = 'http://localhost:8080/Hireflow/employer'



  // private baseUrl = 'https://ancient-incantation-jj5rg675vgj7c57jq-8080.app.github.dev';

  // private candidateUrl = `${this.baseUrl}/Hireflow/candidate`;

  // private employerUrl = `${this.baseUrl}/Hireflow/employer`;





  // private employerNoAuthUrl ='http://localhost:8080/employer'
    // codespace url
  // private baseUrl = 'https://curly-happiness-69gvp65gq79wcr55-8080.app.github.dev';

  // private candidateUrl = `${this.baseUrl}/Hireflow/candidate`;

  // private employerUrl = `${this.baseUrl}/Hireflow/employer`;




  //=====================demo Varuiable to store candidate data========================
  // private candidateSubject = new BehaviorSubject<Candidate | null>(null);

  // candidate$ = this.candidateSubject.asObservable();


  //  private candidateSubject = new BehaviorSubject<Candidate | null>(
  //     JSON.parse(localStorage.getItem('candidate') || 'null')
  //   );

  // candidate$ = this.candidateSubject.asObservable();


  userId: number = 0;

  constructor(private http: HttpClient) { }


  private candidateSubject = new BehaviorSubject<Candidate | null>(this.getCandidateFromStorage());
  candidate$ = this.candidateSubject.asObservable();

  private getCandidateFromStorage(): Candidate | null {

    const data = localStorage.getItem('candidate');

    if (!data) {
      return null;
    }

    try {

      return JSON.parse(data);

    } catch {

      return null;

    }

  }


  // Employer Object from Backend

  // private employerSubject = new BehaviorSubject<Employer | null>(this.getEmployerFromStorage());
  // employer$ = this.employerSubject.asObservable();

  // private getEmployerFromStorage(): Employer | null {

  // const data = localStorage.getItem('Employer');

  //   if (!data) {
  //     return null;
  //   }

  //   try {

  //     return JSON.parse(data);

  //   } catch {

  //     return null;

  //   }

  // }

  private employerSubject =
    new BehaviorSubject<Employer | null>(this.getEmployerFromStorage());

  employer$ = this.employerSubject.asObservable();

  private getEmployerFromStorage(): Employer | null {
    const data = localStorage.getItem('Employer');

    if (!data) {
      return null;
    }

    try {
      return JSON.parse(data);
    } catch {
      return null;
    }
  }

  // setEmployer(employer: Employer | null): void {
  //   if (employer) {
  //     localStorage.setItem('Employer', JSON.stringify(employer));
  //   } else {
  //     localStorage.removeItem('Employer');
  //   }

  //   this.employerSubject.next(employer);
  // }





  //================================App Service================================


  getAllJobs(
    pageNo: number = 1,
    pageSize: number = 5,
    sortBy: string = 'jobId',
    sortDir: string = 'ASE'
  ): Observable<any> {

    const filters: JobSearchDTO = {};

    let params = new HttpParams()
      .set('pageNo', pageNo)
      .set('pageSize', pageSize)
      .set('sortBy', sortBy)
      .set('sortDir', sortDir);

    return this.http.post<any>(
      `${this.baseUrl}/jobsearch`,
      filters,
      { params }
    );

  }

  searchJobs(
    filters: JobSearchDTO,
    pageNo: number = 1,
    pageSize: number = 5,
    sortBy: string = 'jobId',
    sortDir: string = 'ASE'
  ): Observable<any> {

    const params = new HttpParams()
      .set('pageNo', pageNo)
      .set('pageSize', pageSize)
      .set('sortBy', sortBy)
      .set('sortDir', sortDir);

    return this.http.post<any>(
      `${this.baseUrl}/jobsearch`,
      filters,
      { params }
    );

  }



  // getAllJobs(): Observable<Job[]> {
  //       return this.http.get<Job[]>(`${this.baseUrl}/jobsearch`);
  // }

  login(CandidateLog: CandidateLogin): Observable<any> {
    return this.http.post(`${this.baseUrl}/cnd_login`, CandidateLog);
  }

  register(Candidate: CandidateRegistration): Observable<any> {
    return this.http.post(`${this.baseUrl}/cnd_register`, Candidate);
  }

  EmployerRegister(Employer: registerEmployer): Observable<any> {
    return this.http.post(`${this.baseUrl}/emp_register`, Employer);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  getRole(): string | null {
    return localStorage.getItem('role');
  }

  getUserId(): number {
    return Number(localStorage.getItem('userId'));
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('userId');
    localStorage.removeItem('email');
    localStorage.removeItem('candidate');
    // localStorage.clear();
    this.candidateSubject.next(null);
  }


  // Store/update candidate
  // setCandidate(candidate: Candidate): void {
  //   console.log('Setting beherival candidate:', candidate);
  //   this.candidateSubject.next(candidate);

  // }

  // Get current candidate synchronously
  getCandidate(): Candidate | null {

    return this.candidateSubject.value;

  }

  // Clear candidate during logout
  clearCandidate(): void {

    this.candidateSubject.next(null);

  }

  setCandidate(candidate: Candidate) {
    localStorage.setItem('candidate', JSON.stringify(candidate));
    this.candidateSubject.next(candidate);
  }
  // Store/update candidate

  // setEmployer(emplyer: Employer) {
  //   localStorage.setItem('Employer', JSON.stringify(emplyer));
  //   // this.candidateSubject.next(emplyer);
  // }

  setEmployer(employer: Employer | null): void {
    if (employer) {
      localStorage.setItem('Employer', JSON.stringify(employer));
    } else {
      localStorage.removeItem('Employer');
    }

    this.employerSubject.next(employer);
  }



  getCandidateOfAngularApp(): Candidate | null {
    return this.candidateSubject.value;
  }
  // getCandidate(email: string): Observable<Candidate> {
  //   return this.http.get<Candidate>(`${this.baseUrl}/candidate/${email}`);
  // }

  getLoggedInCandidate() {
    const data = localStorage.getItem('candidate');
    return data ? JSON.parse(data) : null;
  }

  getJobById(jobId: number): Observable<Job> {
    return this.http.get<Job>(`${this.baseUrl}/job/${jobId}`);
  }

  isAlreadyApplied(jobId: number, candidateId: number): Observable<boolean> {
    return this.http.get<boolean>(`${this.candidateUrl}/isAlreadyApplied/${jobId}/${candidateId}`);
  }


  //=================================Job Searching wiery=================================


  // searchJobs(filters: {
  //   // keyword?: string;
  //   jobTitle?: string;
  //   jobLocation?: string;
  //   workMode?: string;
  //   experience?: number;
  //   salary?: number;
  //   industryType?: string;
  //   employmentTypes?: string[];
  // }) {

  //   console.log("Filters:", filters);

  //   let params = new HttpParams();

  //   Object.entries(filters).forEach(([key, value]) => {

  //     console.log(key, value);

  //     if (value !== null && value !== undefined && value !== '') {
  //       params = params.set(key, value.toString());
  //     }


  //   });

  //   console.log("Params:", params.toString());

  //   return this.http.get<any>(
  //     `${this.baseUrl}/jobsearch`,
  //     { params }
  //   );
  // }


  // New Search job service start
  //==================Running Job Search service with JobSearchDTO==================
  // searchJobs(
  //   filters: JobSearchDTO,
  //   pageNo: number = 1,
  //   pageSize: number = 5,
  //   sortBy: string = 'jobId',
  //   sortDir: string = 'ASE'
  // ) {

  //   console.log("Filters:", filters);

  //   let params = new HttpParams()
  //     .set('pageNo', pageNo)
  //     .set('pageSize', pageSize)
  //     .set('sortBy', sortBy)
  //     .set('sortDir', sortDir);

  //   console.log("Request URL Params:", params.toString());
  //   console.log("Request Body:", filters);

  //   return this.http.post<any>(
  //     `${this.baseUrl}/jobsearch`,
  //     filters,
  //     { params }
  //   );

  // }


  // New Search job service end


  //==================Running Job Search service with multiple filters and array parameters==================
  // searchJobs(filters: {
  //   jobTitle?: string;
  //   jobLocation?: string;
  //   workMode?: string[];
  //   experience?: number;
  //   salary?: number;
  //   industryType?: string;
  //   employmentTypes?: string[];
  //   categories?: string[];
  // }) {

  //   console.log("Filters:", filters);

  //   let params = new HttpParams();

  //   Object.entries(filters).forEach(([key, value]) => {

  //     console.log(key, value);

  //     // Skip empty values
  //     if (
  //       value === null ||
  //       value === undefined ||
  //       value === '' ||
  //       (Array.isArray(value) && value.length === 0)
  //     ) {
  //       return;
  //     }

  //     // Handle array parameters (employmentTypes)
  //     if (Array.isArray(value)) {

  //       value.forEach(item => {
  //         params = params.append(key, item);
  //       });

  //     } else {

  //       // Handle normal parameters
  //       params = params.set(key, value.toString());

  //     }

  //   });

  //   console.log("Request URL Params:", params.toString());

  //   return this.http.get<any>(
  //     `${this.baseUrl}/jobsearch`,
  //     { params }
  //   );
  // }

  //==================Running Job Search service with multiple filters and array parameters==================



  //=================================Candidate Spacific Request=================================

  getCandidateProfile() {
    // console.log('Loading candidate profile...');
    // console.log(localStorage.getItem('token'));
    return this.http.post<any>(`${this.candidateUrl}/profile`, null);
  }

  updateProfile(candidate: CandidateProfileEdit): Observable<any> {
    return this.http.post(`${this.candidateUrl}/updateProfile`, candidate);
  }

  // uploadCandidateImage(candidateId:number,imageFile: File):Observable<any>{
  //       return this.http.post(`${this.candidateUrl}/uploadImage`, candidateId);
  // }


  uploadCandidateImage(
    candidateId: number,
    imageFile: File
  ): Observable<any> {

    const formData = new FormData();
    formData.append('file', imageFile);

    return this.http.post(
      `${this.candidateUrl}/uploadImage/${candidateId}`,
      formData
    );
  }


  getCandidateImage(imageId: number): Observable<Blob> {
    return this.http.get(
      `${this.candidateUrl}/candidateImage/${imageId}`,
      { responseType: 'blob' }
    );
  }



  uploadResume(file: File, candidateId: number) {
    const formData = new FormData();

    formData.append('file', file);   // key = "file"
    formData.append('candidateId', candidateId.toString());

    return this.http.post(`${this.candidateUrl}/uploadResume/${candidateId}`, formData);
  }

  getResume(resumeId: number): Observable<Blob> {
    return this.http.get(`${this.baseUrl}/resume/${resumeId}`, {
      responseType: 'blob'
    });
  }

  deleteCandidateAccount(candidateId: number): Observable<any> {
    return this.http.delete(`${this.candidateUrl}/deleteAccount/${candidateId}`);
  }

  jobApplicationRequest(jobApplication: JobApplication): Observable<any> {
    // console.log('Sending Data:', jobApplication);  //Remove this letter for security resone it is printing data on console
    return this.http.post(`${this.candidateUrl}/jobApplication`, jobApplication);
  }

  // getAppliedJobs(): Observable<AppliedJob[]> {
  //   return this.http.get<AppliedJob[]>(`${this.candidateUrl}/allAppliedJobs`);
  //   // localhost:8080/Hireflow/candidate/allAppliedJobs
  // }


//   getAppliedJobs(
//   status: string,
//   page: number = 0,
//   size: number = 10
// ): Observable<any> {

//   const params = new HttpParams()
//     .set('status', status)
//     .set('page', page)
//     .set('size', size);

//   return this.http.get<any>(
//     `${this.candidateUrl}/allAppliedJobs`,
//     { params }
//   );
// }

getAppliedJobs(
  pageNo: number,
  pageSize: number,
  status?: string
): Observable<any> {

  let params = new HttpParams()
    .set('pageNo', pageNo)
    .set('pageSize', pageSize);

  if (status) {
    params = params.set('status', status);
  }

  return this.http.post<any>(
    `${this.candidateUrl}/allAppliedJobs`,
    {},
    { params }
  );
}

  // viewCndProfileEmplrView(): Observable<AppliedJob[]> {
  //   // return this.http.get<AppliedJob[]>(`${this.candidateUrl}/profileEmpView`);
  //   return this.http.post<any>(`${this.candidateUrl}/profileEmpView`, null);
  //   // localhost:8080/Hireflow/candidate/allAppliedJobs
  // }

  viewCndProfileEmplrView() {
    // console.log('Loading candidate profile...');
    // console.log(localStorage.getItem('token'));
    return this.http.post<any>(`${this.candidateUrl}/profileEmpView`, null);
  }


  withdrawJobApplication(applicationId: number): Observable<string> {
    return this.http.delete(
      `${this.candidateUrl}/withdrawAppln/${applicationId}`,
      {
        responseType: 'text'
      }
    );
  }

  // changePassword(CandidateChangepass: CandidateChangePassword): Observable<any> {
  //   return this.http.post(`${this.candidateUrl}/changePass `, CandidateChangepass);
  // }

  changePassword(CandidateChangepass: CandidateChangePassword): Observable<any> {
    return this.http.post(`${this.baseUrl}/changePass `, CandidateChangepass);
  }


  //------------------Experience Service------------------

  addExperience(experience: Experience): Observable<any> {
    console.log("Sending DATA:", experience)
    return this.http.post(`${this.candidateUrl}/experience`, experience);
  }

  updateExperience(experience: Experience): Observable<any> {
    return this.http.post(`${this.candidateUrl}/updateExperience`, experience);
  }

  deleteExperience(candExpId: number): Observable<any> {
    return this.http.delete(`${this.candidateUrl}/experience/${candExpId}`);
  }

  // getExperience(): Observable<language[]> {
  //   return this.http.get<language[]>(`${this.candidateUrl}/getlang`);
  // }


  //------------------Education Service------------------

  addEducation(education: Education): Observable<any> {
    return this.http.post(`${this.candidateUrl}/edu`, education);
  }

  updateEducation(education: Education): Observable<any> {
    return this.http.post(`${this.candidateUrl}/updateEdu`, education);
  }

  deleteEducation(educationId: number): Observable<any> {
    return this.http.delete(`${this.candidateUrl}/edu/${educationId}`);
  }

  // getEducation(): Observable<Education[]> {
  //   return this.http.get<Education[]>(`${this.candidateUrl}/getEducation`);
  // }





  //------------------Projects Service------------------

  addProject(project: Project): Observable<any> {
    return this.http.post(`${this.candidateUrl}/proj`, project);
  }

  updateProject(project: Project): Observable<any> {
    return this.http.post(`${this.candidateUrl}/updateProj`, project);
  }

  deleteProject(projectId: number): Observable<any> {
    return this.http.delete(`${this.candidateUrl}/delpro/${projectId}`);
  }

  // getProjects(): Observable<any[]> {
  //   return this.http.get<any[]>(`${this.candidateUrl}/getProjects`);
  // }






  //------------------Certificates  Service------------------

  addCertificate(cert: Certification): Observable<any> {
    return this.http.post(`${this.candidateUrl}/certification`, cert);
  }

  updateCertificate(cert: Certification): Observable<any> {
    return this.http.post(`${this.candidateUrl}/updateCertificate`, cert);
  }

  deleteCertificate(certId: number): Observable<any> {
    return this.http.delete(`${this.candidateUrl}/certification/${certId}`);
  }

  // getCertificates(): Observable<any[]> {
  //   return this.http.get<any[]>(`${this.candidateUrl}/getCertificates`);
  // }








  //------------------Language Service------------------
  addLanguage(lang: language): Observable<any> {
    return this.http.post(`${this.candidateUrl}/addlang`, lang);
  }

  deleteLanguage(languageId: number): Observable<any> {
    return this.http.delete(`${this.candidateUrl}/deletelang/${languageId}`);
  }

  updateLanguage(lang: language): Observable<any> {
    return this.http.put(`${this.candidateUrl}/updatelang`, lang);
  }

  getLanguages(): Observable<language[]> {
    return this.http.get<language[]>(`${this.candidateUrl}/getlang`);
  }




  //=================================Employeer Spacific Request=================================


  getEmployerProfile() {
    // console.log('Loading candidate profile...');
    // console.log(localStorage.getItem('token'));
    return this.http.post<any>(`${this.employerUrl}/EmpProfile`, null);
  }


  // getPostedJobs(employerId: number): Observable<PostedJob[]> {
  //   return this.http.get<PostedJob[]>(`${this.employerUrl}/AllPostedJobs/${employerId}`);
  //   // return this.http.get<PostedJob[]>(`${this.employerNoAuthUrl}/allAppliedJobs/${employerId}`);
  // }

  getPostedJobs(
  pageNo: number,
  pageSize: number,
  status?: string
): Observable<any> {

  let params = new HttpParams()
    .set('pageNo', pageNo)
    .set('pageSize', pageSize);

  if (status) {
    params = params.set('status', status);
  }

  return this.http.post<any>(
    (`${this.employerUrl}/AllPostedJobs`),
    {},
    { params }
  );
}

  postJob(job: PostJob): Observable<PostJob> {
    return this.http.post<PostJob>(`${this.employerUrl}/postJob`, job);
  }

  updateJobStatus(job: ChangeJobStatus): Observable<ChangeJobStatus> {
    return this.http.post<ChangeJobStatus>(`${this.employerUrl}/changeStatus`, job);
  }

  getApplicantWiseJobs(employerId: number): Observable<ApplicantWiseJob[]> {
    return this.http.get<ApplicantWiseJob[]>(`${this.employerUrl}/allApplnWisejobs/${employerId}`);
  }

  // getApplicantsForJob(jobId: number): Observable<any> {
  //   return this.http.get<any>(`${this.employerUrl}/allApplicants/${jobId}`);
  // }

  // This is not working just generated by AI
  // getApplicantsForJob(jobId: number, filters: { status?: string | null; search?: string | null }): Observable<any> {
  //   let params = new HttpParams();
  //   if (filters.status) {
  //     params = params.set('status', filters.status);
  //   }
  //   if (filters.search) {
  //     params = params.set('search', filters.search);
  //   }
  //   return this.http.get<any>(`${this.employerUrl}/allApplicants/${jobId}`, { params });
  // }

  getApplicantsForJob(jobId: number) {
    return this.http.get<any>(`${this.employerUrl}/allAppln/${jobId}`);
  }
  // This is not working just generated by AI

  updateApplicationStatus(request: ChangeCandidateStatus): Observable<any> {
    return this.http.post(`${this.employerUrl}/updateApplicationStatus`, request);
  }

  getCandidateById(candidateId : number){
    // return this.http.post
        return this.http.post<any>(`${this.employerUrl}/getcandidatebyid/${candidateId}`,{});
  }




  // ----------------------------Employer  logo calls---------------------------


  // Uploads the logo file and returns the new image id,
  // e.g.  { "imageId": 12 }
  uploadEmployerLogo(employerId: number, file: File): Observable<any> {

    const formData = new FormData();

    formData.append('file', file);

    return this.http.post<any>(
      `${this.employerUrl}/uploadLogo/${employerId}`,
      formData
    );

  }

  // Saves the employer (including the new companyLogoId)
  // and returns the updated employer.
  updateEmployer(employer: Employer): Observable<Employer> {

    return this.http.put<Employer>(
      `${this.baseUrl}/employer/update`,
      employer
    );

  }

  // URL the <img> tag loads the logo from
  // getImageUrl(imageId: number): string {

  //   return `${this.baseUrl}/image/${imageId}`;

  // }


  getImageUrl(logoId: number): Observable<Blob> {
    return this.http.get(
      `${this.baseUrl}/employerLogo/${logoId}`,
      { responseType: 'blob' }
    );
  }



}


