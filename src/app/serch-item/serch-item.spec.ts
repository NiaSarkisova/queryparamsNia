import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SerchItem } from './serch-item';

describe('SerchItem', () => {
  let component: SerchItem;
  let fixture: ComponentFixture<SerchItem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SerchItem],
    }).compileComponents();

    fixture = TestBed.createComponent(SerchItem);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
