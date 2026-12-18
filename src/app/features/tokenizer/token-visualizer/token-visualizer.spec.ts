import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';

import { TokenVisualizer } from './token-visualizer';

describe('TokenVisualizer', () => {
  let component: TokenVisualizer;
  let fixture: ComponentFixture<TokenVisualizer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TokenVisualizer],
      providers: [provideHttpClient()],
    }).compileComponents();

    fixture = TestBed.createComponent(TokenVisualizer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
