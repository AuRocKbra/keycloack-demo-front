import { Injectable } from '@angular/core';
import { KeyCloakService } from '../shared/key-cloak-service';
import { Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class SessaoService {
  constructor(private keyCloakService: KeyCloakService, private router: Router) {}

  obterSessao() {
    return this.keyCloakService.recuperarToken();
  }

  sessaoAtiva() {
    return this.keyCloakService.autenticado();
  }

  logar() {
    this.keyCloakService.login().then(r => this.router.navigateByUrl('/privado'));
  }
}
