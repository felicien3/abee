// Language switching functionality for blog page
let currentLang = "en";

// Get all elements with language data attributes
const langElements = document.querySelectorAll(
  "[data-en], [data-fr], [data-kr]"
);

// Language button elements
const langButtons = document.querySelectorAll(".lang-btn");

// Initialize language on page load
document.addEventListener("DOMContentLoaded", () => {
  // Set default language
  setLanguage("en");

  // Add click event listeners to language buttons
  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.getAttribute("data-lang");
      setLanguage(lang);
    });
  });

  // Mobile menu toggle
  const hamburger = document.querySelector(".hamburger");
  const navMenu = document.querySelector(".nav-menu");

  if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("active");
      navMenu.classList.toggle("active");
    });

    // Close menu when clicking on a link
    document.querySelectorAll(".nav-link, .btn-donate").forEach((link) => {
      link.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
      });
    });
  }

  // Initialize theme
  const preferredTheme = getPreferredTheme();
  setTheme(preferredTheme);

  // Add event listener for mode toggle
  const modeToggle = document.getElementById("modeToggle");
  if (modeToggle) {
    modeToggle.addEventListener("click", toggleTheme);
  }

  // Load blog content from URL parameters
  loadBlogContent();
});

// Function to set language
function setLanguage(lang) {
  currentLang = lang;

  // Update all elements with language data
  langElements.forEach((element) => {
    const text = element.getAttribute(`data-${lang}`);
    if (text) {
      // Check if element is input/textarea or other
      if (element.tagName === "INPUT" || element.tagName === "TEXTAREA") {
        element.value = text;
      } else {
        element.textContent = text;
      }
    }
  });

  // Update active language button
  langButtons.forEach((btn) => {
    if (btn.getAttribute("data-lang") === lang) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });

  // Update HTML lang attribute
  document.documentElement.lang = lang === "kr" ? "rn" : lang;

  // Save language preference to localStorage
  localStorage.setItem("preferredLanguage", lang);
}

// Load saved language preference
window.addEventListener("DOMContentLoaded", () => {
  const savedLang = localStorage.getItem("preferredLanguage");
  if (savedLang && ["en", "fr", "kr"].includes(savedLang)) {
    setLanguage(savedLang);
  }
});

// Dark/Light Mode Functions
function getPreferredTheme() {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme) {
    return savedTheme;
  }

  // Check for system preference
  if (
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
  ) {
    return "dark";
  }

  return "light";
}

function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);

  // Update icon
  const modeToggle = document.getElementById("modeToggle");
  const modeIcon = modeToggle?.querySelector("i");

  if (modeIcon) {
    modeIcon.textContent = theme === "dark" ? "light_mode" : "dark_mode";
    modeToggle.title =
      theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
  }
}

function toggleTheme() {
  const currentTheme =
    document.documentElement.getAttribute("data-theme") || "light";
  const newTheme = currentTheme === "light" ? "dark" : "light";
  setTheme(newTheme);
}

