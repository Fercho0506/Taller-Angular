/* tslint:disable:no-unused-variable */
import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { DebugElement } from '@angular/core';
import { faker } from '@faker-js/faker';
import { HttpClientModule } from '@angular/common/http';
import { SerieList } from './serie-list/serie-list';
import { SerieService } from './serie.service';
import { Serie } from './serie';

describe('BookListComponent', () => {
 let component: SerieList;
 let fixture: ComponentFixture<SerieList>;
 let debug: DebugElement;

 beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientModule],
      declarations: [ SerieList ],
      providers: [ SerieService ]
    }).compileComponents();
  }));

 beforeEach(() => {
   fixture = TestBed.createComponent(SerieList);
   component = fixture.componentInstance;
   component.series = [
     new Serie(faker.number.int(), faker.person.fullName(), faker.lorem.sentence(), faker.number.int(), 
      faker.lorem.sentence(), faker.lorem.sentence(),faker.lorem.sentence())
   ]

   fixture.detectChanges();
   debug = fixture.debugElement;
 });

 it('should create', () => {
   expect(component).toBeTruthy();
 });

 it("Component has a table", () => {
   expect(debug.query(By.css("tbody")).childNodes.length).toBeGreaterThan(0);
 });

 it('should have an dd element ', () => {
   const dd = debug.query(By.css('dd'));
   const content: HTMLElement = dd.nativeElement;
   expect(content.textContent).toEqual(component.series[0].name)
 });

});