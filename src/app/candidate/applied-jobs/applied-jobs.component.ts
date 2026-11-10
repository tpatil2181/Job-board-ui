import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { AppliedJob } from '../../Interface/Canditate/candidate';
import { SharedModule } from '../../pages/shared.module';
import { ConfirmDialogService } from '../../services/confirm-dialog.service';
import { AlertService } from '../../services/alert.service.service';
import { DateFormatePipePipe } from '../../shared/pipes/date-formate-pipe.pipe';
import { EnumFormatPipe } from '../../shared/pipes/enum-format.pipe';

interface AppliedJobPage {
  content: AppliedJob[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
  first: boolean;
  last: boolean;
  empty: boolean;
}

@Component({
  selector: 'app-applied-jobs',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    SharedModule,
    DateFormatePipePipe,
    EnumFormatPipe
  ],
  templateUrl: './applied-jobs.component.html',
  styleUrls: ['./applied-jobs.component.css']
})
export class AppliedJobsComponent implements OnInit {

  constructor(
    private authService: AuthService,
    private confirmDialogService: ConfirmDialogService,
    private alertService: AlertService
  ) { }

  selectedStatus: string = '';

  appliedJobs: AppliedJob[] = [];
  filteredAppliedJobs: AppliedJob[] = [];

  // Pagination
  pageNo: number = 1;
  pageSize: number = 5;
  totalPages: number = 0;
  totalElements: number = 0;

  ngOnInit(): void {
    this.loadAppliedJobs();
  }

  // Load applications from backend with pagination and status filter
  loadAppliedJobs(): void {

    const status = this.selectedStatus || undefined;

    this.authService.getAppliedJobs(
      this.pageNo,
      this.pageSize,
      status
    ).subscribe({

      next: (response: AppliedJobPage) => {

        console.log('Complete Response:', response);

        this.appliedJobs = response.content ?? [];

        // Backend already filters by status
        this.filteredAppliedJobs = [...this.appliedJobs];

        this.totalPages = response.totalPages;
        this.totalElements = response.totalElements;

        console.log('Applied Jobs:', this.appliedJobs);
      },

      error: (err) => {
        console.error('Error loading applied jobs:', err);
        this.appliedJobs = [];
        this.filteredAppliedJobs = [];
      }
    });
  }

  // Search using selected status
  filterAppliedJobs(): void {
    this.pageNo = 1;
    this.loadAppliedJobs();
  }

  // Previous page
  previousPage(): void {
    if (this.pageNo > 1) {
      this.pageNo--;
      this.loadAppliedJobs();
    }
  }

  // Next page
  nextPage(): void {
    if (this.pageNo < this.totalPages) {
      this.pageNo++;
      this.loadAppliedJobs();
    }
  }

  trackByJob(_: number, job: AppliedJob): number {
    return job.applyid;
  }

  onWithdraw(applicationId: number): void {

    this.confirmDialogService.confirm({

      title: 'Withdraw Application',

      message: 'Are you sure you want to withdraw this application?',

      variant: 'danger',

      confirmLabel: 'Withdraw',

      cancelLabel: 'Cancel'

    }).subscribe(result => {

      if (!result) {
        return;
      }

      this.authService.withdrawJobApplication(applicationId).subscribe({

        next: (response) => {

          this.alertService.success(
            'Application withdrawn successfully.'
          );

          // Remove the withdrawn application from the list
          this.appliedJobs = this.appliedJobs.filter(
            job => job.applyid !== applicationId
          );

          this.filteredAppliedJobs = this.filteredAppliedJobs.filter(
            job => job.applyid !== applicationId
          );

          console.log(response);

        },

        error: (err) => {

          console.error(err);

          if (err.error) {

            this.alertService.error(err.error);

          } else {

            this.alertService.error(
              'Failed to withdraw application.'
            );

          }

        }

      });

    });

  }
}



  

  





