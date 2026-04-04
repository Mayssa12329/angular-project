import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MemberService } from '../../Services/member.service';
import { Router, ActivatedRoute } from '@angular/router';
import { Member } from '../../Modeles/Member';

@Component({
  selector: 'app-memberform',
  templateUrl: './memberform.component.html',
  styleUrls: ['./memberform.component.css']
})
export class MemberformComponent implements OnInit {
  memberForm!: FormGroup;
  isEditMode = false;
  memberId: string | null = null;
  pageTitle = 'Créer un nouveau membre';

  constructor(
    private fb: FormBuilder,
    private memberService: MemberService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.initializeComponent();
    this.createForm();
    
    if (this.isEditMode && this.memberId) {
      this.loadMemberData();
    }
  }

  /**
   * Initialise les propriétés du composant selon le mode (création/édition)
   */
  private initializeComponent(): void {
    this.memberId = this.route.snapshot.paramMap.get('id');
    this.isEditMode = !!this.memberId;
    this.pageTitle = this.isEditMode ? 'Modifier le membre' : 'Créer un nouveau membre';
  }

  /**
   * Crée le formulaire réactif avec les validateurs
   */
  private createForm(): void {
    const currentDate = new Date().toISOString().split('T')[0];
    
    this.memberForm = this.fb.group({
      cin: ['', [Validators.required, Validators.pattern(/^\d+$/)]],
      name: ['', [Validators.required, Validators.minLength(2)]],
      type: ['', [Validators.required]], 
      createdDate: [currentDate, [Validators.required]]
    });
  }

  /**
   * Charge les données du membre pour le mode édition
   */
  private loadMemberData(): void {
    this.memberService.getAllMembers().subscribe({
      next: (members) => {
        const member = members.find(m => m.id.toString() === this.memberId);
        if (member) {
          this.fillFormWithMemberData(member);
        } else {
          this.handleError('Membre non trouvé', '/members');
        }
      },
      error: (error) => {
        console.error('Erreur lors du chargement du membre:', error);
        this.handleError('Erreur lors du chargement', '/members');
      }
    });
  }

  /**
   * Remplit le formulaire avec les données du membre
   */
  private fillFormWithMemberData(member: Member): void {
    this.memberForm.patchValue({
      cin: member.CIN,
      name: member.name,
      type: member.type,
      createdDate: member.createdDate
    });
  }

  /**
   * Soumet le formulaire (création ou modification)
   */
  onSubmit(): void {
    if (!this.memberForm.valid) { 
      this.markFormGroupTouched();
      return;
    }

    const memberData = this.prepareMemberData(); // Prépare les données du membre à partir du formulaire
    
    if (this.isEditMode) { // Mode édition
      this.updateMember(memberData); //si le membre existe deja on le modifie
    } else {
      this.createMember(memberData);// sinon on le cree et on l'ajoute a la liste des membres dans le backend
    }
  }

  /**
   * Prépare les données du membre depuis le formulaire
   */
  private prepareMemberData(): any {
    const formValue = this.memberForm.value;
    
    const memberData = { // Prépare les données du membre à partir des valeurs du formulaire
      CIN: parseInt(formValue.cin), 
      name: formValue.name.trim(),
      type: formValue.type,
      createdDate: formValue.createdDate
    };

    if (this.isEditMode) {
      (memberData as any).id = this.memberId;
    }

    return memberData;
  }

  /**
   * Crée un nouveau membre
   */
  private createMember(memberData: any): void {
    this.memberService.addMember(memberData).subscribe({
      next: (response) => {
        console.log('Membre créé:', response);
        this.showSuccess('Membre créé avec succès !');
        this.navigateToMembersList();
      },
      error: (error) => {
        console.error('Erreur création:', error);
        this.showError('Erreur lors de la création');
      }
    });
  }

  /**
   * Met à jour un membre existant
   */
  private updateMember(memberData: Member): void {
    this.memberService.updateMember(memberData).subscribe({
      next: (response) => {
        console.log('Membre mis à jour:', response);
        this.showSuccess('Membre modifié avec succès !');
        this.navigateToMembersList();
      },
      error: (error) => {
        console.error('Erreur modification:', error);
        this.showError('Erreur lors de la modification');
      }
    });
  }

  /**
   * Marque tous les champs du formulaire comme touchés pour afficher les erreurs
   */
  private markFormGroupTouched(): void {
    Object.keys(this.memberForm.controls).forEach(key => {
      this.memberForm.get(key)?.markAsTouched();
    });
  }

  /**
   * Affiche un message de succès
   */
  private showSuccess(message: string): void {
    alert(`✅ ${message}`);
  }

  /**
   * Affiche un message d'erreur
   */
  private showError(message: string): void {
    alert(`❌ ${message}`);
  }

  /**
   * Gère les erreurs avec navigation optionnelle
   */
  private handleError(message: string, navigateTo?: string): void {
    this.showError(message);
    if (navigateTo) {
      this.router.navigate([navigateTo]);
    }
  }

  /**
   * Navigue vers la liste des membres
   */
  private navigateToMembersList(): void {
    this.router.navigate(['/members']);
  }

  /**
   * Annule l'édition et retourne à la liste
   */
  onCancel(): void {
    this.navigateToMembersList();
  }
}
