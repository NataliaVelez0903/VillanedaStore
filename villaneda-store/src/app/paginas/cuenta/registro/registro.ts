import { Component, inject, signal } from '@angular/core';
import { AuthService } from '../../../nucleo/servicios/auth.service';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { contrasenasCoinciden } from '../../../nucleo/validadores/contrasenas-coinciden';
import { RouterLink } from '@angular/router';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-registro',
  styleUrl: './registro.css',
  templateUrl: './registro.html',
})
export class Registro {
  private readonly constructorFormulario = inject(FormBuilder);
  private readonly autenticacion = inject(AuthService);

  readonly guardando = signal(false);
  readonly mensajeExito = signal('');
  readonly mensajeError = signal('');

  // Control de visibilidad de las contraseñas.
  readonly mostrarContrasena = signal(false);
  readonly mostrarConfirmacion = signal(false);

  readonly formulario = this.constructorFormulario.nonNullable.group(
    {
      nombre: ['', [Validators.required, Validators.minLength(2)]],
      correo: ['', [Validators.required, Validators.email]],
      contrasena: ['', [Validators.required, Validators.minLength(8)]],
      confirmarContrasena: ['', Validators.required],
    },
    {
      validators: contrasenasCoinciden(
        'contrasena',
        'confirmarContrasena',
      ),
    },
  );

  alternarContrasena(): void {
    this.mostrarContrasena.update(valor => !valor);
  }

  alternarConfirmacion(): void {
    this.mostrarConfirmacion.update(valor => !valor);
  }

  async registrar(): Promise<void> {
    if (this.guardando()) return;

    this.mensajeExito.set('');
    this.mensajeError.set('');

    this.formulario.patchValue({
      nombre: this.formulario.controls.nombre.value.trim(),
      correo: this.formulario.controls.correo.value.trim(),
    });

    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    this.guardando.set(true);

    try {
      const { nombre, correo, contrasena } = this.formulario.getRawValue();

      const resultado = await this.autenticacion.registrar({
        nombre,
        correo,
        contrasena,
      });

      if (resultado.exito) {
        this.mensajeExito.set(resultado.mensaje);
        this.formulario.reset();

        // Volver a ocultar las contraseñas.
        this.mostrarContrasena.set(false);
        this.mostrarConfirmacion.set(false);
      } else {
        this.mensajeError.set(resultado.mensaje);
      }
    } catch {
      this.mensajeError.set(
        'No pudimos crear la cuenta. Inténtalo de nuevo.',
      );
    } finally {
      this.guardando.set(false);
    }
  }
}