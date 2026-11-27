/* ===== NGO domain store — mirrors React useNgoStore + useDonateStore =====
   Persist keys: "ng-ngo" (campaigns/donations/donors/projects/volunteers + filters)
   and "ng-donate" (in-progress donation draft). */
(function (global) {
  const STORAGE_KEY = 'ng-ngo';
  const DRAFT_KEY = 'ng-donate';

  let seq = 5000;
  const nextId = () => ++seq;

  function slugify(s) {
    return s
      .toLowerCase()
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  }

  const DEFAULT_CAMPAIGN_FILTERS = { query: '', cause: '', status: '' };
  const DEFAULT_DONATION_FILTERS = { query: '', type: '', status: '', campaignId: null, period: 'all' };

  function freshState() {
    return {
      campaigns: Data.CAMPAIGNS.map((c) => ({ ...c })),
      donations: Data.DONATIONS.map((d) => ({ ...d })),
      donors: Data.DONORS.map((d) => ({ ...d })),
      projects: Data.PROJECTS.map((p) => ({ ...p })),
      volunteers: Data.VOLUNTEERS.map((v) => ({ ...v })),
      campaignFilters: { ...DEFAULT_CAMPAIGN_FILTERS },
      donationFilters: { ...DEFAULT_DONATION_FILTERS },
    };
  }

  let state = freshState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const p = JSON.parse(raw);
      state = {
        campaigns: p.campaigns || state.campaigns,
        donations: p.donations || state.donations,
        donors: p.donors || state.donors,
        projects: p.projects || state.projects,
        volunteers: p.volunteers || state.volunteers,
        campaignFilters: { ...DEFAULT_CAMPAIGN_FILTERS, ...(p.campaignFilters || {}) },
        donationFilters: { ...DEFAULT_DONATION_FILTERS, ...(p.donationFilters || {}) },
      };
    }
  } catch (_) {}

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function get() {
    return state;
  }

  // ---- Filters ----
  function setCampaignFilters(patch) {
    state.campaignFilters = { ...state.campaignFilters, ...patch };
    persist();
  }
  function setDonationFilters(patch) {
    state.donationFilters = { ...state.donationFilters, ...patch };
    persist();
  }
  function resetCampaignFilters() {
    state.campaignFilters = { ...DEFAULT_CAMPAIGN_FILTERS };
    persist();
  }
  function resetDonationFilters() {
    state.donationFilters = { ...DEFAULT_DONATION_FILTERS };
    persist();
  }

  // ---- Campaigns ----
  function createCampaign(c) {
    const id = nextId();
    const campaign = { ...c, id, slug: `${slugify(c.title)}-${id}`, raised: 0, donors: 0 };
    state.campaigns = [campaign, ...state.campaigns];
    persist();
    return campaign;
  }
  function updateCampaign(id, patch) {
    state.campaigns = state.campaigns.map((c) => (c.id === id ? { ...c, ...patch } : c));
    persist();
  }
  function removeCampaign(id) {
    state.campaigns = state.campaigns.filter((c) => c.id !== id);
    persist();
  }

  // ---- Donations ----
  function addDonation(d) {
    const id = nextId();
    const donation = { ...d, id, date: new Date().toISOString().slice(0, 10) };
    state.donations = [donation, ...state.donations];
    if (d.campaignId != null && d.status === 'confirmada') {
      state.campaigns = state.campaigns.map((c) =>
        c.id === d.campaignId ? { ...c, raised: c.raised + d.amount, donors: c.donors + 1 } : c
      );
    }
    persist();
    return donation;
  }

  // ---- Projects ----
  function addProject(p) {
    const id = nextId();
    const project = { ...p, id };
    state.projects = [project, ...state.projects];
    persist();
    return project;
  }
  function updateProject(id, patch) {
    state.projects = state.projects.map((p) => (p.id === id ? { ...p, ...patch } : p));
    persist();
  }

  function reset() {
    state = freshState();
    persist();
  }

  // ========================= Donation draft (ng-donate) =========================
  const DEFAULT_DRAFT = { amount: 100, recurrence: 'unica', campaignId: null };
  let draft = { ...DEFAULT_DRAFT };
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (raw) draft = { ...DEFAULT_DRAFT, ...JSON.parse(raw) };
  } catch (_) {}

  function persistDraft() {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    } catch (_) {}
  }

  const Draft = {
    get: () => draft,
    setAmount(amount) { draft = { ...draft, amount }; persistDraft(); },
    setRecurrence(recurrence) { draft = { ...draft, recurrence }; persistDraft(); },
    setCampaign(campaignId) { draft = { ...draft, campaignId }; persistDraft(); },
    start(patch) { draft = { ...draft, ...patch }; persistDraft(); },
    reset() { draft = { ...DEFAULT_DRAFT }; persistDraft(); },
  };

  global.NGO = {
    get,
    setCampaignFilters,
    setDonationFilters,
    resetCampaignFilters,
    resetDonationFilters,
    createCampaign,
    updateCampaign,
    removeCampaign,
    addDonation,
    addProject,
    updateProject,
    reset,
    Draft,
  };
})(window);
