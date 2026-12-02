import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Favoritos } from './favoritos';
import { signal } from '@angular/core';
import { By } from '@angular/platform-browser';
import { CdkDrag, CdkDragDrop, CdkDropList } from '@angular/cdk/drag-drop';
import { AuthService } from '../../nucleo/servicios/auth.service';
import { FavoritosService } from '../../nucleo/servicios/favoritos.service';
import { ProductosService } from '../../nucleo/servicios/productos.service';
import { CLAVE_FAVORITOS } from '../../compartido/constantes/almacenamiento';
import { Producto } from '../../compartido/modelos/producto';

describe('Favoritos', () => {
  let component: Favoritos;
  let fixture: ComponentFixture<Favoritos>;

  beforeEach(async () => {
    localStorage.removeItem(CLAVE_FAVORITOS);
    await TestBed.configureTestingModule({
      imports: [Favoritos],
      providers: [provideRouter([]), {
        provide: AuthService,
        useValue: {
          usuario: signal({ nombre: 'Prueba', correo: 'prueba@example.com' }),
          estaAutenticado: signal(true),
        },
      }],
    }).compileComponents();

    fixture = TestBed.createComponent(Favoritos);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('debe crearse correctamente', () => {
    expect(component).toBeTruthy();
  });

  it('debe guardar el orden al soltar un favorito y permitir cambiarlo con botones', async () => {
    const servicio = TestBed.inject(FavoritosService);
    const [primero, segundo] = TestBed.inject(ProductosService).obtenerTodos();
    servicio.alternar(primero);
    servicio.alternar(segundo);
    await fixture.whenStable();
    const lista = fixture.debugElement.query(By.directive(CdkDropList)).injector.get(CdkDropList);
    const item = fixture.debugElement.query(By.directive(CdkDrag)).injector.get(CdkDrag);
    const evento: CdkDragDrop<Producto[]> = {
      previousIndex: 0, currentIndex: 1, item, container: lista, previousContainer: lista,
      isPointerOverContainer: true, distance: { x: 100, y: 0 }, dropPoint: { x: 100, y: 0 },
      event: new MouseEvent('mouseup'),
    };
    lista.dropped.emit(evento);
    await fixture.whenStable();
    expect(servicio.productos().map((producto) => producto.id)).toEqual([segundo.id, primero.id]);
    expect(JSON.parse(localStorage.getItem(CLAVE_FAVORITOS)!)['prueba@example.com'])
      .toEqual([segundo.id, primero.id]);
    const html: HTMLElement = fixture.nativeElement;
    const botones = html.querySelectorAll<HTMLButtonElement>('.controles-orden button');
    expect(botones[0].disabled).toBe(true);
    botones[1].click();
    await fixture.whenStable();
    expect(servicio.productos().map((producto) => producto.id)).toEqual([primero.id, segundo.id]);
    expect(html.querySelector('app-tarjeta-producto h3')!.textContent).toContain(primero.nombre);
    expect(JSON.parse(localStorage.getItem(CLAVE_FAVORITOS)!)['prueba@example.com'])
      .toEqual([primero.id, segundo.id]);
  });
});
