import { Component, OnInit, ViewChild } from '@angular/core';
import { MemberService } from '../../Services/member.service';
import { EventService } from '../../Services/event.service';
import { HttpClient } from '@angular/common/http';
import { ChartDataset, ChartOptions } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  @ViewChild(BaseChartDirective) chart: BaseChartDirective | undefined;

  nbMembers: number = 0;
  nbEvents: number = 0;
  nbTools: number = 0;

  chartData: ChartDataset[] = [
    {
      label: 'Montant en K€',
      data: [ 1551, 1688, 1800, 1895, 2124, 2300 ],
      backgroundColor: [
        'rgba(255, 99, 132, 0.6)', 
        'rgba(54, 162, 235, 0.6)', 
        'rgba(255, 206, 86, 0.6)', 
        'rgba(75, 192, 192, 0.6)', 
        'rgba(153, 102, 255, 0.6)', 
        'rgba(255, 159, 64, 0.6)'
      ],
      borderColor: [
        'rgba(255, 99, 132, 1)', 
        'rgba(54, 162, 235, 1)', 
        'rgba(255, 206, 86, 1)', 
        'rgba(75, 192, 192, 1)', 
        'rgba(153, 102, 255, 1)', 
        'rgba(255, 159, 64, 1)'
      ],
      borderWidth: 2,
      tension: 0.4, 
      fill: true 
    }
  ];
  
  chartLabels: string[] = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin']; 
  
  chartOptions: ChartOptions = { 
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom', 
        labels: {
          padding: 20,
          font: {
            size: 12
          }
        }
      }
    }
  };

  pieChartData: ChartDataset[] = [
    {
      data: [0, 0],
      backgroundColor: ['#36A2EB', '#FF6384'], 
      hoverBackgroundColor: ['#36A2EB', '#FF6384']
    }
  ];
  pieChartLabels: string[] = ['Enseignants', 'Étudiants'];
  pieChartOptions: ChartOptions = {
    responsive: true,
    plugins: {
      legend: { position: 'bottom' }
    }
  };

  doughnutChartData: ChartDataset[] = [
    {
      data: [],
      backgroundColor: ['#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#36A2EB', '#FF6384']
    }
  ];
  doughnutChartLabels: string[] = [];
  doughnutChartOptions: ChartOptions = {
    responsive: true,
    plugins: {
      legend: { position: 'bottom' }
    }
  };

  constructor(
    private memberService: MemberService,
    private eventService: EventService,
    private http: HttpClient
  ) {}

  ngOnInit(): void {

    this.memberService.getAllMembers().subscribe(members => {
      this.nbMembers = members.length;
    
      const nbEnseignants = members.filter(m => m.type === 'enseignant').length;
      const nbEtudiants = members.filter(m => m.type === 'etudiant').length;

      this.pieChartData = [
        {
          data: [nbEnseignants, nbEtudiants],
          backgroundColor: ['#36A2EB', '#FF6384'], 
          hoverBackgroundColor: ['#36A2EB', '#FF6384']
        }
      ];
    });

  
    this.eventService.getAllEvents().subscribe(events => {
      this.nbEvents = events.length;

      const lieuxCount: { [key: string]: number } = {};
      events.forEach((evt: any) => {
        const lieuStr = evt.lieu ? evt.lieu : 'Non spécifié';
        lieuxCount[lieuStr] = (lieuxCount[lieuStr] || 0) + 1;
      });

      // Mettre à jour avec un nouveau tableau pour forcer le rafraîchissement visuel
      this.doughnutChartLabels = [...Object.keys(lieuxCount)];
      this.doughnutChartData = [
        {
          data: [...Object.values(lieuxCount)],
          backgroundColor: ['#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#36A2EB', '#FF6384']
        }
      ];
      
      // Force le graphique à se redessiner
      if (this.chart) {
        this.chart.update();
      }
    });

    // Pas de table tools dans la base de données, donc on affiche 0
    this.nbTools = 0;
  }
}