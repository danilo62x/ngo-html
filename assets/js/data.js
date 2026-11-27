/* ===== Mock data + format helpers — ports React src/data/{mock,types}.ts + lib/format.ts =====
   i18n keys render translated labels; raw values (names, numbers, dates) live here. */
(function (global) {
  // Curated Unsplash sets por tema (IDs verificados). charity = voluntários/doação/solidariedade;
  // people = retratos para doadores/voluntários. Determinístico por seed.
  var IMG = {
    charity: ['1532629345422-7515f3d16bb6', '1469571486292-0ba58a3f068b', '1559027615-cd4628902d4a', '1578357078586-491adf1aa5ba', '1503428593586-e225b39bddfe'],
    people: ['1500648767791-00dcc994a43e', '1494790108377-be9c29b29330', '1507003211169-0a1dd7228f2d', '1438761681033-6461ffad8d80', '1633332755192-727a05c4013d', '1573496359142-b8d87734a5a2'],
  };
  function imgHash(s) { s = String(s); var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; }
  function unsplash(id, w, h) { return 'https://images.unsplash.com/photo-' + id + '?w=' + w + '&h=' + h + '&fit=crop&q=70&auto=format'; }
  /** URL da imagem de campanha (determinístico via seed). */
  var img = function(seed) { return unsplash(IMG.charity[imgHash('ngo-' + seed) % IMG.charity.length], 800, 500); };
  /** URL do avatar de doador (determinístico via n). */
  var av = function(n) { return unsplash(IMG.people[imgHash('donor' + n) % IMG.people.length], 96, 96); };

  // ---- Causes ----
  const CAUSES = ['educacao', 'saude', 'meioAmbiente', 'animais', 'social'];
  const CAUSE_META = {
    educacao: { icon: 'book-open', color: '#465fff' },
    saude: { icon: 'heart', color: '#f04438' },
    meioAmbiente: { icon: 'leaf', color: '#12b76a' },
    animais: { icon: 'paw', color: '#f79009' },
    social: { icon: 'users', color: '#7a5af8' },
  };

  // ---- Campaigns ----
  const CAMPAIGNS = [
    { id: 1, title: 'Escola para Todos', slug: 'escola-para-todos', cause: 'educacao', goal: 120000, raised: 87400, donors: 412, image: img('school'), deadline: '2026-08-30', status: 'ativa', featured: true, description: 'Reforma de três salas de aula e compra de material didático para 240 crianças em situação de vulnerabilidade na periferia da cidade.' },
    { id: 2, title: 'Saúde na Comunidade', slug: 'saude-na-comunidade', cause: 'saude', goal: 200000, raised: 143200, donors: 689, image: img('health'), deadline: '2026-07-15', status: 'ativa', featured: true, description: 'Mutirões médicos mensais com clínicos, dentistas e exames gratuitos em bairros sem acesso à atenção básica de saúde.' },
    { id: 3, title: 'Reflorestar o Vale', slug: 'reflorestar-o-vale', cause: 'meioAmbiente', goal: 80000, raised: 80000, donors: 305, image: img('forest'), deadline: '2026-03-01', status: 'concluida', description: 'Plantio de 10.000 mudas nativas para recuperar a mata ciliar do Vale do Ribeirão, protegendo nascentes e a fauna local.' },
    { id: 4, title: 'Lar dos Animais', slug: 'lar-dos-animais', cause: 'animais', goal: 60000, raised: 38900, donors: 521, image: img('animals'), deadline: '2026-09-20', status: 'ativa', featured: true, description: 'Castração, vacinação e abrigo temporário para cães e gatos resgatados das ruas, com programa de adoção responsável.' },
    { id: 5, title: 'Cesta Solidária', slug: 'cesta-solidaria', cause: 'social', goal: 150000, raised: 96750, donors: 834, image: img('food'), deadline: '2026-06-30', status: 'ativa', featured: true, description: 'Distribuição mensal de cestas básicas para 500 famílias em insegurança alimentar, com acompanhamento socioassistencial.' },
    { id: 6, title: 'Bibliotecas Vivas', slug: 'bibliotecas-vivas', cause: 'educacao', goal: 45000, raised: 12300, donors: 98, image: img('library'), deadline: '2026-10-10', status: 'ativa', description: 'Criação de cinco bibliotecas comunitárias com acervo, mediadores de leitura e oficinas culturais para jovens.' },
    { id: 7, title: 'Água Limpa para Todos', slug: 'agua-limpa-para-todos', cause: 'saude', goal: 95000, raised: 51200, donors: 247, image: img('water'), deadline: '2026-11-05', status: 'ativa', description: 'Instalação de filtros e cisternas em comunidades rurais para garantir acesso a água potável e reduzir doenças.' },
    { id: 8, title: 'Energia Solar Social', slug: 'energia-solar-social', cause: 'meioAmbiente', goal: 130000, raised: 24600, donors: 76, image: img('solar'), deadline: '2026-12-01', status: 'ativa', description: 'Painéis solares em escolas e centros comunitários, reduzindo custos e ensinando energia limpa às novas gerações.' },
    { id: 9, title: 'Resgate Animal de Emergência', slug: 'resgate-animal-emergencia', cause: 'animais', goal: 40000, raised: 40000, donors: 612, image: img('rescue'), deadline: '2026-02-10', status: 'concluida', description: 'Atendimento veterinário de urgência e transporte para animais vítimas de maus-tratos e desastres ambientais.' },
    { id: 10, title: 'Inverno Aquecido', slug: 'inverno-aquecido', cause: 'social', goal: 70000, raised: 0, donors: 0, image: img('winter'), deadline: '2026-06-20', status: 'rascunho', description: 'Campanha de arrecadação de agasalhos e cobertores para pessoas em situação de rua durante os meses mais frios.' },
  ];

  // ---- Donors ----
  const DONOR_NAMES = [
    'Ana Beatriz Souza', 'Carlos Eduardo Lima', 'Mariana Ferreira', 'João Pedro Alves',
    'Fernanda Oliveira', 'Rafael Mendes', 'Juliana Castro', 'Bruno Carvalho',
    'Patrícia Gomes', 'Lucas Martins', 'Camila Rocha', 'Thiago Barbosa',
    'Larissa Pinto', 'Gabriel Nunes', 'Beatriz Cardoso', 'Diego Ribeiro',
    'Aline Teixeira', 'Marcelo Dias', 'Sofia Almeida', 'Rodrigo Fernandes',
    'Vanessa Correia', 'Felipe Araújo', 'Isabela Monteiro', 'Eduardo Cunha',
    'Natália Freitas', 'Gustavo Pereira', 'Renata Lopes', 'André Vieira',
    'Carolina Ramos', 'Vinícius Moraes',
  ];

  const DONORS = DONOR_NAMES.map((name, i) => {
    const id = i + 1;
    const count = ((id * 7) % 9) + 1;
    const recurring = id % 3 === 0;
    const totalDonated = 50 + ((id * 137) % 40) * 25 + count * 30;
    const monthsAgo = (id * 5) % 28;
    const since = new Date(2024, 0, 1 + monthsAgo * 13).toISOString().slice(0, 10);
    return {
      id,
      name,
      email: name.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, '.') + '@email.com',
      phone: `(11) 9${(8000 + id).toString().slice(0, 4)}-${(1000 + id * 7).toString().slice(0, 4)}`,
      avatar: av(id),
      totalDonated,
      donationCount: count,
      recurring,
      since,
    };
  });

  // ---- Donations ----
  const AMOUNTS = [25, 50, 50, 75, 100, 100, 150, 200, 250, 300, 500];
  const STATUSES = ['confirmada', 'confirmada', 'confirmada', 'confirmada', 'pendente', 'falha'];
  const METHODS = ['pix', 'card', 'card', 'pix', 'boleto'];

  const DONATIONS = Array.from({ length: 52 }, (_, i) => {
    const id = i + 1;
    const donor = DONORS[i % DONORS.length];
    const activeCampaigns = CAMPAIGNS.filter((c) => c.status !== 'rascunho');
    const campaign = activeCampaigns[(id * 3) % activeCampaigns.length];
    const type = id % 4 === 0 ? 'recorrente' : 'unica';
    const status = STATUSES[id % STATUSES.length];
    const daysAgo = (id * 6) % 180;
    const date = new Date(Date.now() - daysAgo * 86400000).toISOString().slice(0, 10);
    return {
      id,
      donorId: donor.id,
      donorName: donor.name,
      campaignId: campaign.id,
      campaignTitle: campaign.title,
      amount: AMOUNTS[(id * 2) % AMOUNTS.length],
      type,
      date,
      status,
      method: METHODS[id % METHODS.length],
    };
  });

  // ---- Projects ----
  const PROJECTS = [
    { id: 1, name: 'Centro de Reforço Escolar', description: 'Aulas de reforço gratuitas em português e matemática para 120 alunos do ensino fundamental.', cause: 'educacao', budget: 90000, spent: 63000, progress: 70, status: 'andamento', volunteers: 14, startDate: '2025-02-01' },
    { id: 2, name: 'Clínica Móvel', description: 'Unidade de saúde itinerante levando atendimento médico a comunidades isoladas.', cause: 'saude', budget: 180000, spent: 121000, progress: 67, status: 'andamento', volunteers: 9, startDate: '2024-09-15' },
    { id: 3, name: 'Viveiro Comunitário', description: 'Produção de mudas nativas e oficinas de educação ambiental para escolas.', cause: 'meioAmbiente', budget: 55000, spent: 55000, progress: 100, status: 'concluido', volunteers: 22, startDate: '2024-03-10' },
    { id: 4, name: 'Adote um Amigo', description: 'Programa de feiras de adoção e acompanhamento pós-adoção de animais resgatados.', cause: 'animais', budget: 48000, spent: 19500, progress: 41, status: 'andamento', volunteers: 31, startDate: '2025-05-01' },
    { id: 5, name: 'Cozinha Solidária', description: 'Preparo e distribuição de 800 refeições diárias para pessoas em situação de rua.', cause: 'social', budget: 140000, spent: 88000, progress: 63, status: 'andamento', volunteers: 27, startDate: '2024-11-20' },
    { id: 6, name: 'Inclusão Digital', description: 'Laboratório de informática e cursos de tecnologia para jovens de baixa renda.', cause: 'educacao', budget: 75000, spent: 9800, progress: 13, status: 'planejado', volunteers: 6, startDate: '2026-07-01' },
    { id: 7, name: 'Saúde da Mulher', description: 'Campanhas de prevenção, exames e rodas de conversa sobre saúde feminina.', cause: 'saude', budget: 62000, spent: 41000, progress: 66, status: 'andamento', volunteers: 11, startDate: '2025-01-08' },
    { id: 8, name: 'Hortas Urbanas', description: 'Implantação de hortas comunitárias para gerar renda e alimento saudável.', cause: 'meioAmbiente', budget: 38000, spent: 12000, progress: 32, status: 'planejado', volunteers: 18, startDate: '2026-08-15' },
  ];

  // ---- Volunteers ----
  const VOLUNTEERS = [
    { id: 1, name: 'Helena Castro', area: 'Educação', avatar: av(101), availability: 'parcial', hours: 12 },
    { id: 2, name: 'Otávio Lima', area: 'Saúde', avatar: av(102), availability: 'eventual', hours: 6 },
    { id: 3, name: 'Bianca Reis', area: 'Meio Ambiente', avatar: av(103), availability: 'integral', hours: 30 },
    { id: 4, name: 'Murilo Santos', area: 'Animais', avatar: av(104), availability: 'parcial', hours: 16 },
    { id: 5, name: 'Letícia Farias', area: 'Social', avatar: av(105), availability: 'eventual', hours: 8 },
    { id: 6, name: 'Caio Tavares', area: 'Logística', avatar: av(106), availability: 'parcial', hours: 14 },
    { id: 7, name: 'Priscila Andrade', area: 'Comunicação', avatar: av(107), availability: 'integral', hours: 28 },
    { id: 8, name: 'Rogério Pacheco', area: 'Captação', avatar: av(108), availability: 'eventual', hours: 5 },
  ];

  // ---- Dashboard period series (last 8 months) ----
  const PERIOD_SERIES = {
    categories: ['Out', 'Nov', 'Dez', 'Jan', 'Fev', 'Mar', 'Abr', 'Mai'],
    raised: [38200, 41500, 62800, 35400, 47900, 58300, 51200, 67400],
    donors: [210, 248, 412, 198, 276, 354, 301, 389],
  };

  // ---- Testimonials (public site) ----
  const TESTIMONIALS = [
    { id: 1, name: 'Doadora há 3 anos', role: 'educacao', avatar: av(201), quoteKey: 'home.testimonials.t1' },
    { id: 2, name: 'Voluntário', role: 'animais', avatar: av(202), quoteKey: 'home.testimonials.t2' },
    { id: 3, name: 'Família atendida', role: 'social', avatar: av(203), quoteKey: 'home.testimonials.t3' },
  ];

  // ---- Suggested donation amounts ----
  const PRESET_AMOUNTS = [25, 50, 100, 250, 500];

  // ========================= Format helpers =========================
  const LOCALE_MAP = {
    'pt-BR': { locale: 'pt-BR', currency: 'BRL' },
    en: { locale: 'en-US', currency: 'USD' },
    es: { locale: 'es-ES', currency: 'EUR' },
  };

  function formatCurrency(value, lang) {
    const cfg = LOCALE_MAP[lang] || LOCALE_MAP['pt-BR'];
    return new Intl.NumberFormat(cfg.locale, {
      style: 'currency',
      currency: cfg.currency,
      maximumFractionDigits: value % 1 === 0 ? 0 : 2,
    }).format(value);
  }
  function formatCompact(value, lang) {
    const cfg = LOCALE_MAP[lang] || LOCALE_MAP['pt-BR'];
    return new Intl.NumberFormat(cfg.locale, { notation: 'compact', maximumFractionDigits: 1 }).format(value);
  }
  function formatNumber(value, lang) {
    const cfg = LOCALE_MAP[lang] || LOCALE_MAP['pt-BR'];
    return new Intl.NumberFormat(cfg.locale).format(value);
  }
  function formatDate(iso, lang) {
    const cfg = LOCALE_MAP[lang] || LOCALE_MAP['pt-BR'];
    return new Intl.DateTimeFormat(cfg.locale, { dateStyle: 'medium' }).format(new Date(iso));
  }
  function percent(part, whole) {
    if (whole <= 0) return 0;
    return Math.min(100, Math.round((part / whole) * 100));
  }
  function fromNow(iso, lang) {
    const cfg = LOCALE_MAP[lang] || LOCALE_MAP['pt-BR'];
    const rtf = new Intl.RelativeTimeFormat(cfg.locale, { numeric: 'auto' });
    const diff = Date.now() - new Date(iso).getTime();
    const mins = Math.round(diff / 60000);
    if (Math.abs(mins) < 60) return rtf.format(-mins, 'minute');
    const hours = Math.round(mins / 60);
    if (Math.abs(hours) < 24) return rtf.format(-hours, 'hour');
    const days = Math.round(hours / 24);
    return rtf.format(-days, 'day');
  }

  global.Data = {
    CAUSES,
    CAUSE_META,
    CAMPAIGNS,
    DONORS,
    DONATIONS,
    PROJECTS,
    VOLUNTEERS,
    PERIOD_SERIES,
    TESTIMONIALS,
    PRESET_AMOUNTS,
    formatCurrency,
    formatCompact,
    formatNumber,
    formatDate,
    percent,
    fromNow,
  };
})(window);
