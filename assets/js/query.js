/* ===== Query helpers — table search/sort/paginate + NGO domain filters & metrics =====
   Ports React src/data/query.ts. Backs DataTable and dashboard metrics. */
(function (global) {
  // ---- Generic table helpers (search / sort / paginate) ----
  function getValue(row, key) {
    return key.split('.').reduce((o, k) => (o == null ? o : o[k]), row);
  }

  function searchRows(list, query, keys) {
    const q = (query || '').trim().toLowerCase();
    if (!q) return list;
    return list.filter((row) =>
      keys.some((k) => {
        const v = getValue(row, k);
        return v != null && String(v).toLowerCase().includes(q);
      })
    );
  }

  function sortRows(list, key, dir) {
    if (!key) return list;
    const out = [...list];
    out.sort((a, b) => {
      const av = getValue(a, key);
      const bv = getValue(b, key);
      if (av == null) return 1;
      if (bv == null) return -1;
      if (typeof av === 'number' && typeof bv === 'number') return dir === 'desc' ? bv - av : av - bv;
      const cmp = String(av).localeCompare(String(bv));
      return dir === 'desc' ? -cmp : cmp;
    });
    return out;
  }

  function paginate(list, page, perPage) {
    const start = (page - 1) * perPage;
    return list.slice(start, start + perPage);
  }
  function pageCount(total, perPage) {
    return Math.max(1, Math.ceil(total / perPage));
  }
  function totalPages(total, perPage) {
    return Math.max(1, Math.ceil(total / perPage));
  }

  // ---- Campaigns ----
  function filterCampaigns(list, f) {
    f = f || {};
    let out = list;
    if (f.query) {
      const q = f.query.trim().toLowerCase();
      out = out.filter((c) => c.title.toLowerCase().includes(q) || c.description.toLowerCase().includes(q));
    }
    if (f.cause) out = out.filter((c) => c.cause === f.cause);
    if (f.status) out = out.filter((c) => c.status === f.status);
    return out;
  }
  function findCampaign(list, slug) {
    return list.find((c) => c.slug === slug);
  }
  function goalProgress(c) {
    if (c.goal <= 0) return 0;
    return Math.min(100, Math.round((c.raised / c.goal) * 100));
  }
  function activeCampaigns(list) {
    return list.filter((c) => c.status === 'ativa');
  }
  function featuredCampaigns(list) {
    return list.filter((c) => c.featured && c.status === 'ativa');
  }

  // ---- Donations ----
  function filterDonations(list, f) {
    f = f || {};
    let out = list;
    if (f.query) {
      const q = f.query.trim().toLowerCase();
      out = out.filter((d) => d.donorName.toLowerCase().includes(q) || d.campaignTitle.toLowerCase().includes(q));
    }
    if (f.type) out = out.filter((d) => d.type === f.type);
    if (f.status) out = out.filter((d) => d.status === f.status);
    if (f.campaignId != null) out = out.filter((d) => d.campaignId === f.campaignId);
    if (f.period && f.period !== 'all') {
      const days = Number(f.period);
      const cutoff = Date.now() - days * 86400000;
      out = out.filter((d) => new Date(d.date).getTime() >= cutoff);
    }
    return out;
  }
  function donationsByDonor(list, donorId) {
    return list.filter((d) => d.donorId === donorId).sort((a, b) => +new Date(b.date) - +new Date(a.date));
  }
  function recentDonations(list, limit) {
    limit = limit || 5;
    return [...list].sort((a, b) => +new Date(b.date) - +new Date(a.date)).slice(0, limit);
  }

  // ---- Donors ----
  function topDonors(list, limit) {
    limit = limit || 5;
    return [...list].sort((a, b) => b.totalDonated - a.totalDonated).slice(0, limit);
  }
  function searchDonors(list, query) {
    const q = (query || '').trim().toLowerCase();
    if (!q) return list;
    return list.filter((d) => d.name.toLowerCase().includes(q) || d.email.toLowerCase().includes(q));
  }

  // ---- Dashboard metrics ----
  function computeMetrics(campaigns, donations, donors) {
    const monthCutoff = Date.now() - 30 * 86400000;
    const monthRaised = donations
      .filter((d) => d.status === 'confirmada' && new Date(d.date).getTime() >= monthCutoff)
      .reduce((s, d) => s + d.amount, 0);

    const active = campaigns.filter((c) => c.status === 'ativa');
    const totalGoal = active.reduce((s, c) => s + c.goal, 0);
    const totalRaised = active.reduce((s, c) => s + c.raised, 0);

    return {
      monthRaised,
      activeDonors: donors.filter((d) => d.donationCount > 0).length,
      recurringDonations: donations.filter((d) => d.type === 'recorrente').length,
      activeCampaigns: active.length,
      goalProgress: totalGoal <= 0 ? 0 : Math.min(100, Math.round((totalRaised / totalGoal) * 100)),
    };
  }

  function byCause(campaigns) {
    return Data.CAUSES.map((cause) => ({
      cause,
      amount: campaigns.filter((c) => c.cause === cause).reduce((s, c) => s + c.raised, 0),
    })).filter((b) => b.amount > 0);
  }

  function raisedSeries(series) {
    return { categories: series.categories, raised: series.raised, donors: series.donors };
  }

  global.Query = {
    searchRows,
    sortRows,
    paginate,
    pageCount,
    totalPages,
    filterCampaigns,
    findCampaign,
    goalProgress,
    activeCampaigns,
    featuredCampaigns,
    filterDonations,
    donationsByDonor,
    recentDonations,
    topDonors,
    searchDonors,
    computeMetrics,
    byCause,
    raisedSeries,
  };
})(window);
