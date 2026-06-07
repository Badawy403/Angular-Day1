import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'custom',
  standalone: true,
})
export class CustomPipe implements PipeTransform {
  transform(value: string): unknown {
    return value.toUpperCase().charAt(1).toUpperCase() + value.slice(1);
  }
}
