import { Component } from '@angular/core';
import { Counter } from '../store/counter';

@Component({
  selector: 'app-controlcount',
  imports: [],
  templateUrl: './controlcount.html',
  styleUrl: './controlcount.css',
})
export class Controlcount {
  constructor(public state: Counter){
    
  }
}
