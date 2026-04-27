import { AsyncPipe, NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { BehaviorSubject, combineLatest, map, Observable } from 'rxjs';

@Component({
  selector: 'app-serch-item',
  imports: [AsyncPipe, NgFor],
  templateUrl: './serch-item.html',
  styleUrl: './serch-item.css',
})
export class SerchItem {
  Usernames: Observable<string[]> = new Observable(observer => {
    observer.next([
      'Alice', 'Bob', 'Charlie', 'David',
      'Eve', 'Frank', 'Grace', 'Hank'
    ]);
  });

  private searchTerm$ = new  BehaviorSubject<string>('');

  filteredUsernames$: Observable<string[]> = combineLatest([
    this.Usernames,
    this.searchTerm$
  ]).pipe(
    map(([names, term]) =>
      names.filter(name =>
        name.toLowerCase().includes(term.toLowerCase())
      )
    )
  );

  findtxt(event: KeyboardEvent): void {
    const value = (event.target as HTMLInputElement).value;
    this.searchTerm$.next(value);
  }
}
