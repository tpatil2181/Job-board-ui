
import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { AlertService } from '../../services/alert.service.service';
import { ApplicantWiseJob, PostedJob } from '../../Interface/employerModel';
import { EnumFormatPipe } from '../../shared/pipes/enum-format.pipe';

interface PostedJobPage {
  content: PostedJob[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
  first: boolean;
  last: boolean;
  empty: boolean;
}

@Component({
 selector: 'app-all-applicant-wise-jobs',
  standalone: true,
  imports: [CommonModule,FormsModule,EnumFormatPipe],
  templateUrl: './all-applicant-wise-jobs.component.html',
  styleUrl: './all-applicant-wise-jobs.component.css'
})
export class AllApplicantWiseJobsComponent {


    // constructor(private router: Router){}


    // This things should be there in applicant wise job component.ts file in java side and frontend side 
    // JobTitle: string = '';
    // jobId: number = 0;
    // Experience: string = '';
    // PostedDate: string = ''
    // salary: string = '';
    // noOfApplicants: number = 0;

    // jobs = [

    //   {
    //     jobId:101,
    //     jobTitle:'Java Full Stack Developer',
    //     companyName:'TechNova Pvt Ltd',
    //     jobLocation:'Pune',
    //     workMode:'Hybrid',
    //     maxSalary:'12 LPA',
    //     totalApplicants:23
    //   },

    //   {
    //     jobId:102,
    //     jobTitle:'Flutter Developer',
    //     companyName:'Infosys',
    //     jobLocation:'Bangalore',
    //     workMode:'Remote',
    //     maxSalary:'10 LPA',
    //     totalApplicants:15
    //   },

    //   {
    //     jobId:103,
    //     jobTitle:'Spring Boot Developer',
    //     companyName:'TCS',
    //     jobLocation:'Mumbai',
    //     workMode:'On Site',
    //     maxSalary:'14 LPA',
    //     totalApplicants:42
    //   },

    //   {
    //     jobId:104,
    //     jobTitle:'React Developer',
    //     companyName:'Wipro',
    //     jobLocation:'Hyderabad',
    //     workMode:'Hybrid',
    //     maxSalary:'11 LPA',
    //     totalApplicants:9
    //   }

    // ];

    selectedStatus: string = '';

    filteredPostedJob: PostedJob[] = [];

    PostedJob: PostedJob[] = [];

    // Pagination
    pageNo: number = 1;
    pageSize: number = 5;
    totalPages: number = 0;
    totalElements: number = 0;

    filterJobListings(): void {
      this.pageNo = 1;
      this.loadPostedJob();
    }

    //  changeJobStatus: ChangeJobStatus = {

    //       jobId: 0,
    //       status: ''
    //     };

      constructor(
              private authService: AuthService,
              private router: Router,
              private route: ActivatedRoute,
              private alertService: AlertService 
            ) {}


      ngOnInit(): void {
        this.loadPostedJob();
      }

      trackByJob(_: number, job: PostedJob): number {
          return job.jobId;
      }

      loadPostedJob(): void {

        const status = this.selectedStatus || undefined;

        this.authService.getPostedJobs(
          this.pageNo,
          this.pageSize,
          status
        ).subscribe({

          next: (response: PostedJobPage) => {

            console.log("Complete Response:", response);

            this.PostedJob = response.content ?? [];

            // Backend already filters by status
            this.filteredPostedJob = [...this.PostedJob];

            this.totalPages = response.totalPages;
            this.totalElements = response.totalElements;

            console.log("Posted Jobs:", this.PostedJob);

          },

          error: (err) => {
            console.error("Error loading posted jobs:", err);
            this.PostedJob = [];
            this.filteredPostedJob = [];
          }

        });

      }

      // Previous page
      previousPage(): void {
        if (this.pageNo > 1) {
          this.pageNo--;
          this.loadPostedJob();
        }
      }

      // Next page
      nextPage(): void {
        if (this.pageNo < this.totalPages) {
          this.pageNo++;
          this.loadPostedJob();
        }
      }

  // viewApplicants(jobId:number){

  //     // this.router.navigate(['/applicants',jobId]);
  //     this.router.navigate(['comapnyHome/allAllicantsofperticularjobd']);


  // }

   viewApplicants(jobId: number) {

    this.router.navigate(['/companyHome/allApplicants', jobId]);
  }

}
