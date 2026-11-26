import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Deputado, RespostaApi } from '../models/deputado';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class DeputadoService {
  readonly  API = 'https://dadosabertos.camara.leg.br/api/v2'

  // Serviço httpClient para se comunicar com a API externa
  readonly #http = inject(HttpClient)

  // Devolve a lista de todos os parlamentares 
  obtterTodos(): Observable<RespostaApi> {
    return this.#http.get<RespostaApi>(`${this.API}/deputados?ordem=ASC&ordenarPor=nome`)
  }

}
