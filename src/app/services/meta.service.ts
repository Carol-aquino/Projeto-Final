import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Meta } from '../models/meta';


@Injectable({
  providedIn: 'root'
})

export class MetaService {


  private api = 'https://api-projetofinal.onrender.com';


  constructor(
    private http: HttpClient
  ) {}



  getMetas(): Observable<Meta[]> {

    return this.http.get<Meta[]>(this.api);

  }


}