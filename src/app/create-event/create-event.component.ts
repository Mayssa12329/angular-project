import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { EventService } from '../../Services/event.service';
import { Evt } from '../../Modeles/Evt';

@Component({
  selector: 'app-create-event',
  templateUrl: './create-event.component.html',
  styleUrls: ['./create-event.component.css']
})
export class CreateEventComponent implements OnInit {
  eventForm!: FormGroup;
  isLoading = false;
  isEditMode = false;
  eventId: number | null = null;
  pageTitle = 'Créer un Nouvel Événement';
  submitButtonText = 'Créer l\'événement';

  constructor(
    private fb: FormBuilder,
    private eventService: EventService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.checkEditMode();
  }

  private checkEditMode(): void {
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.isEditMode = true;
        this.eventId = +params['id'];
        this.pageTitle = 'Modifier l\'événement';
        this.submitButtonText = 'Mettre à jour';
        this.loadEventForEdit(this.eventId);
      }
    });
  }

  private loadEventForEdit(id: number): void {
    this.isLoading = true;
    this.eventService.getEventById(id).subscribe({
      next: (event) => {
        this.populateForm(event);
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Erreur lors du chargement de l\'événement:', error);
        this.router.navigate(['/events']);
        this.isLoading = false;
      }
    });
  }

  private populateForm(event: Evt): void {
    this.eventForm.patchValue({
      title: event.title,
      dateDebut: new Date(event.dateDebut),
      dateFin: new Date(event.dateFin),
      lieu: event.lieu
    });
  }

  private initForm(): void {
    this.eventForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      dateDebut: ['', Validators.required],
      dateFin: ['', Validators.required],
      lieu: ['', [Validators.required, Validators.minLength(2)]]
    });
  }

  onSubmit(): void {
    if (this.eventForm.valid) {
      this.isLoading = true;
      
      // Helper function to ensure date is properly formatted
      const formatDate = (date: any): string => {
        if (date instanceof Date) {
          return date.toISOString();
        } else if (typeof date === 'string') {
          return new Date(date).toISOString();
        }
        return date;
      };

      const eventData: Omit<Evt, 'id'> = {
        title: this.eventForm.value.title,
        dateDebut: formatDate(this.eventForm.value.dateDebut),
        dateFin: formatDate(this.eventForm.value.dateFin),
        lieu: this.eventForm.value.lieu
      };

      if (this.isEditMode && this.eventId) {
        // Mode édition
        const updateData: Evt = {
          ...eventData,
          id: this.eventId
        };
        
        this.eventService.updateEvent(updateData).subscribe({
          next: (response) => {
            console.log('Événement mis à jour avec succès:', response);
            this.router.navigate(['/events']);
          },
          error: (error) => {
            console.error('Erreur lors de la mise à jour:', error);
            this.isLoading = false;
          }
        });
      } else {
        // Mode création
        this.eventService.addEvent(eventData).subscribe({
          next: (response) => {
            console.log('Événement créé avec succès:', response);
            this.router.navigate(['/events']);
          },
          error: (error) => {
            console.error('Erreur lors de la création:', error);
            this.isLoading = false;
          }
        });
      }
    } else {
      this.markFormGroupTouched();
    }
  }

  onCancel(): void {
    this.router.navigate(['/events']);
  }

  private markFormGroupTouched(): void {
    Object.keys(this.eventForm.controls).forEach(key => {
      this.eventForm.get(key)?.markAsTouched();
    });
  }

  // Getters pour faciliter l'accès aux contrôles du formulaire
  get title() { return this.eventForm.get('title'); }
  get dateDebut() { return this.eventForm.get('dateDebut'); }
  get dateFin() { return this.eventForm.get('dateFin'); }
  get lieu() { return this.eventForm.get('lieu'); }
}