import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'hexToDec',
})
export class HexToDecPipe implements PipeTransform {
  transform(value: string , ...args: unknown[]): number {
    return parseInt(value || '', 16);
  }
}
