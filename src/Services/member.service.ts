import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map, switchMap } from 'rxjs/operators';
import { observableToBeFn } from 'rxjs/internal/testing/TestScheduler';
import { Member } from 'src/Modeles/Member';

@Injectable({ //decoration qui permet de declarer des services qui etre injectees 
//et pour indiquer que c'est un service injectable et accepte les autres injectables
  providedIn: 'root'
})
export class MemberService {
  // URL de base fixe pour éviter les problèmes de port
  private baseUrl = 'http://localhost:3000/members';
  
  constructor(private httpClient: HttpClient) { 
  }
  //le service est une classe qui contient des methodes http pour gerer les membres vers le backend 
  // et pour partager les données entre les composants
  getAllMembers(): Observable<Member[]> {
    //cette methode pour recuperer tous les membres du backend
    return this.httpClient.get<Member[]>(this.baseUrl);
  }

  // Méthode pour générer le prochain ID
  private getNextId(): Observable<number> {
    return this.getAllMembers().pipe(
      map(members => {
        if (members.length === 0) {
          return 1; // Premier membre
        }
        const maxId = Math.max(...members.map(m => parseInt(m.id.toString())));
        return maxId + 1;
      })
    );
  }

  addMember(memberData: Omit<Member, 'id'>): Observable<Member> {
    //cette methode pour ajouter un nouveau membre au backend avec ID auto-incrémenté
    return this.getNextId().pipe(
      switchMap(newId => {
        const memberWithId: Member = {
          id: newId.toString(), // Convertir en string pour cohérence
          ...memberData
        };
        return this.httpClient.post<Member>(this.baseUrl, memberWithId);
      })
    );
  }

  updateMember(member: Member): Observable<Member> {
    //cette methode pour modifier un membre existant dans le backend
    return this.httpClient.put<Member>(`${this.baseUrl}/${member.id}`, member);
  }

  deleteMember(id: number | string): Observable<any> {
    //cette methode pour supprimer un membre du backend
    console.log('Service: Suppression ID', id, 'URL:', `${this.baseUrl}/${id}`);
    return this.httpClient.delete(`${this.baseUrl}/${id}`);
  }
}