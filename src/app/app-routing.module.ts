import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { MemberformComponent } from './memberform/memberform.component';
import { MemberComponent } from './member/member.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ToolsComponent } from './tools/tools.component';
import { ArticlesComponent } from './articles/articles.component';
import { EventsComponent } from './events/events.component';
import { CreateEventComponent } from './create-event/create-event.component';
import { authGuard } from '../Services/authGard';

const routes: Routes = [
  { path: 'login', component: LoginComponent }, //route pour le login
  //ordre intervient dans la resolution des routes si sinon 
  { path: 'Create', component: MemberformComponent, canActivate: [authGuard] }, //route pour le formulaire de création de membre
  { path: 'Edit/:id', component: MemberformComponent, canActivate: [authGuard] }, //route pour l'édition avec paramètre ID
  { path: 'members', component: MemberComponent, canActivate: [authGuard] }, //route pour la liste des membres
  { path: 'dashboard', component: DashboardComponent, canActivate: [authGuard] }, //route pour le dashboard
  { path: 'tools', component: ToolsComponent, canActivate: [authGuard] }, //route pour les outils
  { path: 'articles', component: ArticlesComponent, canActivate: [authGuard] }, //route pour les articles
  { path: 'events', component: EventsComponent, canActivate: [authGuard] }, //route pour les événements
  { path: 'create-event', component: CreateEventComponent, canActivate: [authGuard] }, //route pour créer un événement
  { path: 'edit-event/:id', component: CreateEventComponent, canActivate: [authGuard] }, //route pour éditer un événement
  { path: '', redirectTo: '/login', pathMatch: 'full' }, //route par defaut redirige vers le login
  { path: '**', redirectTo: '/login' } //route wildcard pour gérer les routes non définies
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
