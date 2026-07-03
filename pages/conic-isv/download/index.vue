<template>
  <div>
    <section class="conic-download-hero">
      <div class="container">
        <div class="row justify-content-center text-center">
          <div class="col-lg-8">
            <p class="conic-download-eyebrow">Free Trial — No License Required to Start</p>
            <h1 class="conic-download-title">Download Conic ERP</h1>
            <p class="conic-download-desc">
              Full-featured Point of Sale, inventory management, accounting, and cash drawer control —
              all in one Windows desktop application. Install in minutes, no internet required to run.
            </p>
            <div class="conic-download-actions">
              <a
                href="https://github.com/shweiki/conic-erp/releases/download/v1.0.2/Conic-ERP-Setup-1.0.2.exe"
                class="conic-btn-primary"
                target="_blank"
                rel="noopener"
              >
                <i class="ion-ios-cloud-download-outline" />
                Download for Windows — v1.0.2
              </a>
              <a href="/conic-isv/contact-us" class="conic-btn-secondary">
                Need help? Contact us
              </a>
            </div>
            <p class="conic-download-note">Windows 10 / 11 · 64-bit · ~120 MB installer</p>
          </div>
        </div>
      </div>
    </section>

    <section class="conic-download-steps">
      <div class="container">
        <div class="row justify-content-center">
          <div class="col-lg-8">
            <h2 class="conic-steps-title">Get up and running in 3 steps</h2>
            <div class="conic-steps">
              <div class="conic-step">
                <div class="conic-step-number">1</div>
                <div class="conic-step-body">
                  <h5>Download the installer</h5>
                  <p>Click the button above to download <strong>Conic-ERP-Setup-1.0.2.exe</strong> directly. The file is ~120 MB.</p>
                </div>
              </div>
              <div class="conic-step">
                <div class="conic-step-number">2</div>
                <div class="conic-step-body">
                  <h5>Run the installer</h5>
                  <p>Double-click the installer and follow the on-screen steps. Conic installs a local server and the desktop app together — no separate database setup needed for evaluation.</p>
                </div>
              </div>
              <div class="conic-step">
                <div class="conic-step-number">3</div>
                <div class="conic-step-body">
                  <h5>Launch and log in</h5>
                  <p>Open Conic ERP from your desktop. Log in with the default credentials provided during setup and start exploring. Connect your receipt printer and cash drawer from the Settings screen.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="conic-download-requirements">
      <div class="container">
        <div class="row justify-content-center">
          <div class="col-lg-8">
            <h2 class="conic-steps-title">System requirements</h2>
            <div class="row">
              <div class="col-md-6">
                <ul class="conic-req-list">
                  <li><i class="ion-ios-checkmark-circle conic-req-icon" /> Windows 10 or 11 (64-bit)</li>
                  <li><i class="ion-ios-checkmark-circle conic-req-icon" /> 4 GB RAM minimum (8 GB recommended)</li>
                  <li><i class="ion-ios-checkmark-circle conic-req-icon" /> 500 MB free disk space</li>
                </ul>
              </div>
              <div class="col-md-6">
                <ul class="conic-req-list">
                  <li><i class="ion-ios-checkmark-circle conic-req-icon" /> Receipt printer (ESC/POS compatible)</li>
                  <li><i class="ion-ios-checkmark-circle conic-req-icon" /> Cash drawer via COM port (optional)</li>
                  <li><i class="ion-ios-checkmark-circle conic-req-icon" /> Barcode scanner USB (optional)</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="conic-download-cta">
      <div class="container">
        <div class="row justify-content-center text-center">
          <div class="col-lg-6">
            <h3>Questions before you download?</h3>
            <p>Our team is happy to walk you through the setup or answer any questions about your specific hardware.</p>
            <a href="/conic-isv/contact-us" class="button iq-mt-15">Contact Us</a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  layout: 'ConicIsv',
  head () {
    return {
      title: 'Download Conic ERP — Free Trial',
      meta: [
        { hid: 'description', name: 'description', content: 'Download Conic ERP — a full-featured Point of Sale, inventory, and accounting system for Windows. Free trial, no internet required.' }
      ]
    }
  }
}
</script>

