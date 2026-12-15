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
      modalities: 'Geniculate Artery Embolization (GAE): Image-Guided Endovascular Embolization',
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
          'When your knee OA patient has failed PT, NSAIDs, and their 4th steroid injection, but still isn’t ready for a total knee. Skip the “correlate clinically” sign-off. Connect directly with RAH’s 70+ MSK Diagnostic & Interventional Radiologists at Memorial Healthcare System for Geniculate Artery Embolization (GAE).',
        imageLine: 'Yes, We Left the Dark Reading Room.',
        headline: 'Direct Ortho–Radiology GAE Consults',
        desc: '73 RAH Radiologists · Memorial · (954) 442-8346',
        cta: 'Request Info',
        imageUrl: 'assets/ads/geniculate-artery-embolization.jpg',
        objectPosition: '64% 18%',
        storySlides: [
          {
            imageUrl: 'assets/ads/geniculate-artery-embolization.jpg',
            objectPosition: '66% 18%',
            headline: 'Yes, we left the dark room.',
            subline: 'MSK Knee MRI + GAE Peer Consults for Ortho'
          },
          {
            imageUrl: 'assets/ads/prostate-artery-embolization.jpg',
            objectPosition: '52% 20%',
            headline: 'No “Correlate Clinically.”',
            subline: '73 RAH DR & IR Radiologists · 6 Memorial Hospitals'
          },
          {
            imageUrl: 'assets/ads/interventional-spine.jpg',
            objectPosition: '62% 20%',
            headline: 'Skip the Phone Tree.',
            subline: 'Direct MD-to-MD Line · (954) 442-8346'
          }
        ],
        ugcReel: {
          imageUrl: 'assets/ads/ugc-gae.png',
          creatorHandle: 'rahrad_physicians',
          audioLabel: 'Original Audio · RAH Radiology POV',
          likes: '1.4K',
          comments: '68',
          shares: '312',
          caption:
            'Wait, radiologists actually pick up the phone? 😅 Partner directly with RAH’s 73 MSK & IR physicians across Memorial Healthcare System for GAE knee OA consults.',
          beats: [
            {
              tag: '0:00 · HOOK',
              text: 'POV: A radiologist actually left the dark reading room to talk to Ortho.'
            },
            {
              tag: '0:04 · THE PAIN',
              text: 'Knee OA patient failed PT, failed NSAIDs, failed injection #4, and is still not ready for a total knee.'
            },
            {
              tag: '0:08 · THE FIX',
              text: 'Our MSK team reads the knee MRI and our Memorial IR team handles Geniculate Artery Embolization.'
            },
            {
              tag: '0:12 · DIRECT LINE',
              text: 'Zero phone-tree purgatory. Your patient comes right back to your clinic. Tap below.'
            }
          ]
        }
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
      modalities: 'Uterine Artery Embolization (UAE / UFE): Minimally Invasive Arterial Embolization',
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
          a: 'Yes. RAH operates strictly in partnership with referring OB/GYNs and primary care physicians, so patients remain anchored with your practice for ongoing gynecologic and longitudinal care.'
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
          org: 'ACOG Clinical Practice Updates',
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
          'A fibroid consult shouldn’t happen next to a dry cleaner. Give your symptomatic fibroid patients subspecialty pelvic MRI and hospital-backed UAE / UFE with RAH’s 70+ Diagnostic & Interventional Radiologists across Memorial Healthcare System, and keep them anchored with your OB/GYN practice.',
        imageLine: 'Fibroid Care Shouldn’t Be in a Strip Mall.',
        headline: 'Hospital-Backed OB/GYN–IR Fibroid Care',
        desc: 'Collaborative Co-Management · (954) 442-8346',
        cta: 'Learn More',
        imageUrl: 'assets/ads/uterine-artery-embolization.jpg',
        objectPosition: '50% 16%',
        storySlides: [
          {
            imageUrl: 'assets/ads/uterine-artery-embolization.jpg',
            objectPosition: '50% 16%',
            headline: 'Skip the Strip-Mall Clinic.',
            subline: 'Hospital-Backed Pelvic MRI & UAE / UFE'
          },
          {
            imageUrl: 'assets/ads/interventional-oncology.jpg',
            objectPosition: '64% 18%',
            headline: 'Zero Referral Black Hole.',
            subline: '73 RAH DR & IR Radiologists · 6 Memorial Hospitals'
          },
          {
            imageUrl: 'assets/ads/prostate-artery-embolization.jpg',
            objectPosition: '52% 20%',
            headline: 'Your Patients Stay Yours.',
            subline: 'Direct OB/GYN–IR Line · (954) 442-8346'
          }
        ],
        ugcReel: {
          imageUrl: 'assets/ads/ugc-uae.png',
          creatorHandle: 'rahrad_physicians',
          audioLabel: 'Original Audio · South FL OB/GYN–IR',
          likes: '1.9K',
          comments: '94',
          shares: '428',
          caption:
            'Hot take: fibroid embolization belongs in a hospital angiography suite, not next to a nail salon. Partner directly with RAH’s Women’s Imaging & IR team at Memorial.',
          beats: [
            {
              tag: '0:00 · HOOK',
              text: 'Hot take for South Florida OB/GYNs: fibroid care doesn’t belong in a strip mall.'
            },
            {
              tag: '0:04 · THE PAIN',
              text: 'Billboard clinics grab your fibroid patients, and you never see a single follow-up note.'
            },
            {
              tag: '0:08 · THE FIX',
              text: 'At RAH, 73 subspecialty radiologists pair pelvic MRI with hospital-backed UAE at Memorial.'
            },
            {
              tag: '0:12 · DIRECT LINE',
              text: 'Direct MD-to-MD consults. Full hospital safety. Your patients stay yours. Tap below.'
            }
          ]
        }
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

  const DEMO_STEPS = [
    {
      id: 'ig-feed',
      label: 'IG Feed',
      url: function (c) {
        return '/?platform=instagram&igformat=feed&service=' + encodeURIComponent(c || 'gae');
      }
    },
    {
      id: 'ig-reel',
      label: 'IG UGC Reel',
      url: function (c) {
        return '/?platform=instagram&igformat=reel&service=' + encodeURIComponent(c || 'gae');
      }
    },
    {
      id: 'fb-feed',
      label: 'Facebook Feed',
      url: function (c) {
        return '/?platform=facebook&service=' + encodeURIComponent(c || 'gae');
      }
    },
    {
      id: 'refer',
      label: 'Landing Page',
      url: function (c) {
        return '/refer?service=' + encodeURIComponent(c || 'gae');
      }
    },
    {
      id: 'outlook',
      label: 'Outlook Email',
      url: function (c) {
        return '/outlook?service=' + encodeURIComponent(c || 'gae');
      }
    },
    {
      id: 'archive',
      label: 'Legacy Content Archive',
      url: function (c) {
        return '/archive?service=' + encodeURIComponent(c || 'gae');
      }
    }
  ];

  const WAYBACK_ARCHIVE = {
    summaryStats: [
      { value: '4 Legacy Sites', label: 'Fibroid, Interventional Oncology, Vein & rahrad.com' },
      { value: '13 Topics', label: 'Recovered clinical, patient-ed & awareness pages' },
      { value: '2007 to 2025', label: 'Historical RAH web copy preserved on one page' },
      { value: '4 Patient Stories', label: 'Archived interventional oncology outcome quotes' }
    ],
    siteScreenshots: [
      {
        id: 'shot-fibroid',
        imageUrl: 'assets/archive/site-fibroid.png',
        title: 'South Florida Fibroid Center',
        sourceDomain: 'southfloridafibroidcenter.com',
        year: '2017',
        caption: 'Legacy homepage showcasing board-certified UFE physicians and patient navigation.'
      },
      {
        id: 'shot-io',
        imageUrl: 'assets/archive/site-io.png',
        title: 'South Florida Interventional Oncology Center',
        sourceDomain: 'southfloridainterventionaloncologycenter.com',
        year: '2016',
        caption: 'Legacy oncology microsite featuring TACE, Y-90 SIRT, and RFA.'
      },
      {
        id: 'shot-vein',
        imageUrl: 'assets/archive/site-vein.png',
        title: 'South Florida Laser Vein Center',
        sourceDomain: 'southfloridalaserveincenter.com',
        year: '2007',
        caption: 'Legacy vein microsite founded by RAH Interventional Radiologist David Epstein, M.D.'
      }
    ],
    domainGroups: [
      {
        id: 'fibroid',
        title: 'South Florida Fibroid Center',
        sourceDomain: 'southfloridafibroidcenter.com',
        years: '2011 to 2017',
        subtitle: 'Dedicated legacy uterine fibroid microsite authored by RAH board-certified diagnostic and interventional radiologists.',
        articles: [
          {
            title: 'Center Mission & Minimally Invasive Care',
            sourceDomain: 'southfloridafibroidcenter.com',
            year: '2017',
            fullWidth: false,
            paragraphs: [
              'The physicians at the South Florida Fibroid Center were among the first physicians in the United States as well as South Florida to perform Uterine Fibroid Embolization, treating our first patient in 1998. Since that initial procedure, hundreds of women have been successfully treated for symptomatic uterine fibroids at the South Florida Fibroid Center.',
              'All of our physicians are board certified in diagnostic radiology and have additional subspecialty fellowship training in Interventional Radiology, with many years of experience in performing minimally invasive procedures such as Uterine Fibroid Embolization.',
              'Our doctors know that every patient and situation is unique. We spend a considerable amount of time with each patient allowing us to devise the best available treatment plan for each individual while keeping a good quality of life.'
            ]
          },
          {
            title: 'What Are Uterine Fibroids? Subtypes & Anatomy',
            sourceDomain: 'southfloridafibroidcenter.com',
            year: '2016',
            fullWidth: false,
            paragraphs: [
              'Uterine fibroids are benign growths that develop in the muscular wall of the uterus, ranging from very tiny to the size of a cantaloupe or larger. Researchers link them to genetic predisposition and hormone stimulation. Three primary anatomic subtypes were detailed on the legacy site:',
              'Subserosal fibroids develop under the outside covering of the uterus and expand outward through the wall, giving the uterus a knobby appearance. Pedunculated subserosal fibroids can develop a stalk or stem-like base, making ultrasound or MR imaging important to distinguish them from an ovarian mass.',
              'Intramural fibroids develop within the uterine wall and expand inward, making the uterus feel larger than normal and causing heavier menstrual bleeding, pelvic pain, or generalized pressure. Submucosal fibroids sit just beneath the uterine lining and, even when small, can cause heavy, prolonged periods.'
            ]
          },
          {
            title: 'Uterine Fibroid Embolization (UFE): Procedure, Benefits & Risks',
            sourceDomain: 'southfloridafibroidcenter.com',
            year: '2015 to 2016',
            fullWidth: false,
            paragraphs: [
              'Uterine fibroid embolization (UFE) blocks the arteries that supply blood to fibroids, causing them to shrink. Requiring only a tiny nick in the skin, UFE is performed by an interventional radiologist while the patient is conscious and sedated without general anesthesia.',
              'Benefits highlighted in legacy clinical copy included minimal blood loss, shorter recovery than hysterectomy, an estimated 85 percent rate of significant reduction or complete resolution of bleeding and bulk symptoms, fibroid shrinkage of roughly half by six months, and durable treatment of all uterine fibroids at once.',
              'Risk counseling covered catheter-site bruising or bleeding (under 1 percent), contrast allergy monitoring, passage of small fibroid tissue fragments (2 to 3 percent), early-onset menopause (1 to 5 percent, most often over age 45), and rare need for subsequent hysterectomy (under 1 percent). Legacy materials also noted FDA-cleared embolic particles and broad commercial insurance coverage.'
            ]
          },
          {
            title: 'Pre-Procedure Imaging & Patient-Friendly Particle Safety',
            sourceDomain: 'southfloridafibroidcenter.com',
            year: '2016',
            fullWidth: false,
            paragraphs: [
              'An ultrasound or MRI diagnostic test helps the interventional radiologist confirm fibroid size, uterine anatomy, and ovarian differentiation to determine if a patient is a candidate for UFE treatment.',
              'Addressing patient questions about embolic particle permanence, archived copy explained that the embolic particles most commonly used in UFE have carried FDA clearance for more than 20 years and have been used safely in thousands of patients without long-term complications.'
            ]
          },
          {
            title: 'Fibroid Treatment Options Compared',
            sourceDomain: 'southfloridafibroidcenter.com',
            year: '2016',
            fullWidth: true,
            paragraphs: [
              'When symptoms develop and watchful waiting is no longer appropriate, legacy center education walked patients and referring clinicians through four treatment pathways side by side:'
            ],
            comparisons: [
              {
                name: 'Uterine Fibroid Embolization (UFE)',
                detail: 'Non-surgical image-guided arterial embolization performed under conscious sedation. Blocks blood supply to all uterine fibroids simultaneously while preserving the uterus.'
              },
              {
                name: 'Drug Therapy (NSAIDs, Oral Contraceptives & GnRH Analogues)',
                detail: 'Often tried first for symptom relief. GnRH injections temporarily lower estrogen and shrink fibroids prior to surgery, though fibroids typically regrow within four to six months after stopping therapy.'
              },
              {
                name: 'Myomectomy (Hysteroscopic, Laparoscopic, Abdominal)',
                detail: 'Surgical removal of visible fibroids while leaving the uterus in place. Controls symptoms roughly 80 percent of the time, with 10 to 30 percent recurrence over several years and up to 4 to 6 weeks recovery for abdominal approaches.'
              },
              {
                name: 'Hysterectomy',
                detail: 'Major open or laparoscopic surgical removal of the uterus, typically involving 3 to 4 days of hospitalization and roughly six weeks average recovery for open surgery, ending future childbearing.'
              }
            ]
          }
        ]
      },
      {
        id: 'io',
        title: 'South Florida Interventional Oncology Center',
        sourceDomain: 'southfloridainterventionaloncologycenter.com',
        years: '2007 to 2016',
        subtitle: 'RAH multidisciplinary image-guided cancer therapy microsite featuring TACE, Y-90 SIRT, RFA, cryoablation, and patient stories.',
        articles: [
          {
            title: 'Multidisciplinary Interventional Oncology Center',
            sourceDomain: 'southfloridainterventionaloncologycenter.com',
            year: '2016',
            fullWidth: false,
            paragraphs: [
              'The South Florida Interventional Oncology Center consists of board-certified doctors trained in minimally invasive, image-guided techniques for patients with cancer. Working alongside medical, surgical, and radiation oncologists in a multidisciplinary fashion, the team delivers individualized treatment plans using advanced CT, MRI, and ultrasound equipment.',
              'Services encompassed ultrasound- and fluoroscopy-guided port placement as well as localized destruction of liver, lung, kidney, adrenal, soft tissue, and bone lesions via radiofrequency ablation (RFA), cryoablation, hepatic arterial chemoembolization (TACE), and selective internal radiation therapy (SIRT).'
            ]
          },
          {
            title: 'Hepatic Arterial Chemoembolization (TACE)',
            sourceDomain: 'southfloridainterventionaloncologycenter.com',
            year: '2016',
            fullWidth: false,
            paragraphs: [
              'Chemoembolization treats primary liver cancer or metastases to the liver by exploiting the liver’s dual blood supply: normal liver tissue receives about 75 percent of its blood from the portal vein and 25 percent from the hepatic artery, whereas liver tumors receive virtually all of their blood from the hepatic artery.',
              'By injecting concentrated chemotherapy paired with oil and embolic particles directly into the feeding artery, TACE delivers high local drug concentrations, deprives the tumor of oxygen and nutrients, traps chemotherapy inside the tumor without blood washout, and spares healthy liver tissue and systemic exposure.'
            ]
          },
          {
            title: 'Selective Internal Radiation Therapy (SIRT / Y-90)',
            sourceDomain: 'southfloridainterventionaloncologycenter.com',
            year: '2015',
            fullWidth: false,
            paragraphs: [
              'SIRT delivers radioactive SIR-Spheres directly into tumor microvessels for non-resectable liver tumors, with radiation dosing calculated individually from each patient’s percentage of tumor involvement.',
              'Legacy counseling outlined angiography risk rates (roughly 1 percent overall, 0.1 percent serious), expected short-term post-procedure symptoms (mild pain, low-grade fever, nausea, and gastritis prophylaxis for one month), and short-term post-treatment radiation precautions regarding prolonged close contact during the first one to two weeks.'
            ]
          },
          {
            title: 'Radiofrequency Ablation (RFA) & Cryoablation',
            sourceDomain: 'southfloridainterventionaloncologycenter.com',
            year: '2016',
            fullWidth: false,
            paragraphs: [
              'Contrasting systemic chemotherapy with localized image-guided treatments, archived RFA pages detailed FDA-cleared thermal ablation delivered through a slender probe under radiographic guidance, causing cellular friction heat that destroys inoperable tumors in liver, lung (stage I/II), kidney, bone, adrenal, breast, and soft tissue.',
              'RFA and cryoablation were positioned flexibly before, during, or after surgery, radiation therapy, or systemic treatment for patients who are not surgical candidates.'
            ]
          }
        ],
        patientStories: [
          {
            procedure: 'Radiofrequency Ablation (RFA)',
            quote: 'They burned the spot where the cancer is, I was a little weak the next day but I felt well enough to go shopping.',
            attribution: 'H. Chamberlain · Coral Springs, FL',
            sourceDomain: 'southfloridainterventionaloncologycenter.com',
            year: '2016'
          },
          {
            procedure: 'Radiofrequency Ablation (RFA)',
            quote: 'I had already been through a left lung lobectomy and right lung resection, procedure took 45 minutes. I spent the night in the hospital and went home the next day. It is extremely important for cancer patients to be informed about RFA, I want to do all I can to make others aware of the option.',
            attribution: 'Charles Adam · Hollywood, FL',
            sourceDomain: 'southfloridainterventionaloncologycenter.com',
            year: '2016'
          },
          {
            procedure: 'Hepatic Chemoembolization (TACE)',
            quote: 'Once diagnosed with liver cancer I thought it was all over, but the struggle has just began, I had the opportunity for a second chance with the treatment of chemo-embolization. I have tolerated the procedure well and have become the man I once was.',
            attribution: 'Juan Gonzalez Amador · Miami, FL',
            sourceDomain: 'southfloridainterventionaloncologycenter.com',
            year: '2016'
          },
          {
            procedure: 'Selective Internal Radiation Therapy (SIRT)',
            quote: 'I tolerated the procedure well. I have had multiple other procedures for my liver cancer but this was the way to go.',
            attribution: 'J. Seaman · Ft. Lauderdale, FL',
            sourceDomain: 'southfloridainterventionaloncologycenter.com',
            year: '2016'
          }
        ]
      },
      {
        id: 'vein',
        title: 'South Florida Laser Vein Center',
        sourceDomain: 'southfloridalaserveincenter.com',
        years: '2007 to 2010',
        subtitle: 'RAH legacy laser vein microsite founded by Interventional Radiologist David Epstein, M.D., focused on office-based venous diagnosis and care.',
        articles: [
          {
            title: 'Office-Based Varicose & Spider Vein Evaluation',
            sourceDomain: 'southfloridalaserveincenter.com',
            year: '2007',
            fullWidth: false,
            paragraphs: [
              'Dedicated to the diagnosis and treatment of varicose and spider veins using state-of-the-art diagnostic and therapeutic techniques, so patients who thought surgery was their only option could receive care with a trip to the office.',
              'At the SFLVC, each patient was thoroughly evaluated by fellowship-trained vascular-interventional physicians with a careful physical examination and a high-resolution ultrasound to precisely determine the source of varicose veins before recommending an individualized treatment plan.'
            ]
          },
          {
            title: 'Venous Pathophysiology & Individualized Planning',
            sourceDomain: 'southfloridalaserveincenter.com',
            year: '2009',
            fullWidth: false,
            paragraphs: [
              'Educational copy explained how valves in superficial, deep, and perforating leg veins normally keep blood moving upward toward the heart. When valve failure lets blood pool downward, superficial veins visibly enlarge into tortuous varicose veins or smaller spider veins.',
              'Clinical evaluation combined medical and surgical history with focused duplex ultrasound to select from conservative care, endoluminal laser ablation, mini-phlebectomy, or sclerotherapy tailored to each patient.'
            ]
          }
        ]
      },
      {
        id: 'rahrad',
        title: 'Legacy rahrad.com Archive',
        sourceDomain: 'rahrad.com',
        years: '2010 to 2025',
        subtitle: 'Core Radiology Associates of Hollywood Interventional Radiology copy across three historical website eras plus verified 2023 awareness articles.',
        articles: [
          {
            title: 'Interventional Radiology Definition & Multi-Era Procedure Scope',
            sourceDomain: 'rahrad.com',
            year: '2010 to 2025',
            fullWidth: false,
            paragraphs: [
              'Interventional Radiology (abbreviated IR or VIR for vascular and interventional radiology) is a subspecialty of radiology in which minimally invasive procedures are performed using image guidance for diagnosis (such as angiogram) or treatment (such as angioplasty). Images act as road maps allowing the Interventional Radiologist to guide needles and tiny catheters through the body to target areas.',
              'Across all three historical rahrad.com eras, core IR listings consistently featured Uterine Fibroid Embolization, Chemoembolization, Cryoablation, Radiofrequency Ablation, Varicose Vein Treatment, Angiogram, and Angioplasty alongside RAH’s affiliated Memorial Healthcare System hospitals.'
            ]
          },
          {
            title: 'National Liver & Prostate Cancer Awareness Articles',
            sourceDomain: 'rahrad.com',
            year: '2023',
            fullWidth: false,
            paragraphs: [
              'Two RAH-attributed consumer health articles preserved from the 2023 archive highlighted early screening and preventive lifestyle education: October is National Liver Awareness Month (covering hepatic regeneration, cirrhosis progression, and fatty liver prevention) and September is National Prostate Awareness Month.',
              'The prostate cancer awareness piece emphasized recognizing urinary warning signs, consulting a physician on PSA blood tests and digital rectal exams, and how early detection supports survival rates above 99 percent when caught early.'
            ]
          }
        ]
      }
    ]
  };

  function getStepUrl(stepIndex, conditionKey) {
    const total = DEMO_STEPS.length;
    const idx = ((stepIndex % total) + total) % total;
    return DEMO_STEPS[idx].url(conditionKey || 'gae');
  }

  function isTypingTarget(el) {
    if (!el) return false;
    const tag = el.tagName;
    return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || Boolean(el.isContentEditable);
  }

  return {
    CONDITIONS: CONDITIONS,
    IR_PHYSICIANS: IR_PHYSICIANS,
    DEFAULT_LEADS: DEFAULT_LEADS,
    WAYBACK_ARCHIVE: WAYBACK_ARCHIVE,
    DEMO_STEPS: DEMO_STEPS,
    getStepUrl: getStepUrl,
    isTypingTarget: isTypingTarget,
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
