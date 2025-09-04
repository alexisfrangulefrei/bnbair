import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { DataProperty, SingleProperty } from '../_interfaces/property';

@Injectable({
  providedIn: 'root'
})
export class PropertyService {

  url = 'http://localhost:8080/api/properties';

  constructor(private http: HttpClient) {}

  getAllProperties(): Observable<DataProperty> {
    return this.http.get<DataProperty>(this.url);
  };

  getProperty(id: string): Observable<SingleProperty> {
    return this.http.get<SingleProperty>(this.url+'/'+id);
  };
}
