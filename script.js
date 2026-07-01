const courseContent = {
  spoken: {
    meta: "成人沟通路径",
    title: "成人英语口语与商务表达",
    desc: "面向职场会议、面试陈述、跨文化协作和海外生活场景，先定位表达瓶颈，再用小班任务课和课后陪练建立稳定输出。",
    points: ["CEFR 口语与听力测评，明确当前阶段", "课堂围绕真实沟通任务组织，不只背素材", "阶段复盘输出个人练习建议与下阶段目标"],
    course: "成人英语口语"
  },
  youth: {
    meta: "青少长期成长",
    title: "青少外语启蒙与进阶",
    desc: "为 7-16 岁学习者设计阅读、表达、项目展示和国际课程衔接路径，让家长看得懂每个阶段在提升什么。",
    points: ["分龄分级入班，课堂目标和家庭练习同步", "主题阅读、项目表达与戏剧课堂结合", "每月学习反馈覆盖参与度、作业和表达能力"],
    course: "青少外语启蒙"
  },
  exam: {
    meta: "留学考试规划",
    title: "雅思托福与等级考试",
    desc: "覆盖雅思、托福、JLPT、DELF 等方向，把目标分数拆成诊断、专项训练、模考复盘和冲刺节奏。",
    points: ["入班前诊断薄弱项，避免盲目刷题", "题型方法课与限时训练课交替推进", "模考后复盘错因、节奏和下一阶段动作"],
    course: "留学与考试"
  },
  euro: {
    meta: "小语种精品课",
    title: "日法西韩兴趣与能力课程",
    desc: "从语音、基础语法、生活会话到等级考试和留学预备，适合兴趣学习、旅行交流和长期规划。",
    points: ["语音基础先行，减少后期返工", "小班互动课堂，保证每位学员开口频次", "文化主题课帮助理解真实语境"],
    course: "小语种精品课"
  }
};

function refreshIcons() {
  if (window.createLinguaIcons) {
    window.createLinguaIcons();
  }
}

function initHeader() {
  const header = document.querySelector("#siteHeader");
  const menuButton = document.querySelector("#menuButton");
  const mainNav = document.querySelector("#mainNav");
  if (!header || !menuButton || !mainNav) return;

  const closeMenu = () => {
    document.body.classList.remove("nav-open");
    mainNav.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "打开导航");
  };

  menuButton.addEventListener("click", () => {
    const shouldOpen = !mainNav.classList.contains("is-open");
    document.body.classList.toggle("nav-open", shouldOpen);
    mainNav.classList.toggle("is-open", shouldOpen);
    menuButton.setAttribute("aria-expanded", String(shouldOpen));
    menuButton.setAttribute("aria-label", shouldOpen ? "关闭导航" : "打开导航");
  });

  mainNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeMenu();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  window.addEventListener("scroll", () => {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  });
}

function initCourseTabs() {
  const courseTabs = [...document.querySelectorAll(".course-tab")];
  const courseMeta = document.querySelector("#courseMeta");
  const courseTitle = document.querySelector("#courseTitle");
  const courseDesc = document.querySelector("#courseDesc");
  const coursePoints = document.querySelector("#coursePoints");
  if (!courseTabs.length || !courseMeta || !courseTitle || !courseDesc || !coursePoints) return;

  const setCourse = (courseKey) => {
    const course = courseContent[courseKey];
    if (!course) return;

    courseTabs.forEach((tab) => {
      const active = tab.dataset.course === courseKey;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    courseMeta.textContent = course.meta;
    courseTitle.textContent = course.title;
    courseDesc.textContent = course.desc;
    coursePoints.innerHTML = course.points.map((point) => `<li>${point}</li>`).join("");

    document.querySelectorAll('select[name="course"]').forEach((select) => {
      select.value = course.course;
    });
    refreshIcons();
  };

  courseTabs.forEach((tab) => {
    tab.addEventListener("click", () => setCourse(tab.dataset.course));
  });
}

function initLeadForms() {
  const forms = [...document.querySelectorAll(".trial-form")];
  const isLocalPreview = ["", "localhost", "127.0.0.1", "::1"].includes(window.location.hostname);
  const pageName = document.body.dataset.page || window.location.pathname.replace("/", "") || "index";

  forms.forEach((form) => {
    const sourceInput = form.querySelector('[name="source_page"]');
    if (sourceInput && !sourceInput.value) sourceInput.value = pageName;

    form.addEventListener("submit", (event) => {
      const nameInput = form.querySelector('[name="name"]');
      const phoneInput = form.querySelector('[name="phone"]');
      const courseInput = form.querySelector('[name="course"]');
      const timeInput = form.querySelector('[name="time"]');
      const consentInput = form.querySelector('[name="consent"]');
      const feedback = form.querySelector(".form-feedback");
      const name = nameInput?.value.trim() || "";
      const phone = phoneInput?.value.replace(/\D/g, "") || "";
      const course = courseInput?.value || "课程";
      const time = timeInput?.value || "方便的时间";

      if (feedback) feedback.className = "form-feedback";

      if (name.length < 2) {
        event.preventDefault();
        if (feedback) {
          feedback.textContent = "请填写姓名，方便课程顾问联系你。";
          feedback.classList.add("is-error");
        }
        nameInput?.focus();
        return;
      }

      if (phone.length < 7) {
        event.preventDefault();
        if (feedback) {
          feedback.textContent = "请填写有效联系电话。";
          feedback.classList.add("is-error");
        }
        phoneInput?.focus();
        return;
      }

      if (!consentInput?.checked) {
        event.preventDefault();
        if (feedback) {
          feedback.textContent = "请先同意我们用于课程咨询和试听安排的联系说明。";
          feedback.classList.add("is-error");
        }
        consentInput?.focus();
        return;
      }

      if (isLocalPreview) {
        event.preventDefault();
        if (feedback) {
          feedback.textContent = `${name}，已收到你的 ${course} 测评/试听申请。课程顾问会在${time}联系你。`;
          feedback.classList.add("is-success");
        }
        form.reset();
        if (courseInput) courseInput.value = course;
        if (sourceInput) sourceInput.value = pageName;
      }
    });
  });
}

function initFaq() {
  document.querySelectorAll(".faq-question").forEach((button) => {
    button.addEventListener("click", () => {
      const item = button.closest("article");
      const expanded = item?.classList.toggle("is-open");
      button.setAttribute("aria-expanded", String(Boolean(expanded)));
    });
  });
}

function initNewsFilters() {
  const buttons = [...document.querySelectorAll(".filter-button")];
  const cards = [...document.querySelectorAll("[data-category]")];
  if (!buttons.length || !cards.length) return;

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      buttons.forEach((item) => item.classList.toggle("is-active", item === button));
      cards.forEach((card) => {
        card.hidden = filter !== "all" && card.dataset.category !== filter;
      });
    });
  });
}

refreshIcons();
initHeader();
initCourseTabs();
initLeadForms();
initFaq();
initNewsFilters();
