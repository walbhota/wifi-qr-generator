import { Component } from '@angular/core';
import { QrCodeService } from './qr-code.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  showQr: boolean = false;
  title: string = 'wifi-qr-generator';
  ssid: string = '';
  password: string = '';
  security: string = 'WPA';
  qrData: string = '';
  logoFile: File | null = null;
  logoPreview: string | null = null;
  logoSize: number = 20;


  updateQrData() {
    this.showQr = true;
    let type = this.security;
    let password = this.password;
    if (type === 'WPA2-Personal' || type === 'WPA3-Personal') {
      type = 'WPA';
    }
    if (type === 'None') {
      type = 'nopass';
      password = '';
    }
    const data = `WIFI:S:${this.ssid};T:${type};P:${password};;`;
  this.qrData = data;
  }

  constructor(private qrCodeService: QrCodeService) {
  this.updateQrData();
  }

  onLogoFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input && input.files && input.files[0]) {
      const file = input.files[0];
      this.logoFile = file;
      const reader = new FileReader();
      reader.onload = () => {
        this.logoPreview = reader.result as string;
        this.updateQrData();
      };
      reader.readAsDataURL(file);
    }
  }

  getLogoDataUrl(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  downloadQRCode() {
    debugger;
    // Download the generated QR code image
    const link = document.createElement('a');
    link.href = this.qrData;
    link.download = 'wifi-qr-code.png';
    link.click();
  }
}