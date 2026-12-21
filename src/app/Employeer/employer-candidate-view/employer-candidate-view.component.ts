import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';



import { AuthService } from '../../services/auth.service';
import { AlertService } from '../../services/alert.service.service';
import { Candidate } from '../../Interface/Canditate/candidate';
import { EnumFormatPipe } from '../../shared/pipes/enum-format.pipe';

// import { EmployerCandidateService } from './employer-candidate.service';

export interface SkillTag {
  label: string;
  variant: 'blue' | 'gray';
}

@Component({
  selector: 'app-employer-candidate-view',
  standalone: true,
  imports: [CommonModule, EnumFormatPipe],
  templateUrl: './employer-candidate-view.component.html',
  styleUrls: ['./employer-candidate-view.component.css']
})
export class EmployerCandidateViewComponent implements OnInit, OnDestroy {

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private location: Location,
    private authService: AuthService,
    // private employerService: EmployerCandidateService,
    private alertService: AlertService
  ) { }

  // ---------------------------------------------------------------
  // State
  // ---------------------------------------------------------------
  candidate: Candidate | null = null;
  candidateId = 0;

  skills: SkillTag[] = [];
  profileStrength = 0;
  experienceYears = 0;
  candidateLocation = '';
  openToWork = true; // replace with a real field when your Candidate has one

  isLoading = true;
  loadError = '';

  // Image
  imageUrl: string | null = null;
  private imageObjectUrl: string | null = null;

  // ---------------------------------------------------------------
  // Lifecycle
  // ---------------------------------------------------------------
  ngOnInit(): void {
    // Route: /employer/candidate/:candidateId
    this.candidateId = Number(this.route.snapshot.paramMap.get('cndId'));
    // console.log("candidateId is :"+this.candidateId);

    if (!this.candidateId) {
      this.isLoading = false;
      this.loadError = 'Candidate not found.';
      return;
    }

    this.loadCandidate();
  }

  ngOnDestroy(): void {
    if (this.imageObjectUrl) {
      URL.revokeObjectURL(this.imageObjectUrl);
    }
  }

  goBack(): void {
    this.location.back();
  }

  // ---------------------------------------------------------------
  // Load data
  // ---------------------------------------------------------------
  private loadCandidate(): void {
    this.isLoading = true;
    //  console.log('function called',);

    this.authService.getCandidateById(this.candidateId).subscribe({
      next: (candidate) => {
        console.error('function called',);
        this.candidate = candidate;
        this.isLoading = false;

        this.skills = this.mapSkills(candidate);
        this.calculateProfileStrength();
        this.calculateExperienceYears();
        this.candidateLocation = this.resolveLocation(candidate);
        this.loadCandidateImage(candidate?.imageId);
      },
      error: (err) => {
        console.error('Failed to load candidate:', err);
        this.isLoading = false;
        this.loadError = 'Could not load this candidate. Try again.';
      }
    });
  }

  loadCandidateImage(imageId: number | null | undefined): void {
    if (this.imageObjectUrl) {
      URL.revokeObjectURL(this.imageObjectUrl);
      this.imageObjectUrl = null;
    }

    this.imageUrl = null;

    if (!imageId) {
      return;
    }

    this.authService.getCandidateImage(imageId).subscribe({
      next: (imageBlob: Blob) => {
        this.imageObjectUrl = URL.createObjectURL(imageBlob);
        this.imageUrl = this.imageObjectUrl;
      },
      error: (err) => {
        console.error('Failed to load candidate image:', err);
        this.imageUrl = null;
      }
    });
  }

  // ---------------------------------------------------------------
  // Derived profile data
  // ---------------------------------------------------------------
  // Adjust this if your Candidate model stores skills under a different field.
  private mapSkills(candidate: Candidate | null): SkillTag[] {
    const raw: any[] = (candidate as any)?.skills ?? [];

    return raw
      .map((s: any, index: number): SkillTag => ({
        label: typeof s === 'string' ? s : (s?.label ?? s?.skillName ?? s?.skill ?? ''),
        variant: index < 3 ? 'blue' : 'gray'
      }))
      .filter(s => s.label.trim().length > 0);
  }

  private resolveLocation(candidate: Candidate | null): string {
    const direct = (candidate as any)?.location;
    if (direct) {
      return direct;
    }
    const experiences = candidate?.experiences ?? [];
    return experiences.length ? (experiences[experiences.length - 1].location ?? '') : '';
  }

  // Sums whole years across experiences (overlapping jobs are counted separately).
  private calculateExperienceYears(): void {
    const currentYear = new Date().getFullYear();

    this.experienceYears = (this.candidate?.experiences ?? []).reduce((sum, exp) => {
      const start = Number(exp.syear);
      const end = exp.isCurrentCompanny ? currentYear : Number(exp.eyear);
      return start && end && end >= start ? sum + (end - start) : sum;
    }, 0);
  }

  get experienceLabel(): string {
    return this.experienceYears > 0
      ? `${this.experienceYears} yrs experience`
      : 'Less than 1 yr experience';
  }

  calculateProfileStrength(): void {
    const fields = [
      this.candidate?.firstName,
      this.candidate?.lastName,
      this.candidate?.contactEmail,
      this.candidate?.mobNo,
      this.candidate?.candidateTitle,
      this.candidate?.candidateAbout,
      this.candidate?.educations?.length,
      this.candidate?.projects?.length,
      this.candidate?.languages?.length,
      this.candidate?.resumeId,
      this.candidate?.imageId
    ];

    const completed = fields.filter(field => {
      if (typeof field === 'string') {
        return field.trim().length > 0;
      }
      if (typeof field === 'number') {
        return field > 0;
      }
      return field !== null && field !== undefined;
    }).length;

    this.profileStrength = Math.round((completed / fields.length) * 100);
  }

  // ---------------------------------------------------------------
  // Resume
  // ---------------------------------------------------------------
  viewResume(): void {
    this.fetchResume(blob => {
      window.open(window.URL.createObjectURL(blob));
    });
  }

  downloadResume(): void {
    this.fetchResume(blob => {
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${this.candidate?.firstName ?? 'Candidate'}_${this.candidate?.lastName ?? ''}_Resume.pdf`;
      link.click();
      window.URL.revokeObjectURL(url);
    });
  }

  private fetchResume(onLoaded: (blob: Blob) => void): void {
    const resumeId = this.candidate?.resumeId;

    if (!resumeId) {
      this.alertService.error('This candidate has not uploaded a resume.');
      return;
    }

    this.authService.getResume(resumeId).subscribe({
      next: (blob: Blob) => onLoaded(blob),
      error: (err) => {
        console.error(err);
        this.alertService.error('Could not load the resume.');
      }
    });
  }


  viewProfile (candId: number): void {
      this.router.navigate(['/companyHome/allApplicants', candId]);
  }
}