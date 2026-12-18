import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';

import { PromptInput } from './prompt-input';

describe('PromptInput', () => {
  let component: PromptInput;
  let fixture: ComponentFixture<PromptInput>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PromptInput],
      providers: [provideHttpClient()],
    }).compileComponents();

    fixture = TestBed.createComponent(PromptInput);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
