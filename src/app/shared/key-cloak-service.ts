import { Injectable } from '@angular/core';
import Keycloak from 'keycloak-js';
import { enviroment } from '../enviroments/enviroments';

@Injectable({
  providedIn: 'root',
})
export class KeyCloakService {
  keyCloak: Keycloak | undefined;
  autenticado$: Boolean = false;

  constructor() {  }

  async login() {
    this.keyCloak = new Keycloak({
      url: enviroment.urlKeyCloak,
      realm: enviroment.nomeRealm,
      clientId: enviroment.idClientApp
    })
    try{
      this.autenticado$ = await this.keyCloak.init({
        onLoad: 'login-required',
      });
    }catch (error){
      alert(`Erro ao realizar autenticação ${error}`);
    }
  }

  recuperarToken():string | undefined{
    return this.keyCloak ? this.keyCloak.token : "";
  }

  autenticado():Boolean{
    return this.autenticado$;
  }
}
