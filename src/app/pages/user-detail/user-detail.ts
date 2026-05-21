import { Component, signal } from '@angular/core';
import { Userservice } from '../../servies/userservice';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-user-detail',
  imports: [],
  templateUrl: './user-detail.html',
  styleUrl: './user-detail.css',
})
export class UserDetail {
  usersinfo : any = signal("");

constructor(public user: Userservice, public route: ActivatedRoute ){}
  ngOnInit(){
const data = this.user.users();

this.usersinfo.set(data);


// this.route.params.subscribe((p)=>{
//  const filterdata =  data.filter((d)=>{d.id == p['id']});
//  console.log(filterdata);
//  this.usersinfo.set(filterdata[]);

 

// })
}
}