<style scoped>
/* Hero */
.conic-download-hero {
  padding: 100px 0 64px;
  background: linear-gradient(135deg, #0d1b2a 0%, #1a3a5c 100%);
  color: #fff;
}
.conic-download-eyebrow {
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 3px;
  text-transform: uppercase;
  opacity: 0.65;
  margin-bottom: 16px;
}
.conic-download-title {
  font-size: 3rem;
  font-weight: 800;
  line-height: 1.1;
  margin-bottom: 20px;
}
.conic-download-desc {
  font-size: 1.1rem;
  line-height: 1.75;
  opacity: 0.85;
  max-width: 600px;
  margin: 0 auto 36px;
}
.conic-download-actions {
  display: flex;
  gap: 16px;
  justify-content: center;
  flex-wrap: wrap;
  margin-bottom: 16px;
}
.conic-btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background: #4ac4f3;
  color: #0d1b2a;
  font-weight: 700;
  font-size: 1rem;
  padding: 14px 32px;
  border-radius: 8px;
  text-decoration: none;
  transition: background 0.2s, transform 0.15s;
}
.conic-btn-primary i {
  font-size: 1.3rem;
}
.conic-btn-primary:hover {
  background: #72d4f8;
  transform: translateY(-1px);
  color: #0d1b2a;
  text-decoration: none;
}
.conic-btn-secondary {
  display: inline-flex;
  align-items: center;
  color: rgba(255,255,255,0.8);
  font-weight: 500;
  font-size: 0.95rem;
  padding: 14px 24px;
  border-radius: 8px;
  border: 1px solid rgba(255,255,255,0.25);
  text-decoration: none;
  transition: border-color 0.2s, color 0.2s;
}
.conic-btn-secondary:hover {
  border-color: rgba(255,255,255,0.6);
  color: #fff;
  text-decoration: none;
}
.conic-download-note {
  font-size: 0.8rem;
  opacity: 0.5;
  margin-top: 8px;
}

/* Steps */
.conic-download-steps {
  padding: 80px 0;
  background: #fff;
}
.conic-steps-title {
  font-size: 1.8rem;
  font-weight: 700;
  text-align: center;
  margin-bottom: 48px;
  color: #0d1b2a;
}
.conic-steps {
  display: flex;
  flex-direction: column;
  gap: 32px;
}
.conic-step {
  display: flex;
  gap: 24px;
  align-items: flex-start;
}
.conic-step-number {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: #4ac4f3;
  color: #0d1b2a;
  font-size: 1.3rem;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.conic-step-body h5 {
  font-weight: 700;
  margin-bottom: 6px;
  color: #0d1b2a;
}
.conic-step-body p {
  color: #6b7280;
  margin: 0;
  line-height: 1.65;
}

/* Requirements */
.conic-download-requirements {
  padding: 64px 0;
  background: #f8fafc;
}
.conic-req-list {
  list-style: none;
  padding: 0;
  margin: 0;
}
.conic-req-list li {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 0.95rem;
  color: #374151;
  padding: 8px 0;
  border-bottom: 1px solid #e5e7eb;
}
.conic-req-list li:last-child {
  border-bottom: none;
}
.conic-req-icon {
  color: #4ac4f3;
  font-size: 1.1rem;
  flex-shrink: 0;
}

/* CTA */
.conic-download-cta {
  padding: 80px 0;
  background: #fff;
}
.conic-download-cta h3 {
  font-size: 1.6rem;
  font-weight: 700;
  margin-bottom: 12px;
  color: #0d1b2a;
}
.conic-download-cta p {
  color: #6b7280;
  line-height: 1.65;
}
</style>
