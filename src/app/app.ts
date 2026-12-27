import { Component, DOCUMENT, inject, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Component({ selector: 'app-root', templateUrl: './app.html' })
export class App {
  doc = inject(DOCUMENT);
  en = this.doc.location.pathname.startsWith('/en');
  t = (ar: string, en: string) => (this.en ? en : ar);
  menu = signal(false);

  slide = signal(0);

  focus = new URLSearchParams(this.doc.location.search).get('focus');
  focusUrl() {
    return this.link('demo') + '?focus=' + encodeURIComponent(this.selected()[1]);
  }
  pathname = this.doc.location.pathname;
  page = this.pathname.split('/')[2] || '';
  lang = this.en ? 'en' : 'ar';
  root = '/' + this.lang;
  link = (page: string) => this.root + (page ? '/' + page : '');
  asset = (name: string) => '/' + name;
  icon = (name: string) => 'url(' + this.asset('icons/' + name + '.svg') + ')';
  nav = [
    ['', 'الرئيسية', 'Home'],
    ['modules', 'وحدات النظام', 'Modules'],
    ['integrations', 'التكاملات', 'Integrations'],
    ['tour', 'جولة في النظام', 'Product tour'],
    ['faq', 'الأسئلة الشائعة', 'FAQ'],
    ['demo', 'احجز عرضًا', 'Request a demo'],
  ];
  info = [
    ['', '', '', ''],
    [
      'وحدات فين كير',
      'VeinCare modules',
      'استكشف 18 وحدة لإدارة المواعيد والتخصصات الطبية ومتابعة الإيرادات.',
      'Explore 18 modules for patient care, specialty departments and financial operations.',
    ],
    [
      'التكاملات السعودية',
      'Saudi integrations',
      'تعرّف على مسارات التأمين والفوترة الإلكترونية وخيارات الدفع في فين كير.',
      'Explore eligibility checks, electronic invoicing and payment options in VeinCare.',
    ],
    [
      'جولة داخل فين كير',
      'Inside VeinCare',
      'استعرض شاشات مؤشرات الأداء والأقسام وتسجيل العلامات الحيوية في النظام.',
      'See the performance dashboard, departments and vital signs screens in VeinCare.',
    ],
    [
      'الأسئلة الشائعة',
      'Frequently asked questions',
      'إجابات عن تشغيل فين كير والصلاحيات والتأمين واحتياجات العيادات.',
      'Answers about VeinCare workflows, permissions, insurance and clinic needs.',
    ],
    [
      'احجز عرضًا توضيحيًا',
      'Request a demo',
      'تواصل مع فريق فين كير وخصص عرض النظام حسب احتياجات منشأتك.',
      'Contact VeinCare for a walkthrough tailored to your facility.',
    ],
  ][
    Math.max(
      0,
      this.nav.findIndex((n) => n[0] === this.page),
    )
  ];
  query = signal('');
  category = signal(-1);
  step = signal(0);
  chosen = signal(0);
  selected = signal<readonly string[]>([]);
  match = (s: readonly string[]) =>
    s.slice(1).join(' ').toLowerCase().includes(this.query().trim().toLowerCase());
  steps = [
    [
      'calendar-days',
      'الحجز والاستقبال',
      'Booking and reception',
      'يختار موظف الاستقبال موعدًا متاحًا ويتحقق من أهلية التأمين قبل الزيارة.',
      'Reception finds an available slot and checks insurance eligibility before the visit.',
    ],
    [
      'stethoscope',
      'الكشف والتشخيص',
      'Consultation',
      'يراجع الطبيب الحساسية والأدوية، ويوثّق الفحص ويطلب التحاليل من نفس الزيارة.',
      'The clinician reviews medications and allergies, records the exam and orders tests from the visit.',
    ],
    [
      'flask-conical',
      'الفحوصات والنتائج',
      'Tests and results',
      'يسجّل المختبر النتائج في نموذج الفحص لتظهر في ملف المريض عند المراجعة.',
      'Lab staff enter results on the test form for the clinician to review in the chart.',
    ],
    [
      'receipt-text',
      'الفوترة والمطالبة',
      'Billing and claims',
      'يراجع المحاسب الخدمات المسجّلة، ويصدر الفاتورة ويتابع مطالبة التأمين.',
      'Billing reviews the services provided, issues an invoice and follows the insurance claim.',
    ],
  ];
  stats = [
    [
      'calendar-check',
      '+8',
      '',
      '8+',
      'سنوات خبرة',
      'Years of experience',
      'في بناء وتشغيل الأنظمة الصحية',
      'Building & operating healthcare systems',
    ],
    [
      'layers',
      '18',
      '',
      '18',
      'وحدة متكاملة',
      'Integrated modules',
      'من العيادات والمختبر حتى التأمين والمالية',
      'From clinics & labs to insurance & billing',
    ],
    [
      'users',
      '+1',
      'مليون',
      '1M+',
      'مريض',
      'Patients served',
      'سجل طبي نشط عبر المنصة',
      'Patient records managed on VeinCare',
    ],
    [
      'receipt-text',
      '+100',
      'مليون',
      '100M+',
      'معاملة',
      'Transactions',
      'زيارات وفحوصات وفواتير ومطالبات',
      'Visits, lab orders, invoices & claims',
    ],
  ] as const;
  partners = ['NPHIES', 'WASEEL', 'ZATCA', 'TABBY', 'TAMARA', 'MOYASAR', 'MADFU'];
  flows = [
    [
      'shield-check',
      'التأمين الصحي',
      'Health insurance',
      'تحقق من أهلية المريض عند الاستقبال، وتابع المطالبة بعد تسجيل الخدمات.',
      'Check patient eligibility at reception and follow the claim after services are recorded.',
      'نفيس · وصيل',
      'NPHIES · WASEEL',
    ],
    [
      'receipt-text',
      'الفوترة الإلكترونية',
      'Electronic invoicing',
      'راجع الخدمات والخصومات المعتمدة ثم أصدر فاتورة بصيغة UBL تتضمن رمز الاستجابة السريعة.',
      'Review services and approved discounts, then issue a UBL invoice with a QR code.',
      'هيئة الزكاة والضريبة والجمارك',
      'ZATCA',
    ],
    [
      'credit-card',
      'الدفع والتحصيل',
      'Payment collection',
      'اختر طريقة الدفع المتاحة للمنشأة وتابع سندات القبض وحركة الصندوق اليومية.',
      'Choose a payment option available to the facility and reconcile receipts at the end of the day.',
      'تابي · تمارا · ميسر · مدفوع',
      'TABBY · TAMARA · MOYASAR · MADFU',
    ],
  ];
  tourNotes = [
    [
      'قارن الزيارات بأعداد المرضى وراجع الإيرادات ووقت الانتظار للفترة المحددة.',
      'Compare visits with patient counts and review revenue and wait times for the selected period.',
    ],
    [
      'انتقل من شاشة واحدة إلى العيادات والمختبر والصيدلية والأقسام الإدارية.',
      'Open clinics, laboratory, pharmacy and administrative tools from one directory.',
    ],
    [
      'سجّل القياسات الأساسية ودرجة الألم في نموذج الزيارة ليراجعها الطبيب.',
      'Record measurements and pain scores on the visit form for clinical review.',
    ],
  ];
  demoSubmit(event: Event, form: HTMLFormElement) {
    event.preventDefault();
    const values = new FormData(form);
    const message =
      this.t('أرغب في عرض لنظام فين كير', 'I would like a VeinCare demo') +
      '\n' +
      ['name', 'facility', 'focus'].map((k) => values.get(k)).join(' — ');
    this.doc.location.href = this.mail + '&body=' + encodeURIComponent(message);
    this.prepared.set(true);
  }
  prepared = signal(false);
  groups = [
    [
      this.t('رعاية المرضى', 'Patient care'),
      [
        [
          'file-text',
          'الملف الطبي الإلكتروني',
          'Electronic medical records',
          'راجع الحساسية والأدوية والعلامات الحيوية وسجّل التشخيص والإجراءات بترميز ICD وACHI.',
          'Review allergies, medication and vital signs. Document diagnoses and procedures with ICD and ACHI codes.',
        ],
        [
          'calendar-days',
          'المواعيد والاستقبال',
          'Scheduling and reception',
          'نسّق مواعيد الأطباء والتمريض والأجهزة مع الإجازات وقوائم الانتظار.',
          'Coordinate staff and equipment schedules with leave and waiting lists.',
        ],
        [
          'video',
          'الاستشارات عن بُعد',
          'Teleconsultations',
          'قدّم الاستشارات المرئية وتابع ملاحظات كل زيارة في ملف المريض.',
          'Conduct video consultations and keep visit notes in the patient record.',
        ],
        [
          'pill',
          'الصيدلية',
          'Pharmacy',
          'تابع الوصفات والأدوية المصروفة لكل مريض من خلال سجلّه الدوائي.',
          'Track prescriptions and dispensing through each patient’s medication history.',
        ],
        [
          'droplet',
          'بنك الدم',
          'Blood bank',
          'سجّل بيانات المتبرعين وتابع وحدات الدم في المنشأة.',
          'Maintain donor records and track blood units at your facility.',
        ],
        [
          'ambulance',
          'الإسعاف',
          'Ambulance',
          'استقبل طلبات الإسعاف وتابعها مع الفريق المسؤول.',
          'Log ambulance requests and follow up with the responsible team.',
        ],
      ],
    ],
    [
      this.t('الأقسام التخصصية', 'Specialty departments'),
      [
        [
          'flask-conical',
          'المختبر',
          'Laboratory',
          'اضبط نماذج الفحوصات ونطاقات القيم المرجعية واعرض النتائج في الملف.',
          'Configure test forms and reference ranges and review results in the chart.',
        ],
        [
          'scan-line',
          'الأشعة',
          'Radiology',
          'نظّم طلبات التصوير واستخدم قوالب موحّدة لكتابة التقارير.',
          'Organize imaging requests and use consistent report templates.',
        ],
        [
          'stethoscope',
          'الأسنان',
          'Dental',
          'وثّق الفحص وإجراءات الأسنان وتابع زيارات المريض.',
          'Record dental examinations, procedures and follow-up visits.',
        ],
        [
          'activity',
          'العلاج الطبيعي',
          'Physical therapy',
          'جدول جلسات العلاج ووثّق تقدّم المريض من جلسة لأخرى.',
          'Schedule therapy sessions and document progress across visits.',
        ],
        [
          'sparkles',
          'التجميل',
          'Aesthetics',
          'سجّل الإجراءات التجميلية ومواعيد المتابعة في ملف المراجع.',
          'Keep aesthetic procedures and follow-up appointments in the patient record.',
        ],
        [
          'heart-pulse',
          'الغسيل الكلوي',
          'Dialysis',
          'احجز الأجهزة وتابع وصفات الغسيل وتقييم القسطرة والمراجعات الشهرية.',
          'Book machines, track prescriptions and record catheter assessments and monthly reviews.',
        ],
      ],
    ],
    [
      this.t('المالية والإدارة', 'Finance and operations'),
      [
        [
          'receipt-text',
          'الفوترة الإلكترونية',
          'E-invoicing',
          'أصدر الفواتير بصيغة UBL مع رمز QR وتابع المدفوعات وسندات القبض.',
          'Issue UBL invoices with QR codes and track payments and receipts.',
        ],
        [
          'shield-check',
          'التأمين والمطالبات',
          'Insurance and claims',
          'تحقّق من الأهلية وتابع تقديم المطالبات عبر نفيس ووصيل.',
          'Check eligibility and submit claims through NPHIES and Waseel.',
        ],
        [
          'wallet',
          'الصندوق والتحصيل',
          'Cash desk',
          'راجع التحصيل اليومي وطلبات الخصم واعتماداتها، مع خيارات تابي وتمارا ومدفوع وميسر.',
          'Review daily collections and discount approvals with Tabby, Tamara, Madfu and Moyasar payment options.',
        ],
        [
          'chart-column',
          'مؤشرات الأداء',
          'Performance reports',
          'تابع الزيارات والإيرادات وأوقات الانتظار وصدّر التقارير إلى Excel.',
          'Monitor visits, revenue and wait times and export reports to Excel.',
        ],
        [
          'lock-keyhole',
          'الصلاحيات والتدقيق',
          'Access and audit',
          'حدّد صلاحيات كل دور وفعّل المصادقة الثنائية وراجع سجل العمليات.',
          'Define role permissions, enable two-factor authentication and review audit logs.',
        ],
        [
          'clipboard-list',
          'النماذج والاعتمادات',
          'Forms and approvals',
          'خصّص الحقول والنماذج وحدّد مراحل اعتماد المستندات.',
          'Customize fields and forms and define document approval stages.',
        ],
      ],
    ],
  ] as const;
  screens = [
    ['03', 'مؤشرات الأداء', 'Performance dashboard'],
    ['04', 'قائمة الأقسام', 'Departments'],
    ['02', 'تسجيل العلامات الحيوية', 'Vital signs'],
  ];
  faq = [
    [
      'هل يناسب فين كير العيادات والمجمعات الطبية؟',
      'Does VeinCare work for clinics and medical centers?',
      'نعم، يخدم العيادات والمجمعات والمستشفيات. يمكن لفريقك إدارة المواعيد والملفات والفواتير إلى جانب وحدات التخصصات التي تقدمها المنشأة.',
      'Yes. Clinics, medical centers and hospitals can manage bookings, records and billing alongside their specialty departments.',
    ],
    [
      'كيف ينتقل طلب الفحص بين الطبيب والمختبر؟',
      'How does a lab request reach the clinician?',
      'يسجّل الطبيب الطلب من الزيارة، ويوثّق المختبر النتيجة في نموذج الفحص، ثم يراجعها الطبيب من ملف المريض.',
      'The clinician orders the test during a visit. The lab records results on the test form for review in the patient chart.',
    ],
    [
      'هل يدعم النظام التأمين والفوترة في السعودية؟',
      'Does it support Saudi billing and insurance?',
      'يدعم التحقق من الأهلية وتقديم المطالبات عبر نفيس ووصيل والفوترة الإلكترونية بصيغة UBL مع رمز QR. يمكن مراجعة متطلبات الربط الخاصة بمنشأتك أثناء العرض.',
      'It supports NPHIES and Waseel eligibility checks and claims, plus UBL electronic invoices with QR codes. Review your specific setup during the demo.',
    ],
    [
      'هل يمكن استخدام النظام بالعربية والإنجليزية؟',
      'Which languages and calendars are supported?',
      'نعم، يدعم اللغتين واتجاه الكتابة من اليمين إلى اليسار والتقويمين الهجري والميلادي.',
      'The interface supports Arabic and English, right-to-left layouts and both Hijri and Gregorian calendars.',
    ],
  ];
  extra = [
    [
      'كيف أحدد ما يظهر لكل مستخدم؟',
      'Can I control what each user sees?',
      'تحدد صلاحيات كل دور ما يمكن عرضه وتنفيذه. ويمكن مراجعة العمليات في سجل التدقيق.',
      'Role permissions determine what users can view and do. The audit log lets administrators review actions.',
    ],
    [
      'هل يمكن تخصيص نماذج الفحوصات؟',
      'Can we customize lab forms?',
      'يمكن تهيئة حقول نماذج المختبر ونطاقات القيم المرجعية وإعداد قوالب لتقارير الأشعة.',
      'Set lab fields and reference ranges and prepare templates for radiology reports.',
    ],
    [
      'ما الذي يمكن مراجعته في العرض؟',
      'What can we cover in a demo?',
      'اختر القسم الذي يهم فريقك، وسنستعرض خطوات العمل من فتح الملف حتى إغلاق الزيارة.',
      'Pick the department you want to focus on and walk through the workflow from opening a chart to closing a visit.',
    ],
  ];
  questions = this.faq.concat(this.extra);
  noResult() {
    return !this.groups.some(
      (g, i) => (this.category() < 0 || this.category() === i) && g[1].some((c) => this.match(c)),
    );
  }
  mail =
    'mailto:info@dlsit.net?subject=' +
    encodeURIComponent(this.t('طلب عرض لنظام VeinCare HMS', 'VeinCare HMS demo request'));
  constructor() {
    if (this.doc.querySelector('link[rel=canonical]')) return;
    const lang = this.en ? 'en' : 'ar',
      base = 'https://hmssys.com/',
      suffix = this.page ? '/' + this.page : '',
      url = base + lang + suffix;
    this.doc.documentElement.lang = lang;
    this.doc.documentElement.dir = this.en ? 'ltr' : 'rtl';
    const title = this.page
      ? this.info[this.en ? 1 : 0] + ' | VeinCare HMS'
      : this.t(
          'فين كير | نظام إدارة المستشفيات والعيادات في السعودية | VeinCare HMS',
          'VeinCare HMS | Hospital Management System in Saudi Arabia',
        );
    const description = this.page
      ? this.info[this.en ? 3 : 2]
      : this.t(
          'أدر المواعيد والسجلات الطبية والمختبر والأشعة والصيدلية والفوترة ومطالبات التأمين عبر نفيس ووصيل من منصة فين كير للمستشفيات والمراكز الطبية.',
          'Manage appointments, medical records, labs, radiology, pharmacy, billing and NPHIES and Waseel claims in one bilingual hospital management system.',
        );
    inject(Title).setTitle(title);
    const meta = inject(Meta);
    for (const [name, content] of Object.entries({
      description,
      'og:title': title,
      'og:description': description,
      'og:url': url,
      'og:locale': this.en ? 'en_SA' : 'ar_SA',
      'og:type': 'website',
      'og:image': base + 'share.png',
      'twitter:card': 'summary_large_image',
      'twitter:title': title,
      'twitter:description': description,
      'twitter:image': base + 'share.png',
    }))
      meta.updateTag(name.startsWith('og:') ? { property: name, content } : { name, content });
    for (const code of ['', 'ar', 'en', 'x-default']) {
      const link = this.doc.createElement('link');
      link.rel = code ? 'alternate' : 'canonical';
      if (code) link.hreflang = code;
      link.href = code ? base + (code === 'en' ? 'en' : 'ar') + suffix : url;
      this.doc.head.appendChild(link);
    }
    const schema = this.doc.createElement('script');
    schema.type = 'application/ld+json';
    schema.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'VeinCare HMS',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      url,
      description,
      inLanguage: ['ar', 'en'],
      image: base + 'share.png',
      publisher: {
        '@type': 'Organization',
        name: 'DLS IT Solutions',
        url: 'https://dlsit.net',
        email: 'info@dlsit.net',
      },
    });
    this.doc.head.appendChild(schema);
  }
}
