import { Component, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Signal } from '@angular/core';

@Component({
  selector: 'app-profile',
  imports: [],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {

  name = signal("");
  age = signal(0);
  gender = signal("");

  constructor(public router: ActivatedRoute){
    
  }

  ngOnInit(){
    this.router.queryParams.subscribe((p)=>{

      console.log(p);
    this.name.set(p['name'])
    this.age.set(p['age'])
    this.gender.set(p['gender'])
  });
}

}
