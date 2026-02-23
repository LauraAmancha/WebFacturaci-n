import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReporteComponent } from './reporte'; // 1. Nombre de clase corregido
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

describe('ReporteComponent', () => {
  let component: ReporteComponent;
  let fixture: ComponentFixture<ReporteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      // 2. Importamos el componente Standalone
      imports: [ReporteComponent],
      // 3. Proveemos el cliente HTTP para que la prueba no falle al buscar el servicio
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    })
      .compileComponents();

    fixture = TestBed.createComponent(ReporteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
