import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

import { Tab1Page } from './tab1.page';

describe('Tab1Page', () => {
  let component: Tab1Page;
  let fixture: ComponentFixture<Tab1Page>;

  const createPage = () => {
    fixture = TestBed.createComponent(Tab1Page);
    component = fixture.componentInstance;
    fixture.detectChanges();
  };

  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      declarations: [Tab1Page],
      imports: [IonicModule.forRoot(), FormsModule]
    }).compileComponents();
    createPage();
  });

  afterEach(() => localStorage.clear());

  it('should default to country code 62', () => {
    expect(component.con).toBe('62');
    expect(component.no).toBe('');
  });

  it('should restore the last country code and number', () => {
    component.con = '673';
    component.no = '0812';
    component.saveLastInput();
    createPage();
    expect(component.con).toBe('673');
    expect(component.no).toBe('0812');
  });

  it('should convert local and international numbers', () => {
    component.no = '0812-3456 789';
    component.convert();
    expect(component.url).toBe('https://wa.me/628123456789');

    component.con = '+673';
    component.no = '+673 7123456';
    component.convert();
    expect(component.url).toBe('https://wa.me/6737123456');
  });

  it('should not build a link from an invalid number', () => {
    component.no = '555';
    component.convert();
    expect(component.url).toBe('');
  });

  it('should save, rename, list and delete contacts', () => {
    expect(component.saveContact('  ', '628111')).toBeFalse();
    component.saveContact('Budi', '628111');
    component.saveContact('Ani', '628222');
    component.saveContact('Zaki', '628111');
    createPage();
    expect(component.contacts.map(c => c.name)).toEqual(['Ani', 'Zaki']);
    expect(fixture.nativeElement.querySelectorAll('.contact-item').length).toBe(2);

    component.deleteContact(component.contacts[0]);
    createPage();
    expect(component.contacts).toEqual([{ name: 'Zaki', number: '628111' }]);
  });

  it('should open the link of a saved contact', () => {
    const open = spyOn(window, 'open');
    component.openContact({ name: 'Budi', number: '628111' });
    expect(open).toHaveBeenCalledWith('https://wa.me/628111');
  });

  it('should survive corrupt storage', () => {
    localStorage.setItem('wadirect.contacts', '{bad');
    localStorage.setItem('wadirect.lastInput', '{bad');
    createPage();
    expect(component.contacts).toEqual([]);
    expect(component.con).toBe('62');
  });
});
