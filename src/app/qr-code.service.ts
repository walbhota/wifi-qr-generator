import { Injectable } from '@angular/core';
import QRious from 'qrious';

@Injectable({
  providedIn: 'root'
})
export class QrCodeService {
  async generateQRCode(text: string, logoSrc?: string, logoSizeRatio: number = 0.2): Promise<string> {
    const canvas = document.createElement('canvas');
    const qr = new QRious({
      element: canvas,
      value: text,
      size: 300,
      level: 'H'
    });
    if (!logoSrc) {
      return canvas.toDataURL('image/png');
    }
    try {
      const logoImage = await this.loadImage(logoSrc);
      const ctx = canvas.getContext('2d');
      if (ctx) {
        const canvasSize = canvas.width;
        const logoSize = canvasSize * logoSizeRatio;
        const logoX = (canvasSize - logoSize) / 2;
        const logoY = (canvasSize - logoSize) / 2;
        ctx.drawImage(logoImage, logoX, logoY, logoSize, logoSize);
      }
    } catch (error) {
      console.error('Error loading or drawing logo:', error);
    }
    return canvas.toDataURL('image/png');
  }
  private loadImage(src: string): Promise<HTMLImageElement> {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = 'Anonymous';
      img.onload = () => resolve(img);
      img.onerror = (err) => reject(err);
      img.src = src;
    });
  }
}
