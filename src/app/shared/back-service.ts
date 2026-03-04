import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { enviroment } from '../enviroments/enviroments';
import { KeyCloakService } from './key-cloak-service';


@Injectable({
  providedIn: 'root',
})
export class BackService {
  constructor( private http: HttpClient, private keyCloakService: KeyCloakService) {}

  recuperarDadosUsuario(): Observable<any>{
    const url = enviroment.urlBackEnd+"keycloak/jwt";
    const header = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': 'Bearer '+this.keyCloakService.recuperarToken()
    })
    return this.http.get(url,{headers:header});
   }
}
