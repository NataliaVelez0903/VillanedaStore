import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { vi } from 'vitest';
import { Registro } from './registro';

describe('Registro', () => {
  let component: Registro;
  let fixture: ComponentFixture<Registro>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Registro],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Registro);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  // =========================================
  // Pruebas de registro y validaciones
  // =========================================

  it('debe crearse correctamente', () => {
    expect(component).toBeTruthy();
  });

  it('debe iniciar con el formulario invalido', () => {
    expect(component.formulario.invalid).toBe(true);
  });

  it('debe rechazar un nombre demasiado corto', () => {
    component.formulario.controls.nombre.setValue('A');

    expect(component.formulario.controls.nombre.invalid).toBe(true);
  });

  it('debe rechazar un correo invalido', () => {
    component.formulario.controls.correo.setValue('correo123');

    expect(component.formulario.controls.correo.invalid).toBe(true);
  });

  it('debe rechazar una contrasena menor a 8 caracteres', () => {
    component.formulario.controls.contrasena.setValue('12345');

    expect(
      component.formulario.controls.contrasena.invalid
    ).toBe(true);
  });

  it('debe detectar contrasenas diferentes', () => {
    component.formulario.patchValue({
      nombre: 'Usuario Prueba',
      correo: 'prueba@example.com',
      contrasena: 'Prueba123',
      confirmarContrasena: 'Prueba456',
    });

    expect(
      component.formulario.hasError('contrasenasNoCoinciden')
    ).toBe(true);
  });

  it('debe aceptar un formulario con datos validos', () => {
    component.formulario.patchValue({
      nombre: 'Usuario Prueba',
      correo: 'prueba@example.com',
      contrasena: 'Prueba123',
      confirmarContrasena: 'Prueba123',
    });

    expect(component.formulario.valid).toBe(true);
  });

  // =========================================
  // Pruebas de visibilidad de contrasenas
  // =========================================

  it('debe iniciar con ambas contrasenas ocultas', () => {
    const elemento = fixture.nativeElement as HTMLElement;

    const contrasena = elemento.querySelector<HTMLInputElement>(
      '#contrasena'
    )!;

    const confirmacion = elemento.querySelector<HTMLInputElement>(
      '#confirmar-contrasena'
    )!;

    expect(component.mostrarContrasena()).toBe(false);
    expect(component.mostrarConfirmacion()).toBe(false);

    expect(contrasena.type).toBe('password');
    expect(confirmacion.type).toBe('password');
  });

  it('debe mostrar y ocultar la contrasena al pulsar el ojo', () => {
    const elemento = fixture.nativeElement as HTMLElement;

    const campo = elemento.querySelector<HTMLInputElement>(
      '#contrasena'
    )!;

    const boton = elemento.querySelector<HTMLButtonElement>(
      'button[aria-controls="contrasena"]'
    )!;

    boton.click();
    fixture.detectChanges();

    expect(component.mostrarContrasena()).toBe(true);
    expect(campo.type).toBe('text');

    expect(boton.getAttribute('aria-label')).toBe(
      'Ocultar contraseña'
    );

    boton.click();
    fixture.detectChanges();

    expect(component.mostrarContrasena()).toBe(false);
    expect(campo.type).toBe('password');

    expect(boton.getAttribute('aria-label')).toBe(
      'Mostrar contraseña'
    );
  });

  it('debe mostrar y ocultar la confirmacion de contrasena', () => {
    const elemento = fixture.nativeElement as HTMLElement;

    const campo = elemento.querySelector<HTMLInputElement>(
      '#confirmar-contrasena'
    )!;

    const boton = elemento.querySelector<HTMLButtonElement>(
      'button[aria-controls="confirmar-contrasena"]'
    )!;

    boton.click();
    fixture.detectChanges();

    expect(component.mostrarConfirmacion()).toBe(true);
    expect(campo.type).toBe('text');

    boton.click();
    fixture.detectChanges();

    expect(component.mostrarConfirmacion()).toBe(false);
    expect(campo.type).toBe('password');
  });

  it('debe controlar la visibilidad de los campos independientemente', () => {
    const elemento = fixture.nativeElement as HTMLElement;

    const contrasena = elemento.querySelector<HTMLInputElement>(
      '#contrasena'
    )!;

    const confirmacion = elemento.querySelector<HTMLInputElement>(
      '#confirmar-contrasena'
    )!;

    component.alternarContrasena();
    fixture.detectChanges();

    expect(component.mostrarContrasena()).toBe(true);
    expect(component.mostrarConfirmacion()).toBe(false);

    expect(contrasena.type).toBe('text');
    expect(confirmacion.type).toBe('password');

    component.alternarConfirmacion();
    component.alternarContrasena();

    fixture.detectChanges();

    expect(component.mostrarContrasena()).toBe(false);
    expect(component.mostrarConfirmacion()).toBe(true);

    expect(contrasena.type).toBe('password');
    expect(confirmacion.type).toBe('text');
  });

  it('debe conservar los valores al cambiar la visibilidad', () => {
    component.formulario.patchValue({
      contrasena: 'Prueba123',
      confirmarContrasena: 'Prueba123',
    });

    fixture.detectChanges();

    const elemento = fixture.nativeElement as HTMLElement;

    const contrasena = elemento.querySelector<HTMLInputElement>(
      '#contrasena'
    )!;

    const confirmacion = elemento.querySelector<HTMLInputElement>(
      '#confirmar-contrasena'
    )!;

    component.alternarContrasena();
    component.alternarConfirmacion();

    fixture.detectChanges();

    expect(contrasena.value).toBe('Prueba123');
    expect(confirmacion.value).toBe('Prueba123');

    component.alternarContrasena();
    component.alternarConfirmacion();

    fixture.detectChanges();

    expect(contrasena.value).toBe('Prueba123');
    expect(confirmacion.value).toBe('Prueba123');

    expect(
      component.formulario.controls.contrasena.value
    ).toBe('Prueba123');

    expect(
      component.formulario.controls.confirmarContrasena.value
    ).toBe('Prueba123');
  });

  it('no debe enviar el formulario al pulsar los ojos', () => {
    component.formulario.patchValue({
      nombre: 'Usuario Prueba',
      correo: 'prueba@example.com',
      contrasena: 'Prueba123',
      confirmarContrasena: 'Prueba123',
    });

    fixture.detectChanges();

    const registrar = vi
      .spyOn(component, 'registrar')
      .mockResolvedValue(undefined);

    const elemento = fixture.nativeElement as HTMLElement;

    const botonContrasena =
      elemento.querySelector<HTMLButtonElement>(
        'button[aria-controls="contrasena"]'
      )!;

    const botonConfirmacion =
      elemento.querySelector<HTMLButtonElement>(
        'button[aria-controls="confirmar-contrasena"]'
      )!;

    expect(botonContrasena.type).toBe('button');
    expect(botonConfirmacion.type).toBe('button');

    botonContrasena.click();
    botonConfirmacion.click();

    fixture.detectChanges();

    expect(registrar).not.toHaveBeenCalled();
    expect(component.guardando()).toBe(false);

    registrar.mockRestore();
  });
});