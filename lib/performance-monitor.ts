/**
 * Adaptive Performance Monitoring System
 *
 * Tracks sustained FPS and steps down WebGL complexity cleanly (Tier 3 -> 2 -> 1)
 * while NEVER auto-killing live WebGL down to Tier 0 static fallback on transient
 * shader-compile stalls, Low Power Mode, or tab throttling.
 */

import { getQualitySettings, setQualityTier, type QualityTier } from './gpu-detection';

interface PerformanceMetrics {
  fps: number;
  avgFPS: number;
  minFPS: number;
  maxFPS: number;
  frameTime: number;
  memoryUsage?: number;
  drawCalls?: number;
}

class PerformanceMonitor {
  private fpsHistory: number[] = [];
  private readonly historySize = 90;
  private lastFrameTime = performance.now();
  private startedAt = 0;
  private frameCount = 0;
  private currentFPS = 60;
  private isMonitoring = false;
  private autoAdjust = true;
  private qualityAdjustmentCooldown = 0;
  private readonly cooldownDuration = 6000;
  private readonly warmupDuration = 4000;

  // Thresholds for stepping down high tiers (3 -> 2 -> 1); floor stays at Tier 1.
  private readonly targetFPS = 24;
  private readonly criticalFPS = 12;
  private readonly checkInterval = 90;

  start(autoAdjust = true): void {
    if (this.isMonitoring) return;

    const now = performance.now();
    this.isMonitoring = true;
    this.autoAdjust = autoAdjust;
    this.lastFrameTime = now;
    this.startedAt = now;
    this.fpsHistory = [];
    this.frameCount = 0;
    this.qualityAdjustmentCooldown = now;
  }

  stop(): void {
    this.isMonitoring = false;
  }

  update(_deltaTime: number): PerformanceMetrics {
    if (!this.isMonitoring) {
      return this.getMetrics();
    }

    const currentTime = performance.now();
    const frameTime = currentTime - this.lastFrameTime;
    this.lastFrameTime = currentTime;

    // Ignore tab-switch pauses (> 500ms single delta) so backgrounding never biases FPS.
    if (frameTime > 0 && frameTime < 500) {
      const fps = 1000 / frameTime;
      this.currentFPS = fps;
      this.fpsHistory.push(fps);
      if (this.fpsHistory.length > this.historySize) {
        this.fpsHistory.shift();
      }
      this.frameCount++;

      if (this.autoAdjust && this.frameCount % this.checkInterval === 0) {
        this.checkPerformance();
      }
    }

    return this.getMetrics();
  }

  getMetrics(): PerformanceMetrics {
    const avgFPS =
      this.fpsHistory.length > 0
        ? this.fpsHistory.length / this.fpsHistory.reduce((sum, fps) => sum + 1 / fps, 0)
        : 60;
    const minFPS = this.fpsHistory.length > 0 ? Math.min(...this.fpsHistory) : 60;
    const maxFPS = this.fpsHistory.length > 0 ? Math.max(...this.fpsHistory) : 60;
    const frameTime = this.currentFPS > 0 ? 1000 / this.currentFPS : 16.67;

    let memoryUsage: number | undefined;
    if (
      'memory' in performance &&
      (performance as { memory?: { usedJSHeapSize: number } }).memory
    ) {
      const memory = (performance as { memory: { usedJSHeapSize: number } }).memory;
      memoryUsage = memory.usedJSHeapSize / 1048576;
    }

    return {
      fps: this.currentFPS,
      avgFPS,
      minFPS,
      maxFPS,
      frameTime,
      memoryUsage,
    };
  }

  private checkPerformance(): void {
    const now = performance.now();
    if (now - this.startedAt < this.warmupDuration) return;
    if (now - this.qualityAdjustmentCooldown < this.cooldownDuration) return;

    const metrics = this.getMetrics();
    const currentSettings = getQualitySettings();

    // Never auto-drop below Tier 1 (live WebGL floor); Tier 0 is reserved for
    // explicit user Still visual, reduced motion, missing WebGL2, or lost context.
    if (currentSettings.tier <= 1) return;

    if (metrics.avgFPS < this.criticalFPS || metrics.avgFPS < this.targetFPS) {
      const newTier = Math.max(1, currentSettings.tier - 1) as QualityTier;
      this.adjustQuality(newTier, metrics.avgFPS < this.criticalFPS ? 'critical' : 'low');
    }
  }

  private adjustQuality(newTier: QualityTier, reason: 'critical' | 'low'): void {
    const currentSettings = getQualitySettings();
    if (newTier === currentSettings.tier) return;

    setQualityTier(newTier);
    this.qualityAdjustmentCooldown = performance.now();

    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('quality-adjusted', {
          detail: {
            oldTier: currentSettings.tier,
            newTier,
            reason,
            metrics: this.getMetrics(),
          },
        }),
      );
    }
  }

  reset(): void {
    this.fpsHistory = [];
    this.frameCount = 0;
    this.lastFrameTime = performance.now();
    this.startedAt = performance.now();
  }
}

export const performanceMonitor = new PerformanceMonitor();
