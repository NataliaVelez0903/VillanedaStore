import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Catalogo } from './catalogo';
import { CdkDrag, CdkDragDrop, CdkDropList } from '@angular/cdk/drag-drop';
import { By } from '@angular/platform-browser';
import { Producto } from '../../compartido/modelos/producto';
import { CarritoService } from '../../nucleo/servicios/carrito.service';
import { NotificacionService } from '../../nucleo/servicios/notificacion.service';
import { CLAVE_CARRITO } from '../../compartido/constantes/almacenamiento';

describe('Catalogo', () => {
  let component: Catalogo;
  let fixture: ComponentFixture<Catalogo>;

  beforeEach(async () => {
    localStorage.removeItem(CLAVE_CARRITO);
    await TestBed.configureTestingModule({
      imports: [Catalogo],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Catalogo);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('debe crearse correctamente', () => {
    expect(component).toBeTruthy();
  });

  it('debe agregar el producto soltado al carrito, persistirlo y mostrar confirmación', async () => {
    const origen = fixture.debugElement.query(By.css('#lista-catalogo')).injector.get(CdkDropList);
    const destino = fixture.debugElement.query(By.css('#zona-carrito')).injector.get(CdkDropList);
    const item = fixture.debugElement.query(By.directive(CdkDrag)).injector.get(CdkDrag);
    const evento: CdkDragDrop<Producto[], Producto[], Producto> = {
      previousIndex: 0, currentIndex: 0, item, container: destino, previousContainer: origen,
      isPointerOverContainer: true, distance: { x: 100, y: 0 }, dropPoint: { x: 100, y: 0 },
      event: new MouseEvent('mouseup'),
    };
    destino.dropped.emit(evento);
    await fixture.whenStable();
    expect(TestBed.inject(CarritoService).items()[0].producto.id).toBe(item.data.id);
    expect(JSON.parse(localStorage.getItem(CLAVE_CARRITO)!)).toEqual([{ id: item.data.id, cantidad: 1 }]);
    expect(TestBed.inject(NotificacionService).actual()?.mensaje).toContain('se agregó al carrito');
    expect(fixture.nativeElement.querySelector('.zona-carrito.animado')).toBeTruthy();
  });

  it('debe permitir agregar al carrito con el botón como alternativa táctil', async () => {
    const html: HTMLElement = fixture.nativeElement;
    const boton = Array.from(html.querySelectorAll<HTMLButtonElement>('app-tarjeta-producto button'))
      .find((elemento) => elemento.textContent?.includes('Agregar al carrito'))!;
    boton.click();
    await fixture.whenStable();
    expect(TestBed.inject(CarritoService).cantidadTotal()).toBe(1);
    expect(html.querySelector('.zona-carrito__resumen')!.textContent).toContain('1 productos');
  });
});
