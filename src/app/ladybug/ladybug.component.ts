import {
  Component,
  computed,
  HostListener,
  OnDestroy,
  OnInit,
  signal,
} from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter, Subscription } from 'rxjs';

type SplatColor = 'purple' | 'yellow' | 'blue' | 'pink' | 'green' | 'orange';

@Component({
  selector: 'app-ladybug',
  standalone: true,
  imports: [],
  templateUrl: './ladybug.component.html',
  styleUrl: './ladybug.component.scss',
})
export class LadybugComponent implements OnInit, OnDestroy {
  bugX = signal(300);
  bugY = signal(300);
  bugAngle = signal(0);

  isVisible = signal(true);
  showReport = signal(false);

  // Dynamic forensic report state
  bugsCaught = signal(0);
  formattedCaseNumber = computed(() =>
    String(Math.max(1, this.bugsCaught())).padStart(3, '0'),
  );
  currentCrime = signal('Crawling without authorization');

  // Splat state
  showSplat = signal(false);
  splatX = signal(300);
  splatY = signal(300);
  splatColor = signal<SplatColor>('yellow');

  private animationFrame?: number;
  private directionTimer?: ReturnType<typeof setTimeout>;
  private reportTimer?: ReturnType<typeof setTimeout>;
  private splatTimer?: ReturnType<typeof setTimeout>;
  private routerSubscription?: Subscription;

  private x = 300;
  private y = 300;
  private angle = 0;
  private targetAngle = 0;
  private speed = 0.45;
  private targetSpeed = 0.45;
  private lastTime = 0;

  private readonly splatColors: SplatColor[] = [
    'yellow',
    'purple',
    'blue',
    'pink',
    'green',
    'orange',
  ];

  private readonly devCrimes: string[] = [
    'Unsubscribed RxJS observable',
    'z-index: 999999 in production',
    'Mutating signal state directly',
    'Missing track expression in @for',
    'Console.log left in prod build',
    'Crawling without authorization',
  ];

  constructor(private router: Router) {}

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    if (this.showReport()) {
      this.closeReport();
    }
  }

  ngOnInit() {
    if (typeof window === 'undefined') return;

    // Respect user reduced-motion accessibility preference
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReducedMotion) {
      this.isVisible.set(false);
      return;
    }

    this.startBug();

    this.routerSubscription = this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe(() => {
        this.resetBug();
      });
  }

  ngOnDestroy() {
    this.stopCrawling();
    if (this.directionTimer) clearTimeout(this.directionTimer);
    if (this.reportTimer) clearTimeout(this.reportTimer);
    if (this.splatTimer) clearTimeout(this.splatTimer);
    this.routerSubscription?.unsubscribe();
  }

  catchBug() {
    if (!this.isVisible()) return;

    this.bugsCaught.update((count) => count + 1);
    this.splatX.set(this.bugX());
    this.splatY.set(this.bugY());

    const randomColor =
      this.splatColors[Math.floor(Math.random() * this.splatColors.length)];
    const randomCrime =
      this.devCrimes[Math.floor(Math.random() * this.devCrimes.length)];

    this.splatColor.set(randomColor);
    this.currentCrime.set(randomCrime);
    this.showSplat.set(true);

    this.isVisible.set(false);
    this.stopCrawling();

    if (this.directionTimer) {
      clearTimeout(this.directionTimer);
    }

    this.reportTimer = setTimeout(() => {
      this.showReport.set(true);
    }, 650);

    this.splatTimer = setTimeout(() => {
      this.showSplat.set(false);
    }, 1500);
  }

  closeReport() {
    this.showReport.set(false);
  }

  private resetBug() {
    if (typeof window === 'undefined') return;

    if (this.reportTimer) clearTimeout(this.reportTimer);
    if (this.splatTimer) clearTimeout(this.splatTimer);
    if (this.directionTimer) clearTimeout(this.directionTimer);

    this.showReport.set(false);
    this.showSplat.set(false);
    this.isVisible.set(true);

    this.x = window.innerWidth * (0.25 + Math.random() * 0.5);
    this.y = window.innerHeight * (0.25 + Math.random() * 0.5);
    this.angle = Math.random() * Math.PI * 2;
    this.targetAngle = this.angle;
    this.speed = 0.45;
    this.targetSpeed = 0.45;

    this.bugX.set(this.x);
    this.bugY.set(this.y);
    this.bugAngle.set((this.angle * 180) / Math.PI + 90);

    this.chooseNewDirection();
    this.startCrawling();
  }

  private startBug() {
    this.x = window.innerWidth * 0.72;
    this.y = window.innerHeight * 0.55;

    this.bugX.set(this.x);
    this.bugY.set(this.y);

    this.chooseNewDirection();
    this.startCrawling();
  }

  private startCrawling() {
    this.stopCrawling();
    this.lastTime = performance.now();
    this.animationFrame = requestAnimationFrame((time) =>
      this.animateBug(time),
    );
  }

  private stopCrawling() {
    if (this.animationFrame !== undefined) {
      cancelAnimationFrame(this.animationFrame);
      this.animationFrame = undefined;
    }
  }

  private animateBug(time: number) {
    if (!this.isVisible() || this.showReport()) {
      return;
    }

    const delta = Math.min((time - this.lastTime) / 16.67, 2);
    this.lastTime = time;

    this.updateDirection();
    this.updateSpeed();

    this.x += Math.cos(this.angle) * this.speed * delta;
    this.y += Math.sin(this.angle) * this.speed * delta;

    this.handleEdges();

    this.bugX.set(this.x);
    this.bugY.set(this.y);
    this.bugAngle.set((this.angle * 180) / Math.PI + 90);

    this.animationFrame = requestAnimationFrame((nextTime) =>
      this.animateBug(nextTime),
    );
  }

  private chooseNewDirection() {
    const gentleTurn = (Math.random() - 0.5) * (Math.PI / 2);
    this.targetAngle = this.angle + gentleTurn;
    this.targetSpeed = 0.35 + Math.random() * 0.35;

    const delay = 1800 + Math.random() * 3000;
    this.directionTimer = setTimeout(() => {
      if (this.isVisible() && !this.showReport()) {
        this.chooseNewDirection();
      }
    }, delay);
  }

  private updateDirection() {
    let difference = this.targetAngle - this.angle;
    while (difference > Math.PI) difference -= Math.PI * 2;
    while (difference < -Math.PI) difference += Math.PI * 2;
    this.angle += difference * 0.02;
  }

  private updateSpeed() {
    const difference = this.targetSpeed - this.speed;
    this.speed += difference * 0.015;
  }

  private handleEdges() {
    const margin = 45;
    const width = window.innerWidth;
    const height = window.innerHeight;

    if (this.x < margin) this.targetAngle = 0;
    if (this.x > width - margin) this.targetAngle = Math.PI;
    if (this.y < margin) this.targetAngle = Math.PI / 2;
    if (this.y > height - margin) this.targetAngle = -Math.PI / 2;

    this.x = Math.max(margin, Math.min(width - margin, this.x));
    this.y = Math.max(margin, Math.min(height - margin, this.y));
  }
}
