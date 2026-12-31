// AppPang — Single Page App (Alpine.js + hash routing: เปลี่ยนหน้าโดยไม่รีเฟรช)

const CONTACT = {
  email: "game-16@hotmail.com",
  phone: "087-355-8981",
  fastwork: "https://fastwork.co/user/gamebye",
  fastworkService: "https://fastwork.co/user/gamebye/web-development-55690025",
  facebook: "https://www.facebook.com/", // TODO: ใส่ลิงก์เพจ Facebook จริง
};

const PAGES = {
  home: "หน้าแรก",
  services: "บริการ",
  products: "สินค้า",
  portfolio: "ผลงาน",
  about: "เกี่ยวกับเรา",
  contact: "ติดต่อ",
};

document.addEventListener("alpine:init", () => {
  Alpine.data("app", () => ({
    page: "home",
    menuOpen: false,
    pages: PAGES,
    tabs: [
      { key: "home", label: "หน้าแรก", icon: "🏠" },
      { key: "services", label: "บริการ", icon: "🛠️" },
      { key: "portfolio", label: "ผลงาน", icon: "💼" },
      { key: "about", label: "รีวิว", icon: "⭐" },
      { key: "contact", label: "ติดต่อ", icon: "💬" },
    ],
    contact: CONTACT,
    year: new Date().getFullYear(),

    // ---------- Router ----------
    init() {
      this.syncRoute();
      window.addEventListener("hashchange", () => this.syncRoute());
    },
    syncRoute() {
      const key = location.hash.replace(/^#\/?/, "") || "home";
      this.page = PAGES[key] ? key : "home";
      this.menuOpen = false;
      document.title =
        this.page === "home"
          ? "AppPang — รับทำเว็บไซต์ ระบบจองคิว บอท LINE OA และโปรแกรม"
          : `${PAGES[this.page]} | AppPang`;
      window.scrollTo({ top: 0, behavior: "instant" });
    },
    link(key) {
      return key === "home" ? "#/" : `#/${key}`;
    },

    // ---------- Data ----------
    stats: [
      { value: "9+ ปี", label: "ประสบการณ์พัฒนาซอฟต์แวร์" },
      { value: "4.9/5", label: "คะแนนรีวิว Fastwork (49 รีวิว)" },
      { value: "100%", label: "งานสำเร็จ (65+ ออเดอร์)" },
      { value: "38", label: "ครั้งที่ลูกค้ากลับมาจ้างซ้ำ" },
    ],

    highlights: [
      "C# .NET Core", "PHP / Laravel", "React / Angular / Vue", "LINE OA Bot",
      "Chrome Extension", "Google Apps Script", "MSSQL / PostgreSQL", "Firebase",
    ],

    services: [
      {
        icon: "📅", title: "ระบบจองคิวออนไลน์ + บอท LINE OA", featured: true,
        desc: "สำหรับร้านสปา คลินิก ร้านทำเล็บ ซาลอน ลูกค้าจองเองได้ 24 ชม. พร้อมแจ้งเตือนเข้า LINE อัตโนมัติ",
        points: ["หน้าจองคิวใช้งานบนมือถือได้ดี", "บอท LINE OA แจ้งเตือนร้านและลูกค้า", "หลังบ้านจัดการคิวและบริการ", "มีระบบร้านสปาที่ใช้งานจริงให้ดู"],
        price: "ตามขนาดร้าน", priceLabel: "สอบถามแพ็กเกจ",
      },
      {
        icon: "🛠️", title: "แก้ไข Code / Bug ระบบเดิม",
        desc: "แก้บั๊ก ปรับฟีเจอร์ อัปเกรดระบบที่เขียนด้วย C# .NET, VB.NET, PHP, React, Angular, Vue",
        points: ["อธิบายสาเหตุและวิธีแก้แบบเข้าใจง่าย", "ตรวจงานผ่าน TeamViewer / AnyDesk", "ส่งมอบ Source Code ครบ", "ทำไม่ได้ไม่คิดเงิน"],
        price: "฿1,500", priceLabel: "เริ่มต้น",
      },
      {
        icon: "💻", title: "เว็บแอป / วินโดว์แอปตามสั่ง",
        desc: "ระบบงานเฉพาะทาง โปรแกรมสร้างรายงาน Excel ระบบบน Google Sheets ที่ไม่มีค่ารายเดือน",
        points: ["ออกแบบฐานข้อมูลให้", "ติดตั้งบนเครื่องหรือ Server + Domain + SSL", "ส่งมอบ Source Code พร้อมคู่มือ", "เริ่มต้นประมาณ 5 วัน"],
        price: "฿4,000", priceLabel: "เริ่มต้น",
      },
      {
        icon: "🧩", title: "Chrome Extension & Automation",
        desc: "ส่วนขยาย Chrome เครื่องมือทำงานอัตโนมัติ เชื่อมต่อ API แปลภาษา พากย์เสียง และ AI",
        points: ["Chrome Extension (Manifest V3)", "เชื่อมต่อ Translation / TTS / AI API", "Google Apps Script", "UI ใช้งานง่าย น้ำหนักเบา"],
        price: "ตามขอบเขตงาน", priceLabel: "ประเมินราคา",
      },
    ],

    process: [
      { title: "คุยความต้องการ", desc: "บอกสิ่งที่อยากได้หรือปัญหาที่เจอ แจ้งราคาและระยะเวลาก่อนเริ่มงาน" },
      { title: "วางแผนและเลือกเครื่องมือ", desc: "แนะนำเทคโนโลยีที่คุ้มค่าและเหมาะกับงาน พร้อมอธิบายแนวทาง" },
      { title: "พัฒนาและตรวจงาน", desc: "ทดลองใช้งานจริงด้วยกันผ่าน Demo หรือรีโมตหน้าจอ จนตรงตามที่ต้องการ" },
      { title: "ส่งมอบและดูแลต่อ", desc: "ส่ง Source Code พร้อมวิธีติดตั้ง และช่วยแก้ไขหากโค้ดมีปัญหา" },
    ],

    products: [
      {
        tag: "ใช้งานจริง • สำหรับ SME", tone: "bg-emerald-50 text-emerald-700",
        title: "ระบบจองคิวร้านสปาออนไลน์ + บอท LINE OA",
        desc: "ระบบที่ใช้งานจริงกับร้านสปา ลูกค้าเลือกบริการ วัน และเวลาได้เอง บอท LINE OA ยืนยันและเตือนคิวให้อัตโนมัติ ช่วยลดงานแอดมินและกันคิวชนกัน",
        chips: ["Web Booking", "LINE OA Bot", "แจ้งเตือนอัตโนมัติ", "ปรับแต่งเป็นแบรนด์ร้านได้"],
        cta: "สนใจใช้กับร้านของคุณ",
      },
      {
        tag: "Chrome Extension • Powered by AppPang", tone: "bg-brand-50 text-brand-700",
        title: "แอปแปลซับเกมภาษาอังกฤษเป็นไทย + พากย์ไทย",
        desc: "แปลซับไตเติลภาษาอังกฤษในเกมเป็นภาษาไทยแบบเรียลไทม์ พร้อมเสียงพากย์ไทย เล่นเกมเนื้อเรื่องต่างประเทศได้เข้าใจง่ายขึ้น",
        chips: ["Chrome Extension", "แปลแบบเรียลไทม์", "พากย์เสียงไทย (TTS)"],
        cta: "สอบถาม / ทดลองใช้",
      },
    ],

    filter: "all",
    filters: [
      { key: "all", label: "ทั้งหมด" },
      { key: "sme", label: "SME & สินค้า AppPang" },
      { key: "tools", label: "ระบบเฉพาะทาง (Fastwork)" },
    ],
    portfolio: [
      { cat: "sme", org: "AppPang • ใช้งานจริง", title: "ระบบจองคิวร้านสปา + LINE OA", desc: "พัฒนาและใช้งานจริงกับธุรกิจร้านสปา จองคิวผ่านมือถือ เลือกคอร์สและเวลาได้เอง พร้อมบอท LINE OA ยืนยันและเตือนคิวทั้งร้านและลูกค้า", tech: ["Web App", "LINE OA Bot", "Booking System", "PostgreSQL"] },
      { cat: "sme", org: "AppPang • สินค้า", title: "แอปแปลซับเกม + พากย์ไทย", desc: "Chrome Extension แปลซับไตเติลภาษาอังกฤษในเกมเป็นภาษาไทยแบบเรียลไทม์ พร้อมเสียงพากย์ภาษาไทย พัฒนาโดย AppPang", tech: ["Chrome Extension", "JavaScript", "Translation API", "Thai TTS"] },
      { cat: "tools", org: "ผลงานบน Fastwork", title: "ระบบจัดการสินค้าบน Google Sheets", desc: "เว็บแอปจัดการสต็อกและข้อมูลสินค้าที่เก็บข้อมูลบน Google Sheets & Google Drive ผ่าน Google Apps Script ใช้งานได้โดยไม่มีค่าเช่า Server รายเดือน", tech: ["Google Apps Script", "Google Sheets", "HTML5 / CSS3", "JavaScript"] },
      { cat: "tools", org: "ผลงานบน Fastwork", title: "โปรแกรมสร้างรายงาน Excel & Web Dashboard", desc: "โปรแกรม Windows (GenerateExcel) นำเข้าไฟล์ Excel ดิบแล้วจัดเรียงสร้างรายงานใหม่อัตโนมัติ และ Web Analytics Dashboard ด้วย Angular + Cloud Firestore", tech: ["C# .NET", "Windows App", "Excel Automation", "Angular", "Firestore"] },
    ],
    get filteredPortfolio() {
      return this.filter === "all" ? this.portfolio : this.portfolio.filter((p) => p.cat === this.filter);
    },
    countOf(key) {
      return key === "all" ? this.portfolio.length : this.portfolio.filter((p) => p.cat === key).length;
    },

    timeline: [
      { date: "2020 – ปัจจุบัน", role: "Founder & Freelance Developer (AppPang / Fastwork)", company: "รับออกแบบและพัฒนาโปรแกรมอิสระ", desc: "พัฒนาระบบจองคิวออนไลน์ บอท LINE OA, Chrome Extension, แก้ไข Code/Bug และระบบงานเฉพาะทางให้ลูกค้ากว่า 65 ออเดอร์ (คะแนนรีวิว 4.9/5)" },
      { date: "2019 – ปัจจุบัน", role: "Senior C#.NET & Full-Stack Developer", company: "ประสบการณ์สาย Software House & Enterprise", desc: "เชี่ยวชาญการพัฒนาเว็บแอปพลิเคชันขนาดใหญ่ด้วย C# .NET Core, ASP.NET MVC, Angular, Vue และ Microsoft SQL Server" },
      { date: "2016 – 2018", role: "PHP & Web Application Developer", company: "ประสบการณ์พัฒนาเว็บและระบบหลังบ้าน", desc: "พัฒนาเว็บไซต์ ระบบนัดหมาย ระบบจัดการข้อมูล และระบบสนับสนุนธุรกิจด้วย PHP และฐานข้อมูลเชิงสัมพันธ์" },
    ],

    stack: [
      { group: "Backend", items: ["C# .NET Core", "ASP.NET MVC", "VB.NET", "PHP / Laravel", "Google Apps Script"] },
      { group: "Frontend", items: ["Angular", "React", "Vue.js", "TypeScript", "jQuery", "Bootstrap", "Kendo UI", "Chrome Extension"] },
      { group: "Database & Integration", items: ["MSSQL", "Oracle", "PostgreSQL", "MySQL", "Firebase", "LINE OA Bot"] },
    ],

    reviews: [
      { text: "พูดภาษาโปรแกรมเมอร์ให้เป็นภาษาคนได้ดีมาก เข้าใจง่ายไม่ต้องอธิบายเยอะ", by: "คุณ wat" },
      { text: "มีความเป็นมืออาชีพสูง รับผิดชอบงานดี จะกลับมาใช้บริการเรื่อยๆ ครับ", by: "คุณ Cee" },
      { text: "งานดีมากๆ เขียนขอบเขตงานมาให้ได้ดี งานออกมาตรงตามความต้องการ ใช้งานง่าย แก้ไขให้ตลอด", by: "ผู้ว่าจ้างบน Fastwork" },
      { text: "ใช้บริการหลายรอบ ประทับใจเสมอครับ และจะใช้บริการไปตลอดครับ", by: "คุณ jgnjoosy" },
      { text: "อธิบายปัญหาและแก้ไขได้ถูกจุด แจ้งว่าแก้ไขอะไรให้ ทำงานตรงกำหนด", by: "ผู้ว่าจ้างบน Fastwork" },
      { text: "ทำงานเร็วมากครับ มืออาชีพสุดๆ จ้างหลายรอบแล้ว", by: "คุณ ccpkmxqc" },
    ],

    // ---------- Contact form ----------
    form: { service: "ระบบจองคิวออนไลน์ + บอท LINE OA", name: "", details: "" },
    formMsg: "",
    serviceOptions: [
      "ระบบจองคิวออนไลน์ + บอท LINE OA",
      "แก้ไข Code / Bug ระบบเดิม",
      "เว็บแอป / วินโดว์แอปตามสั่ง",
      "Chrome Extension & Automation",
      "แอปแปลซับเกม + พากย์ไทย",
      "อื่น ๆ / ปรึกษาทั่วไป",
    ],
    inquire(service) {
      if (service) this.form.service = service;
      location.hash = "#/contact";
    },
    briefText() {
      return `สวัสดีครับ AppPang\nบริการที่สนใจ: ${this.form.service}\nชื่อ / ร้าน: ${this.form.name || "-"}\nรายละเอียด:\n${this.form.details || "-"}`;
    },
    sendEmail() {
      const subject = encodeURIComponent(`[AppPang] ${this.form.service}`);
      const body = encodeURIComponent(this.briefText());
      window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`;
      this.formMsg = "กำลังเปิดแอปอีเมล...";
    },
    async copyBrief() {
      try {
        await navigator.clipboard.writeText(this.briefText());
        this.formMsg = "คัดลอกแล้ว นำไปวางในแชทเพจ Facebook ได้เลย";
      } catch {
        this.formMsg = "คัดลอกอัตโนมัติไม่ได้ กรุณาคัดลอกข้อความเอง";
      }
    },
  }));
});
