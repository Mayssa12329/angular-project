import { Component, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { EventService } from '../../Services/event.service';
import { Evt } from '../../Modeles/Evt';
import { MatTableDataSource } from '@angular/material/table';
import { MatSort } from '@angular/material/sort';
import { MatPaginator } from '@angular/material/paginator';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { AddEventDialogComponent } from '../add-event-dialog/add-event-dialog.component';
import { ConfirmDialogComponent } from '../confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-events',
  templateUrl: './events.component.html',
  styleUrls: ['./events.component.css']
})
export class EventsComponent implements OnInit, AfterViewInit {
  
  displayedColumns: string[] = ['id', 'title', 'dateDebut', 'dateFin', 'lieu', 'material-icons'];
  dataSource = new MatTableDataSource<Evt>([]);
  
  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(
    private eventService: EventService,
    private dialog: MatDialog,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.fetchEvents();
  }

  ngAfterViewInit(): void {
    this.dataSource.sort = this.sort;
    this.dataSource.paginator = this.paginator;
    
    // Configuration du filtre personnalisé pour rechercher dans tous les champs
    this.dataSource.filterPredicate = (data: Evt, filter: string) => {
      const searchText = filter.toLowerCase();
      return data.title.toLowerCase().includes(searchText) ||
             data.lieu.toLowerCase().includes(searchText) ||
             data.id.toString().includes(searchText) ||
             data.dateDebut.toLowerCase().includes(searchText) ||
             data.dateFin.toLowerCase().includes(searchText);
    };
  }

  fetchEvents(): void {
    this.eventService.getAllEvents().subscribe(
      (events) => {
        this.dataSource.data = events; // manipuler data directement via MatTableDataSource
        console.log('Événements chargés:', events);
      },
      (error) => {
        console.error('Erreur chargement événements:', error);
      }
    );
  }
  deleteEvent(id: number): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '400px',
      data: {
        title: 'Confirmer la suppression',
        message: 'Êtes-vous sûr de vouloir supprimer cet événement ?'
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.eventService.deleteEvent(id).subscribe(
          () => {
            console.log('Événement supprimé avec succès');
            this.fetchEvents();
          },
          (error) => {
            console.error('Erreur lors de la suppression:', error);
          }
        );
      }
    });
  }

  openAddEventDialog(): void {
    const dialogRef = this.dialog.open(AddEventDialogComponent, {
      width: '500px',
      disableClose: true
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.eventService.updateEvent(result).subscribe(
          () => {
            console.log('Événement mis à jour avec succès');
            this.fetchEvents();
          },
          (error) => {
            console.error('Erreur lors de la mise à jour:', error);
          }
        );
      }
    });
  }

  editEvent(event: Evt): void {
    this.router.navigate(['/edit-event', event.id]);
  }

  viewEvent(event: Evt): void {
    // TODO: Implémenter la fonctionnalité de visualisation
    console.log('Voir event:', event);
    // Vous pouvez créer un dialogue de visualisation ou une page de détail
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    // Applique le filtre immédiatement, même avec un seul caractère
    this.dataSource.filter = filterValue.trim().toLowerCase();

    // Retour à la première page après filtrage
    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  clearFilter(input: HTMLInputElement) {
    input.value = '';
    this.dataSource.filter = '';
    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }
}

