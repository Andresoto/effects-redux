import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { UserModel } from '../models/user.model';

@Injectable({
  providedIn: 'root',
})
export class User {

  private readonly http = inject(HttpClient);

  private readonly apiUrl = 'https://reqres.in/api';
  private readonly headers = { 'x-api-key': 'reqres-free-v1' }

  getUser(): Observable<UserModel[]> {
    return this.http.get<UserModel[]>(`${this.apiUrl}/users?per_page=6`, { headers: this.headers })
    .pipe(
      map((response: any) => response.data)
    );
  }

}
