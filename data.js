/* Shared data & localStorage lead bridge for the 3-page RAH Referral Demo */
window.RAH_DEMO = (function () {
  const STORAGE_KEY = 'rah_referral_demo_leads_v1';

  const CONDITIONS = {
    gae: {
      key: 'gae',
      slug: 'geniculate-artery-embolization',
      shortName: 'GAE',
      fullName: 'Geniculate Artery Embolization (GAE)',
      headline: 'Geniculate Artery Embolization (GAE) for Knee Osteoarthritis',
      summary:
        'Radiology Associates of Hollywood (RAH) collaborates with South Florida orthopedic surgeons, sports medicine specialists, and PM&R physicians to combine subspecialty musculoskeletal MRI with Geniculate Artery Embolization (GAE) across Memorial Healthcare System. Call (954) 442-8346 for direct physician case review.',
      diagnosticImaging: 'High-Field MSK Knee MRI · Weight-Bearing X-Ray',
      intervention: 'Targeted Genicular Arterial Embolization',
      drSubspecialties: 'Musculoskeletal (MSK) Radiology',
      referringSpecialties: 'Orthopedic Surgery, Sports Medicine, Physical Medicine & Rehabilitation (PM&R), Primary Care & Rheumatology',
      modalities: 'Geniculate Artery Embolization (GAE) — Image-Guided Endovascular Embolization',
      howItWorks: [
        'Geniculate Artery Embolization (GAE) is offered by Radiology Associates of Hollywood in collaboration with South Florida orthopedic surgeons, sports medicine specialists, and PM&R physicians for symptomatic knee osteoarthritis.',
        'RAH Musculoskeletal (MSK) diagnostic radiologists and Interventional Radiologists review knee radiographs and MRI studies together to guide patient selection and co-management.',
        'RAH vascular and interventional radiologists use advanced imaging guidance to navigate vascular pathways and deliver targeted minimally invasive embolization treatments.'
      ],
      candidacyTitle: 'Candidacy & Orthopedic Co-Management',
      candidacyItems: [
        'RAH interventional radiologists collaborate with orthopedic, sports medicine, and PM&R clinicians via direct physician-to-physician consultation.',
        'Direct peer case review available prior to referral by calling (954) 442-8346.'
      ],
      workupTitle: 'Pre-Procedure Imaging & Workup',
      workupItems: [
        'RAH offers diagnostic X-ray, MRI, CT, and musculoskeletal imaging across Memorial Healthcare System and outpatient facilities.',
        'Subspecialty diagnostic reads across Musculoskeletal (MSK) Radiology available through Memorial Healthcare System and affiliated PET Imaging Institute centers.'
      ],
      stepTwoDetail:
        'RAH Musculoskeletal (MSK) diagnostic radiologists and IR specialists review knee MRI and radiographs with referring orthopedic, sports medicine, and PM&R physicians.',
      faqs: [
        {
          q: 'How do orthopedic and sports medicine practices initiate a GAE peer consult?',
          a: 'Call the RAH Interventional Radiology Medical Office at (954) 442-8346 or submit a callback request above to connect directly with our MSK Imaging and IR team.'
        },
        {
          q: 'What imaging is typically reviewed before a GAE consultation?',
          a: 'Recent weight-bearing knee radiographs and high-field knee MRI help our Musculoskeletal and Interventional Radiologists assess osteoarthritis severity and synovial inflammation. Call (954) 442-8346 for case-specific imaging guidance.'
        }
      ],
      persona: {
        doctorName: 'Dr. Marcus Vance, MD',
        initials: 'MV',
        specialty: 'Orthopedic Surgery',
        practice: 'South Broward Orthopedics & Sports Medicine',
        email: 'mvance@southbrowardortho.example.com',
        phone: '(954) 555-0182',
        note: 'Please call our orthopedic coordinator before 4:00 PM to discuss GAE consultation scheduling and MSK knee MRI coordination.',
        organicPostAbove: {
          org: 'American Academy of Orthopaedic Surgeons (AAOS)',
          handle: 'aaos_orthopedics',
          initials: 'AA',
          time: '2h',
          topic: 'Non-Surgical Knee OA Management · Clinical Digest'
        },
        organicPostBelow: {
          org: 'South Florida Orthopedic & Sports Med Network',
          handle: 'sf_ortho_network',
          initials: 'SF',
          time: '5h',
          topic: 'Broward County Grand Rounds · Next Thursday 7:00 AM'
        }
      },
      ad: {
        id: 'rah_gae_01',
        campaign: 'RAH GAE Ortho & Sports Med Outreach',
        primaryText:
          'Knee OA patients not ready for joint replacement? Partner with RAH’s 70+ MSK Diagnostic & Interventional Radiologists for high-field knee MRI & GAE peer consults across Memorial Healthcare System.',
        imageLine: 'MSK Knee MRI & GAE Consults',
        headline: 'Ortho–Radiology Knee Consults',
        desc: 'Memorial Healthcare System · (954) 442-8346',
        cta: 'Request Info',
        imageUrl: 'assets/ads/geniculate-artery-embolization.jpg',
        objectPosition: '64% 18%',
        storySlides: [
          {
            imageUrl: 'assets/ads/geniculate-artery-embolization.jpg',
            objectPosition: '66% 18%',
            headline: 'MSK MRI + Knee GAE.',
            subline: 'Subspecialty MSK Reads & Embolization'
          },
          {
            imageUrl: 'assets/ads/prostate-artery-embolization.jpg',
            objectPosition: '52% 20%',
            headline: '70+ RAH Radiologists.',
            subline: 'MSK DR & IR · 6 Memorial Hospitals'
          },
          {
            imageUrl: 'assets/ads/interventional-spine.jpg',
            objectPosition: '62% 20%',
            headline: 'Direct Physician Line.',
            subline: '(954) 442-8346 · Tap to Connect'
          }
        ]
      }
    },
    uae: {
      key: 'uae',
      slug: 'uterine-artery-embolization',
      shortName: 'UAE / UFE',
      fullName: 'Uterine Artery Embolization (UAE / UFE)',
      headline: 'Uterine Artery Embolization (UAE / UFE) for Symptomatic Fibroids',
      summary:
        'Radiology Associates of Hollywood (RAH) partners with South Florida OB/GYNs and primary care clinicians to provide hospital-backed, uterine-preserving Uterine Artery Embolization (UAE / UFE) for symptomatic uterine fibroids, delivered by RAH’s 12 Vascular & Interventional Radiology physicians.',
      diagnosticImaging: 'Pelvic Ultrasound · Contrast Pelvic MRI',
      intervention: 'Uterine-Preserving Arterial Embolization',
      drSubspecialties: 'Body Imaging & Women’s Imaging',
      referringSpecialties: 'Obstetrics & Gynecology (OB/GYN), Women’s Health, Internal Medicine & Family Medicine',
      modalities: 'Uterine Artery Embolization (UAE / UFE) — Minimally Invasive Arterial Embolization',
      howItWorks: [
        'Uterine Artery Embolization (UAE / UFE) is a minimally invasive, uterine-preserving procedure performed under imaging guidance to selectively treat symptomatic uterine fibroids.',
        'RAH Body and Women’s Imaging radiologists evaluate pelvic ultrasound and contrast pelvic MRI alongside our Interventional Radiology team to map fibroid size, location, and vascularity.',
        'All procedures are performed within Memorial Healthcare System hospital angiography suites with collaborative OB/GYN co-management and follow-up back in your practice.'
      ],
      candidacyTitle: 'Candidacy & OB/GYN Co-Management',
      candidacyItems: [
        'Collaborative option for symptomatic fibroid patients seeking a uterine-preserving alternative to surgery.',
        'Direct OB/GYN–IR case review prior to scheduling by calling (954) 442-8346.'
      ],
      workupTitle: 'Pre-Procedure Imaging & Workup',
      workupItems: [
        'Subspecialty pelvic ultrasound and contrast pelvic MRI reads by RAH Body & Women’s Imaging radiologists.',
        'Hospital-based vascular angiography suites across Memorial Healthcare System with full hospital safety infrastructure.'
      ],
      stepTwoDetail:
        'RAH Body and Women’s Imaging radiologists evaluate pelvic ultrasound and contrast pelvic MRI to map fibroid anatomy prior to collaborative OB/GYN–IR consultation.',
      faqs: [
        {
          q: 'Do my fibroid patients return to my OB/GYN practice after UAE / UFE?',
          a: 'Yes. RAH operates strictly in partnership with referring OB/GYNs and primary care physicians—patients remain anchored with your practice for ongoing gynecologic and longitudinal care.'
        },
        {
          q: 'How does RAH coordinate pelvic MRI before a UAE consultation?',
          a: 'Our Body and Women’s Imaging subspecialists interpret contrast pelvic MRI across Memorial Healthcare System and coordinate findings directly with our Interventional Radiology team and your office.'
        }
      ],
      persona: {
        doctorName: 'Dr. Elena Morales, MD',
        initials: 'EM',
        specialty: 'Obstetrics & Gynecology (OB/GYN)',
        practice: 'Hollywood Women’s Care OB/GYN',
        email: 'emorales@hollywoodwomenscare.example.com',
        phone: '(954) 555-0194',
        note: 'Please call our OB/GYN referral desk tomorrow morning to coordinate pelvic MRI review and UAE/UFE consultation.',
        organicPostAbove: {
          org: 'ACOG — Clinical Practice Updates',
          handle: 'acog_clinical',
          initials: 'AC',
          time: '1h',
          topic: 'Symptomatic Uterine Leiomyomas · Practice Advisory'
        },
        organicPostBelow: {
          org: 'Broward OB/GYN & Women’s Health Forum',
          handle: 'broward_womens_md',
          initials: 'BW',
          time: '4h',
          topic: 'South Florida Women’s Imaging Case Conference'
        }
      },
      ad: {
        id: 'rah_uae_01',
        campaign: 'RAH UAE / UFE OB/GYN & PCP Outreach',
        primaryText:
          'Keep fibroid MRI & embolization hospital-backed. Partner directly with RAH’s 70+ Diagnostic & Interventional Radiologists across Memorial Healthcare System—collaborative OB/GYN co-management, never a retail clinic mill.',
        imageLine: 'Pelvic MRI & Hospital-Backed UFE',
        headline: 'OB/GYN–Radiology Fibroid Consults',
        desc: 'Memorial Healthcare System · (954) 442-8346',
        cta: 'Learn More',
        imageUrl: 'assets/ads/uterine-artery-embolization.jpg',
        objectPosition: '50% 16%',
        storySlides: [
          {
            imageUrl: 'assets/ads/uterine-artery-embolization.jpg',
            objectPosition: '50% 16%',
            headline: 'Pelvic MRI + UFE Care.',
            subline: 'Collaborative OB/GYN–DR–IR Pathway'
          },
          {
            imageUrl: 'assets/ads/interventional-oncology.jpg',
            objectPosition: '64% 18%',
            headline: '70+ RAH Radiologists.',
            subline: 'Body Imaging & IR · 6 Memorial Hospitals'
          },
          {
            imageUrl: 'assets/ads/prostate-artery-embolization.jpg',
            objectPosition: '52% 20%',
            headline: 'Direct Physician Line.',
            subline: '(954) 442-8346 · Tap to Connect'
          }
        ]
      }
    }
  };

  const IR_PHYSICIANS = [
    {
      fullName: 'Federico Bengoa, M.D.',
      role: 'Chief of Interventional Radiology · Member, RAH Executive Committee',
      fellowship: 'Abdominal Imaging / Interventional Radiology at Harvard Medical School',
      board: 'American Board of Radiology',
      url: 'https://www.rahrad.com/team/federico-bengoa-m-d/'
    },
    {
      fullName: 'Michael Cohn, M.D.',
      role: 'Co-Chief of Interventional Radiology',
      fellowship: 'Cardiovascular & Interventional Radiology at Hospital of the University of Pennsylvania & CHOP',
      board: 'American Board of Radiology',
      url: 'https://www.rahrad.com/team/michael-cohn-m-d/'
    },
    {
      fullName: 'Steven Doukides, M.D.',
      role: 'Interventional Radiology',
      fellowship: 'The Ohio State University Medical Center, Interventional Radiology',
      board: 'American Board of Radiology – Interventional & Diagnostic Radiology',
      url: 'https://www.rahrad.com/team/steven-doukides-m-d/'
    },
    {
      fullName: 'David Epstein, M.D.',
      role: 'Founder, South Florida Laser Vein Center · Initiated TIPS Program at Memorial Regional',
      fellowship: 'Cardiovascular Radiology at the University of Minnesota',
      board: 'American Board of Radiology',
      url: 'https://www.rahrad.com/team/david-epstein-m-d/'
    },
    {
      fullName: 'Oscar Garcia-Fraga, M.D.',
      role: 'Interventional Radiology',
      fellowship: 'Indiana University Hospital, Diagnostic & Vascular / Interventional Radiology',
      board: 'American Board of Radiology',
      url: 'https://www.rahrad.com/team/oscar-garcia-fraga-m-d/'
    },
    {
      fullName: 'Jared Green, M.D.',
      role: 'Section Chief of IR & Medical Director, Vascular Access Team, Joe DiMaggio Children’s Hospital',
      fellowship: 'Pediatric Diagnostic Radiology (Northwestern / Lurie) & Pediatric IR (Hospital for Sick Children)',
      board: 'American Board of Radiology – Pediatric / Diagnostic Radiology',
      url: 'https://www.rahrad.com/team/jared-green-m-d/'
    },
    {
      fullName: 'Sami Lewin, M.D.',
      role: 'Interventional Radiology',
      fellowship: 'Vascular and Interventional Radiology at Mount Sinai Medical Center, New York',
      board: 'American Board of Radiology',
      url: 'https://www.rahrad.com/team/sami-lewin-m-d/'
    },
    {
      fullName: 'Gabriel I. Meshekow, DO, MPH',
      role: 'Interventional Radiology',
      fellowship: 'Beth Israel Deaconess Medical Center, Harvard University, Interventional Radiology',
      board: 'Not listed on live profile',
      url: 'https://www.rahrad.com/team/gabriel-i-meshekow-do-mph/'
    },
    {
      fullName: 'Amer A. Naiem, M.D.',
      role: 'Interventional Radiology',
      fellowship: 'Vascular and Interventional Radiology at Baptist Cardiac and Vascular Institute',
      board: 'American Board of Radiology – Interventional Radiology',
      url: 'https://www.rahrad.com/team/amer-a-naiem-m-d/'
    },
    {
      fullName: 'Anastas Nenov, M.D.',
      role: 'Interventional Radiology',
      fellowship: 'Interventional Radiology at Brigham and Women’s Hospital, Harvard University',
      board: 'American Board of Radiology',
      url: 'https://www.rahrad.com/team/anastas-nenov-m-d/'
    },
    {
      fullName: 'Michael Rainisch, M.D.',
      role: 'Interventional Radiology',
      fellowship: 'Interventional Radiology at Upstate Medical University',
      board: 'American Board of Radiology',
      url: 'https://www.rahrad.com/team/michael-rainisch-m-d/'
    },
    {
      fullName: 'Varun Singh, M.D.',
      role: 'Vascular & Interventional Radiology · Inaugural Mass General Brigham MESH Innovation Fellow',
      fellowship: 'Integrated IR/DR Residency, Massachusetts General Hospital / Harvard Medical School',
      board: 'Not listed on live profile',
      url: 'https://www.rahrad.com/team/varun-singh-m-d/'
    }
  ];

  const DEFAULT_LEADS = [
    {
      id: 'RAH-REF-GAE-101',
      createdAt: 'Today, 10:14 AM',
      unread: true,
      status: 'New Referral',
      conditionKey: 'gae',
      conditionLabel: 'Geniculate Artery Embolization (GAE)',
      referringName: 'Dr. Marcus Vance, MD',
      practiceName: 'South Broward Orthopedics & Sports Medicine',
      specialty: 'Orthopedic Surgery',
      workEmail: 'mvance@southbrowardortho.example.com',
      officePhone: '(954) 555-0182',
      operationalNote:
        'Please call our orthopedic coordinator before 4:00 PM to discuss GAE consultation scheduling and MSK knee MRI coordination.',
      adSource: 'Facebook Feed Ad · GAE Ortho & Sports Med',
      isExample: true
    },
    {
      id: 'RAH-REF-UAE-102',
      createdAt: 'Today, 9:42 AM',
      unread: false,
      status: 'New Referral',
      conditionKey: 'uae',
      conditionLabel: 'Uterine Artery Embolization (UAE / UFE)',
      referringName: 'Dr. Elena Morales, MD',
      practiceName: 'Hollywood Women’s Care OB/GYN',
      specialty: 'Obstetrics & Gynecology (OB/GYN)',
      workEmail: 'emorales@hollywoodwomenscare.example.com',
      officePhone: '(954) 555-0194',
      operationalNote:
        'Please call our OB/GYN referral desk tomorrow morning to coordinate pelvic MRI review and UAE/UFE consultation.',
      adSource: 'Instagram Story Ad · UAE / UFE OB/GYN',
      isExample: true
    }
  ];

  function getLeads() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (_) {
      // Ignore storage errors
    }
    return DEFAULT_LEADS.slice();
  }

  function saveLead(lead) {
    const existing = getLeads();
    const updated = [lead, ...existing.filter((item) => item.id !== lead.id)];
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (_) {
      // Ignore storage errors
    }
    return updated;
  }

  function updateLeadStatus(id, status) {
    const leads = getLeads().map((item) =>
      item.id === id ? Object.assign({}, item, { status: status, unread: false }) : item
    );
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(leads));
    } catch (_) {
      // Ignore storage errors
    }
    return leads;
  }

  function markLeadRead(id) {
    const leads = getLeads().map((item) =>
      item.id === id ? Object.assign({}, item, { unread: false }) : item
    );
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(leads));
    } catch (_) {
      // Ignore storage errors
    }
    return leads;
  }

  function formatNowTime() {
    const now = new Date();
    return (
      'Today, ' +
      now.toLocaleTimeString([], {
        hour: 'numeric',
        minute: '2-digit'
      })
    );
  }

  function hasPotentialPatientInfo(text) {
    if (!text) return false;
    const patterns = [
      /\b\d{3}-\d{2}-\d{4}\b/, // SSN
      /\b(dob|date of birth|mrn|medical record|patient name|patient is)\b/i,
      /\b\d{2}\/\d{2}\/(19\d{2}|20[0-1]\d)\b/ // DOB-like date
    ];
    return patterns.some((re) => re.test(text));
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getQueryParam(name) {
    return new URLSearchParams(window.location.search).get(name);
  }

  return {
    CONDITIONS: CONDITIONS,
    IR_PHYSICIANS: IR_PHYSICIANS,
    DEFAULT_LEADS: DEFAULT_LEADS,
    getLeads: getLeads,
    saveLead: saveLead,
    updateLeadStatus: updateLeadStatus,
    markLeadRead: markLeadRead,
    formatNowTime: formatNowTime,
    hasPotentialPatientInfo: hasPotentialPatientInfo,
    escapeHtml: escapeHtml,
    getQueryParam: getQueryParam
  };
})();
