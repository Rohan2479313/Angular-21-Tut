import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-child',
  imports: [],
  templateUrl: './child.html',
  styleUrl: './child.css',
})
export class Child {
  @Input() name?:string; // here input is the property telling which can take the value from the parent

  @Output() sUser = new EventEmitter();
  @Output() dUser = new EventEmitter();

  // @Input() user?: string[] work if passing the arr from parent to child

  where(name?:string){
    // console.log(name);
    this.sUser.emit(name);

  }

  delete(name?:string){
    this.dUser.emit(name);
  }
  
}
