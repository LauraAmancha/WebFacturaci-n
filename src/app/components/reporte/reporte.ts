import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api';
import * as pdfMake from 'pdfmake/build/pdfmake';
import * as pdfFonts from 'pdfmake/build/vfs_fonts';

const pdf: any = (pdfMake as any).default || pdfMake;
const fonts: any = (pdfFonts as any).default || pdfFonts;
pdf.vfs = fonts.pdfMake ? fonts.pdfMake.vfs : fonts.vfs;

@Component({
  selector: 'app-reporte',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './reporte.html',
  styleUrls: ['./reporte.css']
})
export class ReporteComponent implements OnInit {
  datos: any[] = [];

  constructor(private apiService: ApiService) {}

  // Se ejecuta al cargar el componente para traer datos de la API (Web 2.0)
  ngOnInit(): void {
    this.apiService.obtenerDatos().subscribe(respuesta => {
      this.datos = respuesta;
    });
  }

  // Función para activar la ventana de impresión del navegador
  imprimirPantalla(): void {
    window.print();
  }

  // Función para generar la factura mediante JavaScript y pdfMake
  generarFactura(): void {
    const docDefinition: any = {
      content: [
        { text: 'FACTURA ELECTRÓNICA', fontSize: 22, bold: true, alignment: 'center', margin: [0, 0, 0, 10] },
        { text: 'UNIANDES - TAREA PROGRAMACIÓN WEB', alignment: 'center', margin: [0, 0, 0, 20] },

        {
          columns: [
            { text: 'Factura N°: 001-010-00055\nFecha: 22/02/2026', width: '*' },
            { text: 'RUC: 1790001234001\nQuito - Ecuador', width: '*', alignment: 'right' }
          ],
          margin: [0, 0, 0, 20]
        },

        { text: 'Detalle de Productos:', bold: true, margin: [0, 10, 0, 5] },
        {
          table: {
            headerRows: 1,
            widths: ['*', 'auto', 'auto', 'auto'],
            body: [
              [{ text: 'Descripción', bold: true, fillColor: '#eeeeee' }, { text: 'Cant.', bold: true, fillColor: '#eeeeee' }, { text: 'P. Unitario', bold: true, fillColor: '#eeeeee' }, { text: 'Total', bold: true, fillColor: '#eeeeee' }],
              ['Desarrollo de Módulo PDF (JavaScript)', '1', '$ 350.00', '$ 350.00'],
              ['Implementación API REST (Web 2.0)', '2', '$ 75.00', '$ 150.00'],
              ['Soporte Técnico Especializado', '1', '$ 50.00', '$ 50.00'],
              // Totales finales de la factura
              [{ text: 'SUBTOTAL', colSpan: 3, alignment: 'right', bold: true }, {}, {}, '$ 550.00'],
              [{ text: 'IVA (15%)', colSpan: 3, alignment: 'right', bold: true }, {}, {}, '$ 82.50'],
              [{ text: 'TOTAL A PAGAR', colSpan: 3, alignment: 'right', bold: true, fontSize: 14 }, {}, {}, { text: '$ 632.50', bold: true, fontSize: 14 }]
            ]
          },
          layout: 'lightHorizontalLines'
        },
        { text: '\n\nDocumento generado dinámicamente desde Angular.', alignment: 'center', italics: true }
      ]
    };

    // Fuerza la descarga del reporte en formato PDF
    pdf.createPdf(docDefinition).download('factura.pdf');
  }
}
