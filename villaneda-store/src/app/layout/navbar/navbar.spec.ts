import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { Catalogo } from '../../paginas/catalogo/catalogo';
import { Navbar } from './navbar';

describe('Navbar', () => {
  let fixture: ComponentFixture<Navbar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Navbar],
      providers: [provideRouter([{ path: 'relojes', component: Catalogo }], withComponentInputBinding())],
    }).compileComponents();

    fixture = TestBed.createComponent(Navbar);
    await fixture.whenStable();
  });

  it('debe crearse', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('debe filtrar el catálogo al buscar desde el menú y permitir quitar la búsqueda', async () => {
    const harness = await RouterTestingHarness.create();
    const html: HTMLElement = fixture.nativeElement;
    const campo = html.querySelector<HTMLInputElement>('#busqueda')!;
    campo.value = '  Curren 8023  ';
    html.querySelector<HTMLFormElement>('.buscador')!.dispatchEvent(
      new Event('submit', { bubbles: true, cancelable: true }),
    );
    await fixture.whenStable();
    harness.detectChanges();

    expect(TestBed.inject(Router).url).toBe('/relojes?buscar=Curren%208023');
    expect(campo.value).toBe('');
    const catalogo = harness.routeNativeElement!;
    expect(catalogo.querySelectorAll('app-tarjeta-producto').length).toBe(1);
    expect(catalogo.textContent).toContain('Curren 8023');

    catalogo.querySelector<HTMLButtonElement>('[aria-label="Quitar búsqueda"]')!.click();
    await fixture.whenStable();
    harness.detectChanges();
    expect(TestBed.inject(Router).url).toBe('/relojes');
    expect(catalogo.querySelectorAll('app-tarjeta-producto').length).toBeGreaterThan(1);
  });

  it('debe abrir y cerrar el menú con la hamburguesa', async () => {
    const html: HTMLElement = fixture.nativeElement;
    const boton = html.querySelector<HTMLButtonElement>('.hamburguesa')!;
    boton.click();
    await fixture.whenStable();
    expect(html.querySelector('.menu--abierto')).toBeTruthy();
    boton.click();
    await fixture.whenStable();
    expect(html.querySelector('.menu--abierto')).toBeNull();
  });
});
