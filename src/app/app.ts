import { Component, signal, computed, effect, WritableSignal, } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink, RouterOutlet } from '@angular/router';
import {Router} from '@angular/router'
import { Nav } from './nav/nav';
import { FormsModule } from '@angular/forms';
import { Child } from './child/child';
import { Controlcount } from './controlcount/controlcount';
import { Displaycount } from './displaycount/displaycount';
import { TrimtextPipe } from './custom-pipe/trimtext-pipe';
import { UserDetail } from './pages/user-detail/user-detail';
import { Userservice } from './servies/userservice';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Nav, FormsModule, CommonModule,Child, Controlcount, Displaycount,TrimtextPipe, RouterOutlet, RouterLink],
  templateUrl: './app.html',
  // template: "<h1>Hello, {{ title() }}</h1>",// this is the inline template instead of giving of the url of the html document can implicitly gave the html code here
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular-21-tut');
  // name = "Rohan Dagar";
  // age = 21;



// event binding
//   count = 0;
//   counter(action : string){
//     if(action=='increment'){
//       this.count++;
//     }
//     else if(action=='decrement'&& this.count>0){
//       this.count--;

//   }
// }

// something(todo:any){
//     // console.log(todo.target.value);
//     console.log(todo);  
// }

// noticeforchange():void{
//     console.log("Change detected");
//     alert("Change detected"); 

//  data:number = 0;
// updatedata(){
// this.data = 356
// }
// do(){
//   this.data = 23132;
// }



// handleevent(event:any){
//   console.log(event);
//  }
// makeit:boolean = false;
// readmake:boolean = false;
// makefalse(){
//   this.makeit = true;

// }



// Update signal

// height = 100;
// width = 50;
// area = this.height*this.width;

// height = signal(100);
// width = signal(50);
// area = computed(() => this.height() * this.width());

// constructor(){
//   effect(()=>{
//   console.log("Height is : " + this.height());
//  console.log("Width is : " + this.width());
//   console.log("Area is : " + this.area());
//   })
// }


// updateHeight(){
//   this.height.set(this.height() + 10);
//   // this.area = this.height * this.width;
//   // this is also work but not a good practice as here you are basically updating area twice 
//   // first time earlier then again here 
//   //solution is computed signal




// }





// Effects in detail


// it is the speed example where if the speed is less than or equal to 50 then the color will be green
// if the speed is greater than 50 and less than or equal to 100 then the color will be yellow
// if the speed is greater than 100 then the color will be red

// speed = signal(0);

// color = signal('black');
// constructor(){
//   effect(()=>{
//     console.log("Speed is : " + this.speed());
//     if(this.speed()>50 && this.speed()<=100){
//       this.color.set('Yellow');
//     }
//     else if(this.speed()>100){
//       this.color.set('Red');
//     }
//     else if(this.speed()<=50){
//       this.color.set('Green');
//     }
    
//   })
// }
// IncreaseSpeed(){
//   this.speed.set(this.speed()+10);
// }

// DecreaseSpeed(){

//   if(this.speed()>0)
//   this.speed.set(this.speed()-10);
// }


// Signal Data Types

// arr:WritableSignal<string[]> = signal(['Rohan', 'Dagar', 'Angular']);

// addname(){
//   this.arr.update(arr => [...arr, 'Virat Kohli']);
//   console.log(...this.arr());
// }




// Create the counter project

// count:WritableSignal<number>= signal(0);

// increment():void{
//     this.count.update(count => count + 1);
// }

// decrement() : void{
//     if(this.count()>0){
//         this.count.update(count => count -1);
//     }
    
// }


// reset() : void{
//     this.count.set(0);
// }




// To set and get value

// inputvalue = signal("");



// setinput(event:any){
//   // this.value =event.target.value;
  
//   this.inputvalue.update(v => v = event.target.value)
// }


// reset(){
//   this.inputvalue.set("")

// }





// IF Else and condtinal rendering


// islogin = signal(true);

// check = signal(true);


// status = signal('notStarted');

// handleStatus(event:any){
//   this.status.set(event.target.value);
// }




// for loop

// users = signal(["Rohan", "Ritik", "Rahul", "Rohit"]);

// usersdetails = signal([
//   {id:1, name:'Rohan', age:21},
//   {id:2, name:'Ritik', age:22},
//   {id:3, name:'Rahul', age:23},
//   {id:4, name:'Rohit', age:24}
// ])



// status  =signal('notStarted');


// switchhandle(e: Event){
//    const target = e.target as HTMLSelectElement;
//    this.status.set(target.value);
// }



// 1. Your Data Signal
// usersdetails = signal([
//   {id: 1, name: 'Rohan', age: 21},
//   {id: 2, name: 'Ritik', age: 22},
//   {id: 3, name: 'Rahul', age: 23},
//   {id: 4, name: 'Rohit', age: 24}
// ]);

// 2. The ID being searched
// id = signal(0);

// 3. A signal to hold the found result (so the HTML can see it)
// foundUser = signal("");

// GETTER Logic
// getUserDetails(idValue: number) {
//   const user = this.usersdetails().find(u => u.id === idValue);
  
//   if (user) {
//     this.foundUser.set(`${user.name} ${user.age}`);
//   } else {
//     this.foundUser.set("User for this id is not present!!!");
//   }
// }

// SETTER Logic
// setUserDetails(newName: string, idValue: number) {
//   this.usersdetails.update((list) => 
//     list.map(user => user.id === idValue ? { ...user, name: newName } : user)
//   );
// }
// users = signal(["rohan", "rohit", "raushan"]);
// pcolor = signal('red');



// userName = signal("Rohan Dagar");

// selectname = signal('')

// createuser = signal('');

// users = signal(["Rohan" , "Kinshuk", "Prabhat"]);

// addUser(name:string){
//   this.users.update((item)=> item = [...item, name]);
// }

// selectUser(name:string){
//   this.selectname.set(name);
// }

// deleteUser(name:string){
//   this.users.update(item=> item.filter(i=> i != name)); // return the array where current name is excluded
// }







// now the lecture 30 
// Global state




// now the custom pipe

// titlenew = signal("This is the Rohan Dagar website");

// constructor(public router:Router){

// }


// move = signal('');
// routeto(){
//   this.router.navigate([this.move()],{
//     queryParams:{
//       name:"Rohan",
//       age : 21,
//       gender : "Male"
//     }
//   });
// }






// constructor(public user: Userservice, public route: ActivatedRoute ){}


// ngOnInit(){
// const data = this.user.users();
// this.route.params.subscribe((p)=>{
//  const filterdata =  data.filter((d)=>{d.id == p['id']});
//  console.log(filterdata);
// //  this.usersinfo.set(filterdata[]);
 

// })
// }




}


