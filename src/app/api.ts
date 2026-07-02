import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})

export class Api {

  constructor(private http: HttpClient)
  {
    
  }

  getAppProducts()
  {
      return this.http.get("https://ghibliapi.vercel.app/films")
  }

  getSingleproduct(id: string)
  {
      return this.http.get(`https://ghibliapi.vercel.app/films/${id}`)
  }
}
