import { Component, signal } from '@angular/core';
import {Router} from '@angular/router'


@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  constructor(public router: Router){
    
  }
  profileroute(){
    this.router.navigate(['profile'])
  }


  move = signal('')
  routeto(){
    this.router.navigate([this.move()]);
  }
}
