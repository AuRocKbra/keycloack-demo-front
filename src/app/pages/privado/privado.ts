import { Component } from '@angular/core';
import { SessaoService } from '../../auth/sessaoService';
import { Router } from '@angular/router';
import { BackService } from '../../shared/back-service';
import { Usuario } from '../../model/usuario';
import { Observable } from 'rxjs';
import { AsyncPipe, NgIf } from '@angular/common';

@Component({
  selector: 'app-privado',
  imports: [NgIf, AsyncPipe],
  templateUrl: './privado.html',
  styleUrl: './privado.css',
})
export class Privado {
  usuario$: Observable<Usuario> | undefined;
  token: string | undefined;

  constructor(
    private sessaoService: SessaoService,
    private router: Router,
    private backService: BackService,
  ) {}

  logout() {
    this.router.navigateByUrl('/publica');
  }

  consultarDadosUsuario() {
    // @ts-ignore
    this.usuario$ = this.backService.recuperarDadosUsuario(this.sessaoService.obterSessao());
  }
}
