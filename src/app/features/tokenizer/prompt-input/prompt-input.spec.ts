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

  it('shows the word box only for a custom reply length', async () => {
    const el = fixture.nativeElement as HTMLElement;
    const select = el.querySelector('select')!;
    expect(select.value).toBe('medium');
    expect(el.querySelector('input[type=number]')).toBeNull();

    select.value = 'custom';
    select.dispatchEvent(new Event('change'));
    await fixture.whenStable();
    expect(el.querySelector('input[type=number]')).not.toBeNull();
  });
});
