import { 
  Component, 
  AfterViewInit, 
  OnDestroy, 
  ViewChild, 
  ElementRef, 
  NgZone, 
  Input 
} from '@angular/core';

// --- CONFIGURACIÓN Y UTILIDADES ---
const CONFIGURACION = {
  cantidadLineas: 25,
  velocidadBase: 2,
  dispersionY: 60,
  radioActivacion: 160,
};

const PALETA = [
  [255, 255, 255], [255, 255, 255], [255, 255, 255],
  [220, 255, 225], [180, 230, 185], [76, 235, 91],
];

const aleatorio = (a: number, b: number) => a + Math.random() * (b - a);
const aleatorioInt = (a: number, b: number) => Math.floor(aleatorio(a, b + 1));

@Component({
  selector: 'app-animated-logo',
  standalone: true,
  templateUrl: './animated-logo.component.html',
  styleUrls: ['./animated-logo.component.css']
})
export class AnimatedLogoComponent implements AfterViewInit, OnDestroy {

  // ===== INPUTS PARA USAR DESDE AFUERA =====
  @Input() size: number = 120;
  @Input() showText: boolean = false;
  @Input() animate: boolean = true;
  // =========================================

  @ViewChild('canvasRef') canvasRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('logoRef') logoRef!: ElementRef<HTMLImageElement>;
  @ViewChild('contenedorRef') contenedorRef!: ElementRef<HTMLDivElement>;

  private ctx!: CanvasRenderingContext2D | null;
  private pool: any[] = [];
  private bursts: any[] = [];
  private ancho = 0;
  private alto = 0;
  private logoY = 0;
  private logoH = 0;
  private logoX = 0;
  private rafId = 0;
  private enfriamiento = false;
  
  private resizeObserver!: ResizeObserver;
  private mouseMoveListener!: (e: MouseEvent) => void;

  constructor(private ngZone: NgZone) {}

  ngAfterViewInit(): void {
    if (!this.animate) return; // 👈 Si animate es false no inicia animación

    const logoElement = this.logoRef.nativeElement;
    if (logoElement.complete) {
      this.iniciarSistema();
    } else {
      logoElement.addEventListener('load', () => this.iniciarSistema(), { once: true });
    }
  }

  ngOnDestroy(): void {
    if (this.rafId) cancelAnimationFrame(this.rafId);
    if (this.resizeObserver) this.resizeObserver.disconnect();
    if (this.mouseMoveListener && this.contenedorRef) {
      this.contenedorRef.nativeElement.removeEventListener('mousemove', this.mouseMoveListener);
    }
  }

  private iniciarSistema(): void {
    this.inicializarCanvas();
    this.configurarEventos();

    this.ngZone.runOutsideAngular(() => {
      this.bucle();
    });
  }

  private inicializarCanvas(): void {
    const canvas = this.canvasRef.nativeElement;
    const logo = this.logoRef.nativeElement;
    this.ctx = canvas.getContext('2d');

    const dpr = window.devicePixelRatio || 1;
    const rect = this.contenedorRef.nativeElement.getBoundingClientRect();
    this.ancho = rect.width;
    this.alto = rect.height;

    canvas.width = Math.round(this.ancho * dpr);
    canvas.height = Math.round(this.alto * dpr);
    this.ctx?.scale(dpr, dpr);

    const rectLogo = logo.getBoundingClientRect();
    const rectCanvas = canvas.getBoundingClientRect();
    this.logoY = rectLogo.top - rectCanvas.top;
    this.logoH = rectLogo.height;
    this.logoX = rectLogo.left - rectCanvas.left + rectLogo.width / 2;

    this.pool = this.crearPool(CONFIGURACION.cantidadLineas);
    this.pool.forEach((d) => {
      this.reiniciarDestello(d);
      d.x = aleatorio(-d.longitud, this.ancho + d.longitud);
    });
  }

  private bucle = (): void => {
    if (!this.ctx) return;

    this.ctx.clearRect(0, 0, this.ancho, this.alto);

    for (const d of this.pool) {
      if (!d.activo) continue;
      this.dibujarDestello(this.ctx, d);
      d.x += d.velocidad;
      if (d.x > d.xMax || d.x + d.longitud < d.xMin) {
        this.reiniciarDestello(d);
      }
    }

    for (let i = this.bursts.length - 1; i >= 0; i--) {
      const b = this.bursts[i];
      this.dibujarDestello(this.ctx, b);
      b.x += b.velocidad;
      b.alpha -= 0.04;
      if (b.alpha <= 0 || b.x > b.xMax || b.x + b.longitud < b.xMin) {
        this.bursts.splice(i, 1);
      }
    }

    this.rafId = requestAnimationFrame(this.bucle);
  };

  private reiniciarDestello(d: any): void {
    d.longitud = aleatorio(40, this.ancho * 0.55);
    d.grosor = aleatorio(0.5, 8);
    d.alpha = aleatorio(0.15, 0.9);
    d.color = PALETA[aleatorioInt(0, PALETA.length - 1)];
    d.y = aleatorio(0, this.alto);

    d.velocidad = aleatorio(0.8, 4.5) * CONFIGURACION.velocidadBase;
    d.x = -d.longitud;

    d.xMax = this.ancho + d.longitud + 10;
    d.xMin = -d.longitud - 10;
    d.activo = true;
  }

  private crearPool(cantidad: number): any[] {
    return Array.from({ length: cantidad }, () => ({
      x: 0, y: 0, longitud: 100, grosor: 1,
      velocidad: 1, alpha: 1, color: [255, 255, 255],
      activo: false, xMax: 0, xMin: 0,
    }));
  }

  private dibujarDestello(ctx: CanvasRenderingContext2D, d: any): void {
    const [r, g, b] = d.color;
    const x0 = d.x;
    const x1 = d.x + d.longitud;

    const grad = ctx.createLinearGradient(x0, 0, x1, 0);
    grad.addColorStop(0, `rgba(${r},${g},${b},0)`);
    grad.addColorStop(0.5, `rgba(${r},${g},${b},${d.alpha})`);
    grad.addColorStop(1, `rgba(${r},${g},${b},0)`);

    ctx.save();
    ctx.strokeStyle = grad;
    ctx.lineWidth = d.grosor;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x0, d.y);
    ctx.lineTo(x1, d.y);
    ctx.stroke();
    ctx.restore();
  }

  private configurarEventos(): void {
    this.resizeObserver = new ResizeObserver(() => {
      this.ngZone.runOutsideAngular(() => {
        cancelAnimationFrame(this.rafId);
        this.inicializarCanvas();
        this.bucle();
      });
    });

    this.resizeObserver.observe(this.contenedorRef.nativeElement);
  }
}