// Function to load blog content from URL parameters
function loadBlogContent() {
  const urlParams = new URLSearchParams(window.location.search);
  const blogId = urlParams.get("id");

  // Define blog data
  const blogs = {
    blog1: {
      image: "images/image1.jpg",
      date: "February 2020",
      titleEn: "ABEE Bulletin - February 2020",
      titleFr: "Bulletin ABEE - Février 2020",
      titleKr: "Inyandiko y'ABEE - Gashyantare 2020",
      excerptEn:
        "Read about our key activities, spiritual messages, and organizational updates for the month of February 2020.",
      excerptFr:
        "Lisez nos activités clés, messages spirituels et mises à jour organisationnelles pour le mois de février 2020.",
      excerptKr:
        "Soma ibikorwa byacu, ubutumwa bw'umwuka, n'amakuru y'ishyirahamwe mu kwezi kwa Gashyantare 2020.",
      fullContentEn:
        "During February 2020, ABEE continued its mission to support vulnerable children in Burundi. We provided complete educational support to 150 children, including school supplies, uniforms, books, and tuition fees. Our healthcare partnerships ensured that 200 children received medical check-ups and necessary treatments. We also distributed food assistance to 100 families, ensuring children from underprivileged backgrounds received proper nutrition. Additionally, we launched a new professional training program, providing sewing machines to 20 families to help them generate income and achieve autonomy. Our youth-led team worked tirelessly to make a positive impact in the Buterere zone of Bujumbura.",
      fullContentFr:
        "En février 2020, l'ABEE a poursuivi sa mission de soutenir les enfants vulnérables au Burundi. Nous avons fourni un soutien éducatif complet à 150 enfants, notamment des fournitures scolaires, des uniformes, des livres et des frais de scolarité. Nos partenariats de santé ont permis à 200 enfants de recevoir des examens médicaux et les traitements nécessaires. Nous avons également distribué une assistance alimentaire à 100 familles, garantissant que les enfants de milieux défavorisés reçoivent une nutrition adéquate. De plus, nous avons lancé un nouveau programme de formation professionnelle, fournissant des machines à coudre à 20 familles pour les aider à générer des revenus et à atteindre l'autonomie. Notre équipe dirigée par des jeunes a travaillé sans relâche pour avoir un impact positif dans la zone Buterere de Bujumbura.",
      fullContentKr:
        "Mu Gashyantare 2020, ABEE yagumanye intego yayo yo gufasha abana bari mu kaga mu Burundi. Twahaye ubufasha bwuzuye bw'amashuri abana 150, harimo ibikoresho by'amashuri, imyenda, ibitabo, n'amafaranga y'amashuri. Gufatanya kwacu n'ubuvuzi kwakomeje ko abana 200 bahabwa ubuvuzi n'ubuvuzi bkeneye. Twongeye gutanga ubufasha bw'ibiribwa imiryango 100, dukomeza ko abana b'imiryango iri mu kaga bahabwa ibiribwa byuzuye. Twongeye gutangira ikorwa gishya ryo kwiga ubucuruzi, dutanga amashini y'ukuboha imiryango 20 gufasha kugenera amafaranga kandi kugera ku kwihangana. Itsinda ryacu riyobowe n'abato ryakoreye neza gufasha mu karere ka Buterere ka Bujumbura.",
    },
    blog2: {
      image: "images/image3.jpg",
      date: "January 2020",
      titleEn: "Supporting Vulnerable Children in Burundi",
      titleFr: "Soutenir les enfants vulnérables au Burundi",
      titleKr: "Gufasha abana bari mu kaga mu Burundi",
      excerptEn:
        "Learn about our comprehensive programs to support orphaned and disadvantaged children through education, healthcare, and family development initiatives.",
      excerptFr:
        "Découvrez nos programmes complets pour soutenir les enfants orphelins et défavorisés grâce à l'éducation, aux soins de santé et aux initiatives de développement familial.",
      excerptKr:
        "Menya ibikorwa byacu byuzuye byo gufasha abana b'imfubyi n'abari mu kaga binyuze mu mashuri, ubuvuzi, n'ibikorwa by'iterambere ry'imiryango.",
      fullContentEn:
        "ABEE's commitment to supporting vulnerable children in Burundi is at the heart of everything we do. Our comprehensive approach addresses multiple needs: Education - We ensure that orphaned and disadvantaged children can complete their schooling by providing all necessary supplies, uniforms, books, and covering tuition fees. Healthcare - Through our partnerships with healthcare facilities, we guarantee that children receive quality medical care when needed. Food Assistance - We provide nutritional support to ensure children from underprivileged families have access to proper meals. Family Development - We help families achieve autonomy through professional training and income-generating projects. Together, we're giving vulnerable children the keys to their future.",
      fullContentFr:
        "L'engagement de l'ABEE à soutenir les enfants vulnérables au Burundi est au cœur de tout ce que nous faisons. Notre approche complète répond à plusieurs besoins : Éducation - Nous veillons à ce que les enfants orphelins et défavorisés puissent terminer leurs études en fournissant toutes les fournitures nécessaires, uniformes, livres et en couvrant les frais de scolarité. Soins de santé - Grâce à nos partenariats avec des établissements de santé, nous garantissons que les enfants reçoivent des soins médicaux de qualité en cas de besoin. Assistance alimentaire - Nous fournissons un soutien nutritionnel pour garantir que les enfants de familles défavorisées aient accès à des repas appropriés. Développement familial - Nous aidons les familles à atteindre l'autonomie grâce à la formation professionnelle et aux projets générateurs de revenus. Ensemble, nous donnons aux enfants vulnérables les clés de leur avenir.",
      fullContentKr:
        "Kwiyemeza kwa ABEE gufasha abana bari mu kaga mu Burundi ni mu mutima w'ibyo dukora byose. Uburyo bwacu bwuzuye bufata ibyifuzo byinshi: Uburezi - Dukomeza ko abana b'imfubyi n'abari mu kaga bashobora kurangiza amashuri yabo binyuze mu gutanga ibikoresho byose, imyenda, ibitabo, no kwishyura amafaranga y'amashuri. Ubuvuzi - Binyuze mu gufatanya kwacu n'ibigo by'ubuvuzi, dukomeza ko abana bahabwa ubuvuzi bwiza igihe bkeneye. Gufasha ibiribwa - Dutanga ubufasha bw'ibiribwa kugira ngo abana b'imiryango iri mu kaga bagere ku biribwa byuzuye. Iterambere ry'imiryango - Dufasha imiryango kugera ku kwihangana binyuze mu kwiga ubucuruzi n'ibikorwa byongera amafaranga. Hamwe, dufasho abana bari mu kaga ubwoba bw'ejo hazaza.",
    },
    blog3: {
      image: "images/image5.jpg",
      date: "December 2019",
      titleEn: "Empowering Families Through Development Programs",
      titleFr: "Autonomiser les familles grâce aux programmes de développement",
      titleKr: "Gukomeza imiryango binyuze mu bikorwa by'iterambere",
      excerptEn:
        "Discover how ABEE helps families achieve autonomy through professional training programs (sewing machines) and income-generating projects (poultry farming) for sustainable development.",
      excerptFr:
        "Découvrez comment l'ABEE aide les familles à atteindre l'autonomie grâce aux programmes de formation professionnelle (machines à coudre) et aux projets générateurs de revenus (aviculture) pour un développement durable.",
      excerptKr:
        "Menya uko ABEE ifasha imiryango kugera ku kwihangana binyuze mu bikorwa byo kwiga ubucuruzi (amashini y'ukuboha) n'ibikorwa byongera amafaranga (ubworozi bw'inkoko) by'iterambere birambye.",
      fullContentEn:
        "At ABEE, we believe that empowering families is key to breaking the cycle of poverty. Our family development programs focus on two main areas: Professional Training - We provide sewing machines and training to families, enabling them to start small businesses and generate sustainable income. This program has helped 30 families establish their own tailoring businesses. Income-Generating Projects - Our poultry farming initiative supports families in starting small-scale poultry operations. We provide initial resources, training, and ongoing support. This project has enabled 25 families to create steady income streams. These programs not only provide immediate financial relief but also build long-term skills and confidence, helping families become self-sufficient and better able to support their children's education and well-being.",
      fullContentFr:
        "À l'ABEE, nous croyons que l'autonomisation des familles est la clé pour briser le cycle de la pauvreté. Nos programmes de développement familial se concentrent sur deux domaines principaux : Formation professionnelle - Nous fournissons des machines à coudre et une formation aux familles, leur permettant de démarrer de petites entreprises et de générer des revenus durables. Ce programme a aidé 30 familles à établir leurs propres entreprises de couture. Projets générateurs de revenus - Notre initiative d'aviculture soutient les familles dans le démarrage d'opérations avicoles à petite échelle. Nous fournissons des ressources initiales, une formation et un soutien continu. Ce projet a permis à 25 familles de créer des sources de revenus stables. Ces programmes fournissent non seulement un soulagement financier immédiat, mais construisent également des compétences et une confiance à long terme, aidant les familles à devenir autonomes et mieux à même de soutenir l'éducation et le bien-être de leurs enfants.",
      fullContentKr:
        "Mu ABEE, twemera ko gukomeza imiryango ni ubwoba bwo gukata umuzenguruko w'ubukene. Ibikorwa byacu by'iterambere ry'imiryango byibanze ku mihanda ibiri: Kwiga ubucuruzi - Dutanga amashini y'ukuboha n'inyigisho imiryango, byafasha gutangira ubucuruzi buto kandi generera amafaranga birambye. Iki korwa cyafashe imiryango 30 gutangira ubucuruzi bw'ukuboha. Ibikorwa byongera amafaranga - Ikiganiro cyacu cy'ubworozi bw'inkoko cyafasha imiryango gutangira ubworozi buto bw'inkoko. Dutanga ibikoresho by'ibanze, inyigisho, n'ubufasha bukomeza. Iki korwa cyafashe imiryango 25 gukora amafaranga birambye. Ibi bikorwa bitanga ubufasha bw'imari bwa vuba, kandi bikomeza ubuhanga n'ukwemera mu gihe kirekire, bifasha imiryango kugera ku kwihangana kandi zishobora neza gufasha amashuri y'abana n'ubuzima bwabo.",
    },
  };

  // Get the blog data
  const blogData = blogs[blogId] || blogs["blog1"]; // Default to first blog if no ID

  // Update the page title based on current language
  const lang = localStorage.getItem("preferredLanguage") || "en";
  document.title = `${
    blogData[`title${lang.charAt(0).toUpperCase() + lang.slice(1)}`]
  } | ABEE`;

  // Create and display the blog content
  const blogContent = document.getElementById("blog-content");
  if (blogContent) {
    blogContent.innerHTML = `
            <div class="blog-detail-header">
                <div class="blog-detail-image">
                    <img src="${blogData.image}" alt="${blogData.titleEn}" class="animate-fade-in">
                </div>
                <div class="blog-detail-info">
                    <div class="blog-detail-date animate-slide-left">${blogData.date}</div>
                    <h1 class="blog-detail-title animate-slide-right" 
                        data-en="${blogData.titleEn}"
                        data-fr="${blogData.titleFr}"
                        data-kr="${blogData.titleKr}">
                        ${blogData.titleEn}
                    </h1>
                </div>
            </div>
            <div class="blog-detail-body">
                <p class="blog-detail-excerpt animate-fade-in" 
                   data-en="${blogData.excerptEn}"
                   data-fr="${blogData.excerptFr}"
                   data-kr="${blogData.excerptKr}">
                    ${blogData.excerptEn}
                </p>
                <div class="blog-detail-full animate-fade-in" style="animation-delay: 0.3s">
                    <p data-en="${blogData.fullContentEn}"
                       data-fr="${blogData.fullContentFr}"
                       data-kr="${blogData.fullContentKr}">
                        ${blogData.fullContentEn}
                    </p>
                </div>
            </div>
        `;

    // Update the language for the dynamically added content
    setLanguage(lang);
  }
}
