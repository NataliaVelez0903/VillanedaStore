import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Contacto } from './contacto';
import { afterEach, vi } from 'vitest';
import { SEDES } from '../../compartido/datos/sedes.data';

describe('Contacto', () => {
  let fixture: ComponentFixture<Contacto>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Contacto] }).compileComponents();
    fixture = TestBed.createComponent(Contacto);
    await fixture.whenStable();
  });

  afterEach(() => vi.unstubAllGlobals());

  it('debe mostrar la sede más cercana y actualizar el mapa al recibir coordenadas', async () => {
    const sede = SEDES.find((opcion) => opcion.id === 'pereira')!;
    vi.stubGlobal('navigator', {
      geolocation: {
        getCurrentPosition: (exito: PositionCallback) => exito({
          coords: { latitude: sede.coordenadas.latitud, longitude: sede.coordenadas.longitud },
        } as GeolocationPosition),
      },
    });
    const html: HTMLElement = fixture.nativeElement;
    html.querySelector<HTMLButtonElement>('.sedes > button')!.click();
    await fixture.whenStable();
    expect(html.querySelector('.cercana')!.textContent).toContain(sede.nombre);
    expect(html.querySelector<HTMLSelectElement>('#sede')!.value).toBe('pereira');
    expect(html.querySelector<HTMLIFrameElement>('.mapa')!.src).toContain(
      `marker=${sede.coordenadas.latitud},${sede.coordenadas.longitud}`,
    );
    expect(html.querySelector<HTMLButtonElement>('.sedes > button')!.disabled).toBe(false);
  });

  it.each([
    [1, 'No diste permiso'],
    [2, 'No pudimos determinar'],
    [3, 'tardó demasiado'],
  ])('debe informar el error %s y permitir elegir una sede manualmente', async (codigo, mensaje) => {
    vi.stubGlobal('navigator', {
      geolocation: {
        getCurrentPosition: (_exito: PositionCallback, error: PositionErrorCallback) => error({
          code: codigo, message: '', PERMISSION_DENIED: 1, POSITION_UNAVAILABLE: 2, TIMEOUT: 3,
        } as GeolocationPositionError),
      },
    });
    const html: HTMLElement = fixture.nativeElement;
    html.querySelector<HTMLButtonElement>('.sedes > button')!.click();
    await fixture.whenStable();
    expect(html.querySelector('.sedes .error')!.textContent).toContain(mensaje);
    expect(html.querySelector<HTMLButtonElement>('.sedes > button')!.disabled).toBe(false);
    const selector = html.querySelector<HTMLSelectElement>('#sede')!;
    selector.value = 'bogota';
    selector.dispatchEvent(new Event('change'));
    await fixture.whenStable();
    expect(html.querySelector<HTMLIFrameElement>('.mapa')!.title).toBe('Mapa de Villaneda Bogotá');
  });

  it('debe informar cuando el navegador no dispone de geolocalización', async () => {
    vi.stubGlobal('navigator', {});
    const html: HTMLElement = fixture.nativeElement;
    html.querySelector<HTMLButtonElement>('.sedes > button')!.click();
    await fixture.whenStable();
    expect(html.querySelector('.sedes .error')!.textContent).toContain('no permite obtener la ubicación');
    expect(html.querySelector<HTMLButtonElement>('.sedes > button')!.disabled).toBe(false);
  });

  it('debe crearse', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('debe listar las 4 sedes', () => {
    expect(fixture.nativeElement.querySelectorAll('.lista-sedes li').length).toBe(4);
  });
});
