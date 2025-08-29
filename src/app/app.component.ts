import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, OnDestroy } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ZXingScannerModule } from '@zxing/ngx-scanner';
import { Html5Qrcode } from 'html5-qrcode';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ZXingScannerModule, CommonModule],
  template: `
    <div style="text-align:center; padding:20px;">
      <h2 style="color: #fff;">📷 QR / Barkod Tarayıcı</h2>
      <div id="reader" style="width: 300px; margin:auto;"></div>

      <p *ngIf="scannedResult" style="margin-top:20px; font-size:18px; color: #fff;">
        ✅ Okunan Kod: <b>{{ scannedResult }}</b>
      </p>
    </div>
  `
})
export class AppComponent implements AfterViewInit, OnDestroy {
  scannedResult: string | null = null;
  private html5QrCode: Html5Qrcode | null = null;

  ngAfterViewInit(): void {
    this.html5QrCode = new Html5Qrcode('reader');

    this.html5QrCode.start(
      { facingMode: { exact: "user" } }, // Arka kamera (telefon için)
      { fps: 10, qrbox: 350 },
      (decodedText) => {
        this.scannedResult = decodedText;
        console.log("Okunan kod:", decodedText);
      },
      (errorMessage) => {
        // Her frame’de okunamazsa hata gelebilir, normaldir
      }
    ).catch(err => console.error("Kamera başlatılamadı:", err));
  }

  ngOnDestroy(): void {
    if (this.html5QrCode) {
      this.html5QrCode.stop().catch(err => console.error("Durdurulamadı:", err));
    }
  }
}
