import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NotaCard } from './nota-card';

describe('NotaCard', () => {
  let component: NotaCard;
  let fixture: ComponentFixture<NotaCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NotaCard],
    }).compileComponents();

    fixture = TestBed.createComponent(NotaCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
