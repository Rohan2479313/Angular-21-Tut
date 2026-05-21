import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'trimtext',
})
export class TrimtextPipe implements PipeTransform {
  // transform(value: string, ...args: number[]): unknown {
  //   return value.substring(args[0], args[1]);
  // }


  // both work 
   transform(value: string, start: number, end : number): unknown {
    return value.substring(start, end);
  }
}
