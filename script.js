document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. MOBILE NAVIGATION TOGGLE
  // ==========================================
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      menuToggle.classList.toggle('active');
      navLinks.classList.toggle('active');
    });

    document.addEventListener('click', (e) => {
      if (!menuToggle.contains(e.target) && !navLinks.contains(e.target)) {
        menuToggle.classList.remove('active');
        navLinks.classList.remove('active');
      }
    });
  }

  // ==========================================
  // 2. DYNAMIC TAB ROUTING WITH REFLOW
  // ==========================================
  window.switchTab = function(tabId) {
    const targetSection = document.getElementById(tabId);
    if (!targetSection) return;

    // 1. Hide all tab pages instantly
    document.querySelectorAll('.tab-page').forEach(sec => {
      sec.classList.remove('active');
      sec.style.display = 'none';
    });

    // 2. Prepare target section
    targetSection.style.display = 'block';
    
    // Force browser DOM reflow to re-trigger dynamic keyframe animation
    void targetSection.offsetWidth; 
    
    // 3. Activate target section
    targetSection.classList.add('active');

    // 4. Update active states on navigation items
    document.querySelectorAll('.nav-item').forEach(link => {
      const linkTab = link.getAttribute('data-tab');
      if (linkTab === tabId) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    // 5. Close mobile drawer if open
    if (menuToggle && navLinks) {
      menuToggle.classList.remove('active');
      navLinks.classList.remove('active');
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // ==========================================
  // 3. ORGANISATIONAL STRUCTURE DATA
  // ==========================================
  const orgData = {
    newscamp: {
      advisor: {
        role: "PROJECT ADVISOR",
        name: "PUAN AZLINAWATI BINTI NGAINON",
        team: "ADVISORY BOARD",
        isHod: false,
        video: "ADVISOR_EVENT.mp4",
        image: "assets/ADVISOR_EVENT.jpg"
      },
      subtabs: [
        { id: "all", label: "All Members" },
        { id: "high-comm", label: "High Committee" },
        { id: "protocol", label: "Protocol & Event" },
        { id: "curriculum", label: "Creative Team" },
        { id: "publicity", label: "Media & Publicity" },
        { id: "sponsorship", label: "Sponsorship & Partnership" },
        { id: "logistics", label: "Logistics" },
        { id: "technical", label: "Technical" },
        { id: "hospitality", label: "Special Task & Hospitality" }
      ],
      members: [
        { name: "NUR IMAN JASMYN BINTI MOHD ZAMRI", role: "Project Director", team: "High Committee", isHod: false, category: "high-comm", classGroup: "5B", video: "JASMYN_EVENT.mp4" },
        { name: "PUTRI NUR GUSTAWINA BINTI HERMES MEDIA PUTRA", role: "Deputy Director", team: "High Committee", isHod: false, category: "high-comm", classGroup: "5C", video: "GUS_EVENT.mp4" },
        { name: "MADELIN SURAYA BINTI MOHD ASRI", role: "Secretary", team: "High Committee", isHod: false, category: "high-comm", classGroup: "5A", video: "LIN_EVENT.mp4" },
        { name: "SYAZWANI ATHIRAH BINTI HASNAN", role: "Assistant Secretary", team: "High Committee", isHod: false, category: "high-comm", classGroup: "5C", video: "WANI_EVENT.mp4" },
        { name: "NOOR ALYA NISA BINTI MD YUSRI", role: "Treasurer", team: "High Committee", isHod: false, category: "high-comm", classGroup: "5C", video: "NISA_EVENT.mp4" },
        { name: "MUHAMMAD FARHAN BIN RAMLAN", role: "Assistant Treasurer", team: "High Committee", isHod: false, category: "high-comm", classGroup: "5B", video: "HAN_EVENT.mp4" },

        { name: "UMI RABIATUL ADAWIAH BINTI MUHAMAD", role: "Head of Department 1", team: "Program & Protocol", isHod: true, category: "protocol", classGroup: "5A", video: "ADAA_EVENT.mp4" },
        { name: "NURUL SAKINAH BINTI SOFLI", role: "Head of Department 2", team: "Program & Protocol", isHod: true, category: "protocol", classGroup: "5B", video: "KEENA_EVENT.mp4" },
        { name: "SITI HUMAIRAH BINTI ABDUL RAHIM", role: "Team Member", team: "Program & Protocol", isHod: false, category: "protocol", classGroup: "5B", video: "MAIRA_EVENT.mp4" },
        { name: "AIN NUR MELISSA BINTI IBRAHIM", role: "Team Member", team: "Program & Protocol", isHod: false, category: "protocol", classGroup: "5C", video: "MEL_EVENT.mp4" },
        { name: "KAMELIA SHAIRA BINTI KAMARUDIN", role: "Team Member", team: "Program & Protocol", isHod: false, category: "protocol", classGroup: "5C", video: "KAMELIA_EVENT.mp4" },
        { name: "NUR AMEENA BINTI AZMAN", role: "Team Member", team: "Program & Protocol", isHod: false, category: "protocol", classGroup: "5A", video: "AMEENA_EVENT.mp4" },
        { name: "SARAH HANIS WADHIHAH BINTI ZABIDI", role: "Team Member", team: "Program & Protocol", isHod: false, category: "protocol", classGroup: "5A", video: "SARAH_EVENT.mp4" },
        { name: "NURUL FARISHA BINTI AHMAD FAISAL", role: "Team Member", team: "Program & Protocol", isHod: false, category: "protocol", classGroup: "5C", video: "FARISHA_EVENT.mp4" },
        { name: "NURUL RUSYDINA BINTI MOHD RIDUWAN", role: "Team Member", team: "Program & Protocol", isHod: false, category: "protocol", classGroup: "5B", video: "RUSYDINA_EVENT.mp4" },

        { name: "ASLINA", role: "Head of Department 1", team: "Creative Team", isHod: true, category: "curriculum", classGroup: "5B", video: "LINA_EVENT.mp4" },
        { name: "NUR AIN DAYANA BINTI MOHD FADIL", role: "Head of Department 2", team: "Creative Team", isHod: true, category: "curriculum", classGroup: "5A", video: "AIND_EVENT.mp4" },
        { name: "QURRATU AINI BINTI CHE MOHD SHAHRIL", role: "Team Member", team: "Creative Team", isHod: false, category: "curriculum", classGroup: "5A", video: "QYU_EVENT.mp4" },
        { name: "NURUL SYAHIRA BINTI AFZANIZAM", role: "Team Member", team: "Creative Team", isHod: false, category: "curriculum", classGroup: "5A", video: "SYAHIRA_EVENT.mp4" },
        { name: "NIK NUR ALYAA BINTI NIK MOHAMED", role: "Team Member", team: "Creative Team", isHod: false, category: "curriculum", classGroup: "5B", video: "NIK_EVENT.mp4" },
        { name: "NUR ATIQAH NATASYA BINTI ABD SAMAD", role: "Team Member", team: "Creative Team", isHod: false, category: "curriculum", classGroup: "5A", video: "TACA_EVENT.mp4" },
        { name: "NURR EDRINNA BINTI JUNAIDI", role: "Team Member", team: "Creative Team", isHod: false, category: "curriculum", classGroup: "5C", video: "ERIN_EVENT.mp4" },
        { name: "NUR FAZLINA BINTI AMIL HASLI", role: "Team Member", team: "Creative Team", isHod: false, category: "curriculum", classGroup: "5A", video: "ELYNA_EVENT.mp4" },

        { name: "NURSYAZIYAH SYAZANA BINTI AHMAD", role: "Head of Department 1", team: "Media & Publicity", isHod: true, category: "publicity", classGroup: "5B", video: "ZEE_EVENT.mp4" },
        { name: "NUREEN BATRISYIA IRDINA BINTI MOHD SHAM", role: "Head of Department 2", team: "Media & Publicity", isHod: true, category: "publicity", classGroup: "5C", video: "NUREEN_EVENT.mp4" },
        { name: "AUNI SYAFIAH BINTI MOHD AZMIZAN", role: "Team Member", team: "Media & Publicity", isHod: false, category: "publicity", classGroup: "5A", video: "AUNI_EVENT.mp4" },
        { name: "ARISSA BINTI AHMAD KHAIRUL", role: "Team Member", team: "Media & Publicity", isHod: false, category: "publicity", classGroup: "5C", video: "ARISSA_EVENT.mp4" },
        { name: "AIN ZULFA BINTI ZAINIZAM", role: "Team Member", team: "Media & Publicity", isHod: false, category: "publicity", classGroup: "5B", video: "AINZ_EVENT.mp4" },
        { name: "MUHAMMAD DANISH AIMAN BIN MOHD ZUKI", role: "Team Member", team: "Media & Publicity", isHod: false, category: "publicity", classGroup: "5B", video: "DANISH_EVENT.mp4" },
        { name: "NAUFAL MU BIN ZAIFUL HIZAM", role: "Team Member", team: "Media & Publicity", isHod: false, category: "publicity", classGroup: "5C", video: "NAUFAL_EVENT.mp4" },

        { name: "AHMAD FIRDAUS BIN ABDUL RAHMAN", role: "Head of Department 1", team: "Logistics", isHod: true, category: "logistics", classGroup: "5A", video: "DAUS_EVENT.mp4" },
        { name: "NURFARAHIN BINTI MOHAMAD ZAIDI", role: "Head of Department 2", team: "Logistics", isHod: true, category: "logistics", classGroup: "5C", video: "FARAHIN_EVENT.mp4" },
        { name: "MUHAMMAD NAIM BIN AZIZUL RAHMAN", role: "Team Member", team: "Logistics", isHod: false, category: "logistics", classGroup: "5A", video: "NAIM_EVENT.mp4" },
        { name: "AIMAN DANISH ISKANDAR BIN MOHD ZUL ISKANDAR", role: "Team Member", team: "Logistics", isHod: false, category: "logistics", classGroup: "5C", video: "IS_EVENT.mp4" },
        { name: "SITI NADIAH BINTI MAZLAN", role: "Team Member", team: "Logistics", isHod: false, category: "logistics", classGroup: "5B", video: "NADIAHM_EVENT.mp4" },

        { name: "NUR ANIS LIYANA BINTI MAT ARIS", role: "Head of Department 1", team: "Sponsorship & Partnership", isHod: true, category: "sponsorship", classGroup: "5A", video: "YANA_EVENT.mp4" },
        { name: "AIN NAJIHAH BINTI KHABIL", role: "Head of Department 2", team: "Sponsorship & Partnership", isHod: true, category: "sponsorship", classGroup: "5C", video: "AINK_EVENT.mp4" },
        { name: "SYASYA QISTINA BINTI MOHD HAIRUL NIZAM", role: "Team Member", team: "Sponsorship & Partnership", isHod: false, category: "sponsorship", classGroup: "5A", video: "SYASYA_EVENT.mp4" },
        { name: "AKMAL NABILAH BINTI SARAFUDDIN", role: "Team Member", team: "Sponsorship & Partnership", isHod: false, category: "sponsorship", classGroup: "5B", video: "NABILAH_EVENT.mp4" },
        { name: "FATIN NAJIHA BINTI ALI SHARIFUDDIN", role: "Team Member", team: "Sponsorship & Partnership", isHod: false, category: "sponsorship", classGroup: "5B", video: "FATIN_EVENT.mp4" },
        { name: "NURIN ISABELLA BINTI ZULKAPLI", role: "Team Member", team: "Sponsorship & Partnership", isHod: false, category: "sponsorship", classGroup: "5C", video: "ISABELLA_EVENT.mp4" },
        { name: "MUHAMMAD HAIKAL BIN YURI AZHAR", role: "Team Member", team: "Sponsorship & Partnership", isHod: false, category: "sponsorship", classGroup: "5C", video: "HAIKAL_EVENT.mp4" },
        { name: "NUR ALIA MAISARAH BINTI AHMAD KAMAL", role: "Team Member", team: "Sponsorship & Partnership", isHod: false, category: "sponsorship", classGroup: "5C", video: "ALIA_EVENT.mp4" },
        { name: "AHMAD HAZIQ BIN ROSELY", role: "Team Member", team: "Sponsorship & Partnership", isHod: false, category: "sponsorship", classGroup: "5C", video: "HAZIQR_EVENT.mp4" },

        { name: "FATIN HANA SOLEHAH BINTI SHUHARDI", role: "Head of Department 1", team: "Technical", isHod: true, category: "technical", classGroup: "5B", video: "HANA_EVENT.mp4" },
        { name: "MUHAMMAD HAZIQ BIN KHAIRUL ANUAR", role: "Head of Department 2", team: "Technical", isHod: true, category: "technical", classGroup: "5B", video: "HAZIQK_EVENT.mp4" },
        { name: "NUR ZULAIKA BINTI MOHD KAMARUL AZLAN", role: "Team Member", team: "Technical", isHod: false, category: "technical", classGroup: "5C", video: "ZULAIKA_EVENT.mp4" },
        { name: "ABDUL BASSIT BIN SASHIM@HASHIM", role: "Team Member", team: "Technical", isHod: false, category: "technical", classGroup: "5A", video: "BASSIT_EVENT.mp4" },
        { name: "NUR AINA FATINI BINTI NASRUDDIN", role: "Team Member", team: "Technical", isHod: false, category: "technical", classGroup: "5C", video: "AINA_EVENT.mp4" },
        { name: "NUR NADIA BINTI MOHD ROSLAN", role: "Team Member", team: "Technical", isHod: false, category: "technical", classGroup: "5C", video: "NADIA_EVENT.mp4" },

        { name: "AMMAR A'FIF BIN MD A'FIFULLAH", role: "Team Member", team: "Special Task & Hospitality", isHod: false, category: "hospitality", classGroup: "5C", video: "AMMAR_EVENT.mp4" },
        { name: "ARIEQ SHAFI BIN NOR ADNAN", role: "Team Member", team: "Special Task & Hospitality", isHod: false, category: "hospitality", classGroup: "5B", video: "ARIEQ_EVENT.mp4" }
      ]
    },
    editorial: {
      advisor: {
        role: "EDITORIAL ADVISOR",
        name: "AZLINAWATI BINTI NGAINON",
        team: "EDITORIAL ADVISORY BOARD",
        isHod: false,
        image: "assets/ADVISOR.JPG"
      },
      subtabs: [
        { id: "all", label: "All Editorial" },
        { id: "high-comm", label: "High Committee" },
        { id: "bm-section", label: "Bahasa Melayu Section" },
        { id: "en-section", label: "English Section" },
        { id: "digital-comm", label: "Communication & Digital" },
        { id: "creative-multimedia", label: "Creative & Multimedia" }
      ],
      members: [
        { name: "MUHAMMAD HAIKAL BIN YURI AZHAR", role: "Editor-in-Chief", team: "Editorial High Committee", isHod: false, category: "high-comm", classGroup: "5C", image: "assets/HAIKAL_MT.JPEG" },
        { name: "NURFARAHIN BINTI MOHAMAD ZAIDI", role: "Assistant Editor-in-Chief", team: "Editorial High Committee", isHod: false, category: "high-comm", classGroup: "5C", image: "assets/FARAHIN_MT.jpeg" },
        { name: "SITI NADIAH BINTI MAZLAN", role: "Secretary", team: "Editorial High Committee", isHod: false, category: "high-comm", classGroup: "5B", image: "assets/NAD_MT.jpeg" },
        { name: "ABDUL BASSIT BIN SASHIM@HASHIM", role: "Managing Editor", team: "Editorial High Committee", isHod: false, category: "high-comm", classGroup: "5A", image: "assets/CIT_MT.jpeg" },

        { name: "AIN NUR MELISSA BINTI IBRAHIM", role: "Bahasa Melayu Editor", team: "Bahasa Melayu Section", isHod: true, category: "bm-section", classGroup: "5C", image: "assets/MEL_BM.png" },
        { name: "AIN ZULFA BINTI ZAINIZAM", role: "Bahasa Melayu Sub-Editor", team: "Bahasa Melayu Section", isHod: false, category: "bm-section", classGroup: "5B", image: "assets/AINZ_BM.png" },
        { name: "UMI RABIATUL ADAWIAH BINTI MUHAMAD", role: "Bahasa Melayu Proofreader", team: "Bahasa Melayu Section", isHod: false, category: "bm-section", classGroup: "5A", image: "assets/ADAA_BM.png" },
        { name: "NUR FAZLINA BINTI AMIL HASLI", role: "BM Journalist", team: "Bahasa Melayu Section", isHod: false, category: "bm-section", classGroup: "5A", image: "assets/ELYNA_BM.png" },
        { name: "NUR AIN DAYANA BINTI MOHD FADIL", role: "BM Journalist", team: "Bahasa Melayu Section", isHod: false, category: "bm-section", classGroup: "5A", image: "assets/AIND_BM.png" },
        { name: "ARIEQ SHAFI BIN NOR ADNAN", role: "BM Journalist", team: "Bahasa Melayu Section", isHod: false, category: "bm-section", classGroup: "5B", image: "assets/ARIEQ_BM.png" },
        { name: "NURUL RUSYDINA BINTI MOHD RIDUWAN", role: "BM Journalist", team: "Bahasa Melayu Section", isHod: false, category: "bm-section", classGroup: "5B", image: "assets/RUSYDINA_BM.png" },
        { name: "AHMAD HAZIQ BIN ROSELY", role: "BM Journalist", team: "Bahasa Melayu Section", isHod: false, category: "bm-section", classGroup: "5C", image: "assets/AHAZIQ_BM.png" },
        { name: "AMMAR A'FIF BIN MD A'FIFULLAH", role: "BM Journalist", team: "Bahasa Melayu Section", isHod: false, category: "bm-section", classGroup: "5C", image: "assets/AMMAR_BM.png" },
        { name: "MUHAMMAD HAZIQ BIN KHAIRUL ANUAR", role: "BM Journalist", team: "Bahasa Melayu Section", isHod: false, category: "bm-section", classGroup: "5B", image: "assets/MHAZIQ_BM.png" },
        { name: "NURR EDRINNA BINTI JUNAIDI", role: "BM Journalist", team: "Bahasa Melayu Section", isHod: false, category: "bm-section", classGroup: "5C", image: "assets/ERYN_BM.png" },
        { name: "NURUL FARISHA BINTI AHMAD FAISAL", role: "BM Journalist", team: "Bahasa Melayu Section", isHod: false, category: "bm-section", classGroup: "5C", image: "assets/FARISHA_BM.png" },

        { name: "NUR AMEENA BINTI AZMAN", role: "English Editor", team: "English Section", isHod: true, category: "en-section", classGroup: "5A", image: "assets/AMEENA_ENG.png" },
        { name: "SARAH HANIS WADHIHAH BINTI ZABIDI", role: "English Sub-Editor", team: "English Section", isHod: false, category: "en-section", classGroup: "5A", image: "assets/SARAH_ENG.png" },
        { name: "SITI HUMAIRAH BINTI ABDUL RAHIM", role: "English Proofreader", team: "English Section", isHod: false, category: "en-section", classGroup: "5B", image: "assets/MAIRA_ENG.PNG" },
        { name: "AUNI SYAFIAH BINTI MOHD AZMIZAN", role: "English Journalist", team: "English Section", isHod: false, category: "en-section", classGroup: "5A", image: "assets/AUNI_ENG.png" },
        { name: "MADELIN SURAYA BINTI MOHD ASRI", role: "English Journalist", team: "English Section", isHod: false, category: "en-section", classGroup: "5A", image: "assets/LIN_ENG.png" },
        { name: "NUR ANIS LIYANA BINTI MAT ARIS", role: "English Journalist", team: "English Section", isHod: false, category: "en-section", classGroup: "5A", image: "assets/YANA_ENG.png" },
        { name: "NUR ATIQAH NATASYA BINTI ABD SAMAD", role: "English Journalist", team: "English Section", isHod: false, category: "en-section", classGroup: "5A", image: "assets/TACA_ENG.png" },
        { name: "SYASYA QISTINA BINTI MOHD HAIRUL NIZAM", role: "English Journalist", team: "English Section", isHod: false, category: "en-section", classGroup: "5A", image: "assets/SYASYA_ENG.png" },
        { name: "FATIN HANA SOLEHAH BINTI SHUHARDI", role: "English Journalist", team: "English Section", isHod: false, category: "en-section", classGroup: "5B", image: "assets/HANA_ENG.png" },
        { name: "NUR IMAN JASMYN BINTI MOHD ZAMRI", role: "English Journalist", team: "English Section", isHod: false, category: "en-section", classGroup: "5B", image: "assets/JAS_ENG.png" },
        { name: "NUR AINA FATINI BINTI NASRUDDIN", role: "English Journalist", team: "English Section", isHod: false, category: "en-section", classGroup: "5C", image: "assets/AINA_ENG.png" },

        { name: "NURSYAZIYAH SYAZANA BINTI AHMAD", role: "Social Media Editor", team: "Social Media Team", isHod: true, category: "digital-comm", classGroup: "5B", image: "assets/ZEE_SM.png" },
        { name: "QURRATU AINI BINTI CHE MOHD SHAHRIL", role: "Social Media Team", team: "Social Media Team", isHod: false, category: "digital-comm", classGroup: "5A", image: "assets/QYU_SM.png" },
        { name: "NAUFAL MUAMMAR BIN ZAIFUL HIZAM", role: "Social Media Team", team: "Social Media Team", isHod: false, category: "digital-comm", classGroup: "5C", image: "assets/NAUFAL_SM.png" },
        { name: "ARISSA BINTI AHMAD KHAIRUL", role: "Social Media Team", team: "Social Media Team", isHod: false, category: "digital-comm", classGroup: "5C", image: "assets/ARISSA_SM.png" },
        { name: "NURUL SYAHIRA BINTI AFZANIZAM", role: "Website Editor", team: "Website Team", isHod: true, category: "digital-comm", classGroup: "5A", image: "assets/SYAA_WEB.png" },
        { name: "MUHAMMAD DANISH AIMAN BIN MOHD ZUKI", role: "Content Editor", team: "Website Team", isHod: false, category: "digital-comm", classGroup: "5B", image: "assets/DANISH_WEB.png" },
        { name: "MUHAMMAD FARHAN BIN RAMLAN", role: "Multimedia Editor", team: "Website Team", isHod: false, category: "digital-comm", classGroup: "5B", image: "assets/HAN_WEB.png" },
        { name: "SYAZWANI ATHIRAH BINTI HASNAN", role: "Multimedia Editor", team: "Website Team", isHod: false, category: "digital-comm", classGroup: "5C", image: "assets/WANI_WEB.png" },
        { name: "NUR ZULAIKA BINTI MOHD KAMARUL AZLAN", role: "Infographic Editor", team: "Infographic Team", isHod: true, category: "digital-comm", classGroup: "5C", image: "assets/ZULAIKHA_INFO.png" },
        { name: "NUREEN BATRISYIA IRDINA BINTI MOHD SHAM", role: "Infographic Sub-Editor (BM)", team: "Infographic Team", isHod: false, category: "digital-comm", classGroup: "5C", image: "assets/NURYN_INFO.png" },
        { name: "FATIN NAJIHA BINTI ALI SHARIFUDDIN", role: "Infographic Sub-Editor (BM)", team: "Infographic Team", isHod: false, category: "digital-comm", classGroup: "5B", image: "assets/FATIN_INFO.png" },
        { name: "KAMELIA SHAIRA BINTI KAMARUDIN", role: "Infographic Sub-Editor (ENG)", team: "Infographic Team", isHod: false, category: "digital-comm", classGroup: "5C", image: "assets/KAMELIA_INFO.png" },

        { name: "AIMAN DANISH ISKANDAR BIN MOHD ZUL ISKANDAR", role: "Creative Editor", team: "Creative Team", isHod: true, category: "creative-multimedia", classGroup: "5C", image: "assets/ISKANDAR_CREATIVE.png" },
        { name: "ASLINA", role: "Creative Team", team: "Creative Team", isHod: false, category: "creative-multimedia", classGroup: "5B", image: "assets/ASLINA_CREATIVE.png" },
        { name: "NIK NUR ALYAA BINTI NIK MOHAMED", role: "Creative Team", team: "Creative Team", isHod: false, category: "creative-multimedia", classGroup: "5B", image: "assets/NIK_CREATIVE.png" },
        { name: "PUTRI NUR GUSTAWINA BINTI HERMES MEDIA PUTRA", role: "Creative Team", team: "Creative Team", isHod: false, category: "creative-multimedia", classGroup: "5C", image: "assets/GUS_CREATIVE.png" },
        { name: "NUR NADIA BINTI MOHD ROSLAN", role: "Photo Editor", team: "Photo & Video Team", isHod: true, category: "creative-multimedia", classGroup: "5C", image: "assets/NAD_PV.png" },
        { name: "MUHAMMAD NAIM BIN AZIZUL RAHMAN", role: "Photo Sub-Editor", team: "Photo & Video Team", isHod: false, category: "creative-multimedia", classGroup: "5A", image: "assets/NAIM_PV.png" },
        { name: "NOOR ALYA NISA BINTI MD YUSRI", role: "Video Editor", team: "Photo & Video Team", isHod: true, category: "creative-multimedia", classGroup: "5C", image: "assets/NISA_PV.png" },
        { name: "NURUL SAKINAH BINTI SOFLI", role: "Video Sub-Editor", team: "Photo & Video Team", isHod: false, category: "creative-multimedia", classGroup: "5B", image: "assets/KEENA_PV.png" },
        { name: "NUR ALIA MAISARAH BINTI AHMAD KAMAL", role: "Podcast Editor", team: "Podcast Team", isHod: true, category: "creative-multimedia", classGroup: "5C", image: "assets/ALIA_POD.png" },
        { name: "NURIN ISABELLA BINTI ZULKAPLI", role: "Podcast Sub-Editor", team: "Podcast Team", isHod: false, category: "creative-multimedia", classGroup: "5C", image: "assets/ISABELLA_POD.png" },
        { name: "AHMAD FIRDAUS BIN ABDUL RAHMAN", role: "Podcast Team", team: "Podcast Team", isHod: false, category: "creative-multimedia", classGroup: "5A", image: "assets/DAUS_POD.png" },
        { name: "AKMAL NABILAH BINTI SARAFUDDIN", role: "Podcast Team", team: "Podcast Team", isHod: false, category: "creative-multimedia", classGroup: "5B", image: "assets/NAB_POD.png" },
        { name: "AIN NAJIHAH BINTI KHABIL", role: "Podcast Team", team: "Podcast Team", isHod: false, category: "creative-multimedia", classGroup: "5C", image: "assets/AINK_POD.png" }
      ]
    }
  };

  // ==========================================
  // 4. DIRECTORY RENDERING
  // ==========================================
  let currentMainTab = 'newscamp';
  let currentSubTab = 'all';

  const subtabsBar = document.getElementById('subtabs-bar');
  const advisorShowcase = document.getElementById('advisor-showcase');
  const dividerLabel = document.getElementById('divider-label');
  const membersGrid = document.getElementById('members-grid');
  const mainTabBtns = document.querySelectorAll('.main-tab-btn');

  function renderView() {
    const currentData = orgData[currentMainTab];
    if (!currentData) return;

    if (advisorShowcase) {
      const isNewscamp = currentMainTab === 'newscamp';
      const advisorVideo = currentData.advisor.video;
      const advisorImage = currentData.advisor.image;

      advisorShowcase.innerHTML = `
        <div class="profile-card" style="max-width: 320px; margin: 0 auto;">
          ${isNewscamp && advisorVideo ? `
            <div class="profile-avatar-wrap">
              <video autoplay loop muted playsinline class="profile-avatar" poster="assets/ADVISOR_EVENT.jpg">
                <source src="assets/${advisorVideo}" type="video/mp4">
              </video>
            </div>
          ` : advisorImage ? `
            <div class="profile-avatar-wrap">
              <img src="${advisorImage}" alt="${currentData.advisor.name}" class="profile-avatar" onerror="this.src='assets/ADVISOR.JPG';">
            </div>
          ` : ''}
          <div class="profile-team-tag">${currentData.advisor.team}</div>
          <h3 class="profile-role">${currentData.advisor.role}</h3>
          <p class="profile-name">${currentData.advisor.name}</p>
        </div>
      `;
    }

    if (subtabsBar) {
      subtabsBar.innerHTML = currentData.subtabs.map(sub => `
        <button class="subtab-btn ${sub.id === currentSubTab ? 'active' : ''}" data-sub="${sub.id}">
          ${sub.label}
        </button>
      `).join('');

      document.querySelectorAll('#subtabs-bar .subtab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          currentSubTab = btn.dataset.sub;
          document.querySelectorAll('#subtabs-bar .subtab-btn').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          renderMembers();
        });
      });
    }

    renderMembers();
  }

  function renderMembers() {
    const currentData = orgData[currentMainTab];
    if (!currentData || !membersGrid) return;

    if (dividerLabel) {
      const activeSubObj = currentData.subtabs.find(s => s.id === currentSubTab);
      dividerLabel.textContent = (activeSubObj && activeSubObj.id !== 'all') 
        ? activeSubObj.label.toUpperCase() 
        : (currentMainTab === 'newscamp' ? 'EXECUTIVE HIGH COMMITTEE & DEPARTMENTS' : 'EDITORIAL HIGH COMMITTEE & DESKS');
    }

    const filteredMembers = currentSubTab === 'all'
      ? currentData.members
      : currentData.members.filter(m => m.category === currentSubTab);

    membersGrid.innerHTML = filteredMembers.map(member => {
      const isNewscamp = currentMainTab === 'newscamp';
      const isEditorialNonHighComm = currentMainTab === 'editorial' && member.category !== 'high-comm';
      const videoSrc = member.video ? `assets/${member.video}` : null;
      const fallbackPoster = member.video ? `assets/${member.video.replace('.mp4', '.jpg')}` : 'assets/dummy_photo.jpg';
      const imageSrc = member.image || 'assets/dummy_photo.jpg';

      const mediaHTML = isNewscamp && videoSrc
        ? `
          <div class="profile-avatar-wrap">
            <video autoplay loop muted playsinline class="profile-avatar" poster="${fallbackPoster}">
              <source src="${videoSrc}" type="video/mp4">
            </video>
          </div>
        `
        : `
          <div class="profile-avatar-wrap ${isEditorialNonHighComm ? 'square-avatar' : ''}">
            <img src="${imageSrc}" alt="${member.name}" class="profile-avatar" onerror="this.src='assets/dummy_photo.jpg';">
          </div>
        `;

      return `
        <div class="profile-card">
          ${mediaHTML}
          
          <div class="profile-team-tag">
            ${member.team} ${member.isHod ? '<span class="hod-badge">• HOD</span>' : ''}
          </div>
          
          <h3 class="profile-role">${member.role}</h3>
          <p class="profile-name">${member.name}</p>
          <span class="profile-class">${member.classGroup}</span>
        </div>
      `;
    }).join('');
  }

  mainTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      mainTabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentMainTab = btn.dataset.main;
      currentSubTab = 'all';
      renderView();
    });
  });

  renderView();

  // ==========================================
  // 5. EVENT MODAL POPUPS & SLIDESHOW
  // ==========================================
  let currentSlideIndex = 0;

  const eventDetails = {
    colloquium: {
      badge: "E-COLLOQUIUM 2026",
      title: "ENOUGH BAD NEWS?",
      subtitle: "Rethinking Journalism Through Solutions & Visual Storytelling",
      description: "Virtual sessions connect industry experts and alumni with audiences locally and internationally, enabling meaningful exchanges of knowledge and experience.",
      posterImg: "assets/ECOLL_POSTER.png",
      overviewTitle: "Colloquium Overview",
      speakersHeading: "Meet the Panelists & Moderator",
      overview: {
        date: "3 November 2026",
        time: "10:00 A.M. (MYT)",
        platform: "Streaming Live on YouTube (@Journalism Colloquium)"
      },
      speakers: [
        {
          type: "PANELIST",
          name: "Kyuwon Lee",
          role: "Training & Curriculum Manager, Solutions Journalism Network",
          image: "assets/KYUWON_LEE.png"
        },
        {
          type: "PANELIST",
          name: "Aizuddin Saad",
          role: "Mainstream Media Practitioner",
          image: "assets/AIZUDDIN_SAAD.png"
        },
        {
          type: "PANELIST",
          name: "Shamshahrin Shamsudin",
          role: "Photojournalist",
          image: "assets/SHAMSHAHRIN.png"
        },
        {
          type: "MODERATOR",
          name: "Nur Amira Afrina",
          role: "Journalist",
          image: "assets/AMIRA_AFRINA.png"
        }
      ],
      gallery: Array.from({ length: 17 }, (_, i) => `assets/ECOLLOQUIUM_PHOTOS (${i + 1}).jpg`),
      newsLink: "tab-news"
    },
    workshop: {
      badge: "MEDIA WORKSHOP 2026 • IN CONJUNCTION WITH COMMED FESTIVAL",
      title: "MEDIA WORKSHOP",
      subtitle: "On Solutions Journalism",
      description: "An intensive full-day workshop equipping student journalists with practical frameworks for finding a solutions angle and translating solutions journalism into impactful multimedia storytelling.",
      posterImg: "assets/Main Digital Backdrop.jpg",
      overviewTitle: "Workshop Overview",
      speakersHeading: "Meet the Speakers",
      overview: {
        date: "23 November 2026 (Monday)",
        time: "8:00 A.M. – 4:00 P.M.",
        platform: "Bilik Seminar PTAR 1, UiTM Shah Alam"
      },
      speakers: [
        {
          type: "SESSION 1 SPEAKER",
          name: "Ian Yee",
          role: "The Fourth",
          topic: "Finding and Reporting a Solutions Angle",
          image: "assets/IAN YEE.png"
        },
        {
          type: "SESI 2 SPEAKER",
          name: "Seth Akmal",
          role: "Astro Awani",
          topic: "Menterjemah Kewartawanan Solusi kepada Penceritaan Multimedia",
          image: "assets/SETH AKMAL.png"
        }
      ],
      gallery: Array.from({ length: 25 }, (_, i) => i + 1)
        .filter(n => n !== 11)
        .map(n => {
          const num = String(n).padStart(2, '0');
          return `assets/NEWSCAMP_${num}.jpg`;
        }),
      newsLink: "tab-news"
    }
  };

  window.openEventModal = function(type) {
    const data = eventDetails[type];
    if (!data) return;

    currentSlideIndex = 0;

    const modal = document.getElementById('event-modal');
    const modalBody = document.getElementById('modal-body');

    const speakersHTML = data.speakers.length > 0 ? `
      <div class="modal-speakers-section">
        <div class="modal-section-tag">FEATURED SPEAKERS</div>
        <h3 class="modal-section-title">${data.speakersHeading || 'Meet the Panelists & Moderator'}</h3>
        <div class="modal-speakers-grid">
          ${data.speakers.map(s => `
            <div class="speaker-card">
              <div class="speaker-img-wrap">
                <img src="${s.image}" alt="${s.name}" class="speaker-img" onerror="this.src='assets/ADVISOR_EVENT_2.jpg'">
              </div>
              <div class="speaker-card-body">
                <span class="speaker-tag">${s.type}</span>
                <h4 class="speaker-name">${s.name}</h4>
                <p class="speaker-role">${s.role}${s.topic ? ` • ${s.topic}` : ''}</p>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    ` : '';

    const galleryHTML = data.gallery && data.gallery.length > 0 ? `
      <div class="modal-gallery-section">
        <div class="modal-section-tag">EVENT HIGHLIGHTS</div>
        <h3 class="modal-section-title">Photo Gallery</h3>
        
        <div class="slideshow-container">
          <div class="slideshow-track" id="slideshow-track">
            ${data.gallery.map((imgSrc, index) => {
              const lowerSrc = imgSrc.replace(/\.JPG$/i, '.jpg');
              const upperSrc = imgSrc.replace(/\.jpg$/i, '.JPG');
              const jpegSrc = imgSrc.replace(/\.(jpg|JPG)$/i, '.jpeg');
              const pngSrc = imgSrc.replace(/\.(jpg|JPG)$/i, '.png');
              return `
                <div class="slide ${index === 0 ? 'active' : ''}">
                  <img src="${imgSrc}" 
                       alt="${data.title} Slide ${index + 1}" 
                       class="slide-img" 
                       onerror="this.onerror=function(){ this.onerror=function(){ this.onerror=function(){ this.onerror=function(){ this.src='assets/dummy_photo.jpg'; }; this.src='${pngSrc}'; }; this.src='${jpegSrc}'; }; this.src='${lowerSrc}'; }; this.src='${upperSrc}';">
                </div>
              `;
            }).join('')}
          </div>

          <button class="slide-prev" onclick="moveSlide(-1)">&#10094;</button>
          <button class="slide-next" onclick="moveSlide(1)">&#10095;</button>

          <div class="slide-dots">
            ${data.gallery.map((_, index) => `
              <span class="dot ${index === 0 ? 'active' : ''}" onclick="goToSlide(${index})"></span>
            `).join('')}
          </div>
        </div>
      </div>
    ` : '';

    modalBody.innerHTML = `
      <div class="modal-hero-banner">
        <span class="modal-hero-badge">${data.badge}</span>
        <h1 class="modal-hero-title">${data.title}</h1>
        <h2 class="modal-hero-subtitle">${data.subtitle}</h2>
        <p class="modal-hero-desc">${data.description}</p>
      </div>

      <div class="modal-content-grid">
        <div class="modal-poster-wrap">
          <img src="${data.posterImg}" alt="${data.title}" class="modal-poster-img" onerror="this.src='assets/dummy_photo.jpg'">
        </div>
        <div class="modal-details-card">
          <div class="modal-section-tag">SESSION DETAILS</div>
          <h3 class="modal-section-title">${data.overviewTitle || 'Session Overview'}</h3>
          <ul class="event-meta-list">
            <li><strong>📅 Date:</strong> ${data.overview.date}</li>
            <li><strong>⏰ Time:</strong> ${data.overview.time}</li>
            <li><strong>📍 Venue / Platform:</strong> ${data.overview.platform}</li>
          </ul>
        </div>
      </div>

      ${speakersHTML}
      ${galleryHTML}

      <div style="margin-top: 2rem;">
        <button onclick="closeEventModal(); window.switchTab('${data.newsLink}');" class="modal-action-btn">
          Read Full Coverage of This Event &rarr;
        </button>
      </div>
    `;

    modal.classList.add('active');
  };

  window.closeEventModal = function() {
    const modal = document.getElementById('event-modal');
    if (modal) modal.classList.remove('active');
  };

  window.moveSlide = function(direction) {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    if (!slides.length) return;

    slides[currentSlideIndex].classList.remove('active');
    if (dots[currentSlideIndex]) dots[currentSlideIndex].classList.remove('active');

    currentSlideIndex = (currentSlideIndex + direction + slides.length) % slides.length;

    slides[currentSlideIndex].classList.add('active');
    if (dots[currentSlideIndex]) dots[currentSlideIndex].classList.add('active');
  };

  window.goToSlide = function(index) {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    if (!slides.length) return;

    slides[currentSlideIndex].classList.remove('active');
    if (dots[currentSlideIndex]) dots[currentSlideIndex].classList.remove('active');

    currentSlideIndex = index;

    slides[currentSlideIndex].classList.add('active');
    if (dots[currentSlideIndex]) dots[currentSlideIndex].classList.add('active');
  };

  // ==========================================
  // 6. GENERAL GRID FILTER HELPER & LISTENER
  // ==========================================
  window.filterGrid = function(gridId, category) {
    const cards = document.querySelectorAll(`#${gridId} .article-card`);
    cards.forEach(card => {
      const cardCat = card.getAttribute('data-category');
      if (category === 'all' || cardCat === category) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });
  };

  document.querySelectorAll('[data-news-lang]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      document.querySelectorAll('[data-news-lang]').forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      filterGrid('news-grid', e.target.getAttribute('data-news-lang'));
    });
  });

  document.querySelectorAll('[data-podcast-type]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      document.querySelectorAll('[data-podcast-type]').forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      filterGrid('podcast-grid', e.target.getAttribute('data-podcast-type'));
    });
  });

  // ==========================================
  // 7. ARTICLE READERS DATA & ROUTING
  // ==========================================
  const newsArticlesData = {
    'news-1': {
      badge: 'E-COLLOQUIUM COVERAGE',
      headline: 'Kewartawanan Foto Alat Utama Sampaikan Mesej Berimpak',
      meta: 'Oleh Farhan Ramlan',
      lead: 'Kewartawanan foto bukan sekadar melengkapi berita, sebaliknya berperanan sebagai alat utama untuk menyampaikan mesej dengan lebih berimpak kepada pembaca.',
      body: `
        <p style="line-height: 1.8; color: #334155; margin-top: 1.25rem;">
          Perkara itu ditegaskan pengamal media berpengalaman, Aizuddin Saad ketika sesi e-Kolokium Kewartawanan ke-54 anjuran pelajar tahun akhir program Kewartawanan, Fakulti Komunikasi dan Pengajian Media, Universiti Teknologi MARA (UiTM) Shah Alam.
        </p>

        <figure style="margin: 2rem 0; text-align: center;">
          <img src="assets/FR_COLLOQUIUM_1.jpg" 
               alt="Barisan penggerak program bersama moderator" 
               style="width: 100%; border-radius: 12px; box-shadow: 0 4px 15px rgba(0,0,0,0.08);" 
               onerror="this.onerror=function(){ this.onerror=function(){ this.src='assets/dummy_photo.jpg'; }; this.src='assets/FR_COLLOQUIUM_1.jpeg'; }; this.src='assets/FR_COLLOQUIUM_1.png';">
          <figcaption style="font-size: 0.82rem; color: #64748b; margin-top: 0.75rem; text-align: center; font-style: italic;">
            Barisan penggerak program bersama moderator (hadapan kiri) selepas menjayakan siaran langsung e-Kolokium Kewartawanan Ke-54 - FOTO NEWSCAMP 7.0
          </figcaption>
        </figure>

        <p style="line-height: 1.8; color: #334155; margin-top: 1.25rem;">
          Program turut menampilkan Pengurus Latihan dan Kurikulum Solutions Journalism Network, Kyuwon Lee dari Korea Selatan serta wartawan foto veteran, Shamshahrin Shamsudin.
        </p>

        <blockquote style="border-left: 4px solid var(--ci-burgundy, #79040A); padding-left: 1.25rem; margin: 1.75rem 0; font-style: italic; color: #1e293b; font-weight: 500;">
          “Dalam kewartawanan foto, daya tarikan visual sahaja tidak mencukupi kerana sebuah gambar perlu merakam isu penting,” jelas Aizuddin.
        </blockquote>

        <p style="line-height: 1.8; color: #334155; margin-top: 1.25rem;">
          Menurut beliau lagi, penggabungan kewartawanan penyelesaian dan foto amat penting bagi mengalihkan fokus pembaca daripada sekadar memberi perhatian kepada isu semata-mata, kepada langkah penyelesaian yang proaktif.
        </p>

        <figure style="margin: 2rem 0; text-align: center;">
          <img src="assets/FR_COLLOQUIUM_2.jpg" 
               alt="Foto tangkapan Aizuddin Saad" 
               style="width: 100%; border-radius: 12px; box-shadow: 0 4px 15px rgba(0,0,0,0.08);" 
               onerror="this.onerror=function(){ this.onerror=function(){ this.src='assets/dummy_photo.jpg'; }; this.src='assets/FR_COLLOQUIUM_2.jpeg'; }; this.src='assets/FR_COLLOQUIUM_2.png';">
          <figcaption style="font-size: 0.82rem; color: #64748b; margin-top: 0.75rem; text-align: center; font-style: italic;">
            Foto tangkapan Aizuddin menggambarkan ketabahan sekumpulan pelumba basikal yang berganding bahu menyelamatkan khemah, menzahirkan nilai daya tahan komuniti berbanding sekadar memaparkan kesusahan - FOTO AIZUDDIN SAAD
          </figcaption>
        </figure>

        <blockquote style="border-left: 4px solid var(--ci-burgundy, #79040A); padding-left: 1.25rem; margin: 1.75rem 0; font-style: italic; color: #1e293b; font-weight: 500;">
          “Susun atur visual dan naratif penceritaan perlu disulami dengan elemen kemanusiaan yang mampu menyentuh jiwa, kerana sekeping gambar berupaya memberi kesan yang mendalam,” ujarnya.
        </blockquote>

        <p style="line-height: 1.8; color: #334155; margin-top: 1.25rem;">
          Aizuddin turut mengingatkan bakal wartawan agar sentiasa mematuhi etika kewartawanan dan mengutamakan proses semakan fakta demi mengekalkan integriti dalam profesion itu.
        </p>

        <p style="line-height: 1.8; color: #334155; margin-top: 1.25rem;">
          Mengetengahkan tema “Enough Bad News? Rethinking Journalism Through Solutions and Visual Storytelling”, e-Kolokium Kewartawanan Ke-54 meraih lebih daripada 4,000 tontonan secara langsung di YouTube pada 3 November lalu.
        </p>

        <p style="line-height: 1.8; color: #334155; margin-top: 1.25rem;">
          Kolokium secara dalam talian yang diadakan setiap semester itu bertujuan mendedahkan pendekatan pelaporan yang lebih seimbang menerusi gabungan penceritaan kewartawanan penyelesaian dan impak kewartawanan foto.
        </p>
      `
    },
    'news-2': {
      badge: 'E-COLLOQUIUM COVERAGE',
      headline: 'Bridging the Helplessness Gap Through Evidence-Based Solutions Journalism',
      meta: 'By Syahira Afzanizam',
      lead: "Journalism should go beyond highlighting failures and report rigorously on how problems are tackled and resolved, said Solutions Journalism Network's (SJN) Training and Curriculum Manager, Kyuwon Lee.",
      body: `
        <p style="line-height: 1.8; color: #334155; margin-top: 1.25rem;">
          He was speaking at the 54th Journalism e-Colloquium, organised by final-year Journalism students from the Faculty of Communication and Media Studies (FCMS), University Teknologi MARA (UiTM) Shah Alam.
        </p>

        <figure style="margin: 2rem 0; text-align: center;">
          <img src="assets/SA_ECOLLOQUIUM_01.jpg" 
               alt="54th Journalism e-Colloquium Group Photo" 
               style="width: 100%; border-radius: 12px; box-shadow: 0 4px 15px rgba(0,0,0,0.08);" 
               onerror="this.src='assets/dummy_photo.jpg';">
          <figcaption style="font-size: 0.82rem; color: #64748b; margin-top: 0.75rem; text-align: center; font-style: italic;">
            Advisor Azlinawati Ngainon (centre) and moderator Amira Afrina (third from the right), and the final-year Journalism students following the successful completion of the 54th Journalism e-Colloquium.
          </figcaption>
        </figure>
        
        <p style="line-height: 1.8; color: #334155; margin-top: 1.25rem;">
          He defined solutions journalism as rigorous, evidence-based reporting on responses to social problems.
        </p>

        <blockquote style="border-left: 4px solid var(--ci-burgundy, #79040A); padding-left: 1.25rem; margin: 1.75rem 0; font-style: italic; color: #1e293b; font-weight: 500;">
          "Solutions journalism is, in a way, a social anatomy of what went well, what worked better, who made it better, and how," he explained.
        </blockquote>

        <p style="line-height: 1.8; color: #334155; margin-top: 1.25rem;">
          He said this approach helps close the gap left by problem-heavy news, which often leaves audiences feeling powerless and disengaged. He advised future journalists to focus on concrete, localised responses rather than broad, abstract topics.
        </p>

        <figure style="margin: 2rem 0; text-align: center;">
          <img src="assets/SA_ECOLLOQUIUM_02.png" 
               alt="Kyuwon Lee Online Presentation" 
               style="width: 100%; border-radius: 10px; box-shadow: 0 4px 15px rgba(0,0,0,0.08);" 
               onerror="this.src='assets/dummy_photo.jpg';">
          <figcaption style="font-size: 0.82rem; color: #64748b; margin-top: 0.75rem; text-align: center; font-style: italic;">
            Solutions Journalism Network's Training and Curriculum Manager, Kyuwon Lee, delivers an online presentation on solutions journalism and shifting the media focus from problems to responses.
          </figcaption>
        </figure>

        <blockquote style="border-left: 4px solid var(--ci-burgundy, #79040A); padding-left: 1.25rem; margin: 1.75rem 0; font-style: italic; color: #1e293b; font-weight: 500;">
          "People feel helpless, voiceless reading the news. Solutions journalism is also able to fill this gap between the current tendency of news coverage and what people feel like they are missing from it," he said.
        </blockquote>

        <p style="line-height: 1.8; color: #334155; margin-top: 1.25rem;">
          To avoid turning a solutions story into public relations, he said reporters must examine how a response works, back it with evidence, share transferable insights, and acknowledge its limitations.
        </p>

        <p style="line-height: 1.8; color: #334155; margin-top: 1.25rem;">
          The three-hour virtual event, themed "Enough Bad News? Rethinking Journalism Through Solutions and Visual Storytelling", drew more than 4,000 views. It was held via Google Meet and the official Journalism Colloquium platform.
        </p>
      `
    }
  };

  window.openNewsArticle = function(id) {
    const article = newsArticlesData[id];
    if (!article) return;

    const contentContainer = document.getElementById('news-article-content');
    if (contentContainer) {
      contentContainer.innerHTML = `
        <button onclick="closeNewsArticle()" class="back-btn" style="margin-bottom: 1.5rem;">
          &larr; Back to News Directory
        </button>
        <span class="feature-badge">${article.badge}</span>
        <h1 class="article-headline" style="color: var(--ci-burgundy, #79040A); font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 1.8rem; margin: 1rem 0 0.5rem;">${article.headline}</h1>
        <p style="color: #64748b; font-size: 0.85rem; font-weight: 600;">${article.meta}</p>

        <hr style="margin: 1.5rem 0; border: none; border-top: 1px solid #e2e8f0;">
        
        <p class="lead-paragraph" style="font-weight: 600; font-size: 1.1rem; line-height: 1.7; color: #0f172a;">
          ${article.lead}
        </p>

        ${article.body}
      `;
    }

    document.getElementById('news-directory-view').style.display = 'none';
    document.getElementById('news-article-view').style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  window.closeNewsArticle = function() {
    document.getElementById('news-article-view').style.display = 'none';
    document.getElementById('news-directory-view').style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const newsPlusArticlesData = {
    'newsplus-1': {
      badge: 'LAPORAN PELAPOR • SESI KEDUA',
      headline: 'Penceritaan Visual, Ketepatan Detik dan Ketahanan Mental dalam Kewartawanan Foto',
      meta: 'Oleh Ammar Afif',
      lead: 'Sesi kedua e-Kolokium Kewartawanan ke-54 anjuran pelajar tahun akhir Sarjana Muda Komunikasi Massa (Kepujian) Kewartawanan, Fakulti Komunikasi dan Pengajian Media, Universiti Teknologi MARA (UiTM) Shah Alam yang berlangsung pada 3 November 2026 memberi tumpuan kepada peranan kritikal penceritaan visual dalam landskap media moden.',
      body: `
        <p style="line-height: 1.8; color: #334155; margin-top: 1.25rem;">
          Sesi ini menampilkan <strong>Nur Amira Afrina Muhammad Hafizul Feisal</strong>, wartawan <em>Ekonomi Rakyat</em> sebagai moderator serta panel jemputan, <strong>Mohd Aizuddin Akmal Saad</strong>, wartawan foto ternama. Sepanjang perkongsian tersebut, beliau yang mesra disapa Aizuddin berkongsi pengalaman sebenar di lapangan dengan memberi fokus kepada beberapa aspek utama dalam penghasilan karya kewartawanan foto:
        </p>

        <ul style="line-height: 1.8; color: #334155; margin: 1rem 0 1.5rem 1.5rem;">
          <li>Penceritaan yang kemas.</li>
          <li>Kepekaan membaca gerak geri subjek.</li>
          <li>Empati terhadap komuniti sasar.</li>
          <li>Ketahanan mental dalam menghasilkan karya foto.</li>
        </ul>

        <figure style="margin: 2rem 0; text-align: center;">
          <img src="assets/AA_AIZUDDIN_01.jpeg" alt="Panel jemputan Aizuddin Saad dan Moderator Nur Amira Afrina" style="width: 100%; border-radius: 12px; box-shadow: 0 4px 15px rgba(0,0,0,0.08);" onerror="this.src='assets/dummy_photo.jpg';">
          <figcaption style="font-size: 0.82rem; color: #64748b; margin-top: 0.75rem; text-align: center; font-style: italic;">
            Panel jemputan, Aizuddin Saad (kanan) dan Moderator, Nur Amira Afrina Muhammad Hafizul Feisal (kiri) membincangkan penceritaan visual, susunan foto dan kewartawanan penyelesaian ketika sesi kedua e-Kolokium Kewartawanan ke-54.
          </figcaption>
        </figure>

        <p style="line-height: 1.8; color: #334155; margin-top: 1.25rem;">
          Pengisian sesi ini memberi gambaran yang lebih efektif dan praktikal kepada para peserta tentang realiti sebenar dunia penceritaan visual serta cabaran bertugas di lapangan. Antara objektif utama e-kolokium yang diadakan secara dalam talian ini termasuk:
        </p>

        <ul style="line-height: 1.8; color: #334155; margin: 1rem 0 1.5rem 1.5rem;">
          <li><strong>Memantapkan penceritaan visual melalui susunan foto dan kewartawanan penyelesaian:</strong> Membantu peserta memahami cara menyunting dan menyusun urutan gambar secara terancang supaya setiap foto saling melengkapi dan membentuk satu jalan cerita yang jelas.</li>
          <li><strong>Menyerlahkan nilai empati dan kebersamaan komuniti:</strong> Menunjukkan bagaimana gambar mampu merakam kisah sebenar mangsa bencana dan krisis secara jujur, terutamanya melibatkan golongan wanita dan anak kecil.</li>
          <li><strong>Menguasai teknik visual:</strong> Menekankan kepentingan membaca bahasa tubuh serta bermain dengan sudut kreatif seperti pantulan air yang dapat membantu menghasilkan karya yang ampuh.</li>
        </ul>

        <h2 style="color: var(--ci-burgundy, #79040A); font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 1.35rem; margin: 2rem 0 0.75rem;">Profil Panel</h2>
        <p style="line-height: 1.8; color: #334155; margin-top: 0.75rem;">
          Kredibiliti beliau dalam mengupas topik ini bertitik-tolak daripada perjalanan kerjayanya yang panjang dalam bidang kewartawanan visual. Sepanjang tempoh tersebut, beliau telah merakam pelbagai peristiwa merangkumi perkembangan semasa, politik, konflik, krisis kemanusiaan, sukan, perniagaan, hiburan, mahupun kisah kehidupan seharian.
        </p>

        <h3 style="color: #0f172a; font-family: 'Montserrat', sans-serif; font-weight: 700; font-size: 1.1rem; margin: 1.5rem 0 0.5rem;">Latar Belakang &amp; Kerjaya</h3>
        <p style="line-height: 1.8; color: #334155;">
          Mohd Aizuddin Akmal Saad (Aizuddin Saad) ialah seorang jurugambar di <em>New Straits Times Press (M) Berhad (NSTP)</em> dan pencerita visual berpengalaman lebih sedekad yang terkenal dengan keupayaan membuat keputusan editorial secara pantas sambil mengekalkan nilai kemanusiaan dalam setiap karya. Menamatkan pengajian Sijil Profesional dalam Kreatif Multimedia Animasi di Kolej Komuniti Segamat pada tahun 2005, perjalanan kerjaya beliau merangkumi:
        </p>
        <ul style="line-height: 1.8; color: #334155; margin: 0.75rem 0 1.25rem 1.5rem;">
          <li>Memulakan langkah awal dalam industri sebagai pereka grafik di Indah Kreatif Sdn Bhd sebelum bekerja sebagai pereka bentuk grafik dan jurugambar bebas.</li>
          <li>Berkhidmat sebagai jurugambar korporat dalaman di Permodalan Nasional Berhad (PNB).</li>
          <li>Menyertai NSTP di Kuala Lumpur pada Januari 2009 sebagai Jurugambar Wartawan Kakitangan bagi menghasilkan gambar dan video untuk platform media cetak serta digital.</li>
          <li>Bertugas sebagai jurugambar sambilan untuk <em>Thomson Reuters Pictures</em> (2010–2013), meliputi acara besar seperti MotoGP Malaysia di Sepang, perhimpunan aman di Kuala Lumpur, serta darurat jerebu di Muar pada tahun 2013.</li>
        </ul>

        <h3 style="color: #0f172a; font-family: 'Montserrat', sans-serif; font-weight: 700; font-size: 1.1rem; margin: 1.5rem 0 0.5rem;">Penglibatan dalam Liputan Antarabangsa</h3>
        <ul style="line-height: 1.8; color: #334155; margin: 0.75rem 0 1.25rem 1.5rem;">
          <li>Gempa bumi di Hatay, Selatan Türkiye (2023)</li>
          <li>Misi kemanusiaan di Sudan (2019)</li>
          <li>Krisis kebuluran di Yaman (2018)</li>
          <li>Bencana tsunami Selat Sunda serta gempa bumi dan tsunami Palu di Indonesia (2018)</li>
          <li>Kisah pelarian Syria di Türkiye (2017)</li>
          <li>Gempa bumi Aceh (2016)</li>
          <li>Insiden pengeboman di Bangkok &amp; operasi mencari pesawat AirAsia QZ8501 yang terhempas (2015)</li>
          <li>Misi kemanusiaan di Mogadishu (2012)</li>
          <li>Pergolakan politik di Mesir (2011 dan 2013)</li>
        </ul>

        <h3 style="color: #0f172a; font-family: 'Montserrat', sans-serif; font-weight: 700; font-size: 1.1rem; margin: 1.5rem 0 0.5rem;">Anugerah, Pencapaian &amp; Bengkel</h3>
        <ul style="line-height: 1.8; color: #334155; margin: 0.75rem 0 1.5rem 1.5rem;">
          <li><strong>Photo Creator of the Year</strong> di Kuala Lumpur Photography Festival (KLPF) 2025.</li>
          <li><strong>Anugerah Institut Akhbar Malaysia (MPI):</strong> Pemenang Foto Esei Terbaik (2013), Pingat Emas (2017), serta Pingat Perak (2021 dan 2023).</li>
          <li><strong>Pictures of the Year Asia (POY Asia 2023):</strong> Anugerah Kecemerlangan Kategori Aksi Sukan.</li>
          <li><strong>Bengkel &amp; Latihan:</strong> Bengkel dan Festival Foto Angkor 2014 di Kemboja serta Bengkel Pelaporan Zon Konflik 2012 bersama wartawan pemenang Hadiah Pulitzer, Peter Arnett.</li>
        </ul>

        <h2 style="color: var(--ci-burgundy, #79040A); font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 1.35rem; margin: 2rem 0 0.75rem;">Kupasan Panel</h2>
        <p style="line-height: 1.8; color: #334155; margin-top: 0.75rem;">
          Aizuddin menjelaskan bahawa kekuatan sesebuah laporan visual bukan sekadar terletak pada sekeping gambar yang cantik, tetapi pada bagaimana gambar tersebut disunting dan disusun mengikut turutan supaya penonton mudah memahami keseluruhan cerita. Melalui susunan yang kemas dan penggunaan pendekatan kewartawanan penyelesaian, jurugambar dapat menyampaikan isu masyarakat serta usaha pemulihan komuniti dengan lebih jelas dan teratur.
        </p>

        <p style="line-height: 1.8; color: #334155; margin-top: 1.25rem;">
          Ketika memaparkan koleksi foto yang merakam kehidupan mangsa bencana dalam fasa pemulihan komuniti, Aizuddin menekankan betapa pentingnya nilai empati. Beliau berkongsi bahawa apabila lensa kamera memberi tumpuan kepada golongan yang lebih terkesan seperti kaum wanita dan anak kecil, gambar yang terhasil mampu merakam emosi yang lebih tulus serta menggambarkan semangat kebangkitan mereka selepas ditimpa musibah, sekali gus membina jalan cerita yang mudah dirasai oleh masyarakat.
        </p>

        <p style="line-height: 1.8; color: #334155; margin-top: 1.25rem;">
          Selain nilai kemanusiaan, beliau turut mengupas aspek teknikal dan estetika dalam kerja harian seorang jurugambar. Menurut beliau, kepekaan membaca bahasa tubuh subjek, menjaga komposisi dan berani mencuba sudut pandangan baharu sangat membantu menghidupkan sesuatu gambar. Sebagai contoh, beliau menunjukkan sekeping gambar pelumba basikal yang dirakam dari sudut rendah sehingga menampakkan pantulan jelas pada permukaan jalan yang basah, membuktikan bahawa kreativiti melihat persekitaran mampu menjadikan visual biasa kelihatan luar biasa. Beliau juga mengingatkan bahawa kemahiran teknikal perlu seiring dengan naluri untuk menjangka sesuatu kejadian lebih awal supaya tidak terlepas detik spontan yang berharga.
        </p>

        <h2 style="color: var(--ci-burgundy, #79040A); font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 1.35rem; margin: 2rem 0 0.75rem;">Hasil, Cabaran dan Pertimbangan Strategik</h2>
        <p style="line-height: 1.8; color: #334155; margin-top: 0.75rem;">
          Berdasarkan pelbagai contoh fotografi dokumentari, politik dan sukan yang dipaparkan, penghasilan foto kewartawanan yang berkualiti memerlukan gabungan kemahiran teknikal, kepekaan terhadap persekitaran serta kemampuan menyampaikan emosi melalui visual. Pemilihan sudut, penyusunan gambar dan ketepatan masa turut menentukan keberkesanan sesebuah foto dalam menarik perhatian serta meninggalkan kesan mendalam kepada khalayak.
        </p>

        <p style="line-height: 1.8; color: #334155; margin-top: 1.25rem;">
          Dalam masa yang sama, sesi ini turut membuka mata peserta tentang tekanan emosi dan mental yang sering dilalui oleh jurugambar ketika membuat liputan bencana besar, konflik, dan berita tergempar. Berdasarkan pengalamannya sendiri bertugas di kawasan gempa bumi dan pergolakan awam, Aizuddin mengakui bahawa untuk terus menghasilkan kerja yang baik, seseorang jurugambar perlu menjaga fokus mental dan tidak ragu mendapatkan rawatan kaunseling bagi membantu mengurus kesan trauma selepas tugasan berat.
        </p>

        <h3 style="color: #0f172a; font-family: 'Montserrat', sans-serif; font-weight: 700; font-size: 1.1rem; margin: 1.5rem 0 0.5rem;">Risiko Bergelar Wartawan Foto</h3>
        <ul style="line-height: 1.8; color: #334155; margin: 0.75rem 0 1.5rem 1.5rem;">
          <li><strong>Susunan foto yang bercelaru dan cerita yang samar:</strong> Memaparkan gambar secara rawak tanpa proses penyuntingan dan susunan yang teliti boleh mengelirukan penonton serta menghilangkan emosi sebenar sesuatu laporan.</li>
          <li><strong>Kehilangan nilai berita:</strong> Kegagalan membaca bahasa tubuh atau menjangka pergerakan subjek dalam acara politik, sukan dan berita tergempar yang pantas boleh menyebabkan jurugambar terlepas momen yang bernilai tinggi.</li>
          <li><strong>Kurang menjaga sensitiviti mangsa:</strong> Mengabaikan maruah dan perasaan subjek ketika merakam kisah pemulihan bencana atau konflik, terutamanya melibatkan golongan wanita dan kanak-kanak, akan menjejaskan keikhlasan cerita serta rasa empati penonton.</li>
          <li><strong>Hilang fokus di lapangan:</strong> Pendedahan berterusan kepada suasana konflik, bencana, dan tekanan kerja tanpa persediaan minda serta sokongan kaunseling boleh menjejaskan kesihatan mental dan pertimbangan kerja seseorang jurugambar.</li>
        </ul>

        <h2 style="color: var(--ci-burgundy, #79040A); font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 1.35rem; margin: 2rem 0 0.75rem;">Rumusan</h2>
        <p style="line-height: 1.8; color: #334155; margin-top: 0.75rem;">
          Beberapa aspek perlu diberi perhatian oleh pengamal media dan bakal jurugambar dalam menghasilkan karya kewartawanan foto yang berkualiti, beretika dan mampu menyampaikan mesej dengan berkesan:
        </p>
        <ul style="line-height: 1.8; color: #334155; margin: 0.75rem 0 1.25rem 1.5rem;">
          <li><strong>Mengutamakan penyusunan foto dan teknik penceritaan visual:</strong> Jurugambar perlu menguasai kemahiran memilih, menyunting dan menyusun gambar mengikut urutan yang sesuai bagi memastikan jalan cerita lebih tersusun serta mudah difahami oleh khalayak.</li>
          <li><strong>Memelihara maruah individu ketika membuat liputan:</strong> Pengamal media perlu mengamalkan pendekatan yang beretika dan menghormati privasi mangsa, khususnya ketika membuat liputan berkaitan krisis dan bencana, sambil mengetengahkan semangat serta kekuatan komuniti yang terjejas.</li>
          <li><strong>Meningkatkan kepekaan dan kreativiti dalam fotografi:</strong> Jurugambar perlu sentiasa peka terhadap persekitaran, pergerakan dan ekspresi subjek bagi merakam detik yang bermakna melalui penggunaan sudut pandangan kreatif termasuk pantulan dan pencahayaan.</li>
          <li><strong>Memberi perhatian terhadap kesihatan mental jurugambar:</strong> Organisasi media dan institusi pendidikan perlu mengambil serius aspek kesejahteraan mental petugas lapangan dengan menyediakan sokongan psikologi serta kemudahan kaunseling.</li>
        </ul>
      `
    },
    'newsplus-2': {
      badge: 'LAPORAN KESELURUHAN',
      headline: 'Merangkul Solusi, Etika dan Kemanusiaan dalam Kewartawanan Moden',
      meta: 'Oleh Ammar Afif',
      lead: 'e-Kolokium Kewartawanan ke-54 yang berlangsung pada 3 November 2026 melalui siaran langsung YouTube telah melabuhkan tirainya dengan penuh bermakna. Program anjuran pelajar tahun akhir kewartawanan Universiti Teknologi MARA (UiTM) Shah Alam ini menghimpunkan tiga tokoh pengamal media berpengalaman dari dalam dan luar negara.',
      body: `
        <p style="line-height: 1.8; color: #334155; margin-top: 1.25rem;">
          Dikendalikan oleh moderator <strong>Nur Amira Afrina Muhammad Hafizul Feisal</strong>, kolokium kali ini menampilkan perkongsian daripada <strong>Kyuwon Lee</strong>, <strong>Mohd Aizuddin Akmal Saad</strong> dan <strong>Shamshahrin Shamsudin</strong> dalam merungkai masa depan kewartawanan penyelesaian, penceritaan visual, serta etika kewartawanan dalam era digital.
        </p>

        <figure style="margin: 2rem 0; text-align: center;">
          <img src="assets/rapporteur_bm_keseluruhan.jpg" alt="Sesi bergambar maya e-Kolokium Kewartawanan ke-54" style="width: 100%; border-radius: 12px; box-shadow: 0 4px 15px rgba(0,0,0,0.08);" onerror="this.src='assets/dummy_photo.jpg';">
          <figcaption style="font-size: 0.82rem; color: #64748b; margin-top: 0.75rem; text-align: center; font-style: italic;">
            Sesi bergambar maya barisan panel jemputan, moderator Nur Amira Afrina, penasihat program Azlinawati Ngainon, ketua projek Jasmyn Zamri serta jawatankuasa penganjur e-Kolokium Kewartawanan ke-54.
          </figcaption>
        </figure>

        <p style="line-height: 1.8; color: #334155; margin-top: 1.25rem;">
          Secara keseluruhannya, kolokium ini dianjurkan untuk memberi pendedahan kepada peserta tentang praktik kewartawanan yang lebih seimbang, beretika dan berteraskan nilai kemanusiaan. Antara objektif utama keseluruhan program ini merangkumi:
        </p>

        <ul style="line-height: 1.8; color: #334155; margin: 1rem 0 1.5rem 1.5rem;">
          <li><strong>Memperkasa kewartawanan penyelesaian berteraskan bukti:</strong> Memberi pendedahan tentang pelaporan usaha penyelesaian sesuatu isu secara adil dan telus tanpa unsur promosi atau perhubungan awam.</li>
          <li><strong>Memantapkan penceritaan visual dan ketahanan mental di lapangan:</strong> Menjelaskan kepentingan penyusunan foto, kepekaan merakam detik spontan dan penjagaan kesihatan mental dalam menghasilkan karya kewartawanan foto yang berimpak.</li>
          <li><strong>Memelihara etika kewartawanan dan nilai abadi fotografi pegun:</strong> Menegaskan kepentingan semakan fakta, perlindungan maruah subjek, dan peranan pementoran dalam memastikan kewartawanan profesional kekal relevan di tengah kebanjiran kandungan digital pantas.</li>
        </ul>

        <h2 style="color: var(--ci-burgundy, #79040A); font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 1.35rem; margin: 2rem 0 0.75rem;">Profil Moderator dan Barisan Panel</h2>

        <p style="line-height: 1.8; color: #334155; margin-top: 0.75rem;">
          <strong>Moderator — Nur Amira Afrina Muhammad Hafizul Feisal:</strong> Seorang wartawan ekonomi di <em>Ekonomi Rakyat</em> dan bekas Wartawan Multimedia di <em>Kinihalal</em> serta <em>Malaysiakini</em> yang merupakan graduan Ijazah Sarjana Muda Komunikasi Massa (Kepujian) Kewartawanan dari UiTM Shah Alam. Pengalaman beliau menghasilkan laporan khas, dokumentari video dan kandungan digital dalam dwibahasa membantu menghidupkan suasana perbincangan dua hala bersama ketiga-tiga panel jemputan dengan lebih lancar.
        </p>

        <p style="line-height: 1.8; color: #334155; margin-top: 1.25rem;">
          <strong>Panel Pertama — Kyuwon Lee:</strong> Pengurus di <em>Solutions Journalism Network (SJN)</em> yang berpangkalan di Amerika Syarikat. Berkelulusan Sarjana Media, Budaya dan Komunikasi dari New York University serta penerima anugerah Fulbright, beliau aktif menerajui program latihan kewartawanan penyelesaian serta membina rangkaian kerjasama bersama bilik berita di lebih 20 buah negara, selain menerima Fulbright Graduate Study Award (2017), Mitchell Leaska Scholarship (2018), N3Con Fellowship daripada Columbia Journalism School (2019), dan Journalism &amp; Innovation Publication Fund (2021).
        </p>

        <p style="line-height: 1.8; color: #334155; margin-top: 1.25rem;">
          <strong>Panel Kedua — Mohd Aizuddin Akmal Saad (Aizuddin Saad):</strong> Jurugambar wartawan kakitangan di <em>New Straits Times Press (M) Berhad (NSTP)</em> sejak tahun 2009 serta bekas jurugambar sambilan <em>Thomson Reuters Pictures</em>. Berpengalaman luas membuat liputan bencana dan misi kemanusiaan antarabangsa seperti gempa bumi di Türkiye, kebuluran di Yaman, serta krisis pelarian di Sudan, beliau dinobatkan sebagai Pencipta Foto Terbaik Tahun Ini di Kuala Lumpur Photography Festival (KLPF) 2025, penerima Anugerah Institut Akhbar Malaysia (MPI) 2021 &amp; 2023, serta Anugerah Media Asia WAN-IFRA 2013.
        </p>

        <p style="line-height: 1.8; color: #334155; margin-top: 1.25rem;">
          <strong>Panel Ketiga — Shamshahrin Shamsudin:</strong> Jurugambar wartawan veteran dan alumni Diploma Fotografi dari Institut Teknologi MARA (ITM) Shah Alam. Beliau memulakan kerjayanya di <em>The Star</em> sebelum berkhidmat dengan agensi berita antarabangsa <em>Agence France-Presse (AFP)</em> dan <em>European Pressphoto Agency (EPA)</em> dari tahun 1999 hingga 2014. Karyanya pernah diterbitkan dalam majalah antarabangsa seperti <em>Time</em>, <em>Life Magazine</em> dan <em>Asiaweek</em>, di samping aktif membimbing jurugambar muda serta menjadi juri pertandingan fotografi (2016, 2017, 2019 dan 2022).
        </p>

        <h2 style="color: var(--ci-burgundy, #79040A); font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 1.35rem; margin: 2rem 0 0.75rem;">Sorotan Perbincangan Keseluruhan Panel</h2>
        <p style="line-height: 1.8; color: #334155; margin-top: 0.75rem;">
          Sepanjang program berlangsung, ketiga-tiga panel membawa perspektif yang saling melengkapi mengenai bagaimana wartawan dan jurugambar masa kini perlu berkarya secara bertanggungjawab. Dalam sesi pembukaan bersama <strong>Kyuwon Lee</strong>, perbincangan tertumpu kepada prinsip asas kewartawanan penyelesaian. Beliau menjelaskan bahawa kewartawanan penyelesaian bukan bertujuan mempromosikan atau memuji mana-mana pihak, sebaliknya memerlukan bukti yang kukuh, pendedahan tentang kekangan sesuatu inisiatif, serta pandangan daripada pihak yang bersikap skeptikal. Malah, dalam situasi di mana data rasmi sukar diperoleh, wartawan masih boleh menggunakan pendekatan kualitatif dengan menemu bual komuniti yang terjejas dan pakar dasar bagi menilai hala tuju sesuatu usaha penyelesaian.
        </p>

        <p style="line-height: 1.8; color: #334155; margin-top: 1.25rem;">
          Perbincangan kemudiannya beralih kepada dimensi visual dan kemanusiaan menerusi perkongsian <strong>Aizuddin Saad</strong>. Beliau menekankan bahawa kekuatan penceritaan visual bergantung pada pemilihan dan penyusunan gambar secara terancang bagi menghasilkan naratif yang jelas, termasuk menerusi pendekatan kewartawanan penyelesaian mudah alih. Berkongsi pengalaman merakam fasa pemulihan komuniti selepas bencana, Aizuddin menegaskan kepentingan memusatkan perhatian kepada golongan rentan seperti kaum wanita dan kanak-kanak agar emosi serta ketahanan mereka dapat disampaikan dengan jujur. Selain berkongsi teknik membaca bahasa tubuh, penggunaan <em>low angle reflection</em>, dan kepekaan menangkap detik pantas yang tidak dijangka, beliau turut mengingatkan tentang keperluan menjaga fokus mental dan mendapatkan rawatan kaunseling bagi membantu jurugambar menguruskan trauma selepas menjalankan tugasan berat.
        </p>

        <p style="line-height: 1.8; color: #334155; margin-top: 1.25rem;">
          Sesi terakhir bersama <strong>Shamshahrin Shamsudin</strong> pula mengupas perbezaan operasi antara media tempatan dan agensi berita antarabangsa, khususnya dari segi konteks budaya, penyuntingan, serta tekanan tempoh akhir merentas zon masa. Beliau turut berkongsi bagaimana pendekatan kewartawanan penyelesaian boleh diterapkan dalam fotografi dokumentari melalui siri <em>“Miskin Bandar”</em> yang menyoroti program perumahan bagi golongan gelandangan. Dalam dunia digital yang kini dipenuhi kandungan video pendek, Shamshahrin menegaskan bahawa sekeping gambar pegun masih memiliki kuasa luar biasa untuk merakam sejarah dan menyentuh emosi masyarakat dalam jangka masa panjang, seperti mana foto ikonik mangsa perang dan detik bersejarah politik negara. Beliau juga menekankan peranan pementoran dalam membimbing pelapis muda serta kepentingan menggunakan metafora visual seperti permainan bayang dan cahaya bagi melindungi identiti serta maruah subjek dalam liputan isu sensitif.
        </p>

        <h2 style="color: var(--ci-burgundy, #79040A); font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 1.35rem; margin: 2rem 0 0.75rem;">Cabaran dan Risiko Utama dalam Industri Media</h2>
        <ul style="line-height: 1.8; color: #334155; margin: 0.75rem 0 1.5rem 1.5rem;">
          <li><strong>Perangkap perhubungan awam dan penceritaan tidak seimbang:</strong> Melaporkan kejayaan sesuatu dasar atau inisiatif tanpa menyertakan kekangan serta suara pengkritik boleh menyebabkan laporan bertukar menjadi bahan promosi semata-mata dan mengelirukan khalayak.</li>
          <li><strong>Cabaran etika dalam penghasilan kandungan:</strong> Lambakan pencipta kandungan bebas yang hanya mengejar jumlah tontonan tanpa terikat kepada peraturan semakan fakta dan etika kewartawanan berisiko menyebarkan maklumat tidak tepat serta menceroboh privasi individu.</li>
          <li><strong>Susunan visual yang lemah dan pembingkaian tidak sensitif:</strong> Kegagalan menyusun urutan foto dengan baik atau menyebarkan gambar sensitif tanpa konteks kepsyen yang tepat boleh mengundang salah faham, fitnah, serta menjejaskan maruah golongan rentan.</li>
          <li><strong>Tekanan psikologi dan keletihan mental di lapangan:</strong> Pendedahan berterusan kepada liputan konflik, bencana, dan tuntutan kerja pantas tanpa persediaan minda serta sokongan kaunseling boleh menjejaskan kesejahteraan mental dan pertimbangan editorial petugas media.</li>
        </ul>

        <h2 style="color: var(--ci-burgundy, #79040A); font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 1.35rem; margin: 2rem 0 0.75rem;">Rumusan, Hala Tuju dan Penutup Program</h2>
        <p style="line-height: 1.8; color: #334155; margin-top: 0.75rem;">
          Secara keseluruhannya, perkongsian ketiga-tiga panel menunjukkan bahawa kewartawanan berkualiti pada hari ini menuntut gabungan pemikiran kritis, kemahiran teknikal yang kreatif, empati mendalam, serta pegangan etika yang teguh. Kewartawanan penyelesaian dan penceritaan visual bukan sekadar mendedahkan masalah yang berlaku dalam masyarakat, tetapi membantu khalayak melihat gambaran yang lebih lengkap merangkumi cabaran sebenar, usaha tindak balas yang sedang dijalankan, serta jalan ke hadapan yang lebih membina.
        </p>

        <p style="line-height: 1.8; color: #334155; margin-top: 1.25rem;">
          Pengamal media muda dan pelajar kewartawanan disarankan agar sentiasa mengutamakan ketepatan fakta berbanding kepantasan semata, mengasah kepekaan membaca emosi serta bahasa tubuh subjek dan terus belajar menerusi bimbingan mentor berpengalaman. Pada masa yang sama, organisasi media wajar memperkukuh sistem sokongan kesihatan mental agar kebajikan wartawan dan jurugambar di lapangan sentiasa terpelihara.
        </p>

        <p style="line-height: 1.8; color: #334155; margin-top: 1.25rem;">
          Kolokium Kewartawanan dalam talian ke-54 berakhir dengan ucapan penghargaan kepada moderator, Nur Amira Afrina dan tiga panel jemputan, diikuti sesi bergambar maya bersama penasihat program, Azlinawati Ngainon, ketua projek, Jasmyn Zamri, barisan panel dan peserta. Majlis ditutup oleh pengacara, Melissa Ibrahim.
        </p>
      `
    },
    'newsplus-3': {
      badge: 'RAPPORTEUR REPORT • FIRST SESSION',
      headline: 'Solutions Journalism: Moving Beyond Problems to Evidence-Based Reporting',
      meta: 'By Suraya Mohd Asri',
      lead: 'The 54th Journalism e-Colloquium, held on 3rd November 2026, was organized by final-year Journalism students from the Faculty of Communication and Media Studies, Universiti Teknologi MARA (UiTM) Shah Alam. The colloquium explored the importance of solutions journalism and visual storytelling in the modern media landscape.',
      body: `
        <figure style="margin: 2rem 0; text-align: center;">
          <img src="assets/SMA_RAPPORTEUR_01.png" alt="Moderator Nur Amira Afrina Muhammad Hafizul Feisal and Kyuwon Lee" style="width: 100%; border-radius: 12px; box-shadow: 0 4px 15px rgba(0,0,0,0.08);" onerror="this.src='assets/dummy_photo.jpg';">
          <figcaption style="font-size: 0.82rem; color: #64748b; margin-top: 0.75rem; text-align: center; font-style: italic;">
            Moderator Nur Amira Afrina Muhammad Hafizul Feisal (top) and Kyuwon Lee (bottom) discuss news avoidance and its impact on audience engagement during the 54th Journalism e-Colloquium.
          </figcaption>
        </figure>

        <p style="line-height: 1.8; color: #334155; margin-top: 1.25rem;">
          The first session, titled “Beyond Bad News: Why Solutions Journalism Matters,” featured Kyuwon Lee, who shared insights into principles, ethical considerations, and challenges of implementing solutions journalism across different media environments.
        </p>

        <p style="line-height: 1.8; color: #334155; margin-top: 1.25rem;">
          The session aimed to encourage journalism students to reconsider conventional reporting practices and understand how solutions journalism can contribute to more effective public-interest reporting. The objectives are:
        </p>

        <ul style="line-height: 1.8; color: #334155; margin: 1rem 0 1.5rem 1.5rem;">
          <li><strong>Understanding the basic principles of solutions journalism:</strong> Explore how journalists can investigate responses to societal issues while maintaining factual and balanced reporting.</li>
          <li><strong>Strengthening journalistic accountability and credibility:</strong> Recognise the importance of evidence verification, critical questioning and editorial independence when reporting potential solutions.</li>
          <li><strong>Examining the application of solutions journalism in different media environments:</strong> Understand how journalists can adopt solutions journalism approaches when facing challenges such as limited access to information, insufficient data and institutional pressure.</li>
        </ul>

        <h2 style="color: var(--ci-burgundy, #79040A); font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 1.35rem; margin: 2rem 0 0.75rem;">Panel Profile</h2>
        <p style="line-height: 1.8; color: #334155; margin-top: 0.75rem;">
          Kyuwon Lee is the Training and Curriculum Manager at Solutions Journalism Network, an independent non-profit organization that advocates for solutions journalism in reporting societal issues. He leads the organization’s journalism training program and supports a global community of solutions journalism trainers and newsroom leaders.
        </p>
        <p style="line-height: 1.8; color: #334155; margin-top: 1.25rem;">
          His previous projects include consulting, collaborative work, and speaking engagements for global media organizations such as the World Press Institute, Malaysian Press Institute, Radio Netherlands Worldwide Media, NewsLabTurkey, Earth Journalism Network, YTN News, and the United Nations Office for Disaster Risk Reduction.
        </p>
        <p style="line-height: 1.8; color: #334155; margin-top: 1.25rem;">
          He received a Fulbright Graduate Study Award during his Master of Arts in Media, Culture and Communication at New York University. He is a recipient of the Journalism &amp; Innovation Publication Fund of the Korean Society for Journalism and Communication Studies.
        </p>

        <h2 style="color: var(--ci-burgundy, #79040A); font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 1.35rem; margin: 2rem 0 0.75rem;">Panel Discussion</h2>
        <p style="line-height: 1.8; color: #334155; margin-top: 0.75rem;">
          The session highlighted the balance between positive findings and the challenges of limited proposed solutions. The discussion mainly focused on whether stories about successful efforts to address social issues could mislead audiences into believing the problem was already resolved.
        </p>
        <p style="line-height: 1.8; color: #334155; margin-top: 1.25rem;">
          Lee stressed that journalists must align the delicate art of visual storytelling with solutions journalism ethics and principles when reporting an issue. He warned against presenting overly positive narratives that could potentially create unrealistic expectations among the audience.
        </p>
        <blockquote style="border-left: 4px solid var(--ci-burgundy, #79040A); padding-left: 1.25rem; margin: 1.75rem 0; font-style: italic; color: #1e293b; font-weight: 500;">
          “Journalists must include all limitations and caveats because no response is a universal silver bullet,” he said.
        </blockquote>
        <p style="line-height: 1.8; color: #334155; margin-top: 1.25rem;">
          The discussion also emphasized that solutions journalism must remain factual and evidence-based. Journalists must provide sufficient evidence and context to help audiences understand the effectiveness of the initiative or solution and the challenges that are still unresolved.
        </p>
        <blockquote style="border-left: 4px solid var(--ci-burgundy, #79040A); padding-left: 1.25rem; margin: 1.75rem 0; font-style: italic; color: #1e293b; font-weight: 500;">
          “Reporters must remain well-balanced, fact-based, and evidence-based across both text and visual media to ensure holistic reporting on both solutions and limitations,” he added.
        </blockquote>
        <p style="line-height: 1.8; color: #334155; margin-top: 1.25rem;">
          Another crucial consideration is including all perspectives in solutions-based reporting. Lee stated that journalists should seek opinions from individuals who question the effectiveness of a specific response or solution to ensure the reporting is independent and balanced with no bias.
        </p>

        <h2 style="color: var(--ci-burgundy, #79040A); font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 1.35rem; margin: 2rem 0 0.75rem;">Outcomes, Challenges and Strategic Considerations</h2>
        <p style="line-height: 1.8; color: #334155; margin-top: 0.75rem;">
          The session noted several challenges regarding the implementation of solutions journalism, especially when journalists face emerging initiatives without sufficient evidence to establish their effectiveness in resolving the issue.
        </p>
        <p style="line-height: 1.8; color: #334155; margin-top: 1.25rem;">
          Lee acknowledged that reporting responses with limited data can be challenging. However, the information gap and lack of evidence do not necessarily mean that journalists should avoid or stop covering the ongoing developments.
        </p>
        <p style="line-height: 1.8; color: #334155; margin-top: 1.25rem;">
          Instead, Lee underscored the importance of adopting qualitative approaches, including interviews with the affected individuals, policy experts, and sceptics. The wide range of perspectives enables journalists to determine if the initiative is progressing in the right direction despite the unavailability of any measurable outcomes.
        </p>
        <p style="line-height: 1.8; color: #334155; margin-top: 1.25rem;">
          The session explored the relationship between journalists and institutional officials, especially in environments where access to information is limited. Lee shared an example of the Cleveland Plain Dealer, which reported on lead poisoning issues using a solutions-based approach.
        </p>
        <p style="line-height: 1.8; color: #334155; margin-top: 1.25rem;">
          Rather than using direct confrontation to approach the issue, media organizations and newspapers should examine all responses to the lead poisoning problem. This action encourages a more cooperative relationship between journalists and city health department officials. This allows officials to be more receptive and open to sharing legitimate information that previously was hard to obtain.
        </p>
        <p style="line-height: 1.8; color: #334155; margin-top: 1.25rem;">
          This example demonstrated how solutions journalism can create new opportunities for constructive engagements between journalists and official organizations without compromising the responsibilities of public interest issue reporting.
        </p>

        <h3 style="color: #0f172a; font-family: 'Montserrat', sans-serif; font-weight: 700; font-size: 1.1rem; margin: 1.5rem 0 0.5rem;">Critical Risks Identified</h3>
        <ul style="line-height: 1.8; color: #334155; margin: 0.75rem 0 1.5rem 1.5rem;">
          <li><strong>Misleading Positive Narratives:</strong> Presenting news reports on successful initiatives without acknowledging the limitations can create the impression that the issue has already been resolved.</li>
          <li><strong>Limited Evidence:</strong> Reporting emerging solutions without established data requires thorough evaluation through qualitative research, interviews and continued investigations.</li>
          <li><strong>Public Relations and Advocacy:</strong> Journalists must differentiate independent reporting from promotional communications by examining various responses and critical perspectives to avoid compromising editorial independence.</li>
          <li><strong>Information Barriers:</strong> Limited access to official data and evidence can complicate the implementation of solutions journalism, especially in restrictive media environments.</li>
        </ul>

        <h2 style="color: var(--ci-burgundy, #79040A); font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 1.35rem; margin: 2rem 0 0.75rem;">Synthesis and Strategic Imperatives</h2>
        <p style="line-height: 1.8; color: #334155; margin-top: 0.75rem;">
          The overarching discussion established that solutions journalism should not be seen as an approach that ultimately replaces negative stories with positive news. Instead, it should extend the scope of journalism by investigating how people and organizations respond to social issues.
        </p>
        <p style="line-height: 1.8; color: #334155; margin-top: 1.25rem;">
          Lee’s insights emphasized the importance of maintaining balance between critical investigation and constructive reporting. Journalists must ensure that their stories provide the audience with a comprehensive understanding of the issue by including the solutions, evidence, and limitations.
        </p>
        <ul style="line-height: 1.8; color: #334155; margin: 0.75rem 0 1.25rem 1.5rem;">
          <li><strong>Strengthen Evidence-Based Reporting:</strong> Ensure that stories are supported with credible information while also acknowledging the limitations surrounding the solutions proposed.</li>
          <li><strong>Preserve Editorial Independence:</strong> Include multiple responses and all perspectives to avoid the false impression of a successful initiative.</li>
          <li><strong>Implement Qualitative Approaches:</strong> Interview affected individuals, policy experts and relevant stakeholders when official data is very limited.</li>
          <li><strong>Encourage Constructive Engagement:</strong> Explore new opportunities to establish communication with institutional officials while preserving responsibility to investigate the story.</li>
        </ul>
      `
    },
    'newsplus-4': {
      badge: 'RAPPORTEUR REPORT • THIRD SESSION',
      headline: 'From Story to Experience: The Enduring Value of Photojournalism in Multimedia Journalism',
      meta: 'By Suraya Mohd Asri',
      lead: 'The 54th Journalism e-Colloquium held on 3rd November 2026 featured a session titled “From Story to Experience: Multimedia Journalism for Audience Engagement”, led by veteran photojournalist Shamshahrin Shamsudin. The session explored the responsibilities of photojournalists, the significance of visual storytelling, media ethics and the relevance of still photography in an increasingly digital media landscape.',
      body: `
        <figure style="margin: 2rem 0; text-align: center;">
          <img src="assets/SMA_RAPPORTEUR_02.png" alt="Veteran photojournalist Shamshahrin Shamsudin and Moderator Nur Amira Afrina" style="width: 100%; border-radius: 12px; box-shadow: 0 4px 15px rgba(0,0,0,0.08);" onerror="this.src='assets/dummy_photo.jpg';">
          <figcaption style="font-size: 0.82rem; color: #64748b; margin-top: 0.75rem; text-align: center; font-style: italic;">
            Veteran photojournalist Shamshahrin Shamsudin engaged in a discussion with Moderator, Nur Amira Afrina Muhammad Hafizul Feisal on multimedia journalism and audience engagement during the 54th Journalism e-Colloquium.
          </figcaption>
        </figure>

        <p style="line-height: 1.8; color: #334155; margin-top: 1.25rem;">
          The session aimed to provide participants with a deeper understanding of the responsibilities, creative practices and ethical considerations involved in modern photojournalism. The core objectives of the session are:
        </p>

        <ul style="line-height: 1.8; color: #334155; margin: 1rem 0 1.5rem 1.5rem;">
          <li><strong>Strengthening visual storytelling and photographic judgement:</strong> To develop participants’ understanding of photography composition, visual narratives and the ability to communicate a clear message through photographs.</li>
          <li><strong>Emphasizing professional ethics and responsibilities:</strong> To highlight the importance of accuracy, fact-checking, privacy, cultural sensitivity and protection of subjects’ dignity in photojournalism.</li>
          <li><strong>Recognizing the relevance of still photography in a digital era:</strong> To demonstrate how still images continue to influence public opinion, preserve historical moments and create a lasting impression amongst the audience despite the rise of digital content.</li>
        </ul>

        <h2 style="color: var(--ci-burgundy, #79040A); font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 1.35rem; margin: 2rem 0 0.75rem;">Panel Speaker Profile</h2>
        <p style="line-height: 1.8; color: #334155; margin-top: 0.75rem;">
          Shamshahrin Shamsudin was a photographer specializing in photojournalism in both local and international media landscapes. Having graduated with a Diploma in Photography from Institut Teknologi MARA (ITM) Shah Alam in 1994, he began his career as a staff photographer at <em>The Star</em> before contributing to Agence France-Presse (AFP) in 1999. He later worked with the European Pressphoto Agency (EPA) in Kuala Lumpur from 2004 to 2014.
        </p>
        <p style="line-height: 1.8; color: #334155; margin-top: 1.25rem;">
          His work has been featured in established publications such as Life Magazine, Time, and Asiaweek. He was also called to be a panel member for esteemed events such as the Photography Accreditation for the Malaysian Creative Content Industry Guild (CCIG) and the Malaysian Qualifications Agency (MQA) under the Ministry of Education.
        </p>
        <p style="line-height: 1.8; color: #334155; margin-top: 1.25rem;">
          His experiences provided him with a deep understanding of the photojournalist profession. Reflecting on his career as a photojournalist, over time he recognized that photojournalism involves more than capturing visually appealing images because photographers carry an important responsibility to document and communicate meaningful stories to the public.
        </p>

        <h2 style="color: var(--ci-burgundy, #79040A); font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 1.35rem; margin: 2rem 0 0.75rem;">Panel Discussion</h2>
        <p style="line-height: 1.8; color: #334155; margin-top: 0.75rem;">
          One of the key discussions focused on the differences between producing photographs for local and international media organizations.
        </p>
        <p style="line-height: 1.8; color: #334155; margin-top: 1.25rem;">
          Shamshahrin explained that local media generally maintained closer connections with their local communities, allowing photographs to be presented with an understanding of the audience’s cultural and social context. However, international news agencies must consider a broader audience that may not be familiar with Malaysia’s local circumstances.
        </p>
        <blockquote style="border-left: 4px solid var(--ci-burgundy, #79040A); padding-left: 1.25rem; margin: 1.75rem 0; font-style: italic; color: #1e293b; font-weight: 500;">
          “Therefore, the photographs require sufficient context to help international audiences understand the importance of the subject or event documented,” he said.
        </blockquote>
        <p style="line-height: 1.8; color: #334155; margin-top: 1.25rem;">
          He also highlighted that deadlines, editing processes, and international time zones also influence photographic assignments.
        </p>
        <blockquote style="border-left: 4px solid var(--ci-burgundy, #79040A); padding-left: 1.25rem; margin: 1.75rem 0; font-style: italic; color: #1e293b; font-weight: 500;">
          “While local publications require photographers to prioritize immediate deadlines, international clients may operate based on the different time zones and their current schedules,” he added.
        </blockquote>
        <p style="line-height: 1.8; color: #334155; margin-top: 1.25rem;">
          Shamshahrin stressed the important role of cultural representation in visual framing. He explained that international photographs may incorporate recognisable cultural elements, like a Malay woman wearing a headscarf to communicate Malaysia’s identity as a Muslim-majority country. However, photographers must remain aware of and able to navigate the country’s multicultural society or demographics.
        </p>

        <h2 style="color: var(--ci-burgundy, #79040A); font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 1.35rem; margin: 2rem 0 0.75rem;">Outcomes, Challenges and Strategic Considerations</h2>
        <p style="line-height: 1.8; color: #334155; margin-top: 0.75rem;">
          Despite the rising popularity of short-form videos and interactive digital content, Shamshahrin believes that still photography continues to play an important role in journalism. He discussed how a single photograph can capture public attention, communicate complex emotions, and remain in the audience’s memory long after it was viewed.
        </p>
        <p style="line-height: 1.8; color: #334155; margin-top: 1.25rem;">
          He shared examples of Steve McCurry’s portrait of the Afghan girl and the acclaimed photograph of Malaysian Prime Minister Anwar Ibrahim with a black eye in 1998, which became associated with Malaysia’s political reform movement at the time. The examples given demonstrated how still photographs carry a significant potential to be historical records which can also contribute to wider public understanding and conversation.
        </p>
        <p style="line-height: 1.8; color: #334155; margin-top: 1.25rem;">
          Based on the ideas of famous art critic Susan Sontag, Shamshahrin highlighted the long-term emotional influence of photographs. Written narratives do provide background context and explanation, but still images can leave a lasting impression on the audience. This shows that emotional resonance and the ability to communicate an impactful story are key considerations in photojournalism.
        </p>

        <h3 style="color: #0f172a; font-family: 'Montserrat', sans-serif; font-weight: 700; font-size: 1.1rem; margin: 1.5rem 0 0.5rem;">Critical Risks Identified</h3>
        <p style="line-height: 1.8; color: #334155; margin-top: 0.5rem;">
          The session also addressed the challenges related to professional ethics, maintaining privacy and photographers’ responsibility in the digital media environment.
        </p>
        <ul style="line-height: 1.8; color: #334155; margin: 0.75rem 0 1.5rem 1.5rem;">
          <li><strong>Declining ethical standards in content creation:</strong> Professional photojournalists are distinguished from content creators who only prioritise views, as they abide by the regulations, editorial standards, and fact-checking requirements associated with established media organizations.</li>
          <li><strong>Misleading visual framing or caption:</strong> Photographs can create unintended assumptions if presented with insufficient context and the wrong caption, which can expose individuals to harm and potential defamation.</li>
          <li><strong>Maintaining privacy and personal dignity:</strong> Photojournalists must consider the consequences before publishing sensitive images, especially when documenting vulnerable communities or individuals whose identities require protection.</li>
          <li><strong>Overlooking the importance of visual narratives:</strong> A collection of images does not automatically constitute an effective photo essay. Images need to be organised and present a clear narrative for the audience to understand the context of the image.</li>
        </ul>

        <h2 style="color: var(--ci-burgundy, #79040A); font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 1.35rem; margin: 2rem 0 0.75rem;">Synthesis and Strategic Imperatives</h2>
        <p style="line-height: 1.8; color: #334155; margin-top: 0.75rem;">
          The session with Shamshahrin highlighted a few important considerations for the development of responsible, ethical and effective photojournalism practices in the media environment.
        </p>
        <ul style="line-height: 1.8; color: #334155; margin: 0.75rem 0 1.25rem 1.5rem;">
          <li><strong>Encourage mentorship and professional development:</strong> Photography education should go beyond technical and practical training to establish more confidence, professional judgement in decision-making, and raise ethical awareness.</li>
          <li><strong>Prioritise storytelling over technical perfection:</strong> Images must be able to communicate meaningful narratives and messages to help the audience understand the subject matter clearly.</li>
          <li><strong>Preserve the relevance of still photography:</strong> Still images remain valuable tools to document historical moments and build an emotional connection with the audience.</li>
        </ul>
      `
    }
  };

  window.openNewsPlusArticle = function(id) {
    const article = newsPlusArticlesData[id];
    const directoryView = document.getElementById('newsplus-directory-view');
    const articleView = document.getElementById('newsplus-article-view');
    const articleContent = document.getElementById('newsplus-article-content');

    if (!article || !directoryView || !articleView || !articleContent) return;

    articleContent.innerHTML = `
      <button onclick="closeNewsPlusArticle()" class="back-btn" style="margin-bottom: 1.5rem;">
        &larr; Back to News+ Directory
      </button>
      <span class="feature-badge">${article.badge}</span>
      <h1 class="article-headline" style="color: var(--ci-burgundy, #79040A); font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 1.8rem; margin: 1rem 0 0.5rem;">${article.headline}</h1>
      <p style="color: #64748b; font-size: 0.85rem; font-weight: 600;">${article.meta}</p>

      <hr style="margin: 1.5rem 0; border: none; border-top: 1px solid #e2e8f0;">
      
      <p class="lead-paragraph" style="font-weight: 600; font-size: 1.1rem; line-height: 1.7; color: #0f172a;">
        ${article.lead}
      </p>

      ${article.body}
    `;

    directoryView.style.display = 'none';
    articleView.style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  window.closeNewsPlusArticle = function() {
    const directoryView = document.getElementById('newsplus-directory-view');
    const articleView = document.getElementById('newsplus-article-view');

    if (directoryView && articleView) {
      articleView.style.display = 'none';
      directoryView.style.display = 'block';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  window.openPodcastEpisode = function(id) {
    document.getElementById('podcast-directory-view').style.display = 'none';
    document.getElementById('podcast-episode-view').style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  window.closePodcastEpisode = function() {
    document.getElementById('podcast-episode-view').style.display = 'none';
    document.getElementById('podcast-directory-view').style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // ==========================================
  // 8. BACK TO TOP FLOATING BUTTON
  // ==========================================
  const backToTopBtn = document.getElementById('back-to-top-btn');

  window.addEventListener('scroll', () => {
    if (backToTopBtn) {
      if (window.scrollY > 300) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    }
  });

  window.scrollToTop = function() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  // ==========================================
  // 9. GLOBAL NEWS+ FILTER FUNCTION
  // ==========================================
  window.filterNewsPlus = function(category, btnElement) {
    // Update active subtab button style specifically inside News+
    const subtabs = document.querySelectorAll('#tab-newsplus .subtabs-bar .subtab-btn');
    subtabs.forEach(btn => btn.classList.remove('active'));
    if (btnElement) {
      btnElement.classList.add('active');
    }

    // Target all article cards inside the News+ section
    const cards = document.querySelectorAll('#tab-newsplus .article-card');

    cards.forEach(card => {
      const cardCat = card.getAttribute('data-category');
      
      if (category === 'all' || cardCat === category) {
        card.style.display = 'flex';
        card.style.opacity = '1';
      } else {
        card.style.display = 'none';
        card.style.opacity = '0';
      }
    });
  };

});