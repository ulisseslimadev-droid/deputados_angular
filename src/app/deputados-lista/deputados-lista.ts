import { Component, inject, signal } from '@angular/core';
import { DeputadoService } from '../services/deputado-service';
import { Deputado } from '../models/deputado';

@Component({
  selector: 'app-deputados-lista',
  imports: [],
  templateUrl: './deputados-lista.html',
  styleUrl: './deputados-lista.css',
})
export class DeputadosLista {
  protected readonly deputadoService =
    inject(DeputadoService)

  protected deputados = signal<Deputado[]>([])
  
  constructor() {
    this.deputadoService.obtterTodos().subscribe(
      res => {
        this.deputados.set(res.dados)
      }
    )
  }
}

