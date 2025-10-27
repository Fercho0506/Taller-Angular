import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SerieList } from './serie-list';
import { App } from '../../app';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpClientModule } from '@angular/common/http';

describe('SerieList', () => {
  let component: SerieList;
  let fixture: ComponentFixture<SerieList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [App, SerieList], 
      imports: [
       RouterTestingModule, HttpClientModule
     ],
    })
    .compileComponents();

    fixture = TestBed.createComponent(SerieList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
