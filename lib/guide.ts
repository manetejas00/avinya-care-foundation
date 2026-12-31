interface GuideSection {
  heading: string;
  item: string;
}

export const GUIDE_INTRO =
  'Early detection drastically improves treatment outcomes. Download or review our clinical checklist aligned with Tata Memorial Centre & ICMR guidelines for routine self-exams and diagnostic screenings in India.';

export const GUIDE_SECTIONS: GuideSection[] = [
  {
    heading: 'Breast screening',
    item: 'Monthly self-exam; clinical breast exam annually from age 30; mammogram every 2 years from age 40.',
  },
  {
    heading: 'Cervical screening',
    item: 'Pap test / VIA screening every 3–5 years for women aged 30–65.',
  },
  {
    heading: 'Oral screening',
    item: 'Annual visual oral examination for tobacco users and high-risk individuals.',
  },
  {
    heading: 'Colorectal screening',
    item: 'Stool test (FIT) / colonoscopy screening starting at age 45.',
  },
];

export const GUIDE_DISCLAIMER =
  'Educational content only; not a diagnosis or a substitute for professional medical advice. Discuss screening choices with a qualified clinician.';

export function printGuide(topic: string) {
  const printable = document.getElementById('guide-print-area');
  if (!printable) return;
  const win = window.open('', '_blank', 'width=720,height=900');
  if (!win) {
    window.print();
    return;
  }
  const content = printable.innerHTML;
  win.document.write(`<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${topic} — Avinya Care Foundation</title>
  <style>
    body{font-family:Georgia,'Times New Roman',serif;color:#12203a;margin:40px;line-height:1.6}
    h1{font-size:26px;margin:0 0 6px}
    h2{font-size:16px;margin:22px 0 4px;letter-spacing:.06em;text-transform:uppercase;color:#145b45}
    .brand{display:flex;align-items:center;gap:12px;border-bottom:2px solid #0a1730;padding-bottom:14px;margin-bottom:20px}
    .brand img{width:46px;height:46px}
    .note{margin-top:26px;padding-top:12px;border-top:1px solid #d9d2c4;font-size:12px;color:#566176}
    li{margin-bottom:8px}
  </style></head><body>${content}<div class="note">Avinya Care Foundation · +91 744 744 1116 · info@avinyacarefoundation.org</div></body></html>`);
  win.document.close();
  win.focus();
  setTimeout(() => win.print(), 300);
}
