(() => {
  'use strict';

  const STORAGE_KEY = 'weekend_radar_state_v2';
  const BENCH_COINS = ['BTC', 'ETH', 'SOL', 'GOLD'];
  const BINANCE_SYMBOLS = { BTC: 'BTCUSDT', ETH: 'ETHUSDT', SOL: 'SOLUSDT', GOLD: 'PAXGUSDT' };
  const SYMBOL_TO_COIN = { BTCUSDT: 'BTC', ETHUSDT: 'ETH', SOLUSDT: 'SOL', PAXGUSDT: 'GOLD' };
  const GRAMS_PER_DON = 3.75;
  const GRAMS_PER_TROY_OZ = 31.1034768;
  const DON_IN_TROY_OZ = GRAMS_PER_DON / GRAMS_PER_TROY_OZ;

  const DEFAULT_GOLD_HOLDING = {
    id: 'gold_24k',
    symbol: 'KRX_GOLD_DON',
    name: '순금 24K',
    subtitle: '실물 금 · 1돈(3.75g)',
    group: 'gold',
    currency: 'KRW',
    unit: '돈',
    shares: 45,
    closePrice: 590775,
    avgPrice: 0,
    costKrwOverride: null,
    coin: 'GOLD',
    badgeText: '금',
    badgeClass: 'badge-gold',
    conservativeBeta: 1.0,
    empiricalBeta: 1.0,
    customBeta: null,
    goldPremiumPct: 0,
  };

  // Exact holdings synced to user's Toss Securities screenshots (Dec 25 sync + Dec 24 closes)
  const DEFAULT_HOLDINGS = [
    {
      id: 'bito',
      symbol: 'BITO',
      name: 'BITO',
      subtitle: '비트코인 선물 1x',
      group: 'crypto',
      currency: 'USD',
      shares: 152,
      closePrice: 13.1,
      avgPrice: 14.8636,
      costKrwOverride: 3181165,
      coin: 'BTC',
      badgeText: '₿',
      badgeClass: 'badge-btc1',
      conservativeBeta: 1.0,
      empiricalBeta: 0.97,
      customBeta: null,
    },
    {
      id: 'bitx',
      symbol: 'BITX',
      name: 'BITX',
      subtitle: '비트코인 2x',
      group: 'crypto',
      currency: 'USD',
      shares: 287,
      closePrice: 6.23,
      avgPrice: 6.8393,
      costKrwOverride: 2609878,
      coin: 'BTC',
      badgeText: '2x',
      badgeClass: 'badge-btc2',
      conservativeBeta: 2.0,
      empiricalBeta: 1.94,
      customBeta: null,
    },
    {
      id: 'bitu',
      symbol: 'BITU',
      name: 'BITU',
      subtitle: '비트코인 울트라 2x',
      group: 'crypto',
      currency: 'USD',
      shares: 473,
      closePrice: 4.77,
      avgPrice: 6.7885,
      costKrwOverride: 4341605,
      coin: 'BTC',
      badgeText: '2x',
      badgeClass: 'badge-bitu',
      conservativeBeta: 2.0,
      empiricalBeta: 1.93,
      customBeta: null,
    },
    {
      id: 'ethu',
      symbol: 'ETHU',
      name: 'ETHU',
      subtitle: '이더리움 2x',
      group: 'crypto',
      currency: 'USD',
      shares: 357,
      closePrice: 9.35,
      avgPrice: 10.2934,
      costKrwOverride: 5201974,
      coin: 'ETH',
      badgeText: '2x',
      badgeClass: 'badge-eth2',
      conservativeBeta: 2.0,
      empiricalBeta: 1.67,
      customBeta: null,
    },
    {
      id: 'solt',
      symbol: 'SOLT',
      name: 'SOLT',
      subtitle: '솔라나 2x',
      group: 'crypto',
      currency: 'USD',
      shares: 213,
      closePrice: 17.96,
      avgPrice: 22.5986,
      costKrwOverride: 6815326,
      coin: 'SOL',
      badgeText: '2x',
      badgeClass: 'badge-sol2',
      conservativeBeta: 2.0,
      empiricalBeta: 1.97,
      customBeta: null,
    },
    {
      id: 'soxl',
      symbol: 'SOXL',
      name: 'SOXL',
      subtitle: '반도체 3x',
      group: 'us_equity',
      currency: 'USD',
      shares: 440,
      closePrice: 38.77,
      avgPrice: 33.3437,
      costKrwOverride: 19368833,
      coin: 'BTC',
      badgeText: '3x',
      badgeClass: 'badge-soxl',
      conservativeBeta: 0.35,
      empiricalBeta: 1.27,
      customBeta: null,
    },
    {
      id: 'koru',
      symbol: 'KORU',
      name: 'KORU',
      subtitle: '한국 증시 3x',
      group: 'us_equity',
      currency: 'USD',
      shares: 24,
      closePrice: 6.62,
      avgPrice: 4.7500,
      costKrwOverride: 153170,
      coin: 'BTC',
      badgeText: '3x',
      badgeClass: 'badge-koru',
      conservativeBeta: 0.35,
      empiricalBeta: 1.37,
      customBeta: null,
    },
    {
      id: 'ram',
      symbol: 'RAM',
      name: 'RAM',
      subtitle: '메모리 반도체 2x',
      group: 'us_equity',
      currency: 'USD',
      shares: 10,
      closePrice: 4.66,
      avgPrice: 3.3000,
      costKrwOverride: 44339,
      coin: 'BTC',
      badgeText: '2x',
      badgeClass: 'badge-ram',
      conservativeBeta: 0.30,
      empiricalBeta: 1.02,
      customBeta: null,
    },
    {
      id: 'tsla',
      symbol: 'TSLA',
      name: '테슬라',
      subtitle: 'TSLA',
      group: 'us_equity',
      currency: 'USD',
      shares: 0.00801,
      closePrice: 393.52,
      avgPrice: 293.87,
      costKrwOverride: 2972,
      coin: 'BTC',
      badgeText: 'T',
      badgeClass: 'badge-tsla',
      conservativeBeta: 0.20,
      empiricalBeta: 0.47,
      customBeta: null,
    },
    {
      id: 'skhynix',
      symbol: '000660.KS',
      name: 'SK하이닉스',
      subtitle: '000660 · 국내주식',
      group: 'kr_equity',
      currency: 'KRW',
      shares: 1,
      closePrice: 1174000,
      avgPrice: 1139714,
      costKrwOverride: 1139714,
      coin: 'BTC',
      badgeText: 'SK',
      badgeClass: 'badge-sk',
      conservativeBeta: 0.15,
      empiricalBeta: 0.58,
      customBeta: null,
    },
    {
      id: 'samsung',
      symbol: '005930.KS',
      name: '삼성전자',
      subtitle: '005930 · 국내주식',
      group: 'kr_equity',
      currency: 'KRW',
      shares: 7,
      closePrice: 183800,
      avgPrice: 177080,
      costKrwOverride: 1239560,
      coin: 'BTC',
      badgeText: '삼성',
      badgeClass: 'badge-ss',
      conservativeBeta: 0.12,
      empiricalBeta: 0.57,
      customBeta: null,
    },
    structuredClone(DEFAULT_GOLD_HOLDING),
  ];

  const DEFAULT_CASH = { krw: 9918738, usd: 1466.18 };

  // Runtime state
  const state = {
    holdings: [],
    cash: { ...DEFAULT_CASH },
    fxRate: 1333.04,
    fxManual: false,
    currency: 'KRW',      // 'KRW' | 'USD'
    displayMode: 'value', // 'value' | 'price'
    appMode: 'live',      // 'live' | 'sim'
    benchmarkMode: 'us_regular', // 'us_regular' | 'split_market' | 'us_after'
    regime: 'conservative',      // 'conservative' | 'empirical' | 'crypto_only'
    sortBy: 'group',
    chartCoin: 'BTC',
    expandedId: null,
    theme: 'dark',
    hasLocalProxy: false,
    lastQuotesSyncedAt: null,
    lastQuotesLabel: '',
    quotesUsCloseMs: 0,
    quotesKrxGoldCloseMs: 0,
    quotesFxRate: 0,
    quotesUpdatedMs: 0,
    goldMigrated: false,
    tossSync20261213: false,
    tossSync20261217: false,
    tossSync20261217pm: false,
    tossSync20261220: false,
    tossSync20261225: false,

    // Live market data
    coins: {
      BTC: { live: 0, prevLive: 0, usRegular: 0, usAfter: 0, krNxt: 0, krClose: 0, upbitKrw: 0, klines: [] },
      ETH: { live: 0, prevLive: 0, usRegular: 0, usAfter: 0, krNxt: 0, krClose: 0, upbitKrw: 0, klines: [] },
      SOL: { live: 0, prevLive: 0, usRegular: 0, usAfter: 0, krNxt: 0, krClose: 0, upbitKrw: 0, klines: [] },
      GOLD: { live: 0, prevLive: 0, usRegular: 0, usAfter: 0, krNxt: 0, krClose: 0, upbitKrw: 0, klines: [] },
    },
    benchTimestamps: {
      usRegular: 0,
      usAfter: 0,
      krNxt: 0,
      krClose: 0,
    },
    simPrices: { BTC: 0, ETH: 0, SOL: 0, GOLD: 0 },
    wsConnected: false,
  };

  let ws = null;
  let wsReconnectTimer = null;
  let toastTimer = null;

  // ---------- Persistence ----------
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.holdings) && parsed.holdings.length > 0) {
          state.holdings = parsed.holdings;
        } else {
          state.holdings = structuredClone(DEFAULT_HOLDINGS);
        }
        if (parsed.cash) state.cash = { ...DEFAULT_CASH, ...parsed.cash };
        if (parsed.currency) state.currency = parsed.currency;
        if (parsed.displayMode) state.displayMode = parsed.displayMode;
        if (parsed.benchmarkMode) state.benchmarkMode = parsed.benchmarkMode;
        if (parsed.regime) state.regime = parsed.regime;
        if (parsed.theme) state.theme = parsed.theme;
        if (typeof parsed.fxRate === 'number' && parsed.fxRate > 500) state.fxRate = parsed.fxRate;
        if (parsed.fxManual) state.fxManual = true;
        if (parsed.lastQuotesSyncedAt) state.lastQuotesSyncedAt = parsed.lastQuotesSyncedAt;
        if (typeof parsed.quotesUsCloseMs === 'number' && parsed.quotesUsCloseMs > 0) state.quotesUsCloseMs = parsed.quotesUsCloseMs;
        if (typeof parsed.quotesKrxGoldCloseMs === 'number' && parsed.quotesKrxGoldCloseMs > 0) state.quotesKrxGoldCloseMs = parsed.quotesKrxGoldCloseMs;
        state.goldMigrated = Boolean(parsed.goldMigrated);
        state.tossSync20261213 = Boolean(parsed.tossSync20261213);
        state.tossSync20261217 = Boolean(parsed.tossSync20261217);
        state.tossSync20261217pm = Boolean(parsed.tossSync20261217pm);
        state.tossSync20261220 = Boolean(parsed.tossSync20261220);
        state.tossSync20261225 = Boolean(parsed.tossSync20261225);
        if (!state.tossSync20261213) {
          const soxl = state.holdings.find((h) => h.id === 'soxl' || h.symbol === 'SOXL');
          if (soxl) {
            soxl.shares = 430;
            soxl.avgPrice = 33.5364;
            soxl.costKrwOverride = 19029348;
            soxl.closePrice = 33.73;
          }
          state.cash = { ...DEFAULT_CASH };
          const existingGold = state.holdings.find((h) => h.group === 'gold' || h.id === 'gold_24k');
          if (!existingGold) {
            state.holdings.push(structuredClone(DEFAULT_GOLD_HOLDING));
          } else {
            existingGold.group = 'gold';
            existingGold.coin = 'GOLD';
            existingGold.unit = '돈';
            existingGold.symbol = 'KRX_GOLD_DON';
            existingGold.closePrice = 588600;
            existingGold.badgeText = existingGold.badgeText || '금';
            existingGold.badgeClass = 'badge-gold';
            if (!Number.isFinite(existingGold.goldPremiumPct)) existingGold.goldPremiumPct = 0;
          }
          state.goldMigrated = true;
          state.tossSync20261213 = true;
          saveState();
        } else if (!state.goldMigrated) {
          if (!state.holdings.some((h) => h.group === 'gold' || h.id === 'gold_24k')) {
            state.holdings.push(structuredClone(DEFAULT_GOLD_HOLDING));
          }
          state.goldMigrated = true;
          saveState();
        }
        if (!state.tossSync20261217) {
          const updates = {
            bito: { shares: 152, avgPrice: 14.8636, costKrwOverride: 3181165 },
            bitx: { shares: 267, avgPrice: 7.0115, costKrwOverride: 2486994 },
            bitu: { shares: 473, avgPrice: 6.7885, costKrwOverride: 4341605 },
            ethu: { shares: 347, avgPrice: 10.4051, costKrwOverride: 5115154 },
            solt: { shares: 203, avgPrice: 23.0359, costKrwOverride: 6629664 },
            soxl: { shares: 450, avgPrice: 33.3437, costKrwOverride: 19809033 },
          };
          for (const [id, patch] of Object.entries(updates)) {
            const target = state.holdings.find((h) => h.id === id || h.symbol === id.toUpperCase());
            if (target) {
              target.shares = patch.shares;
              target.avgPrice = patch.avgPrice;
              target.costKrwOverride = patch.costKrwOverride;
            }
          }
          state.tossSync20261217 = true;
          saveState();
        }
        if (!state.tossSync20261217pm) {
          const updates = {
            bitx: { shares: 287, avgPrice: 6.8393, costKrwOverride: 2609878 },
            ethu: { shares: 357, avgPrice: 10.2934, costKrwOverride: 5201974 },
            solt: { shares: 213, avgPrice: 22.5986, costKrwOverride: 6815326 },
          };
          for (const [id, patch] of Object.entries(updates)) {
            const target = state.holdings.find((h) => h.id === id || h.symbol === id.toUpperCase());
            if (target) {
              target.shares = patch.shares;
              target.avgPrice = patch.avgPrice;
              target.costKrwOverride = patch.costKrwOverride;
            }
          }
          state.tossSync20261217pm = true;
          saveState();
        }
        if (!state.tossSync20261220) {
          const updates = {
            soxl: { shares: 440, avgPrice: 33.3437, costKrwOverride: 19368833 },
            koru: { shares: 24, avgPrice: 4.7500, costKrwOverride: 153170 },
            ram: { shares: 10, avgPrice: 3.3000, costKrwOverride: 44339 },
          };
          for (const [id, patch] of Object.entries(updates)) {
            const target = state.holdings.find((h) => h.id === id || h.symbol === id.toUpperCase());
            if (target) {
              target.shares = patch.shares;
              target.avgPrice = patch.avgPrice;
              target.costKrwOverride = patch.costKrwOverride;
            }
          }
          state.tossSync20261220 = true;
          saveState();
        }
        if (!state.tossSync20261225) {
          state.cash = { ...DEFAULT_CASH };
          state.tossSync20261225 = true;
          saveState();
        }
      } else {
        state.holdings = structuredClone(DEFAULT_HOLDINGS);
        state.goldMigrated = true;
        state.tossSync20261213 = true;
        state.tossSync20261217 = true;
        state.tossSync20261217pm = true;
        state.tossSync20261220 = true;
        state.tossSync20261225 = true;
      }
    } catch {
      state.holdings = structuredClone(DEFAULT_HOLDINGS);
      state.goldMigrated = true;
      state.tossSync20261213 = true;
      state.tossSync20261217 = true;
      state.tossSync20261217pm = true;
      state.tossSync20261220 = true;
      state.tossSync20261225 = true;
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        holdings: state.holdings,
        cash: state.cash,
        currency: state.currency,
        displayMode: state.displayMode,
        benchmarkMode: state.benchmarkMode,
        regime: state.regime,
        theme: state.theme,
        fxRate: state.fxRate,
        fxManual: state.fxManual,
        lastQuotesSyncedAt: state.lastQuotesSyncedAt,
        quotesUsCloseMs: state.quotesUsCloseMs,
        quotesKrxGoldCloseMs: state.quotesKrxGoldCloseMs,
        goldMigrated: state.goldMigrated,
        tossSync20261213: state.tossSync20261213,
        tossSync20261217: state.tossSync20261217,
        tossSync20261217pm: state.tossSync20261217pm,
        tossSync20261220: state.tossSync20261220,
        tossSync20261225: state.tossSync20261225,
      }));
    } catch {
      // Ignore storage quota errors
    }
  }

  // ---------- Formatting Helpers ----------
  function fmtKrw(val, signed = false) {
    if (!Number.isFinite(val)) return '--';
    const rounded = Math.round(val);
    const absStr = Math.abs(rounded).toLocaleString('ko-KR');
    if (signed) {
      if (rounded > 0) return `+${absStr}원`;
      if (rounded < 0) return `-${absStr}원`;
      return `0원`;
    }
    return `${rounded < 0 ? '-' : ''}${absStr}원`;
  }

  function fmtUsd(val, signed = false, decimals = 2) {
    if (!Number.isFinite(val)) return '--';
    const absStr = Math.abs(val).toLocaleString('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
    if (signed) {
      if (val > 0.00001) return `+$${absStr}`;
      if (val < -0.00001) return `-$${absStr}`;
      return `$0.00`;
    }
    return `${val < 0 ? '-' : ''}$${absStr}`;
  }

  function fmtDisplayMoney(usdVal, krwVal, signed = false) {
    if (state.currency === 'KRW') return fmtKrw(krwVal, signed);
    return fmtUsd(usdVal, signed, 2);
  }

  function fmtNativePrice(price, currency) {
    if (!Number.isFinite(price)) return '--';
    if (currency === 'KRW') return fmtKrw(price, false);
    const dec = price >= 100 ? 2 : price >= 1 ? 2 : 4;
    return fmtUsd(price, false, dec);
  }

  function fmtCoinPrice(coin, price) {
    if (!price || !Number.isFinite(price)) return '--';
    const dec = coin === 'BTC' || coin === 'GOLD' ? 0 : 2;
    return '$' + price.toLocaleString('en-US', {
      minimumFractionDigits: dec,
      maximumFractionDigits: dec,
    });
  }

  function fmtPct(pct, signed = true) {
    if (!Number.isFinite(pct) || Math.abs(pct) < 0.005) return '0.00%';
    const sign = signed && pct > 0 ? '+' : '';
    return `${sign}${pct.toFixed(2)}%`;
  }

  function fmtShares(n, unit = '주') {
    if (unit === '돈') {
      const donStr = Math.abs(n - Math.round(n)) < 1e-6
        ? Math.round(n).toLocaleString('ko-KR')
        : Number(n.toFixed(3)).toLocaleString('ko-KR');
      const g = Number((n * GRAMS_PER_DON).toFixed(2));
      return `${donStr}돈 (${g.toLocaleString('ko-KR')}g)`;
    }
    if (Math.abs(n - Math.round(n)) < 1e-6) return `${Math.round(n).toLocaleString('ko-KR')}주`;
    return `${Number(n.toFixed(5))}주`;
  }

  function dirClass(val) {
    if (val > 0.0001) return 'txt-up';
    if (val < -0.0001) return 'txt-down';
    return 'txt-flat';
  }

  function chgPillClass(val) {
    if (val > 0.005) return 'up';
    if (val < -0.005) return 'down';
    return 'flat';
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }

  // ---------- Timezone Market Close Resolver (EST/EDT & KST Safe) ----------
  function getZonedParts(date, timeZone) {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).formatToParts(date);
    const map = {};
    for (const p of parts) map[p.type] = p.value;
    const wkMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    return {
      year: Number(map.year),
      month: Number(map.month),
      day: Number(map.day),
      weekday: wkMap[map.weekday],
      hour: Number(map.hour) === 24 ? 0 : Number(map.hour),
      minute: Number(map.minute),
    };
  }

  function zonedLocalToUtcMs(year, month, day, hour, minute, timeZone) {
    // Iterative 2-pass exact UTC resolution across DST transitions
    let guess = Date.UTC(year, month - 1, day, hour, minute, 0);
    for (let i = 0; i < 3; i++) {
      const p = getZonedParts(new Date(guess), timeZone);
      const asUtc = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, 0);
      const targetAsUtc = Date.UTC(year, month - 1, day, hour, minute, 0);
      const diff = targetAsUtc - asUtc;
      if (diff === 0) break;
      guess += diff;
    }
    return guess;
  }

  function getLastMarketCloseUtcMs(timeZone, closeHour, closeMinute) {
    const now = new Date();
    const z = getZonedParts(now, timeZone);
    const curMinutes = z.hour * 60 + z.minute;
    const closeMinutes = closeHour * 60 + closeMinute;

    let backDays = 0;
    if (z.weekday === 6) {
      backDays = 1; // Sat -> Fri
    } else if (z.weekday === 0) {
      backDays = 2; // Sun -> Fri
    } else if (z.weekday === 1 && curMinutes < closeMinutes) {
      backDays = 3; // Mon before close -> Fri
    } else if (curMinutes < closeMinutes) {
      backDays = 1; // Tue-Fri before close -> prev day
    }

    const baseDate = new Date(Date.UTC(z.year, z.month - 1, z.day));
    baseDate.setUTCDate(baseDate.getUTCDate() - backDays);
    return zonedLocalToUtcMs(
      baseDate.getUTCFullYear(),
      baseDate.getUTCMonth() + 1,
      baseDate.getUTCDate(),
      closeHour,
      closeMinute,
      timeZone
    );
  }

  function formatKstShort(utcMs) {
    if (!utcMs) return '';
    const d = new Date(utcMs);
    const parts = new Intl.DateTimeFormat('ko-KR', {
      timeZone: 'Asia/Seoul',
      month: 'numeric',
      day: 'numeric',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).formatToParts(d);
    const m = {};
    for (const p of parts) m[p.type] = p.value;
    return `${m.month}/${m.day}(${m.weekday}) ${m.hour}:${m.minute}`;
  }

  function getMarketPhaseLabel() {
    const now = new Date();
    const ny = getZonedParts(now, 'America/New_York');
    const kst = getZonedParts(now, 'Asia/Seoul');
    const nyMin = ny.hour * 60 + ny.minute;
    const kstMin = kst.hour * 60 + kst.minute;

    const isFixedHoliday = (z) => (z.month === 12 && z.day === 25) || (z.month === 1 && z.day === 1);
    if (
      ny.weekday === 6 ||
      ny.weekday === 0 ||
      (ny.weekday === 5 && nyMin >= 20 * 60) ||
      (ny.weekday === 1 && nyMin < 4 * 60)
    ) {
      return '주말 코인 추정';
    }
    if (isFixedHoliday(ny) && isFixedHoliday(kst)) {
      return '휴장일 · 코인 추정';
    }
    if (!isFixedHoliday(ny) && ny.weekday >= 1 && ny.weekday <= 5 && nyMin >= 9 * 60 + 30 && nyMin < 16 * 60) {
      return '미장 정규장 개장 중';
    }
    if (
      !isFixedHoliday(ny) &&
      ny.weekday >= 1 &&
      ny.weekday <= 5 &&
      ((nyMin >= 4 * 60 && nyMin < 9 * 60 + 30) || (nyMin >= 16 * 60 && nyMin < 20 * 60))
    ) {
      return '미장 장외거래 중';
    }
    if (!isFixedHoliday(kst) && kst.weekday >= 1 && kst.weekday <= 5 && kstMin >= 9 * 60 && kstMin < 15 * 60 + 30) {
      return '국장 개장 중';
    }
    if (isFixedHoliday(ny) || isFixedHoliday(kst)) {
      return '휴장일 · 코인 추정';
    }
    return '장 마감 · 코인 추정';
  }

  function updateMarketStatusText() {
    const sub = document.getElementById('marketStatusText');
    if (!sub) return;
    const phase = getMarketPhaseLabel();
    sub.textContent = state.lastQuotesLabel
      ? `${phase} · 시세 기준 ${state.lastQuotesLabel}`
      : `${phase} · 24시간 코인 시세로 예상가 추적 중`;
  }

  function recomputeBenchmarksFromKlines() {
    const nowMs = Date.now();
    const useSyncedUsClose =
      state.quotesUsCloseMs > 0 &&
      state.quotesUsCloseMs <= nowMs &&
      (nowMs - state.quotesUsCloseMs) < 160 * 3600 * 1000;
    const useSyncedKrxGold =
      state.quotesKrxGoldCloseMs > 0 &&
      state.quotesKrxGoldCloseMs <= nowMs &&
      (nowMs - state.quotesKrxGoldCloseMs) < 160 * 3600 * 1000;

    const usRegMs = useSyncedUsClose
      ? state.quotesUsCloseMs
      : getLastMarketCloseUtcMs('America/New_York', 16, 0);
    const usAfterMs = useSyncedUsClose
      ? Math.min(nowMs, usRegMs + 4 * 3600 * 1000)
      : getLastMarketCloseUtcMs('America/New_York', 20, 0);
    const krNxtMs = getLastMarketCloseUtcMs('Asia/Seoul', 20, 0);
    const krCloseMs = useSyncedKrxGold
      ? state.quotesKrxGoldCloseMs
      : getLastMarketCloseUtcMs('Asia/Seoul', 15, 30);

    state.benchTimestamps = { usRegular: usRegMs, usAfter: usAfterMs, krNxt: krNxtMs, krClose: krCloseMs };

    for (const coin of BENCH_COINS) {
      const cObj = state.coins[coin];
      const parsed = cObj.klines;
      if (!parsed || parsed.length === 0) continue;
      const fallback = cObj.live || parsed[parsed.length - 1].close;

      const findCloseAt = (targetMs) => {
        if (targetMs > nowMs) return fallback;
        let best = parsed[0];
        let bestDiff = Infinity;
        for (const c of parsed) {
          const diff = Math.abs((c.closeTime + 1) - targetMs);
          if (diff < bestDiff) {
            bestDiff = diff;
            best = c;
          }
        }
        return best ? best.close : fallback;
      };

      cObj.usRegular = findCloseAt(usRegMs);
      cObj.usAfter = findCloseAt(usAfterMs);
      cObj.krNxt = findCloseAt(krNxtMs);
      cObj.krClose = findCloseAt(krCloseMs);
    }

    for (const c of BENCH_COINS) {
      if (!state.simPrices[c]) state.simPrices[c] = state.coins[c].live || state.coins[c].usRegular;
    }

    syncSimControlsFromState();
    updateBenchmarkHint();
    renderAll();
  }

  // ---------- Binance API + WebSocket + FX + Optional Local Proxy ----------
  async function fetchCryptoBenchmarksAndHistory() {
    // Fetch 168h (7 days) of 1h candles so coin benchmark always aligns even across 3-day weekends
    await Promise.all(BENCH_COINS.map(async (coin) => {
      const symbol = BINANCE_SYMBOLS[coin];
      try {
        const [k1hRes, tickerRes] = await Promise.all([
          fetch(`https://api.binance.com/api/v3/klines?symbol=${symbol}&interval=1h&limit=168`),
          fetch(`https://api.binance.com/api/v3/ticker/price?symbol=${symbol}`),
        ]);
        const k1h = await k1hRes.json();
        const ticker = await tickerRes.json();

        const livePrice = parseFloat(ticker.price);
        if (Number.isFinite(livePrice) && livePrice > 0) {
          state.coins[coin].live = livePrice;
          state.coins[coin].prevLive = livePrice;
        }

        if (Array.isArray(k1h) && k1h.length > 0) {
          state.coins[coin].klines = k1h.map((row) => ({
            openTime: Number(row[0]),
            closeTime: Number(row[6]),
            open: parseFloat(row[1]),
            high: parseFloat(row[2]),
            low: parseFloat(row[3]),
            close: parseFloat(row[4]),
          }));
        }
      } catch (err) {
        console.warn(`Binance fetch failed for ${coin}:`, err);
      }
    }));

    recomputeBenchmarksFromKlines();
  }

  async function fetchAutoQuotes(force = false) {
    if (location.protocol === 'file:') return;
    try {
      const res = await fetch(`./quotes.json?t=${Date.now()}`, { cache: 'no-store' });
      if (!res.ok) return;
      const data = await res.json();
      if (!data || !data.quotes) return;

      if (typeof data.usCloseTimeSec === 'number' && data.usCloseTimeSec > 0) {
        state.quotesUsCloseMs = data.usCloseTimeSec * 1000;
      }
      if (typeof data.krxGoldTimeSec === 'number' && data.krxGoldTimeSec > 0) {
        state.quotesKrxGoldCloseMs = data.krxGoldTimeSec * 1000;
      }

      const remoteTs = data.updatedAt || '';
      const remoteMs = remoteTs ? Date.parse(remoteTs) : 0;
      if (Number.isFinite(remoteMs) && remoteMs > 0) {
        state.quotesUpdatedMs = remoteMs;
      }
      if (typeof data.fxRate === 'number' && data.fxRate > 500) {
        state.quotesFxRate = data.fxRate;
        if (!state.fxManual) {
          state.fxRate = data.fxRate;
        }
      }
      if (data.updatedKst) {
        state.lastQuotesLabel = data.updatedKst;
        updateMarketStatusText();
      }

      // Only overwrite closePrice when quotes.json is newer than last sync (or user forced reload).
      // User's custom shares, avgPrice, and added/deleted stocks are NEVER touched.
      let changed = false;
      if (force || (remoteTs && remoteTs !== state.lastQuotesSyncedAt)) {
        let updatedCount = 0;
        for (const h of state.holdings) {
          const q = data.quotes[h.symbol];
          if (q && typeof q.price === 'number' && Number.isFinite(q.price) && q.price > 0) {
            h.closePrice = q.price;
            updatedCount++;
          }
        }
        state.lastQuotesSyncedAt = remoteTs;
        saveState();
        changed = true;
        if (force) {
          showToast(`최신 직전 종가 ${updatedCount}종목을 반영했습니다.`);
        }
      }
      recomputeBenchmarksFromKlines();
      if (changed) renderHoldingsList();
      updateLiveNumbers();
    } catch {
      // quotes.json optional
    }
  }

  async function fetchFxRate() {
    if (state.fxManual) return;
    try {
      const res = await fetch('https://open.er-api.com/v6/latest/USD');
      const data = await res.json();
      if (data && data.rates && data.rates.KRW) {
        const erMs = data.time_last_update_unix ? data.time_last_update_unix * 1000 : 0;
        const erIsNewer =
          !state.quotesFxRate ||
          (erMs > 0 && state.quotesUpdatedMs > 0 && erMs > state.quotesUpdatedMs + 12 * 3600 * 1000);
        if (erIsNewer) {
          state.fxRate = Number(data.rates.KRW);
          updateLiveNumbers();
        }
      }
    } catch {
      // Keep market FX rate from quotes.json
    }
  }

  async function probeLocalProxy() {
    if (location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') return;
    try {
      const res = await fetch('/api/health');
      if (res.ok) {
        state.hasLocalProxy = true;
        document.getElementById('syncQuotesBtn').hidden = false;
        fetchUpbitKimp();
        setInterval(fetchUpbitKimp, 15000);
      }
    } catch {
      state.hasLocalProxy = false;
    }
  }

  async function fetchUpbitKimp() {
    if (!state.hasLocalProxy) return;
    try {
      const res = await fetch('/api/upbit');
      if (!res.ok) return;
      const arr = await res.json();
      if (!Array.isArray(arr)) return;
      for (const item of arr) {
        if (item.market === 'KRW-BTC') state.coins.BTC.upbitKrw = item.trade_price;
        if (item.market === 'KRW-ETH') state.coins.ETH.upbitKrw = item.trade_price;
        if (item.market === 'KRW-SOL') state.coins.SOL.upbitKrw = item.trade_price;
      }
      updateCryptoStrip();
    } catch {
      // Optional
    }
  }

  async function syncFridayQuotesFromProxy() {
    if (!state.hasLocalProxy) return;
    const btn = document.getElementById('syncQuotesBtn');
    btn.classList.add('spinning');
    try {
      const symbols = [...new Set(state.holdings.map((h) => h.symbol))].join(',');
      const res = await fetch(`/api/quotes?symbols=${encodeURIComponent(symbols)}`);
      if (!res.ok) throw new Error('proxy error');
      const data = await res.json();
      let updated = 0;
      for (const h of state.holdings) {
        const q = data.quotes && data.quotes[h.symbol];
        if (q && Number.isFinite(q.price) && q.price > 0) {
          h.closePrice = q.price;
          updated++;
        }
      }
      if (data.fxRate && Number.isFinite(data.fxRate) && !state.fxManual) {
        state.fxRate = data.fxRate;
      }
      saveState();
      renderAll();
      showToast(`종목 ${updated}개의 최신 종가를 동기화했습니다.`);
    } catch {
      showToast('종가 동기화에 실패했습니다. 네트워크를 확인해주세요.');
    } finally {
      btn.classList.remove('spinning');
    }
  }

  function connectBinanceWebSocket() {
    if (ws) {
      try { ws.close(); } catch {}
    }
    const badge = document.getElementById('liveBadge');
    const badgeText = document.getElementById('liveBadgeText');

    try {
      ws = new WebSocket(
        'wss://stream.binance.com:9443/stream?streams=btcusdt@miniTicker/ethusdt@miniTicker/solusdt@miniTicker/paxgusdt@miniTicker'
      );

      ws.onopen = () => {
        state.wsConnected = true;
        if (state.appMode === 'live') {
          badge.className = 'live-pill connected';
          badgeText.textContent = 'LIVE 실시간';
        }
      };

      ws.onmessage = (evt) => {
        try {
          const msg = JSON.parse(evt.data);
          const d = msg.data;
          if (!d || !d.s || !d.c) return;
          const coin = SYMBOL_TO_COIN[d.s];
          if (!coin || !state.coins[coin]) return;
          const nextPrice = parseFloat(d.c);
          if (!Number.isFinite(nextPrice)) return;

          const prev = state.coins[coin].live;
          state.coins[coin].prevLive = prev;
          state.coins[coin].live = nextPrice;

          // Update latest candle close for smooth chart tail
          const kl = state.coins[coin].klines;
          if (kl && kl.length > 0) {
            kl[kl.length - 1].close = nextPrice;
            if (nextPrice > kl[kl.length - 1].high) kl[kl.length - 1].high = nextPrice;
            if (nextPrice < kl[kl.length - 1].low) kl[kl.length - 1].low = nextPrice;
          }

          if (state.appMode === 'live') {
            flashCoinCard(coin, nextPrice - prev);
            updateLiveNumbers();
            if (coin === state.chartCoin) renderChart();
          } else {
            updateCryptoStrip();
          }
        } catch {
          // Ignore malformed WS frame
        }
      };

      ws.onclose = () => {
        state.wsConnected = false;
        if (state.appMode === 'live') {
          badge.className = 'live-pill';
          badgeText.textContent = '재연결 중...';
        }
        clearTimeout(wsReconnectTimer);
        wsReconnectTimer = setTimeout(connectBinanceWebSocket, 3500);
      };

      ws.onerror = () => {
        try { ws.close(); } catch {}
      };
    } catch {
      // Fallback polling handles updates even if WS fails
    }
  }

  function flashCoinCard(coin, diff) {
    if (Math.abs(diff) < 1e-8) return;
    const card = document.getElementById(`coinCard${coin}`);
    if (!card) return;
    card.classList.remove('flash-up', 'flash-down');
    void card.offsetWidth;
    card.classList.add(diff > 0 ? 'flash-up' : 'flash-down');
  }

  // Fallback REST refresh every 12s if WebSocket is blocked
  setInterval(async () => {
    if (state.wsConnected) return;
    try {
      const res = await fetch('https://api.binance.com/api/v3/ticker/price?symbols=["BTCUSDT","ETHUSDT","SOLUSDT","PAXGUSDT"]');
      const arr = await res.json();
      if (!Array.isArray(arr)) return;
      for (const item of arr) {
        const coin = SYMBOL_TO_COIN[item.symbol];
        if (coin && state.coins[coin]) {
          state.coins[coin].prevLive = state.coins[coin].live;
          state.coins[coin].live = parseFloat(item.price);
        }
      }
      const badge = document.getElementById('liveBadge');
      const badgeText = document.getElementById('liveBadgeText');
      if (state.appMode === 'live') {
        badge.className = 'live-pill connected';
        badgeText.textContent = 'REST 실시간';
        updateLiveNumbers();
        renderChart();
      }
    } catch {}
  }, 12000);

  // ---------- Estimation Model ----------
  function getEffectiveBeta(h) {
    if (h.group === 'gold') return 1.0;
    if (h.customBeta !== null && h.customBeta !== undefined && Number.isFinite(h.customBeta)) {
      return h.customBeta;
    }
    if (h.group === 'crypto') {
      return state.regime === 'empirical' ? h.empiricalBeta : h.conservativeBeta;
    }
    if (state.regime === 'crypto_only') return 0;
    if (state.regime === 'empirical') return h.empiricalBeta;
    return h.conservativeBeta;
  }

  function getBenchmarkCoinPrice(coin, holdingGroup = 'us_equity') {
    const c = state.coins[coin];
    if (!c) return 0;
    if (coin === 'GOLD') return c.krClose || c.usRegular || c.live;
    if (state.benchmarkMode === 'us_after') return c.usAfter || c.usRegular || c.live;
    if (state.benchmarkMode === 'split_market' && holdingGroup === 'kr_equity') {
      return c.krNxt || c.usRegular || c.live;
    }
    return c.usRegular || c.live;
  }

  function getActiveCoinPrice(coin) {
    const c = state.coins[coin];
    if (!c) return 0;
    if (state.appMode === 'sim') {
      return state.simPrices[coin] || c.live || c.usRegular;
    }
    return c.live || c.usRegular;
  }

  function calcGoldEstDonKrw(holding, activeOz, baseOz) {
    const premPct = holding && Number.isFinite(holding.goldPremiumPct) ? holding.goldPremiumPct : 0;
    const premFactor = 1 + premPct / 100;
    const closeDon = holding && Number.isFinite(holding.closePrice) && holding.closePrice > 0 ? holding.closePrice : 0;
    if (closeDon > 0 && baseOz > 0 && activeOz > 0) {
      return Math.max(1, closeDon * (activeOz / baseOz) * premFactor);
    }
    if (closeDon > 0) return closeDon * premFactor;
    if (activeOz > 0) return activeOz * state.fxRate * DON_IN_TROY_OZ * premFactor;
    return 0;
  }

  function calcHolding(h) {
    if (h.group === 'gold') {
      const curGoldOz = getActiveCoinPrice('GOLD');
      const baseGoldOz = getBenchmarkCoinPrice('GOLD', 'gold');
      const premPct = Number.isFinite(h.goldPremiumPct) ? h.goldPremiumPct : 0;
      const premFactor = 1 + premPct / 100;
      const estPrice = calcGoldEstDonKrw(h, curGoldOz, baseGoldOz);
      const rawSpotDonKrw = curGoldOz > 0 ? curGoldOz * state.fxRate * DON_IN_TROY_OZ : 0;
      const goldKimpPct = rawSpotDonKrw > 0 ? ((estPrice - rawSpotDonKrw) / rawSpotDonKrw) * 100 : null;
      const estRet = h.closePrice > 0 ? (estPrice - h.closePrice) / h.closePrice : 0;
      const coinRet = baseGoldOz > 0 ? (curGoldOz - baseGoldOz) / baseGoldOz : 0;

      const closeValNative = h.closePrice * h.shares;
      const estValNative = estPrice * h.shares;
      const hasCost = Number.isFinite(h.avgPrice) && h.avgPrice > 0;
      const costNative = hasCost ? h.avgPrice * h.shares : 0;

      const wkDiffNative = estValNative - closeValNative;
      const totalPnlNative = hasCost ? estValNative - costNative : 0;
      const totalPnlPct = hasCost && costNative > 0 ? (totalPnlNative / costNative) * 100 : null;
      const closePnlNative = hasCost ? closeValNative - costNative : 0;
      const closePnlPct = hasCost && costNative > 0 ? (closePnlNative / costNative) * 100 : 0;

      const toKrw = (v) => (h.currency === 'KRW' ? v : v * state.fxRate);
      const toUsd = (v) => (h.currency === 'USD' ? v : v / state.fxRate);

      const estValKrw = toKrw(estValNative);
      const estValUsd = toUsd(estValNative);
      const closeValKrw = toKrw(closeValNative);
      const closeValUsd = toUsd(closeValNative);
      const costKrw = hasCost ? toKrw(costNative) : 0;
      const costUsd = hasCost ? toUsd(costNative) : 0;
      const totalPnlKrw = hasCost ? estValKrw - costKrw : 0;
      const totalPnlUsd = hasCost ? estValUsd - costUsd : 0;
      const totalPnlPctKrw = hasCost && costKrw > 0 ? (totalPnlKrw / costKrw) * 100 : null;
      const totalPnlPctUsd = hasCost && costUsd > 0 ? (totalPnlUsd / costUsd) * 100 : null;

      let breakevenCoin = null;
      let breakevenNeededCoinPct = null;
      if (hasCost && h.closePrice > 0 && baseGoldOz > 0 && premFactor > 0) {
        breakevenCoin = baseGoldOz * (h.avgPrice / (h.closePrice * premFactor));
        if (breakevenCoin > 0 && curGoldOz > 0) {
          breakevenNeededCoinPct = ((breakevenCoin - curGoldOz) / curGoldOz) * 100;
        }
      }

      return {
        holding: h,
        beta: 1.0,
        baseCoin: baseGoldOz,
        curCoin: curGoldOz,
        coinRetPct: coinRet * 100,
        estRetPct: estRet * 100,
        estPrice,
        rawSpotDonKrw,
        goldKimpPct,
        closeValNative,
        estValNative,
        costNative,
        wkDiffNative,
        totalPnlNative,
        totalPnlPct,
        totalPnlPctKrw,
        totalPnlPctUsd,
        closePnlPct,
        estValKrw,
        estValUsd,
        closeValKrw,
        closeValUsd,
        costKrw,
        costUsd,
        closePnlKrw: toKrw(closePnlNative),
        closePnlUsd: toUsd(closePnlNative),
        wkDiffKrw: toKrw(wkDiffNative),
        wkDiffUsd: toUsd(wkDiffNative),
        totalPnlKrw,
        totalPnlUsd,
        breakevenCoin,
        breakevenNeededCoinPct,
        hasCostBasis: hasCost,
        goldPricePerGramKrw: estPrice / GRAMS_PER_DON,
      };
    }

    const beta = getEffectiveBeta(h);
    const baseCoin = getBenchmarkCoinPrice(h.coin, h.group);
    const curCoin = getActiveCoinPrice(h.coin);
    const coinRet = baseCoin > 0 ? (curCoin - baseCoin) / baseCoin : 0;

    // Estimated weekend return for the stock/ETF (floor at -95% so leveraged ETF never goes negative)
    const estRet = Math.max(-0.95, coinRet * beta);
    const estPrice = Math.max(h.currency === 'KRW' ? 1 : 0.01, h.closePrice * (1 + estRet));

    const closeValNative = h.closePrice * h.shares;
    const estValNative = estPrice * h.shares;
    const costNative = h.avgPrice * h.shares;

    const wkDiffNative = estValNative - closeValNative;
    const totalPnlNative = estValNative - costNative;
    const totalPnlPct = costNative > 0 ? (totalPnlNative / costNative) * 100 : 0;
    const closePnlPct = costNative > 0 ? ((closeValNative - costNative) / costNative) * 100 : 0;

    const toKrw = (v) => (h.currency === 'KRW' ? v : v * state.fxRate);
    const toUsd = (v) => (h.currency === 'USD' ? v : v / state.fxRate);

    const estValKrw = toKrw(estValNative);
    const estValUsd = toUsd(estValNative);
    const closeValKrw = toKrw(closeValNative);
    const closeValUsd = toUsd(closeValNative);
    const costKrw =
      typeof h.costKrwOverride === 'number' && h.costKrwOverride > 0
        ? h.costKrwOverride
        : toKrw(costNative);
    const costUsd = toUsd(costNative);
    const totalPnlKrw = estValKrw - costKrw;
    const totalPnlUsd = estValUsd - costUsd;
    const totalPnlPctKrw = costKrw > 0 ? (totalPnlKrw / costKrw) * 100 : 0;
    const totalPnlPctUsd = costUsd > 0 ? (totalPnlUsd / costUsd) * 100 : 0;

    // Break-even coin price calculation
    let breakevenCoin = null;
    let breakevenNeededCoinPct = null;
    if (beta > 0.01 && baseCoin > 0 && h.closePrice > 0) {
      const reqStockRetFromClose = (h.avgPrice - h.closePrice) / h.closePrice;
      const reqCoinRetFromClose = reqStockRetFromClose / beta;
      breakevenCoin = baseCoin * (1 + reqCoinRetFromClose);
      if (breakevenCoin > 0 && curCoin > 0) {
        breakevenNeededCoinPct = ((breakevenCoin - curCoin) / curCoin) * 100;
      }
    }

    return {
      holding: h,
      beta,
      baseCoin,
      curCoin,
      coinRetPct: coinRet * 100,
      estRetPct: estRet * 100,
      estPrice,
      closeValNative,
      estValNative,
      costNative,
      wkDiffNative,
      totalPnlNative,
      totalPnlPct,
      totalPnlPctKrw,
      totalPnlPctUsd,
      closePnlPct,
      estValKrw,
      estValUsd,
      closeValKrw,
      closeValUsd,
      costKrw,
      costUsd,
      closePnlKrw: closeValKrw - costKrw,
      closePnlUsd: closeValUsd - costUsd,
      wkDiffKrw: toKrw(wkDiffNative),
      wkDiffUsd: toUsd(wkDiffNative),
      totalPnlKrw,
      totalPnlUsd,
      breakevenCoin,
      breakevenNeededCoinPct,
      hasCostBasis: true,
    };
  }

  function calcPortfolio() {
    const items = state.holdings.map(calcHolding);
    const sum = (arr, key) => arr.reduce((acc, x) => acc + x[key], 0);

    const cryptoItems = items.filter((x) => x.holding.group === 'crypto');
    const equityItems = items.filter((x) => x.holding.group === 'us_equity' || x.holding.group === 'kr_equity');
    const goldItems = items.filter((x) => x.holding.group === 'gold');
    const costItems = items.filter((x) => x.hasCostBasis);

    const totalEstKrw = sum(items, 'estValKrw');
    const totalEstUsd = sum(items, 'estValUsd');
    const totalCloseKrw = sum(items, 'closeValKrw');
    const totalCloseUsd = sum(items, 'closeValUsd');

    const totalCostKrw = sum(costItems, 'costKrw');
    const totalCostUsd = sum(costItems, 'costUsd');
    const totalPnlKrw = sum(costItems, 'totalPnlKrw');
    const totalPnlUsd = sum(costItems, 'totalPnlUsd');
    const closePnlKrw = sum(costItems, 'closePnlKrw');
    const closePnlUsd = sum(costItems, 'closePnlUsd');

    const wkDiffKrw = totalEstKrw - totalCloseKrw;
    const wkDiffUsd = totalEstUsd - totalCloseUsd;
    const wkDiffPct = totalCloseKrw > 0 ? (wkDiffKrw / totalCloseKrw) * 100 : 0;

    const totalPnlPctKrw = totalCostKrw > 0 ? (totalPnlKrw / totalCostKrw) * 100 : 0;
    const totalPnlPctUsd = totalCostUsd > 0 ? (totalPnlUsd / totalCostUsd) * 100 : 0;
    const totalPnlPct = state.currency === 'KRW' ? totalPnlPctKrw : totalPnlPctUsd;

    const closePnlPct =
      state.currency === 'KRW'
        ? (totalCostKrw > 0 ? (closePnlKrw / totalCostKrw) * 100 : 0)
        : (totalCostUsd > 0 ? (closePnlUsd / totalCostUsd) * 100 : 0);

    const cryptoEstKrw = sum(cryptoItems, 'estValKrw');
    const cryptoEstUsd = sum(cryptoItems, 'estValUsd');
    const cryptoWkKrw = sum(cryptoItems, 'wkDiffKrw');
    const cryptoWkUsd = sum(cryptoItems, 'wkDiffUsd');
    const cryptoCloseKrw = sum(cryptoItems, 'closeValKrw');
    const cryptoWkPct = cryptoCloseKrw > 0 ? (cryptoWkKrw / cryptoCloseKrw) * 100 : 0;

    const equityEstKrw = sum(equityItems, 'estValKrw');
    const equityEstUsd = sum(equityItems, 'estValUsd');
    const equityWkKrw = sum(equityItems, 'wkDiffKrw');
    const equityWkUsd = sum(equityItems, 'wkDiffUsd');
    const equityCloseKrw = sum(equityItems, 'closeValKrw');
    const equityWkPct = equityCloseKrw > 0 ? (equityWkKrw / equityCloseKrw) * 100 : 0;

    const goldEstKrw = sum(goldItems, 'estValKrw');
    const goldEstUsd = sum(goldItems, 'estValUsd');
    const goldWkKrw = sum(goldItems, 'wkDiffKrw');
    const goldWkUsd = sum(goldItems, 'wkDiffUsd');
    const goldCloseKrw = sum(goldItems, 'closeValKrw');
    const goldWkPct = goldCloseKrw > 0 ? (goldWkKrw / goldCloseKrw) * 100 : 0;
    const goldTotalDon = goldItems.reduce((acc, x) => acc + x.holding.shares, 0);

    const cashKrwTotal = state.cash.krw + state.cash.usd * state.fxRate;
    const cashUsdTotal = state.cash.usd + state.cash.krw / state.fxRate;

    return {
      items,
      cryptoItems,
      equityItems,
      goldItems,
      hasUnpricedCost: items.some((x) => !x.hasCostBasis),
      totalEstKrw,
      totalEstUsd,
      totalCloseKrw,
      totalCloseUsd,
      closePnlKrw,
      closePnlUsd,
      closePnlPct,
      wkDiffKrw,
      wkDiffUsd,
      wkDiffPct,
      totalPnlKrw,
      totalPnlUsd,
      totalPnlPct,
      cryptoEstKrw,
      cryptoEstUsd,
      cryptoWkKrw,
      cryptoWkUsd,
      cryptoWkPct,
      equityEstKrw,
      equityEstUsd,
      equityWkKrw,
      equityWkUsd,
      equityWkPct,
      goldEstKrw,
      goldEstUsd,
      goldWkKrw,
      goldWkUsd,
      goldWkPct,
      goldTotalDon,
      grandTotalKrw: totalEstKrw + cashKrwTotal,
      grandTotalUsd: totalEstUsd + cashUsdTotal,
    };
  }

  // ---------- UI Rendering ----------
  function updateCryptoStrip() {
    for (const coin of ['BTC', 'ETH', 'SOL']) {
      const c = state.coins[coin];
      const active = getActiveCoinPrice(coin);
      const base = getBenchmarkCoinPrice(coin, 'us_equity');
      const pct = base > 0 ? ((active - base) / base) * 100 : 0;

      document.getElementById(`price${coin}`).textContent = fmtCoinPrice(coin, active);

      const chgEl = document.getElementById(`chg${coin}`);
      chgEl.textContent = fmtPct(pct, true);
      chgEl.className = `coin-chg ${chgPillClass(pct)}`;

      const baseLabel = document.getElementById(`baseLabel${coin}`);
      const modeName = state.benchmarkMode === 'us_after' ? '애프터' : '미장마감';
      baseLabel.textContent = `${modeName} ${fmtCoinPrice(coin, base)}`;

      const kimpEl = document.getElementById(`kimp${coin}`);
      if (c.upbitKrw > 0 && c.live > 0 && state.fxRate > 0) {
        const globalKrw = c.live * state.fxRate;
        const kimp = ((c.upbitKrw - globalKrw) / globalKrw) * 100;
        kimpEl.hidden = false;
        kimpEl.textContent = `김프 ${fmtPct(kimp, true)}`;
      } else {
        kimpEl.hidden = true;
      }
    }

    const goldCoinName = document.getElementById('coinNameGOLD');
    const goldPriceEl = document.getElementById('priceGOLD');
    const goldChgEl = document.getElementById('chgGOLD');
    const goldBaseEl = document.getElementById('baseLabelGOLD');
    const goldKimpEl = document.getElementById('kimpGOLD');
    if (goldPriceEl) {
      const activeOz = getActiveCoinPrice('GOLD');
      const baseOz = getBenchmarkCoinPrice('GOLD', 'gold');
      const primaryGold = state.holdings.find((h) => h.group === 'gold');
      const liveDonKrw = calcGoldEstDonKrw(primaryGold, activeOz, baseOz);

      if (state.currency === 'KRW') {
        if (goldCoinName) goldCoinName.textContent = '순금 1돈';
        goldPriceEl.textContent = liveDonKrw > 0 ? fmtKrw(liveDonKrw) : '--';
        const refClose = primaryGold && primaryGold.closePrice > 0 ? primaryGold.closePrice : 0;
        const pct = refClose > 0 && liveDonKrw > 0
          ? ((liveDonKrw - refClose) / refClose) * 100
          : (baseOz > 0 ? ((activeOz - baseOz) / baseOz) * 100 : 0);
        goldChgEl.textContent = fmtPct(pct, true);
        goldChgEl.className = `coin-chg ${chgPillClass(pct)}`;
        goldBaseEl.textContent = `국제 ${fmtCoinPrice('GOLD', activeOz)}/oz`;
        if (liveDonKrw > 0) {
          goldKimpEl.hidden = false;
          goldKimpEl.textContent = `1g ${fmtKrw(liveDonKrw / GRAMS_PER_DON)}`;
        } else {
          goldKimpEl.hidden = true;
        }
      } else {
        if (goldCoinName) goldCoinName.textContent = '국제 금 /oz';
        goldPriceEl.textContent = fmtCoinPrice('GOLD', activeOz);
        const pct = baseOz > 0 ? ((activeOz - baseOz) / baseOz) * 100 : 0;
        goldChgEl.textContent = fmtPct(pct, true);
        goldChgEl.className = `coin-chg ${chgPillClass(pct)}`;
        goldBaseEl.textContent = `KRX마감 ${fmtCoinPrice('GOLD', baseOz)}/oz`;
        if (activeOz > 0) {
          goldKimpEl.hidden = false;
          goldKimpEl.textContent = `1돈 ${fmtUsd(activeOz * DON_IN_TROY_OZ, false, 0)}`;
        } else {
          goldKimpEl.hidden = true;
        }
      }
    }
  }

  function updateHero(p) {
    const heroKicker = document.getElementById('heroKicker');
    if (heroKicker) {
      heroKicker.textContent = p.goldItems.length > 0 ? '내 투자 · 순금 주말 예상' : '내 투자 주말 예상';
    }
    const pnlLabel = document.getElementById('heroTotalPnlLabel');
    if (pnlLabel) {
      pnlLabel.textContent = p.hasUnpricedCost ? '평단 대비 손익 (매입가 입력 종목)' : '평단 대비 예상 총 손익';
    }

    document.getElementById('heroTotalValue').textContent = fmtDisplayMoney(p.totalEstUsd, p.totalEstKrw, false);
    const closeRefEl = document.getElementById('heroCloseRef');
    if (closeRefEl) {
      closeRefEl.textContent = `직전 종가 기준 ${fmtDisplayMoney(p.totalCloseUsd, p.totalCloseKrw, false)} (${fmtDisplayMoney(p.closePnlUsd, p.closePnlKrw, true)} · ${fmtPct(p.closePnlPct, true)})`;
    }
    document.getElementById('fxRateText').textContent = `₩${Math.round(state.fxRate).toLocaleString('ko-KR')}`;
    const fxDisplayEl = document.getElementById('fxDisplay');
    if (fxDisplayEl) {
      fxDisplayEl.title = `적용 환율 ₩${state.fxRate.toFixed(1)} (클릭해 토스 환율 등으로 직접 수정)`;
    }

    const wkEl = document.getElementById('heroWeekendDelta');
    wkEl.textContent = `${fmtDisplayMoney(p.wkDiffUsd, p.wkDiffKrw, true)} (${fmtPct(p.wkDiffPct, true)})`;
    wkEl.className = `pnl-value ${dirClass(p.wkDiffKrw)}`;

    const pnlEl = document.getElementById('heroTotalPnl');
    const pnlSignVal = state.currency === 'KRW' ? p.totalPnlKrw : p.totalPnlUsd;
    pnlEl.textContent = `${fmtDisplayMoney(p.totalPnlUsd, p.totalPnlKrw, true)} (${fmtPct(p.totalPnlPct, true)})`;
    pnlEl.className = `pnl-value ${dirClass(pnlSignVal)}`;

    const cryptoLabel = document.getElementById('splitCryptoLabel');
    if (cryptoLabel) cryptoLabel.textContent = `코인 ETF (${p.cryptoItems.length}종)`;
    document.getElementById('splitCryptoVal').textContent = fmtDisplayMoney(p.cryptoEstUsd, p.cryptoEstKrw, false);
    const scd = document.getElementById('splitCryptoDelta');
    scd.textContent = `${fmtDisplayMoney(p.cryptoWkUsd, p.cryptoWkKrw, true)} (${fmtPct(p.cryptoWkPct, true)})`;
    scd.className = `split-delta ${dirClass(p.cryptoWkKrw)}`;

    const equityLabel = document.getElementById('splitEquityLabel');
    if (equityLabel) equityLabel.textContent = `반도체·국내·테크 (${p.equityItems.length}종)`;
    document.getElementById('splitEquityVal').textContent = fmtDisplayMoney(p.equityEstUsd, p.equityEstKrw, false);
    const sed = document.getElementById('splitEquityDelta');
    sed.textContent = `${fmtDisplayMoney(p.equityWkUsd, p.equityWkKrw, true)} (${fmtPct(p.equityWkPct, true)})`;
    sed.className = `split-delta ${dirClass(p.equityWkKrw)}`;

    const goldRow = document.getElementById('splitGoldRow');
    if (goldRow) {
      goldRow.hidden = p.goldItems.length === 0;
      if (p.goldItems.length > 0) {
        const donLabel = Number(p.goldTotalDon.toFixed(2)).toLocaleString('ko-KR');
        document.getElementById('splitGoldLabel').textContent = `순금 24K (${donLabel}돈)`;
        document.getElementById('splitGoldVal').textContent = fmtDisplayMoney(p.goldEstUsd, p.goldEstKrw, false);
        const sgd = document.getElementById('splitGoldDelta');
        sgd.textContent = `${fmtDisplayMoney(p.goldWkUsd, p.goldWkKrw, true)} (${fmtPct(p.goldWkPct, true)})`;
        sgd.className = `split-delta ${dirClass(p.goldWkKrw)}`;
      }
    }

    const eqTag = document.getElementById('equityModeTag');
    eqTag.textContent =
      state.regime === 'conservative' ? '보수적 베타' :
      state.regime === 'empirical' ? '6M 실측 베타' : '변동 0x 고정';

    document.getElementById('totalWithCashText').textContent = fmtDisplayMoney(p.grandTotalUsd, p.grandTotalKrw, false);
    document.getElementById('simModePill').hidden = state.appMode !== 'sim';
  }

  function sortItems(items) {
    const arr = [...items];
    switch (state.sortBy) {
      case 'weekend_abs':
        return arr.sort((a, b) => Math.abs(b.wkDiffKrw) - Math.abs(a.wkDiffKrw));
      case 'value_desc':
        return arr.sort((a, b) => b.estValKrw - a.estValKrw);
      case 'return_desc':
        return arr.sort((a, b) => {
          const av = state.currency === 'KRW' ? a.totalPnlPctKrw : a.totalPnlPctUsd;
          const bv = state.currency === 'KRW' ? b.totalPnlPctKrw : b.totalPnlPctUsd;
          if (av === null && bv === null) return 0;
          if (av === null) return 1;
          if (bv === null) return -1;
          return bv - av;
        });
      case 'return_asc':
        return arr.sort((a, b) => {
          const av = state.currency === 'KRW' ? a.totalPnlPctKrw : a.totalPnlPctUsd;
          const bv = state.currency === 'KRW' ? b.totalPnlPctKrw : b.totalPnlPctUsd;
          if (av === null && bv === null) return 0;
          if (av === null) return 1;
          if (bv === null) return -1;
          return av - bv;
        });
      default:
        return arr;
    }
  }

  function linkPillMeta(item) {
    const { holding, beta } = item;
    if (holding.group === 'gold') {
      return { text: 'PAXG 실시간', cls: 'direct-gold' };
    }
    const bStr = `${beta.toFixed(2).replace(/\.00$/, '')}x`;
    if (holding.group === 'crypto') {
      const cls = holding.coin === 'ETH' ? 'direct-eth' : holding.coin === 'SOL' ? 'direct-sol' : 'direct';
      return { text: `${holding.coin} ${bStr}`, cls };
    }
    return { text: `${holding.coin} 베타 ${bStr}`, cls: '' };
  }

  function buildBreakevenHtml(item) {
    const { holding, beta, breakevenCoin, breakevenNeededCoinPct, totalPnlNative, totalPnlPct } = item;
    if (holding.group === 'gold') {
      if (!item.hasCostBasis) {
        return `
          <span class="breakeven-label">국제 금 <strong>${fmtCoinPrice('GOLD', item.curCoin)}/oz</strong> · 현물 1돈 <strong>${fmtKrw(item.rawSpotDonKrw)}</strong>${item.goldKimpPct !== null ? ` (김프 ${fmtPct(item.goldKimpPct, true)})` : ''}</span>
          <span class="breakeven-val">매입가 입력 시 손익 계산</span>
        `;
      }
      if (totalPnlNative >= 0) {
        return `
          <span class="breakeven-label">매입가 ${fmtNativePrice(holding.avgPrice, holding.currency)}/돈 대비 <strong>수익 구간</strong></span>
          <span class="breakeven-val txt-up">여유폭 ${fmtPct(totalPnlPct, true)}</span>
        `;
      }
      if (!breakevenCoin || breakevenCoin <= 0) {
        return `
          <span class="breakeven-label">매입가 ${fmtNativePrice(holding.avgPrice, holding.currency)}/돈</span>
          <span class="breakeven-val">손익분기 계산 중</span>
        `;
      }
      return `
        <span class="breakeven-label">매입가 <strong>${fmtNativePrice(holding.avgPrice, holding.currency)}/돈</strong> 본전 국제 금가</span>
        <span class="breakeven-val txt-up">${fmtCoinPrice('GOLD', breakevenCoin)}/oz <small>(현재 대비 ${fmtPct(breakevenNeededCoinPct, true)})</small></span>
      `;
    }
    if (totalPnlNative >= 0) {
      return `
        <span class="breakeven-label">평단 ${fmtNativePrice(holding.avgPrice, holding.currency)} 대비 현재 <strong>수익 구간</strong></span>
        <span class="breakeven-val txt-up">여유폭 ${fmtPct(totalPnlPct, true)}</span>
      `;
    }
    if (beta <= 0.01 || !breakevenCoin || breakevenCoin <= 0) {
      return `
        <span class="breakeven-label">평단 ${fmtNativePrice(holding.avgPrice, holding.currency)}</span>
        <span class="breakeven-val">민감도 0x (고정)</span>
      `;
    }
    return `
      <span class="breakeven-label">평단 <strong>${fmtNativePrice(holding.avgPrice, holding.currency)}</strong> 탈출 필요 ${holding.coin}가</span>
      <span class="breakeven-val txt-up">${fmtCoinPrice(holding.coin, breakevenCoin)} <small>(현재 대비 ${fmtPct(breakevenNeededCoinPct, true)})</small></span>
    `;
  }

  function buildStockCardHtml(item) {
    const h = item.holding;
    const isExpanded = state.expandedId === h.id;
    const isGold = h.group === 'gold';
    const lp = linkPillMeta(item);

    // Primary & secondary display matching Toss ("평가금" vs "현재가")
    const primaryText =
      state.displayMode === 'price'
        ? fmtNativePrice(item.estPrice, h.currency)
        : (state.currency === 'KRW' ? fmtKrw(item.estValKrw) : fmtUsd(item.estValUsd));

    const itemPnlPct = state.currency === 'KRW' ? item.totalPnlPctKrw : item.totalPnlPctUsd;
    const itemPnlVal = state.currency === 'KRW' ? item.totalPnlKrw : item.totalPnlUsd;

    const secondaryText =
      state.displayMode === 'price'
        ? `주말 ${fmtPct(item.estRetPct, true)}`
        : item.hasCostBasis
          ? `${fmtDisplayMoney(item.totalPnlUsd, item.totalPnlKrw, true)} (${fmtPct(itemPnlPct, true)})`
          : `주말 ${fmtDisplayMoney(item.wkDiffUsd, item.wkDiffKrw, true)} (${fmtPct(item.estRetPct, true)})`;

    const secondaryDir =
      state.displayMode === 'price'
        ? dirClass(item.estRetPct)
        : item.hasCostBasis
          ? dirClass(itemPnlVal)
          : dirClass(item.wkDiffKrw);

    const wkBadge = `${fmtNativePrice(h.closePrice, h.currency)} → ${fmtNativePrice(item.estPrice, h.currency)}`;
    const wkPctStr = fmtPct(item.estRetPct, true);

    const drawerHtml = isExpanded ? (
      isGold ? `
        <div class="stock-drawer">
          <div class="breakeven-box" data-role="breakeven">${buildBreakevenHtml(item)}</div>
          <div class="drawer-grid">
            <div class="drawer-field">
              <label>보유 중량 (돈)</label>
              <input type="number" step="any" data-edit="shares" data-id="${h.id}" value="${h.shares}" />
            </div>
            <div class="drawer-field">
              <label>1돈 매입가 (원, 선택)</label>
              <input type="number" step="any" data-edit="avgPrice" data-id="${h.id}" placeholder="미입력" value="${h.avgPrice > 0 ? h.avgPrice : ''}" />
            </div>
            <div class="drawer-field">
              <label>금요일 KRX 1돈 종가 (원)</label>
              <input type="number" step="any" data-edit="closePrice" data-id="${h.id}" value="${h.closePrice}" />
            </div>
          </div>
          <div class="beta-slider-row">
            <span>국내 시세 보정</span>
            <input type="range" min="-10" max="15" step="0.5" value="${(h.goldPremiumPct || 0).toFixed(1)}" data-edit="goldPremiumPct" data-id="${h.id}" class="styled-range gold-range" />
            <strong data-role="betaval" style="min-width:48px;text-align:right">${((h.goldPremiumPct || 0) > 0 ? '+' : '') + (h.goldPremiumPct || 0).toFixed(1)}%</strong>
          </div>
          <div class="drawer-actions">
            <span class="drawer-meta" data-role="drawermeta">금요일 종가 대비: ${fmtDisplayMoney(item.wkDiffUsd, item.wkDiffKrw, true)} · 총 ${Number((h.shares * GRAMS_PER_DON).toFixed(2)).toLocaleString('ko-KR')}g${item.hasCostBasis ? ` · 매입원금 ${fmtDisplayMoney(item.costUsd, item.costKrw)}` : ''}</span>
            <button type="button" class="danger-btn" data-delete-id="${h.id}">삭제</button>
          </div>
        </div>
      ` : `
        <div class="stock-drawer">
          <div class="breakeven-box" data-role="breakeven">${buildBreakevenHtml(item)}</div>
          <div class="drawer-grid">
            <div class="drawer-field">
              <label>보유 수량 (주)</label>
              <input type="number" step="any" data-edit="shares" data-id="${h.id}" value="${h.shares}" />
            </div>
            <div class="drawer-field">
              <label>내 평단가 (${h.currency})</label>
              <input type="number" step="any" data-edit="avgPrice" data-id="${h.id}" value="${h.avgPrice}" />
            </div>
            <div class="drawer-field">
              <label>금요일 종가 (${h.currency})</label>
              <input type="number" step="any" data-edit="closePrice" data-id="${h.id}" value="${h.closePrice}" />
            </div>
          </div>
          <div class="beta-slider-row">
            <span>${h.coin} 민감도</span>
            <input type="range" min="0" max="3" step="0.05" value="${item.beta.toFixed(2)}" data-edit="customBeta" data-id="${h.id}" class="styled-range" />
            <strong data-role="betaval" style="min-width:44px;text-align:right">${item.beta.toFixed(2)}x</strong>
          </div>
          <div class="drawer-actions">
            <span class="drawer-meta" data-role="drawermeta">금요일 종가 기준 주말 변동: ${fmtDisplayMoney(item.wkDiffUsd, item.wkDiffKrw, true)} · 원금 ${fmtDisplayMoney(item.costUsd, item.costKrw)}</span>
            <button type="button" class="danger-btn" data-delete-id="${h.id}">삭제</button>
          </div>
        </div>
      `
    ) : '';

    return `
      <article class="stock-item ${isExpanded ? 'expanded' : ''}" data-id="${h.id}">
        <div class="stock-row" data-toggle-id="${h.id}">
          <div class="stock-badge ${h.badgeClass || 'badge-def'}">${h.badgeText || h.symbol.slice(0, 2)}</div>
          <div class="stock-main">
            <div class="stock-title-line">
              <span class="stock-name">${h.name}</span>
              <span class="link-pill ${lp.cls}" data-role="linkpill">${lp.text}</span>
            </div>
            <div class="stock-sub-line">
              <span data-role="shares">${fmtShares(h.shares, h.unit || '주')}</span>
              <span>·</span>
              <span data-role="pricearrow">${wkBadge}</span>
              <span class="wk-tag ${dirClass(item.estRetPct)}" data-role="wkpct">${wkPctStr}</span>
            </div>
          </div>
          <div class="stock-right">
            <div class="stock-primary" data-role="primary">${primaryText}</div>
            <div class="stock-secondary ${secondaryDir}" data-role="secondary">${secondaryText}</div>
          </div>
        </div>
        ${drawerHtml}
      </article>
    `;
  }

  function renderHoldingsList() {
    const p = calcPortfolio();
    const listEl = document.getElementById('holdingsList');
    document.getElementById('holdingCountBadge').textContent = state.holdings.length;

    let html = '';
    if (state.sortBy === 'group') {
      const groups = [
        { key: 'crypto', label: '코인 직결 ETF · 실시간 초정밀 연동' },
        { key: 'us_equity', label: '해외주식 · 반도체 / 지수 / 테크' },
        { key: 'kr_equity', label: '국내주식 · 삼성전자 / SK하이닉스' },
        { key: 'gold', label: '실물 안전자산 · 순금 24K (국제 금시세 24h 연동)' },
      ];
      for (const g of groups) {
        const subset = p.items.filter((x) => x.holding.group === g.key);
        if (subset.length === 0) continue;
        const gWkKrw = subset.reduce((a, x) => a + x.wkDiffKrw, 0);
        const gWkUsd = subset.reduce((a, x) => a + x.wkDiffUsd, 0);
        html += `
          <div class="group-header">
            <span>${g.label}</span>
            <span class="${dirClass(gWkKrw)}" data-group-delta="${g.key}">주말 ${fmtDisplayMoney(gWkUsd, gWkKrw, true)}</span>
          </div>
        `;
        html += subset.map(buildStockCardHtml).join('');
      }
    } else {
      html = sortItems(p.items).map(buildStockCardHtml).join('');
    }

    listEl.innerHTML = html;
    updateHero(p);
    updateCryptoStrip();
  }

  // Lightweight live DOM patcher (never breaks input focus or slider drag!)
  function updateLiveNumbers() {
    const p = calcPortfolio();
    updateCryptoStrip();
    updateHero(p);

    const listEl = document.getElementById('holdingsList');
    if (!listEl.children.length) {
      renderHoldingsList();
      return;
    }

    for (const item of p.items) {
      const h = item.holding;
      const card = listEl.querySelector(`.stock-item[data-id="${h.id}"]`);
      if (!card) continue;

      const lp = linkPillMeta(item);
      const lpEl = card.querySelector('[data-role="linkpill"]');
      if (lpEl) {
        lpEl.textContent = lp.text;
        lpEl.className = `link-pill ${lp.cls}`;
      }

      const sharesEl = card.querySelector('[data-role="shares"]');
      if (sharesEl) {
        sharesEl.textContent = fmtShares(h.shares, h.unit || '주');
      }

      const arrowEl = card.querySelector('[data-role="pricearrow"]');
      if (arrowEl) {
        arrowEl.textContent = `${fmtNativePrice(h.closePrice, h.currency)} → ${fmtNativePrice(item.estPrice, h.currency)}`;
      }

      const wkPctEl = card.querySelector('[data-role="wkpct"]');
      if (wkPctEl) {
        wkPctEl.textContent = fmtPct(item.estRetPct, true);
        wkPctEl.className = `wk-tag ${dirClass(item.estRetPct)}`;
      }

      const primaryEl = card.querySelector('[data-role="primary"]');
      if (primaryEl) {
        primaryEl.textContent =
          state.displayMode === 'price'
            ? fmtNativePrice(item.estPrice, h.currency)
            : (state.currency === 'KRW' ? fmtKrw(item.estValKrw) : fmtUsd(item.estValUsd));
      }

      const secondaryEl = card.querySelector('[data-role="secondary"]');
      if (secondaryEl) {
        const itemPnlPct = state.currency === 'KRW' ? item.totalPnlPctKrw : item.totalPnlPctUsd;
        const itemPnlVal = state.currency === 'KRW' ? item.totalPnlKrw : item.totalPnlUsd;
        secondaryEl.textContent =
          state.displayMode === 'price'
            ? `주말 ${fmtPct(item.estRetPct, true)}`
            : item.hasCostBasis
              ? `${fmtDisplayMoney(item.totalPnlUsd, item.totalPnlKrw, true)} (${fmtPct(itemPnlPct, true)})`
              : `주말 ${fmtDisplayMoney(item.wkDiffUsd, item.wkDiffKrw, true)} (${fmtPct(item.estRetPct, true)})`;
        secondaryEl.className = `stock-secondary ${
          state.displayMode === 'price'
            ? dirClass(item.estRetPct)
            : item.hasCostBasis
              ? dirClass(itemPnlVal)
              : dirClass(item.wkDiffKrw)
        }`;
      }

      const beEl = card.querySelector('[data-role="breakeven"]');
      if (beEl) beEl.innerHTML = buildBreakevenHtml(item);

      const bvEl = card.querySelector('[data-role="betaval"]');
      if (bvEl) {
        if (h.group === 'gold') {
          const prem = h.goldPremiumPct || 0;
          bvEl.textContent = `${prem > 0 ? '+' : ''}${prem.toFixed(1)}%`;
        } else {
          bvEl.textContent = `${item.beta.toFixed(2)}x`;
        }
      }

      const dmEl = card.querySelector('[data-role="drawermeta"]');
      if (dmEl) {
        if (h.group === 'gold') {
          dmEl.textContent = `금요일 종가 대비: ${fmtDisplayMoney(item.wkDiffUsd, item.wkDiffKrw, true)} · 총 ${Number((h.shares * GRAMS_PER_DON).toFixed(2)).toLocaleString('ko-KR')}g${item.hasCostBasis ? ` · 매입원금 ${fmtDisplayMoney(item.costUsd, item.costKrw)}` : ''}`;
        } else {
          dmEl.textContent = `금요일 종가 기준 주말 변동: ${fmtDisplayMoney(item.wkDiffUsd, item.wkDiffKrw, true)} · 원금 ${fmtDisplayMoney(item.costUsd, item.costKrw)}`;
        }
      }
    }

    // Patch group headers
    for (const key of ['crypto', 'us_equity', 'kr_equity', 'gold']) {
      const el = listEl.querySelector(`[data-group-delta="${key}"]`);
      if (!el) continue;
      const subset = p.items.filter((x) => x.holding.group === key);
      const gWkKrw = subset.reduce((a, x) => a + x.wkDiffKrw, 0);
      const gWkUsd = subset.reduce((a, x) => a + x.wkDiffUsd, 0);
      el.textContent = `주말 ${fmtDisplayMoney(gWkUsd, gWkKrw, true)}`;
      el.className = dirClass(gWkKrw);
    }
  }

  // ---------- Crisp Native SVG Weekend Trajectory Chart ----------
  function renderChart() {
    const container = document.getElementById('chartContainer');
    const coin = state.chartCoin;
    const c = state.coins[coin];
    const kl = c.klines;

    if (!kl || kl.length < 2) {
      container.innerHTML = '<div class="chart-loading">바이낸스 차트 데이터를 불러오는 중...</div>';
      return;
    }

    // Show last 36 hours (covers Friday afternoon KST -> US close -> live weekend)
    const slice = kl.slice(-36);
    const isGold = coin === 'GOLD';
    const benchPrice = getBenchmarkCoinPrice(coin, isGold ? 'gold' : 'us_equity');
    const benchMs = isGold
      ? state.benchTimestamps.krClose
      : (state.benchmarkMode === 'us_after' ? state.benchTimestamps.usAfter : state.benchTimestamps.usRegular);
    const activePrice = getActiveCoinPrice(coin);

    const values = slice.map((d) => d.close);
    if (benchPrice > 0) values.push(benchPrice);
    if (state.appMode === 'sim' && activePrice > 0) values.push(activePrice);

    const minV = Math.min(...values) * 0.994;
    const maxV = Math.max(...values) * 1.006;
    const span = maxV - minV || 1;

    const W = 400;
    const H = 160;
    const padL = 8;
    const padR = 54;
    const padT = 16;
    const padB = 22;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const xOf = (i) => padL + (i / (slice.length - 1)) * plotW;
    const yOf = (v) => padT + ((maxV - v) / span) * plotH;

    const pts = slice.map((d, i) => [xOf(i), yOf(d.close)]);
    const pathD = pts.map((pt, i) => `${i === 0 ? 'M' : 'L'}${pt[0].toFixed(1)},${pt[1].toFixed(1)}`).join(' ');
    const areaD = `${pathD} L${pts[pts.length - 1][0].toFixed(1)},${(padT + plotH).toFixed(1)} L${pts[0][0].toFixed(1)},${(padT + plotH).toFixed(1)} Z`;

    const lastVal = slice[slice.length - 1].close;
    const isUp = lastVal >= benchPrice;
    const strokeColor = isUp ? 'var(--up)' : 'var(--down)';
    const gradId = `chartGrad_${coin}`;

    // Locate market close vertical marker
    let closeIdx = -1;
    let bestDiff = Infinity;
    slice.forEach((d, i) => {
      const diff = Math.abs((d.closeTime + 1) - benchMs);
      if (diff < bestDiff) {
        bestDiff = diff;
        closeIdx = i;
      }
    });
    const closeX = closeIdx >= 0 ? xOf(closeIdx) : -100;
    const benchY = yOf(benchPrice);
    const lastPt = pts[pts.length - 1];

    // Optional sim target horizontal line
    const simLineHtml =
      state.appMode === 'sim'
        ? `<line x1="${padL}" y1="${yOf(activePrice).toFixed(1)}" x2="${padL + plotW}" y2="${yOf(activePrice).toFixed(1)}" stroke="#a855f7" stroke-width="1.5" stroke-dasharray="4 3" />
           <text x="${padL + plotW + 4}" y="${(yOf(activePrice) + 3).toFixed(1)}" fill="#c084fc" font-size="9.5" font-weight="700">가상</text>`
        : '';

    const firstTimeStr = formatKstShort(slice[0].openTime);
    const closeTimeStr = formatKstShort(benchMs);

    container.innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" width="100%" height="100%" preserveAspectRatio="none" style="overflow:visible">
        <defs>
          <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${strokeColor}" stop-opacity="0.28"/>
            <stop offset="100%" stop-color="${strokeColor}" stop-opacity="0.01"/>
          </linearGradient>
        </defs>

        <!-- Benchmark horizontal line (Friday close price) -->
        <line x1="${padL}" y1="${benchY.toFixed(1)}" x2="${padL + plotW}" y2="${benchY.toFixed(1)}" stroke="var(--text-3)" stroke-width="1" stroke-dasharray="3 3" opacity="0.65" />
        <text x="${padL + plotW + 4}" y="${(benchY + 3).toFixed(1)}" fill="var(--text-3)" font-size="9.5" font-weight="600">${fmtCoinPrice(coin, benchPrice)}</text>

        <!-- Vertical market close marker -->
        ${closeX >= padL ? `
          <line x1="${closeX.toFixed(1)}" y1="${padT}" x2="${closeX.toFixed(1)}" y2="${padT + plotH}" stroke="var(--text-3)" stroke-width="1" stroke-dasharray="2 3" opacity="0.5" />
          <text x="${Math.min(padL + plotW - 36, Math.max(padL + 2, closeX - 18)).toFixed(1)}" y="${padT - 4}" fill="var(--text-3)" font-size="9" font-weight="600">${isGold ? 'KRX 마감' : '미장 마감'}</text>
        ` : ''}

        <!-- Price area & line -->
        <path d="${areaD}" fill="url(#${gradId})" />
        <path d="${pathD}" fill="none" stroke="${strokeColor}" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round" />

        <!-- Current dot & label -->
        <circle cx="${lastPt[0].toFixed(1)}" cy="${lastPt[1].toFixed(1)}" r="3.6" fill="${strokeColor}" stroke="var(--bg-card)" stroke-width="1.5" />
        <text x="${padL + plotW + 4}" y="${Math.max(12, Math.min(H - 18, lastPt[1] + 3)).toFixed(1)}" fill="${strokeColor}" font-size="10" font-weight="700">${fmtCoinPrice(coin, lastVal)}</text>

        ${simLineHtml}

        <!-- Bottom time labels -->
        <text x="${padL}" y="${H - 4}" fill="var(--text-3)" font-size="9">${firstTimeStr}</text>
        <text x="${padL + plotW}" y="${H - 4}" text-anchor="end" fill="var(--text-3)" font-size="9">현재</text>
      </svg>
    `;

    document.getElementById('chartFooter').innerHTML = isGold
      ? `
        <span>기준선: ${closeTimeStr} (${fmtCoinPrice('GOLD', benchPrice)}/oz · 1돈 ${fmtKrw(benchPrice * state.fxRate * DON_IN_TROY_OZ)})</span>
        <span class="${dirClass(lastVal - benchPrice)}" style="font-weight:700">${fmtPct(((lastVal - benchPrice) / (benchPrice || 1)) * 100, true)}</span>
      `
      : `
        <span>기준선: ${closeTimeStr} (${fmtCoinPrice(coin, benchPrice)})</span>
        <span class="${dirClass(lastVal - benchPrice)}" style="font-weight:700">${fmtPct(((lastVal - benchPrice) / (benchPrice || 1)) * 100, true)}</span>
      `;
  }

  function updateBenchmarkHint() {
    const hint = document.getElementById('benchmarkTimeHint');
    const usRegStr = formatKstShort(state.benchTimestamps.usRegular);
    const usAftStr = formatKstShort(state.benchTimestamps.usAfter);
    const krNxtStr = formatKstShort(state.benchTimestamps.krNxt);

    if (state.benchmarkMode === 'us_regular') {
      hint.textContent = `미장 본장 마감(${usRegStr} KST) 시점 코인가 대비 변동률 적용`;
    } else if (state.benchmarkMode === 'split_market') {
      hint.textContent = `해외주는 미장 마감(${usRegStr}), 국장(삼성·하이닉스)은 NXT 마감(${krNxtStr}) 대비 적용`;
    } else {
      hint.textContent = `미장 애프터 마감(${usAftStr} KST) 시점 코인가 대비 변동률 적용`;
    }

    const rHint = document.getElementById('regimeHint');
    if (state.regime === 'conservative') {
      rHint.textContent = '코인 ETF는 1~2x 정밀 반영 · 반도체/국장은 보수적 베타(0.12~0.35x) 적용';
    } else if (state.regime === 'empirical') {
      rHint.textContent = '최근 6개월 실제 일간 회귀 베타(SOXL 1.27x, 하이닉스 0.58x 등) 적용';
    } else {
      rHint.textContent = '코인 ETF 5종만 실시간 반영하고 반도체·국장·테슬라는 금요일 종가로 고정';
    }
    updateMarketStatusText();
  }

  // ---------- Simulator Logic ----------
  function syncSimControlsFromState() {
    for (const coin of BENCH_COINS) {
      const base = getBenchmarkCoinPrice(coin, coin === 'GOLD' ? 'gold' : 'us_equity') || state.coins[coin].live || 1;
      const simVal = state.simPrices[coin] || state.coins[coin].live || base;
      const pct = ((simVal - base) / base) * 100;

      const input = document.getElementById(`simInput${coin}`);
      const range = document.getElementById(`simRange${coin}`);
      const pctEl = document.getElementById(`simPct${coin}`);
      if (!input || !range || !pctEl) continue;

      if (document.activeElement !== input) {
        input.value = coin === 'BTC' || coin === 'GOLD' ? Math.round(simVal) : Number(simVal.toFixed(2));
      }
      range.value = Math.max(Number(range.min), Math.min(Number(range.max), pct)).toFixed(1);
      pctEl.textContent = fmtPct(pct, true);
      pctEl.className = `sim-pct ${dirClass(pct)}`;
    }
    const goldHint = document.getElementById('simGoldDonHint');
    if (goldHint) {
      const simOz = state.simPrices.GOLD || state.coins.GOLD.live || 0;
      const primaryGold = state.holdings.find((h) => h.group === 'gold');
      const baseGoldOz = getBenchmarkCoinPrice('GOLD', 'gold');
      const donKrw = calcGoldEstDonKrw(primaryGold, simOz, baseGoldOz);
      goldHint.textContent = donKrw > 0 ? `1돈 환산 ${fmtKrw(donKrw)}` : '1돈 환산 --';
    }
  }

  function applySimPct(coin, pct) {
    const base = getBenchmarkCoinPrice(coin, coin === 'GOLD' ? 'gold' : 'us_equity') || state.coins[coin].live || 1;
    state.simPrices[coin] = Math.max(0.01, base * (1 + pct / 100));

    // If linked and user moved BTC, move ETH (1.15x) & SOL (1.25x) proportionally (never GOLD)
    const linked = document.getElementById('simLinkCoins').checked;
    if (coin === 'BTC' && linked) {
      const baseEth = getBenchmarkCoinPrice('ETH', 'us_equity') || state.coins.ETH.live || 1;
      const baseSol = getBenchmarkCoinPrice('SOL', 'us_equity') || state.coins.SOL.live || 1;
      state.simPrices.ETH = Math.max(0.01, baseEth * (1 + (pct * 1.15) / 100));
      state.simPrices.SOL = Math.max(0.01, baseSol * (1 + (pct * 1.25) / 100));
    }

    syncSimControlsFromState();
    updateLiveNumbers();
    renderChart();
  }

  function solveCryptoBreakevenScenario() {
    // Solve weighted break-even price for BTC ETFs, ETHU, and SOLT independently
    for (const coin of ['BTC', 'ETH', 'SOL']) {
      const matching = state.holdings.filter((h) => h.group === 'crypto' && h.coin === coin);
      const base = getBenchmarkCoinPrice(coin, 'us_equity');
      if (!matching.length || !base) continue;

      let costSum = 0;
      let closeSum = 0;
      let weightedSens = 0;
      for (const h of matching) {
        const beta = getEffectiveBeta(h);
        const closeVal = h.closePrice * h.shares;
        costSum += h.avgPrice * h.shares;
        closeSum += closeVal;
        weightedSens += closeVal * beta;
      }
      if (weightedSens > 0) {
        const reqCoinRet = (costSum - closeSum) / weightedSens;
        state.simPrices[coin] = Math.max(0.01, base * (1 + reqCoinRet));
      }
    }
    syncSimControlsFromState();
    updateLiveNumbers();
    renderChart();
    showToast('코인 ETF 5종 합산 본전(평단) 도달 시나리오를 적용했습니다.');
  }

  // ---------- Theme & Full Render ----------
  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    document.getElementById('themeIconSun').hidden = state.theme !== 'dark';
    document.getElementById('themeIconMoon').hidden = state.theme === 'dark';
  }

  function applyStaticUiControls() {
    document.querySelectorAll('[data-currency]').forEach((b) =>
      b.classList.toggle('active', b.dataset.currency === state.currency)
    );
    document.querySelectorAll('[data-display]').forEach((b) =>
      b.classList.toggle('active', b.dataset.display === state.displayMode)
    );
    document.querySelectorAll('[data-bench]').forEach((b) =>
      b.classList.toggle('active', b.dataset.bench === state.benchmarkMode)
    );
    document.querySelectorAll('[data-regime]').forEach((b) =>
      b.classList.toggle('active', b.dataset.regime === state.regime)
    );
    document.getElementById('cashKrwInput').value = state.cash.krw;
    document.getElementById('cashUsdInput').value = state.cash.usd;
    applyTheme();
    updateBenchmarkHint();
  }

  function renderAll() {
    renderHoldingsList();
    renderChart();
  }

  // ---------- Event Wiring ----------
  function bindEvents() {
    // Currency toggle
    document.querySelectorAll('[data-currency]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.currency = btn.dataset.currency;
        saveState();
        applyStaticUiControls();
        updateLiveNumbers();
      });
    });

    // Display mode toggle (평가금 / 현재가)
    document.querySelectorAll('[data-display]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.displayMode = btn.dataset.display;
        saveState();
        applyStaticUiControls();
        updateLiveNumbers();
      });
    });

    // Theme toggle
    document.getElementById('themeToggleBtn').addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      saveState();
      applyTheme();
    });

    // Proxy stock quote sync
    document.getElementById('syncQuotesBtn').addEventListener('click', syncFridayQuotesFromProxy);

    // Click FX pill to edit exchange rate manually
    document.getElementById('fxDisplay').addEventListener('click', () => {
      const next = prompt('적용할 원/달러 환율(KRW/USD)을 입력하세요. (비우면 실시간 자동)', Math.round(state.fxRate));
      if (next === null) return;
      if (next.trim() === '') {
        state.fxManual = false;
        saveState();
        fetchFxRate();
        showToast('실시간 환율 자동 연동으로 전환했습니다.');
        return;
      }
      const parsed = parseFloat(next);
      if (Number.isFinite(parsed) && parsed > 500 && parsed < 3000) {
        state.fxRate = parsed;
        state.fxManual = true;
        saveState();
        updateLiveNumbers();
        showToast(`환율을 ₩${parsed.toLocaleString('ko-KR')}로 고정했습니다.`);
      }
    });

    // Cash inputs
    document.getElementById('cashKrwInput').addEventListener('input', (e) => {
      state.cash.krw = Math.max(0, parseFloat(e.target.value) || 0);
      saveState();
      updateLiveNumbers();
    });
    document.getElementById('cashUsdInput').addEventListener('input', (e) => {
      state.cash.usd = Math.max(0, parseFloat(e.target.value) || 0);
      saveState();
      updateLiveNumbers();
    });

    // Live vs Simulator tabs
    document.querySelectorAll('[data-appmode]').forEach((tab) => {
      tab.addEventListener('click', () => {
        state.appMode = tab.dataset.appmode;
        document.querySelectorAll('[data-appmode]').forEach((t) =>
          t.classList.toggle('active', t.dataset.appmode === state.appMode)
        );
        document.getElementById('liveControlsPanel').hidden = state.appMode !== 'live';
        document.getElementById('simControlsPanel').hidden = state.appMode !== 'sim';

        const badge = document.getElementById('liveBadge');
        const badgeText = document.getElementById('liveBadgeText');
        if (state.appMode === 'sim') {
          for (const coin of BENCH_COINS) {
            state.simPrices[coin] = state.coins[coin].live || state.coins[coin].usRegular;
          }
          syncSimControlsFromState();
          badge.className = 'live-pill sim';
          badgeText.textContent = '시뮬레이션';
        } else {
          badge.className = state.wsConnected ? 'live-pill connected' : 'live-pill';
          badgeText.textContent = state.wsConnected ? 'LIVE 실시간' : '실시간';
        }
        updateLiveNumbers();
        renderChart();
      });
    });

    // Benchmark selector
    document.querySelectorAll('[data-bench]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.benchmarkMode = btn.dataset.bench;
        saveState();
        applyStaticUiControls();
        updateLiveNumbers();
        renderChart();
      });
    });

    // Regime selector
    document.querySelectorAll('[data-regime]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.regime = btn.dataset.regime;
        // Clear custom overrides on non-crypto equity when switching regime presets
        state.holdings.forEach((h) => {
          if (h.group !== 'crypto' && h.group !== 'gold') h.customBeta = null;
        });
        saveState();
        applyStaticUiControls();
        renderHoldingsList();
      });
    });

    // Simulator sliders & direct inputs
    for (const coin of BENCH_COINS) {
      const rangeEl = document.getElementById(`simRange${coin}`);
      const inputEl = document.getElementById(`simInput${coin}`);
      if (!rangeEl || !inputEl) continue;

      rangeEl.addEventListener('input', (e) => {
        applySimPct(coin, parseFloat(e.target.value) || 0);
      });

      inputEl.addEventListener('input', (e) => {
        const val = parseFloat(e.target.value);
        if (!Number.isFinite(val) || val <= 0) return;
        const base = getBenchmarkCoinPrice(coin, coin === 'GOLD' ? 'gold' : 'us_equity') || 1;
        state.simPrices[coin] = val;
        const pct = ((val - base) / base) * 100;
        const linked = document.getElementById('simLinkCoins').checked;
        if (coin === 'BTC' && linked) {
          const baseEth = getBenchmarkCoinPrice('ETH', 'us_equity') || 1;
          const baseSol = getBenchmarkCoinPrice('SOL', 'us_equity') || 1;
          state.simPrices.ETH = Math.max(0.01, baseEth * (1 + (pct * 1.15) / 100));
          state.simPrices.SOL = Math.max(0.01, baseSol * (1 + (pct * 1.25) / 100));
        }
        syncSimControlsFromState();
        updateLiveNumbers();
        renderChart();
      });
    }

    document.querySelectorAll('.quick-pcts button').forEach((btn) => {
      btn.addEventListener('click', () => {
        const coin = btn.parentElement.dataset.target;
        applySimPct(coin, parseFloat(btn.dataset.pct));
      });
    });

    document.getElementById('simResetToLiveBtn').addEventListener('click', () => {
      for (const coin of BENCH_COINS) {
        state.simPrices[coin] = state.coins[coin].live || state.coins[coin].usRegular;
      }
      syncSimControlsFromState();
      updateLiveNumbers();
      renderChart();
    });

    document.getElementById('simBreakevenBtn').addEventListener('click', solveCryptoBreakevenScenario);

    // Clicking top coin cards switches the chart to that coin
    document.querySelectorAll('.crypto-card').forEach((card) => {
      card.addEventListener('click', () => {
        state.chartCoin = card.dataset.coin;
        document.querySelectorAll('[data-chartcoin]').forEach((b) =>
          b.classList.toggle('active', b.dataset.chartcoin === state.chartCoin)
        );
        renderChart();
      });
    });

    document.querySelectorAll('[data-chartcoin]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.chartCoin = btn.dataset.chartcoin;
        document.querySelectorAll('[data-chartcoin]').forEach((b) =>
          b.classList.toggle('active', b.dataset.chartcoin === state.chartCoin)
        );
        renderChart();
      });
    });

    // Sort select
    document.getElementById('sortSelect').addEventListener('change', (e) => {
      state.sortBy = e.target.value;
      renderHoldingsList();
    });

    // Holdings list delegated events (expand, inline edit, delete)
    const listEl = document.getElementById('holdingsList');
    listEl.addEventListener('click', (e) => {
      const delBtn = e.target.closest('[data-delete-id]');
      if (delBtn) {
        const id = delBtn.dataset.deleteId;
        const target = state.holdings.find((h) => h.id === id);
        if (target && confirm(`'${target.name}' 종목을 목록에서 삭제할까요?`)) {
          state.holdings = state.holdings.filter((h) => h.id !== id);
          if (state.expandedId === id) state.expandedId = null;
          saveState();
          renderHoldingsList();
          showToast(`${target.name} 종목을 삭제했습니다.`);
        }
        return;
      }

      const row = e.target.closest('[data-toggle-id]');
      if (row) {
        const id = row.dataset.toggleId;
        state.expandedId = state.expandedId === id ? null : id;
        renderHoldingsList();
      }
    });

    listEl.addEventListener('input', (e) => {
      const field = e.target.dataset.edit;
      const id = e.target.dataset.id;
      if (!field || !id) return;
      const h = state.holdings.find((x) => x.id === id);
      if (!h) return;

      if (field === 'avgPrice' && h.group === 'gold' && e.target.value.trim() === '') {
        h.avgPrice = 0;
        h.costKrwOverride = null;
        saveState();
        updateLiveNumbers();
        return;
      }

      const val = parseFloat(e.target.value);
      if (field === 'goldPremiumPct') {
        if (!Number.isFinite(val) || val < -20 || val > 30) return;
        h.goldPremiumPct = val;
        saveState();
        updateLiveNumbers();
        return;
      }

      if (!Number.isFinite(val) || val < 0) return;

      if (field === 'customBeta') {
        h.customBeta = val;
      } else if (field === 'shares') {
        if (typeof h.costKrwOverride === 'number' && h.costKrwOverride > 0 && h.shares > 0 && val > 0) {
          h.costKrwOverride = Math.round((h.costKrwOverride / h.shares) * val);
        } else {
          h.costKrwOverride = null;
        }
        h.shares = val;
      } else if (field === 'avgPrice') {
        h.costKrwOverride = null;
        h.avgPrice = val;
      } else {
        h[field] = val;
      }
      saveState();
      updateLiveNumbers();
    });

    // Reload auto quotes.json manually
    const reloadAutoBtn = document.getElementById('reloadAutoQuotesBtn');
    if (reloadAutoBtn) {
      reloadAutoBtn.addEventListener('click', () => fetchAutoQuotes(true));
    }

    // Reset default portfolio
    document.getElementById('resetDefaultBtn').addEventListener('click', () => {
      if (!confirm('보유 종목·평단·수량을 스크린샷 초기값으로 되돌릴까요?')) return;
      state.holdings = structuredClone(DEFAULT_HOLDINGS);
      state.cash = { ...DEFAULT_CASH };
      state.fxManual = false;
      state.expandedId = null;
      state.goldMigrated = true;
      state.tossSync20261213 = true;
      state.tossSync20261217 = true;
      state.tossSync20261217pm = true;
      state.tossSync20261220 = true;
      state.tossSync20261225 = true;
      saveState();
      applyStaticUiControls();
      fetchFxRate();
      renderHoldingsList();
      showToast('초기 포트폴리오로 복원했습니다.');
    });

    // Add Holding Modal
    const backdrop = document.getElementById('addModalBackdrop');
    const openModal = () => { backdrop.hidden = false; };
    const closeModal = () => { backdrop.hidden = true; };

    document.getElementById('openAddModalBtn').addEventListener('click', openModal);
    document.getElementById('closeAddModalBtn').addEventListener('click', closeModal);
    document.getElementById('cancelAddModalBtn').addEventListener('click', closeModal);
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal();
    });

    document.getElementById('addHoldingForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const symbol = document.getElementById('newSymbol').value.trim().toUpperCase();
      const name = document.getElementById('newName').value.trim();
      const currency = document.getElementById('newCurrency').value;
      const group = document.getElementById('newGroup').value;
      const coin = document.getElementById('newBenchmark').value;
      const beta = parseFloat(document.getElementById('newBeta').value);
      const shares = parseFloat(document.getElementById('newShares').value);
      const closePrice = parseFloat(document.getElementById('newClose').value);
      const avgPrice = parseFloat(document.getElementById('newAvg').value);

      if (!symbol || !name || !Number.isFinite(shares) || !Number.isFinite(closePrice) || !Number.isFinite(avgPrice)) {
        return;
      }

      const badgeMap = { crypto: 'badge-btc2', us_equity: 'badge-koru', kr_equity: 'badge-ss', gold: 'badge-gold' };
      const isGold = group === 'gold';
      state.holdings.push({
        id: `custom_${Date.now()}`,
        symbol,
        name,
        subtitle: isGold ? '실물 금 · 1돈(3.75g)' : symbol,
        group,
        currency,
        unit: isGold ? '돈' : '주',
        shares,
        closePrice,
        avgPrice,
        coin: isGold ? 'GOLD' : coin,
        badgeText: isGold ? '금' : name.slice(0, 2),
        badgeClass: badgeMap[group] || 'badge-def',
        conservativeBeta: Number.isFinite(beta) ? beta : 1.0,
        empiricalBeta: Number.isFinite(beta) ? beta : 1.0,
        customBeta: null,
        goldPremiumPct: 0,
      });

      saveState();
      e.target.reset();
      closeModal();
      renderHoldingsList();
      showToast(`${name} 종목을 추가했습니다.`);
    });
  }

  // ---------- Boot ----------
  function init() {
    loadState();
    applyStaticUiControls();
    bindEvents();
    renderAll();

    fetchAutoQuotes(false);
    fetchCryptoBenchmarksAndHistory();
    fetchFxRate();
    probeLocalProxy();
    connectBinanceWebSocket();
    setInterval(() => fetchAutoQuotes(false), 5 * 60 * 1000);
  }

  init();
})();
