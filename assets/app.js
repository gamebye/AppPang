// AppPang — Single Page App (Alpine.js + hash routing: เปลี่ยนหน้าโดยไม่รีเฟรช)

const CONTACT = {
  email: "game-16@hotmail.com",
  phone: "087-355-8981",
  fastwork: "https://fastwork.co/user/gamebye",
  fastworkService: "https://fastwork.co/user/gamebye/web-development-55690025",
  sway: "https://sway.cloud.microsoft/ggJOAo8jtaqM6tHz?ref=Link",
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

    orgs: [
      "Toyota Leasing", "SCG", "PEA การไฟฟ้าส่วนภูมิภาค", "กรมทรัพย์สินทางปัญญา",
      "กระทรวงการท่องเที่ยวและกีฬา", "รพ.พญาไท 2", "TOPS Supermarket", "SCIeco",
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
      { key: "enterprise", label: "องค์กร & ภาครัฐ" },
      { key: "sme", label: "SME & สินค้า AppPang" },
      { key: "tools", label: "ระบบเฉพาะทาง" },
    ],
    portfolio: [
      { cat: "enterprise", org: "PEA การไฟฟ้าส่วนภูมิภาค", title: "PEA Net Zero (Co-Creation)", desc: "ระบบตรวจสอบการใช้พลังงานของหน่วยงานรัฐทั่วประเทศ ดึงข้อมูลจากอุปกรณ์ IoT จำนวนมากมาเก็บที่ศูนย์กลาง และแสดงรายงานเป็นกราฟ", tech: ["C# .NET", "ASP.NET MVC", "Angular", "MSSQL"] },
      { cat: "enterprise", org: "กรมทรัพย์สินทางปัญญา (DIP)", title: "DIP e-Trademark", desc: "ระบบจดทะเบียนเครื่องหมายการค้าออนไลน์ รองรับผู้ใช้จำนวนมาก Workflow เอกสารซับซ้อน เชื่อมระบบชำระเงินและระบบแปลภาษา", tech: ["C# .NET", "Angular", "MSSQL", "Oracle"] },
      { cat: "enterprise", org: "SCG ปูนซิเมนต์ไทย", title: "SCG e-Ordering & BackOffice", desc: "ระบบสั่งซื้อสินค้าออนไลน์สำหรับร้านตัวแทนและฝ่ายขาย พร้อมหลังบ้านเชื่อมต่อ SAP HANA 4", tech: ["C# .NET", "Angular", "MSSQL", "SAP HANA"] },
      { cat: "enterprise", org: "กระทรวงการท่องเที่ยวและกีฬา", title: "MOTS Single Sign-On", desc: "พอร์ทัลล็อกอินครั้งเดียวเข้าได้ทุกระบบสำหรับเจ้าหน้าที่ พร้อมแชทส่วนตัวและแชทกลุ่มภายในองค์กร", tech: ["C# .NET", "Vue.js", "TypeScript", "MSSQL"] },
      { cat: "sme", org: "AppPang • ใช้งานจริง", title: "ระบบจองคิวร้านสปา + LINE OA", desc: "จองคิวผ่านมือถือ เลือกคอร์สและเวลาได้ บอท LINE OA ยืนยันและเตือนคิวทั้งร้านและลูกค้า", tech: ["Web App", "LINE OA", "Booking"] },
      { cat: "sme", org: "AppPang • สินค้า", title: "แอปแปลซับเกม + พากย์ไทย", desc: "Chrome Extension แปลซับภาษาอังกฤษในเกมเป็นไทยแบบเรียลไทม์ พร้อมเสียงพากย์ไทย", tech: ["Chrome Extension", "Translation API", "TTS"] },
      { cat: "tools", org: "ผลงานบน Fastwork", title: "ระบบสินค้าบน Google Sheets", desc: "เว็บแอปจัดการสต็อกที่เก็บข้อมูลบน Google Sheets / Drive ผ่าน Google Apps Script ไม่มีค่าเช่า Server รายเดือน", tech: ["Apps Script", "Google Sheets", "JavaScript"] },
      { cat: "tools", org: "ผลงานบน Fastwork", title: "โปรแกรมสร้างรายงาน Excel & Dashboard", desc: "โปรแกรม Windows จัดเรียงไฟล์ Excel เป็นรายงานใหม่อัตโนมัติ และ Dashboard แสดงกราฟและแผนที่ด้วย Angular + Firestore", tech: ["C# .NET", "Excel", "Angular", "Firestore"] },
    ],
    get filteredPortfolio() {
      return this.filter === "all" ? this.portfolio : this.portfolio.filter((p) => p.cat === this.filter);
    },
    countOf(key) {
      return key === "all" ? this.portfolio.length : this.portfolio.filter((p) => p.cat === key).length;
    },

    timeline: [
      { date: "ก.ค. 2024 – ปัจจุบัน", role: "System Developer (Core Insurance)", company: "Aware Outsourcing Services • ประจำที่ Toyota Leasing", desc: "พัฒนาระบบหลักด้านประกันภัยให้องค์กรลีสซิ่งขนาดใหญ่" },
      { date: "ม.ค. 2019 – มิ.ย. 2024", role: "C#.NET Programmer", company: "Goconnext Co., Ltd.", desc: "พัฒนา SCG e-Ordering, DIP e-Trademark, PEA Net Zero และ MOTS Single Sign-On" },
      { date: "พ.ย. 2016 – ธ.ค. 2018", role: "PHP Programmer", company: "Ibusiness Co., Ltd.", desc: "ระบบนัดหมายแพทย์ รพ.พญาไท 2, ระบบจัดการกากอุตสาหกรรม SCIeco, ระบบสนับสนุนการขาย TOPS" },
    ],

    stack: [
      { group: "Backend", items: ["C# .NET Core", "ASP.NET MVC", "VB.NET", "PHP / Laravel", "Google Apps Script"] },
      { group: "Frontend", items: ["Angular", "React", "Vue.js", "TypeScript", "jQuery", "Bootstrap", "Kendo UI", "Chrome Extension"] },
      { group: "Database & Integration", items: ["MSSQL", "Oracle", "PostgreSQL", "MySQL", "Firebase", "LINE OA", "SAP HANA"] },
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
