import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Userservice {
 
  users(){
    return [
      {id:1, name: "Rohan", age: 20},
      {id:2, name : "Ritik", age : 21 },
      {id: 3, name : "Nishkam", age : 22},
      {id : 4, name : "Virat Kohli", age : 38}
    ]
  }
}
