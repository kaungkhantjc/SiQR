![Social Card](https://github.com/kaungkhantjc/SiQR/blob/main/art/socialcard.png)

# SiQR

စက်သုံးဆီဆိုင်များတွင် QR Code အလွယ်တကူ Scan ဖတ်နိုင်ရန်အတွက် ပုံရိပ်ကြည်လင်ပြတ်သားသော QR Code များအဖြစ် ပြောင်းလဲပေးနိုင်သည့် Web App ဖြစ်ပါသည်။

<a href="https://github.com/kaungkhantjc/SiQR/actions/workflows/deploy.yml">
  <img src="https://github.com/kaungkhantjc/SiQR/actions/workflows/deploy.yml/badge.svg" alt="Deploy to GitHub Pages" />
</a>
<img src="https://img.shields.io/badge/license-Apache%202.0-blue.svg" alt="License: Apache 2.0" />

[kaungkhantjc.github.io/SiQR](https://kaungkhantjc.github.io/SiQR/)

## Features

- **Scan ဖတ်နည်းမျိုးစုံ**: Gallery မှ ပုံရွေးခြင်း၊ Camera ဖြင့် တိုက်ရိုက်ဖတ်ခြင်း (သို့) စာသားဖြင့် တိုက်ရိုက်ထည့်ခြင်းများ ပြုလုပ်နိုင်ပါသည်။
- **စိတ်ကြိုက်ပုံစံပြောင်းလဲခြင်း**: QR Code ၏ အရောင်၊ အစက်အပြောက်ပုံစံ (Dots Style) နှင့် Corner ပုံစံများကို စိတ်ကြိုက် ပြင်ဆင်နိုင်ပါသည်။
- **မြန်မာဖောင့်ရွေးချယ်မှု**: မြန်မာဖောင့် အမျိုးမျိုးကို စိတ်ကြိုက်ရွေးချယ် အသုံးပြုနိုင်ပါသည်။
- **ကြည်လင်ပြတ်သားသော ပုံရိပ်**: ဆီဆိုင်များရှိ စက်များတွင် အလွယ်တကူ ဖတ်နိုင်ရန် High-Fidelity PNG ပုံရိပ်အဖြစ် သိမ်းဆည်းနိုင်ပါသည်။
- **မှတ်ဉာဏ်စနစ်**: သင်ရွေးချယ်ထားသော Font နှင့် QR Styling များကို Browser တွင် အလိုအလျောက် မှတ်သားထားပေးပါသည်။

## Tech Stack

- **Runtime**: [Bun](https://bun.sh/)
- **Framework**: [React](https://react.dev/) (Vite)
- **Optimization**: React Compiler
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) + [Shadcn UI](https://ui.shadcn.com/)
- **Core Libraries**:
  - [qr-code-styling](https://github.com/kozakdenys/qr-code-styling) - High-quality QR Generator
  - [qr-scanner](https://github.com/nimiq/qr-scanner) - Fast QR Scanner
  - [modern-screenshot](https://github.com/qq15725/modern-screenshot) - High-resolution image export
  - [myanmar-unicode-fonts](https://github.com/saturngod/myanmar-unicode-fonts) - Comprehensive Myanmar font catalog

## Development

```bash
# Install dependencies
bun install

# Run development server
bun run dev

# Build for production
bun run build
```

## Deployment

This project is automatically deployed to GitHub Pages on every push to main via GitHub Actions.

To set up GitHub Pages for your own fork:

1. Go to your repository → Settings → Pages
2. Under Source, select GitHub Actions
3. Push to main — the workflow will build and deploy automatically

## License

SiQR is licensed under the [Apache 2.0 License](LICENSE).

```
Copyright 2026 Kaung Khant Kyaw and contributors.

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.
```
