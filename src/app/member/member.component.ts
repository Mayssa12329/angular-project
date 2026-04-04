import { Component, OnInit } from '@angular/core';
import { Member } from 'src/Modeles/Member';
import { MemberService } from 'src/Services/member.service';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialogComponent } from '../confirm-dialog/confirm-dialog.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-member',
  templateUrl: './member.component.html',
  styleUrls: ['./member.component.css']
})
export class MemberComponent implements OnInit {
  
  // Variables pour le tableau
  displayedColumns: string[] = ['id', 'CIN', 'name', 'type', 'createdDate', 'material-icons'];
  dataSource: Member[] = [];

  constructor(
    private memberService: MemberService,
    private dialog: MatDialog,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Charger la liste des membres au démarrage
    this.loadMembers();
  }
  
  // Méthode simple pour charger tous les membres
  loadMembers(): void {
    this.memberService.getAllMembers().subscribe(
      (members) => {
        this.dataSource = members;
        console.log('Membres chargés:', members);
      },
      (error) => {
        console.error('Erreur chargement membres:', error);
      }
    );
  }
  // Fonction pour supprimer un membre avec dialogue personnalisé
  deleteMember(id: string | number): void {
    console.log('Composant: Suppression du membre ID:', id);
    
    // Ouvrir le dialogue de confirmation
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '450px',
      data: {
        message: 'Voulez-vous vraiment supprimer ce membre ?'
      }
    });

    // Gérer la réponse du dialogue
    dialogRef.afterClosed().subscribe(result => {
      if (result === true) {
        // Utilisateur a confirmé la suppression
        this.memberService.deleteMember(id).subscribe(
          (response) => {
            console.log('Membre supprimé avec succès:', response);
            // Recharger la liste pour être sûr
            this.loadMembers();
          },
          (error) => {
            console.error('Erreur détaillée suppression:', error);
            console.error('Status:', error.status);
            console.error('URL:', error.url);
            alert('❌ Erreur lors de la suppression: ' + error.message);
          }
        );
      }
      // Si result === false ou undefined, ne rien faire (annulation)
    });
  }
  
  // Navigation vers la page d'édition
  editMember(member: Member): void {
    console.log('Navigation vers édition du membre:', member);
    this.router.navigate(['/Edit', member.id]);
  }
}
