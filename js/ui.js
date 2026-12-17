export const FALLBACK_POSTER = "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%22300%22%20height%3D%22450%22%20viewBox%3D%220%200%20300%20450%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%25%22%20y1%3D%220%25%22%20x2%3D%22100%25%22%20y2%3D%22100%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%230a101d%22/%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23141e33%22/%3E%3C/linearGradient%3E%3ClinearGradient%20id%3D%22accent%22%20x1%3D%220%25%22%20y1%3D%220%25%22%20x2%3D%22100%25%22%20y2%3D%220%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%2300f2fe%22/%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%234facfe%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect%20width%3D%22300%22%20height%3D%22450%22%20fill%3D%22url%28%23g%29%22/%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22190%22%20r%3D%2244%22%20fill%3D%22%2300f2fe%22%20fill-opacity%3D%220.08%22%20stroke%3D%22url%28%23accent%29%22%20stroke-width%3D%222%22/%3E%3Cpath%20d%3D%22M142%20172%20L166%20190%20L142%20208%20Z%22%20fill%3D%22url%28%23accent%29%22/%3E%3Ctext%20x%3D%22150%22%20y%3D%22270%22%20fill%3D%22%23ffffff%22%20font-family%3D%22sans-serif%22%20font-size%3D%2220%22%20font-weight%3D%22900%22%20letter-spacing%3D%222%22%20text-anchor%3D%22middle%22%3EANIMELOOTO%3C/text%3E%3Ctext%20x%3D%22150%22%20y%3D%22296%22%20fill%3D%22%2364748b%22%20font-family%3D%22sans-serif%22%20font-size%3D%2212%22%20font-weight%3D%22600%22%20letter-spacing%3D%221%22%20text-anchor%3D%22middle%22%3EOFFICIAL%20HD%20POSTER%3C/text%3E%3C/svg%3E";
export const FALLBACK_THUMB = "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%22320%22%20height%3D%22180%22%20viewBox%3D%220%200%20320%20180%22%3E%3Crect%20width%3D%22320%22%20height%3D%22180%22%20fill%3D%22%230e1726%22/%3E%3Ccircle%20cx%3D%22160%22%20cy%3D%2280%22%20r%3D%2226%22%20fill%3D%22%2300f2fe%22%20fill-opacity%3D%220.1%22%20stroke%3D%22%2300f2fe%22%20stroke-width%3D%222%22/%3E%3Cpath%20d%3D%22M155%2070%20L170%2080%20L155%2090%20Z%22%20fill%3D%22%2300f2fe%22/%3E%3Ctext%20x%3D%2250%25%22%20y%3D%22135%22%20fill%3D%22%2338bdf8%22%20font-family%3D%22sans-serif%22%20font-size%3D%2215%22%20font-weight%3D%22800%22%20letter-spacing%3D%221%22%20text-anchor%3D%22middle%22%3EANIMELOOTO%3C/text%3E%3C/svg%3E";

if (typeof window !== "undefined") {
  window.FALLBACK_POSTER = FALLBACK_POSTER;
  window.FALLBACK_THUMB = FALLBACK_THUMB;
}

/**
 * KING STORE UI RENDERER
 */

import { StorageService, DEFAULT_AVATARS } from './storage.js';
import { GENRE_LIST, getAnimeSummary as getAnimeById } from './catalog.js';

export class UIRenderer {
  // --------------------------------------------------------------------------
  // Toast Notifications
  // --------------------------------------------------------------------------
  static showToast(message, type = "default") {
    let container = document.getElementById("toast-container");
    if (!container) {
      container = document.createElement("div");
      container.id = "toast-container";
      document.body.appendChild(container);
    }

    const toast = document.createElement("div");
    toast.className = `toast ${type === 'success' ? 'toast-success' : type === 'error' ? 'toast-error' : ''}`;
    toast.innerHTML = `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        ${type === 'success' ? 
          '<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>' :
          '<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>'}
      </svg>
      <span>${message}</span>
    `;

    container.appendChild(toast);
    setTimeout(() => {
      toast.style.animation = "toastFadeOut 0.3s forwards";
      setTimeout(() => toast.remove(), 300);
    }, 3200);
  }

  // --------------------------------------------------------------------------
  // Hero Spotlight Slider
  // --------------------------------------------------------------------------
  static renderHeroSlider(featuredAnimeList, containerId = "hero-slider") {
    const container = document.getElementById(containerId);
    if (!container || !featuredAnimeList || featuredAnimeList.length === 0) return;

    container.innerHTML = featuredAnimeList.map((anime, idx) => `
      <div class="hero-slide ${idx === 0 ? 'active' : ''}" data-index="${idx}" data-anime-id="${anime.id}">
        <div class="hero-bg hero-bg-desktop">
          <img src="${anime.banner || anime.poster}" alt="${anime.title}" fetchpriority="high" decoding="async" referrerpolicy="no-referrer" />
          <div class="hero-gradient"></div>
        </div>
        <div class="hero-bg hero-bg-mobile">
          <img src="${anime.poster}" alt="${anime.title}" fetchpriority="high" decoding="async" referrerpolicy="no-referrer" />
          <div class="hero-gradient hero-gradient-mobile"></div>
        </div>
        <div class="hero-content">
          <div class="hero-info-box">
            <div class="hero-badges">
              <span class="badge badge-king">FEATURED</span>
              <span class="badge badge-rating">★ ${anime.rating || '8.5'}</span>
              <span class="badge badge-hd">${anime.type || 'TV Series'}</span>
            </div>
            <h1 class="hero-title">${anime.title}</h1>
            <p class="hero-japanese-title">${anime.japaneseTitle || ''}</p>
            <p class="hero-synopsis">${anime.synopsis || ''}</p>
            <div class="hero-actions desktop-only">
              <a href="#anime/${anime.id}" class="btn btn-primary detail-view-btn" data-anime-id="${anime.id}">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                ${anime.type === 'Movie' ? 'WATCH / DOWNLOAD MOVIE' : 'START STREAMING S1 E1'}
              </a>
              <button class="btn btn-secondary watchlist-toggle-btn" data-anime-id="${anime.id}">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="${StorageService.isInWatchlist(anime.id) ? 'var(--cr-accent-gold)' : 'none'}" stroke="currentColor" stroke-width="2">
                  <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
                </svg>
                <span>${StorageService.isInWatchlist(anime.id) ? 'IN WATCHLIST' : 'ADD TO WATCHLIST'}</span>
              </button>
              <a href="#anime/${anime.id}" class="btn btn-outline detail-view-btn" data-anime-id="${anime.id}">
                MORE DETAILS
              </a>
            </div>
          </div>
        </div>
      </div>
    `).join("");

    // Render Indicator Dots
    const indicatorContainer = document.getElementById("hero-indicators");
    if (indicatorContainer) {
      indicatorContainer.innerHTML = featuredAnimeList.map((_, idx) => `
        <div class="hero-dot ${idx === 0 ? 'active' : ''}" data-index="${idx}"></div>
      `).join("");
    }
  }

  // --------------------------------------------------------------------------
  // Language Labels Detector (Dynamic Sub / Dub formatting)
  // --------------------------------------------------------------------------
  static getLanguageLabels(anime) {
    const trackLower = String(anime?.audioTrack || "").toLowerCase();
    const badgeLower = String(anime?.audioBadge || "").toLowerCase();
    const isHindiSub = Boolean(anime?.hasHindiSub || trackLower.includes("hindi sub"));
    const isEngSub = Boolean(anime?.hasEngSub || trackLower.includes("eng sub") || trackLower.includes("english sub"));
    const isEnglishOnly = Boolean(!isEngSub && (trackLower === "english" || badgeLower === "english"));

    return {
      hindi: isHindiSub ? "Hindi Sub" : "Hindi Dub",
      original: isEnglishOnly ? "English" : (isEngSub ? "Eng Sub" : "Original Dub")
    };
  }

  // --------------------------------------------------------------------------
  // Language Badge Detector
  // --------------------------------------------------------------------------
  static getLanguageBadge(anime) {
    if (!anime) return "HINDI DUB";

    const explicitBadge = String(anime.audioBadge || "").trim().toLowerCase();
    const explicitTrack = String(anime.audioTrack || "").trim().toLowerCase();
    if (explicitBadge === "english" || explicitTrack === "english") {
      return "ENGLISH";
    }

    // 1. Explicit languages array
    if (Array.isArray(anime.languages) && anime.languages.length > 0) {
      const langs = anime.languages.map(l => String(l).toLowerCase().trim());
      const hasH = langs.includes("hindi");
      const hasO = langs.includes("original");
      if (hasH && hasO) return "MULTI-AUDIO";
      if (hasH) return "HINDI DUB";
      if (hasO) return "ORIGINAL DUB";
    }

    // 2. Explicit audioBadge
    if (anime.audioBadge) {
      const b = String(anime.audioBadge).toLowerCase();
      if (b.includes("multi")) return "MULTI-AUDIO";
      if (b.includes("hindi")) return "HINDI DUB";
      if (b.includes("original") || b.includes("sub") || b.includes("jap")) return "ORIGINAL DUB";
    }

    // 3. Scan episode / season download links
    const allEpisodes = (anime.seasons || []).flatMap(s => s.episodes || []).concat(anime.episodes || []);
    let hasHindi = false;
    let hasOrig = false;
    for (const ep of allEpisodes) {
      if (ep.downloadLinks?.hindi || (ep.downloadUrl && !ep.downloadLinks?.original)) hasHindi = true;
      if (ep.downloadLinks?.original) hasOrig = true;
    }
    if (hasHindi && hasOrig) return "MULTI-AUDIO";
    if (hasHindi) return "HINDI DUB";
    if (hasOrig) return "ORIGINAL DUB";

    return anime.hasDub !== false ? "HINDI DUB" : "ORIGINAL DUB";
  }

  // --------------------------------------------------------------------------
  // Anime Card
  // --------------------------------------------------------------------------
  static renderAnimeCard(anime) {
    const langBadge = UIRenderer.getLanguageBadge(anime);

    return `
      <a href="#anime/${anime.id}" class="anime-card" data-anime-id="${anime.id}">
        <div class="anime-card-poster">
          <img src="${anime.poster}" alt="${anime.title}" width="300" height="450" loading="lazy" decoding="async" referrerpolicy="no-referrer" onload="this.classList.add('loaded'); this.parentElement?.classList.add('has-loaded');" onerror="this.onerror=null; this.src=window.FALLBACK_POSTER; this.classList.add('loaded'); this.parentElement?.classList.add('has-loaded');" />
          <div class="card-lang-badge">${langBadge}</div>
          <div class="anime-card-overlay-btn" title="View Episodes">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
          </div>
        </div>
        <div class="anime-card-body">
          <h4 class="anime-card-title" title="${anime.title}">${anime.title}</h4>
        </div>
      </a>
    `;
  }

  // --------------------------------------------------------------------------
  // Continue Watching Shelf
  // --------------------------------------------------------------------------
  static renderContinueWatching(containerId = "continue-shelf-track") {
    const container = document.getElementById(containerId);
    const wrapper = document.getElementById("continue-shelf-section");
    if (!container || !wrapper) return;

    try {
      const history = StorageService.getWatchHistory();
      if (!history || history.length === 0) {
        wrapper.style.display = "none";
        return;
      }

      const validItems = history.filter(item => getAnimeById(item.animeId));
      if (validItems.length === 0) {
        wrapper.style.display = "none";
        return;
      }

      wrapper.style.display = "block";
      container.innerHTML = validItems.slice(0, 10).map(item => {
        const anime = getAnimeById(item.animeId);
        if (!anime) return "";
        const isMovie = anime.type === "Movie";
        let ep = anime.episodes?.find(e => e.number === item.episodeNumber);
        if (!ep && anime.seasons) {
          const season = anime.seasons.find(s => s.number === (item.seasonNumber || 1)) || anime.seasons[0];
          ep = season?.episodes?.find(e => e.number === item.episodeNumber);
        }
        if (!ep) {
          ep = { number: item.episodeNumber, title: `Episode ${item.episodeNumber}` };
        }
        const progressLabel = item.percent > 0 ? `${item.percent}% watched` : "Watching";
        const progressWidth = item.percent > 0 ? item.percent : 100;
        const progressColor = item.percent > 0 ? "" : "background: var(--cr-accent-blue, #2563eb);";
        const thumbSrc = ep?.thumbnail || anime.banner || anime.poster;
        return `
          <a href="#stream/${anime.id}/${item.episodeNumber}?s=${item.seasonNumber || 1}&mode=download" class="continue-card play-episode-btn" data-anime-id="${anime.id}" data-ep="${item.episodeNumber}" data-season="${item.seasonNumber || 1}">
            <div class="continue-thumb">
              <img src="${thumbSrc}" alt="${anime.title}" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.onerror=null; this.src=window.FALLBACK_THUMB;" />
              <div class="continue-play-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
              </div>

            </div>
            <div class="continue-body">
              <h4 class="continue-title">${anime.title}</h4>
              <div class="continue-sub">
                <span>${isMovie ? 'Full Movie' : `Episode ${item.episodeNumber}`}</span>
                <span>${progressLabel}</span>
              </div>
            </div>
          </a>
        `;
      }).join("");
    } catch (err) {
      console.warn("Continue watching render error:", err);
      wrapper.style.display = "none";
    }
  }

  // --------------------------------------------------------------------------
  // Shelf Carousels
  // --------------------------------------------------------------------------
  static renderShelf(containerId, animeList) {
    const container = document.getElementById(containerId);
    if (!container || !animeList) return;
    container.innerHTML = animeList.map(anime => this.renderAnimeCard(anime)).join("");
  }

  // --------------------------------------------------------------------------
  // Anime Detail View & Episode Playlist
  // --------------------------------------------------------------------------
  // --------------------------------------------------------------------------
  // Anime Detail View & Episode Playlist
  // --------------------------------------------------------------------------
  static renderEpisodesListHtml(anime, season, mode = "download", lang = "hindi") {
    if (!season) return "";

    const hasCatalogEpisodes = Boolean(anime.totalEpisodes > 0 || anime.episodeCount > 0);
    const isActuallyFullyLoaded = Boolean(
      anime.isFullyLoaded || 
      (anime.seasons && anime.seasons.some(s => s.episodes && s.episodes.length > 0)) || 
      (anime.episodes && anime.episodes.length > 0)
    );

    // If still loading full details and this anime is known to have episodes, show shimmer skeleton!
    if (!isActuallyFullyLoaded && (!season.episodes || season.episodes.length === 0) && hasCatalogEpisodes) {
      return `
        <div class="ep-skeleton-wrap">
          <div class="ep-skeleton-status">
            <div class="ep-skeleton-spinner"></div>
            <span>Loading episodes & direct download links...</span>
          </div>
          ${[1, 2, 3, 4, 5, 6].map(i => `
            <div class="episode-row-item ep-skeleton-row">
              <div class="ep-row-thumb ep-skeleton-box"></div>
              <div class="ep-row-content">
                <div class="ep-skeleton-bar ep-skeleton-bar-short"></div>
                <div class="ep-skeleton-bar ep-skeleton-bar-long"></div>
              </div>
              <div class="ep-row-action">
                <div class="ep-skeleton-btn"></div>
              </div>
            </div>
          `).join("")}
        </div>
      `;
    }

    if (season.isComingSoon || !season.episodes || season.episodes.length === 0) {
      return `
        <div class="season-coming-soon-card">
          <div class="coming-soon-icon">⏳</div>
          <h3 class="coming-soon-title">${season.title || 'Season'} is Coming Soon</h3>
          <p class="coming-soon-desc">
            Our team is actively monitoring official release schedules and preparing full 1080p Multi-Audio episodes for <strong>${anime.title}</strong>. Check back soon!
          </p>
          <span class="badge badge-gold-pill">Status: In Production / Announced</span>
        </div>
      `;
    }

    const sNum = season.number || 1;
    const isMovie = anime.type === "Movie";
    const isNoSeason = Boolean(anime.hasNoSeason || anime.id === "black-clover-171-183");
    const langLabels = UIRenderer.getLanguageLabels(anime);

    return season.episodes.map(ep => {
      const epDl = ep.downloadLinks || {};
      const epHasHindi = Boolean(epDl.hindi || (ep.downloadUrl && !epDl.original));
      const epHasOriginal = Boolean(epDl.original);

      let epLang = lang;
      if (lang === "original" && !epHasOriginal && epHasHindi) {
        epLang = "hindi";
      } else if (lang === "hindi" && !epHasHindi && epHasOriginal) {
        epLang = "original";
      }
      const epIsOriginal = epLang === "original";
      const epHasWatch = Boolean(ep.watchLinks && Object.values(ep.watchLinks).some(Boolean));
      const rowMode = (mode === "watch" && epHasWatch) ? "watch" : "download";
      const isRowWatch = rowMode === "watch";
      const dlIconSvg = `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM17 13l-5 5-5-5h3V9h4v4h3z"/></svg>`;
      const playIconSvg = `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>`;

      return `
      <a href="#stream/${anime.id}/${ep.number}?s=${sNum}&mode=${rowMode}&lang=${epLang}" class="episode-row-item play-episode-btn" data-anime-id="${anime.id}" data-ep="${ep.number}" data-season="${sNum}" data-mode="${rowMode}" data-lang="${epLang}">
        <div class="ep-row-thumb">
          <img src="${ep.thumbnail || anime.poster}" alt="${ep.title}" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.onerror=null; this.src=window.FALLBACK_THUMB;" />
          <span class="ep-row-runtime">${ep.runtime || (isMovie ? '1h 45m' : '24m')}</span>
          <div class="ep-row-play-overlay">
            ${isRowWatch
              ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>`
              : `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM17 13l-5 5-5-5h3V9h4v4h3z"/></svg>`}
          </div>
        </div>
        <div class="ep-row-content">
          <div class="ep-row-title-line">
            <span class="ep-badge-gold">${isMovie ? 'Full Feature' : (isNoSeason ? `EP ${ep.number}` : `S${sNum}-E${ep.number}`)}</span>
            <span class="ep-row-title">${isMovie ? (ep.title && !ep.title.includes('Episode') ? ep.title : `${anime.title} (Main Movie)`) : ep.title}</span>
            <span class="ep-lang-pill ${epIsOriginal ? 'lang-original' : 'lang-hindi'}">${epIsOriginal ? langLabels.original : langLabels.hindi}</span>
          </div>
        </div>
        <div class="ep-row-action">
          <div class="btn-watch-row ${isRowWatch ? 'btn-watch-action' : 'btn-download-action'}">
            ${isRowWatch ? playIconSvg : dlIconSvg}
            <span>${isRowWatch ? (isMovie ? 'Watch Movie' : 'Watch') : (isMovie ? 'Download Movie' : 'Download')}</span>
          </div>
        </div>
      </a>
    `;
    }).join("");
  }

  static renderAnimeDetail(anime, initialSeasonNum = 1, targetEpNum = 0) {
    const detailContainer = document.getElementById("detail-view");
    if (!detailContainer || !anime) return;

    const inWatchlist = StorageService.isInWatchlist(anime.id);
    const isMovie = anime.type === "Movie";
    const isNoSeason = Boolean(anime.hasNoSeason || anime.id === "black-clover-171-183");
    let seasons = (anime.seasons && anime.seasons.length > 0) 
      ? anime.seasons 
      : null;

    if (!seasons) {
      const sCount = anime.seasonCount || 1;
      seasons = Array.from({ length: sCount }, (_, idx) => ({
        number: idx + 1,
        title: `Season ${idx + 1}`,
        airDate: anime.season || anime.year || '2024',
        episodes: []
      }));
    }

    const targetSeasonIdx = seasons.findIndex(s => s.number === parseInt(initialSeasonNum, 10));
    const initialIdx = targetSeasonIdx !== -1 ? targetSeasonIdx : 0;
    let currentSeason = seasons[initialIdx];
    let currentMode = "download"; // Default option requested by user

    // Save session state for seamless return
    sessionStorage.setItem(`shinobi_last_season_${anime.id}`, currentSeason.number);
    if (targetEpNum > 0) {
      sessionStorage.setItem(`shinobi_last_ep_${anime.id}`, targetEpNum);
    }

    // Helper to evaluate available languages for a specific season
    const getSeasonLanguages = (season) => {
      const set = new Set();
      const eps = season?.episodes || [];
      for (const ep of eps) {
        const dl = ep.downloadLinks || {};
        if (dl.hindi || (ep.downloadUrl && !dl.original)) {
          set.add("hindi");
        }
        if (dl.original) {
          set.add("original");
        }
      }
      // Fallback for anime where episodes have raw downloadUrl without downloadLinks keys
      if (set.size === 0 && eps.some(ep => ep.downloadUrl)) {
        if (Array.isArray(anime.languages) && anime.languages.length > 0) {
          anime.languages.forEach(l => set.add(String(l).toLowerCase().trim()));
        } else {
          set.add("hindi");
        }
      }
      return Array.from(set);
    };

    const langLabels = UIRenderer.getLanguageLabels(anime);
    const getLanguageToggleHtml = (season, activeLang) => {
      const langs = getSeasonLanguages(season);
      const hasH = langs.includes("hindi");
      const hasO = langs.includes("original");

      // Strictly only display audio toggle buttons when BOTH dubs are actually available and linked for this season!
      // If a season only has one dub (or neither has links), omit the toggle options completely.
      if (hasH && hasO) {
        return `
          <button class="lang-toggle-btn ${activeLang === 'hindi' ? 'active' : ''}" data-lang="hindi" type="button">
            <span class="lang-text">${langLabels.hindi}</span>
          </button>
          <button class="lang-toggle-btn ${activeLang === 'original' ? 'active' : ''}" data-lang="original" type="button">
            <span class="lang-text">${langLabels.original}</span>
          </button>
        `;
      }
      return "";
    };

    const seasonLangs = getSeasonLanguages(currentSeason);
    const seasonHasHindi = seasonLangs.includes("hindi");
    const seasonHasOriginal = seasonLangs.includes("original");

    // Default language is hindi if available in this season, otherwise original, otherwise hindi
    let currentLanguage = seasonHasHindi ? "hindi" : (seasonHasOriginal ? "original" : "hindi");

    const hasDownload = !currentSeason.isComingSoon && anime.hasDownload !== false;
    const hasWatchOptions = Boolean(
      anime.hasWatchLinks ||
      seasons.some(s => (s.episodes || []).some(e => e.watchLinks && Object.values(e.watchLinks).some(Boolean)))
    );
    const hasWatch = !currentSeason.isComingSoon && hasWatchOptions;
    const heroEpNum = targetEpNum > 0 ? targetEpNum : (currentSeason.episodes?.[0]?.number || 1);

    detailContainer.innerHTML = `
      <div class="detail-hero" style="background-image: url('${anime.banner || anime.poster}');">
        <div class="page-container">
          <div class="detail-back-bar">
            <button type="button" class="btn-detail-back" id="anime-detail-back-btn" title="Go Back">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <line x1="19" y1="12" x2="5" y2="12"></line>
                <polyline points="12 19 5 12 12 5"></polyline>
              </svg>
              <span>Back</span>
            </button>
          </div>
          <div class="detail-hero-content">
            <div class="detail-poster-wrapper">
              <img src="${anime.poster}" alt="${anime.title}" fetchpriority="high" decoding="async" referrerpolicy="no-referrer" onerror="this.onerror=null; this.src=window.FALLBACK_POSTER;" />
            </div>
            <div class="detail-main-info">
              <h1 class="detail-title">${anime.title}</h1>
              <p class="detail-sub-title">${anime.japaneseTitle || ''}</p>
              <div class="detail-meta-row">
                <span class="badge badge-rating">★ ${anime.rating || '8.5'}</span>
                <span class="detail-meta-dot"></span>
                <span>${anime.season || anime.year || '2024'}</span>
                <span class="detail-meta-dot"></span>
                <span>${anime.studio || 'Animation Studio'}</span>
              </div>
              <div class="detail-genres">
                ${(anime.genres || []).map(g => `<span class="genre-tag">${g}</span>`).join("")}
              </div>
              <p class="detail-synopsis">${anime.synopsis || ''}</p>
              <div class="detail-actions">
                <a href="#stream/${anime.id}/${heroEpNum}?s=${currentSeason.number}&mode=download&lang=${currentLanguage}" class="btn btn-primary play-episode-btn" data-anime-id="${anime.id}" data-ep="${heroEpNum}" data-season="${currentSeason.number}" data-mode="download" data-lang="${currentLanguage}">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM17 13l-5 5-5-5h3V9h4v4h3z"/></svg>
                  ${isMovie ? 'DOWNLOAD FULL MOVIE' : `DOWNLOAD EPISODE ${heroEpNum}`}
                </a>
                ${hasWatch ? `
                  <a href="#stream/${anime.id}/${heroEpNum}?s=${currentSeason.number}&mode=watch&lang=${currentLanguage}" class="btn btn-watch-hero play-episode-btn" data-anime-id="${anime.id}" data-ep="${heroEpNum}" data-season="${currentSeason.number}" data-mode="watch" data-lang="${currentLanguage}">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                    ${isMovie ? 'WATCH ONLINE' : `WATCH EPISODE ${heroEpNum}`}
                  </a>
                ` : ''}
                <button class="btn btn-secondary watchlist-toggle-btn" data-anime-id="${anime.id}">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="${inWatchlist ? 'var(--cr-accent-gold)' : 'none'}" stroke="currentColor" stroke-width="2">
                    <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
                  </svg>
                  <span>${inWatchlist ? 'IN WATCHLIST' : 'ADD TO WATCHLIST'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="page-container">

        <!-- Interactive Season Header Bar -->
        <div class="season-header-bar" style="margin-top: 16px;">
          ${isMovie ? `
            <div class="movie-pill-box" style="display: flex; align-items: center; gap: 8px; background: rgba(255,255,255,0.06); padding: 8px 20px; border-radius: 9999px; border: 1px solid rgba(255,255,255,0.12);">
              <span style="font-weight: 700; color: #fff; font-size: 0.95rem;">🎬 Full Feature Film</span>
            </div>
          ` : (isNoSeason ? '' : `
            <div class="season-dropdown-wrapper" id="season-dropdown-wrapper">
              <button class="season-pill-box" id="season-select-btn" type="button" title="${seasons.length > 1 ? 'Switch Anime Season' : (currentSeason.title || 'Season 1')}">
                <span class="season-name" id="current-season-label">${currentSeason.title}</span>
                ${seasons.length > 1 ? '<span class="season-arrow" id="season-arrow-icon">▼</span>' : ''}
              </button>
              ${seasons.length > 1 ? `
              <div class="season-dropdown-menu" id="season-dropdown-menu">
                ${seasons.map((s, idx) => `
                  <div class="season-menu-option ${idx === initialIdx ? 'active' : ''} ${s.isComingSoon ? 'coming-soon' : ''}" data-season-idx="${idx}">
                    <div class="season-option-left">
                      <span class="season-option-title">${s.title}</span>
                      <span class="season-option-meta">${s.isComingSoon ? 'Coming Soon...' : `${s.airDate || ''} • ${s.episodes?.length || 0} Episodes`}</span>
                    </div>
                    ${s.isComingSoon ? '<span class="badge-coming-soon">Coming Soon...</span>' : ''}
                    ${idx === initialIdx ? '<span class="season-check-icon">✓</span>' : ''}
                  </div>
                `).join("")}
              </div>
              ` : ''}
            </div>
          `)}

          <!-- Multi-Language Audio Selector (Only rendered when BOTH dubs are available for the selected season) -->
          <div class="language-toggle-group" id="language-toggle-group" title="Select Audio Language" style="${seasonHasHindi && seasonHasOriginal ? '' : 'display: none;'}">
            ${getLanguageToggleHtml(currentSeason, currentLanguage)}
          </div>

          <!-- Mode Toggle Group (Download & Watch Option) -->
          <div class="episode-mode-toggle-group" id="episode-mode-toggle-group">
            <button class="mode-toggle-btn active ${!hasDownload ? 'disabled-option' : ''}" data-mode="download" type="button" id="mode-toggle-download" title="Direct Download Mode">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM17 13l-5 5-5-5h3V9h4v4h3z"/>
              </svg>
              <span>Download</span>
              <span class="mode-tiny-tag mode-download-coming-soon" style="display: ${hasDownload ? 'none' : 'inline-block'};">coming soon</span>
            </button>
            ${hasWatch ? `
              <button class="mode-toggle-btn" data-mode="watch" type="button" id="mode-toggle-watch" title="Watch Online Links">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z"/>
                </svg>
                <span>Watch</span>
              </button>
            ` : ''}
          </div>
        </div>

        <!-- Episodes Playlist Container -->
        <div class="episodes-playlist-stack" id="episodes-playlist-stack">
          ${this.renderEpisodesListHtml(anime, currentSeason, currentMode, currentLanguage)}
        </div>
      </div>
    `;

    // Elements
    const selectBtn = document.getElementById("season-select-btn");
    const dropdownWrapper = document.getElementById("season-dropdown-wrapper");
    const dropdownMenu = document.getElementById("season-dropdown-menu");
    const seasonLabel = document.getElementById("current-season-label");
    const episodesStack = document.getElementById("episodes-playlist-stack");
    const downloadToggleBtn = document.getElementById("mode-toggle-download");
    const watchToggleBtn = document.getElementById("mode-toggle-watch");
    const downloadComingSoonTag = document.querySelector(".mode-download-coming-soon");
    const langToggleGroup = document.getElementById("language-toggle-group");

    // Helper to refresh episode playlist
    const refreshPlaylist = () => {
      if (episodesStack) {
        episodesStack.innerHTML = UIRenderer.renderEpisodesListHtml(anime, currentSeason, currentMode, currentLanguage);
      }
    };

    // Multi-Language Toggle Listener
    const bindLanguageToggleListeners = () => {
      if (!langToggleGroup) return;
      langToggleGroup.querySelectorAll(".lang-toggle-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const selectedLang = btn.dataset.lang || "hindi";
          if (selectedLang === currentLanguage) return;
          currentLanguage = selectedLang;

          langToggleGroup.querySelectorAll(".lang-toggle-btn").forEach(b => b.classList.remove("active"));
          btn.classList.add("active");

          // Update hero action buttons data-lang
          detailContainer.querySelectorAll(".detail-actions .play-episode-btn").forEach(heroPlayBtn => {
            heroPlayBtn.dataset.lang = currentLanguage;
          });

          refreshPlaylist();
        });
      });
    };

    bindLanguageToggleListeners();

    // Download Mode Click
    downloadToggleBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      currentMode = "download";
      downloadToggleBtn.classList.add("active");
      watchToggleBtn?.classList.remove("active");
      refreshPlaylist();
    });

    // Watch Mode Click
    watchToggleBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      currentMode = "watch";
      watchToggleBtn.classList.add("active");
      downloadToggleBtn?.classList.remove("active");
      refreshPlaylist();
    });

    // Season Dropdown Toggle
    selectBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      dropdownWrapper?.classList.toggle("open");
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest("#season-dropdown-wrapper")) {
        dropdownWrapper?.classList.remove("open");
      }
    });

    // Season Selection
    dropdownMenu?.querySelectorAll(".season-menu-option").forEach(opt => {
      opt.addEventListener("click", (e) => {
        e.stopPropagation();
        const idx = parseInt(opt.dataset.seasonIdx, 10);
        const selectedSeason = seasons[idx];
        if (!selectedSeason) return;

        currentSeason = selectedSeason;

        // Update language state and toggle buttons for the newly selected season
        const newSeasonLangs = getSeasonLanguages(currentSeason);
        const newHasHindi = newSeasonLangs.includes("hindi");
        const newHasOriginal = newSeasonLangs.includes("original");

        // If the previously selected language is not available in the new season, auto-switch
        if (currentLanguage === "original" && !newHasOriginal && newHasHindi) {
          currentLanguage = "hindi";
        } else if (currentLanguage === "hindi" && !newHasHindi && newHasOriginal) {
          currentLanguage = "original";
        }

        // Re-render language toggle group
        if (langToggleGroup) {
          if (newHasHindi && newHasOriginal) {
            langToggleGroup.style.display = "inline-flex";
            langToggleGroup.innerHTML = getLanguageToggleHtml(currentSeason, currentLanguage);
            bindLanguageToggleListeners();
          } else {
            langToggleGroup.style.display = "none";
            langToggleGroup.innerHTML = "";
          }
        }

        dropdownMenu.querySelectorAll(".season-menu-option").forEach(o => {
          o.classList.remove("active");
          o.querySelector(".season-check-icon")?.remove();
        });
        opt.classList.add("active");
        if (!opt.querySelector(".season-check-icon")) {
          const check = document.createElement("span");
          check.className = "season-check-icon";
          check.textContent = "✓";
          opt.appendChild(check);
        }

        if (seasonLabel) seasonLabel.textContent = selectedSeason.title;

        // Update Coming Soon indicators on mode buttons if season is unreleased
        const isSeasonComingSoon = selectedSeason.isComingSoon === true;
        if (downloadComingSoonTag) {
          downloadComingSoonTag.style.display = isSeasonComingSoon ? 'inline-block' : 'none';
        }

        refreshPlaylist();

        // Update session storage and URL state
        sessionStorage.setItem(`shinobi_last_season_${anime.id}`, currentSeason.number);
        try {
          history.replaceState(null, "", `#anime/${anime.id}?s=${currentSeason.number}`);
        } catch (err) {}

        const heroPlayBtn = detailContainer.querySelector(".play-episode-btn");
        if (heroPlayBtn) {
          heroPlayBtn.dataset.lang = currentLanguage;
          if (!isMovie) {
            heroPlayBtn.dataset.season = currentSeason.number;
            const firstEpNum = currentSeason.episodes?.[0]?.number || 1;
            heroPlayBtn.dataset.ep = firstEpNum;
            const heroTextNode = Array.from(heroPlayBtn.childNodes).find(n => n.nodeType === Node.TEXT_NODE && n.nodeValue.trim());
            if (heroTextNode) {
              heroTextNode.nodeValue = ` DOWNLOAD EPISODE ${firstEpNum}`;
            }
          }
        }

        dropdownWrapper?.classList.remove("open");
      });
    });

    // Auto-scroll to episode if targetEpNum was passed
    if (targetEpNum > 0) {
      setTimeout(() => {
        const epRow = detailContainer.querySelector(`.episode-row-item[data-ep="${targetEpNum}"]`);
        if (epRow) {
          epRow.scrollIntoView({ behavior: "smooth", block: "center" });
          epRow.classList.add("highlight-last-active");
        }
      }, 180);
    }
  }

  // --------------------------------------------------------------------------
  // Dedicated Episode Download Page & Stream View
  // --------------------------------------------------------------------------
  static renderTelegramStreamView(anime, epNum = 1, seasonNum = 1, mode = "download", lang = "hindi") {
    const container = document.getElementById("stream-view");
    if (!container || !anime) return;

    const isMovie = anime.type === "Movie";

    const sNum = parseInt(seasonNum, 10) || 1;
    const seasons = anime.seasons || [];
    const currentSeason = seasons.find(s => s.number === sNum) || seasons[0];
    const eps = currentSeason?.episodes || anime.episodes || [];
    const currentEpIndex = eps.findIndex(e => e.number === parseInt(epNum, 10));
    const ep = currentEpIndex !== -1 ? eps[currentEpIndex] : { number: parseInt(epNum, 10) || 1, title: `Episode ${epNum}` };
    const isNoSeason = Boolean(anime.hasNoSeason || anime.id === "black-clover-171-183");
    const langLabels = UIRenderer.getLanguageLabels(anime);

    const prevEp = currentEpIndex > 0 ? eps[currentEpIndex - 1] : null;
    const nextEp = currentEpIndex >= 0 && currentEpIndex < eps.length - 1 ? eps[currentEpIndex + 1] : null;

    // Save session state for seamless back navigation
    sessionStorage.setItem(`shinobi_last_season_${anime.id}`, sNum);
    sessionStorage.setItem(`shinobi_last_ep_${anime.id}`, ep.number);

    // Telegram is ONLY enabled if explicitly tagged as added from Telegram
    const hasTelegram = Boolean(ep.hasTelegram || ep.telegramFileId || anime.hasTelegram);
    const deepLinkKey = sNum > 1 ? `${anime.id}_s${sNum}_ep${ep.number}` : `${anime.id}_ep${ep.number}`;

    // Determine available languages specifically for this episode
    const dlLinks = ep.downloadLinks || {};
    let hasHindi = Boolean(dlLinks.hindi || (ep.downloadUrl && !dlLinks.original));
    let hasOriginal = Boolean(dlLinks.original);

    // Fallback if episode has raw downloadUrl without downloadLinks keys
    if (!hasHindi && !hasOriginal && ep.downloadUrl) {
      if (Array.isArray(anime.languages) && anime.languages.includes("original") && !anime.languages.includes("hindi")) {
        hasOriginal = true;
      } else {
        hasHindi = true;
      }
    }

    let currentLang = lang || (hasHindi ? "hindi" : (hasOriginal ? "original" : "hindi"));
    if (currentLang === "original" && !hasOriginal && hasHindi) {
      currentLang = "hindi";
    } else if (currentLang === "hindi" && !hasHindi && hasOriginal) {
      currentLang = "original";
    }

    // Direct download link (Single High Quality option supporting language tracks)
    const getActiveDlUrl = (l) => {
      if (dlLinks && dlLinks[l]) return dlLinks[l];
      if (l === "hindi" && dlLinks && dlLinks.original && !dlLinks.hindi) return "";
      if (l === "original" && dlLinks && dlLinks.hindi && !dlLinks.original) return "";
      return dlLinks["1080p"] || dlLinks["720p"] || dlLinks["480p"] || ep.downloadUrl || "";
    };
    const directDlUrl = getActiveDlUrl(currentLang);
    const activeLangLabel = currentLang === "original" ? langLabels.original : langLabels.hindi;

    const qualityOrder = ["1080p", "720p", "480p"];
    const qualityMeta = {
      "1080p": { badgeClass: "res-1080", badgeText: "1080P", label: "1080p Full HD" },
      "720p": { badgeClass: "res-720", badgeText: "720P", label: "720p HD" },
      "480p": { badgeClass: "res-480", badgeText: "480P", label: "480p SD" }
    };

    const watchLinks = ep.watchLinks || {};
    const watchQualities = qualityOrder.filter(q => Boolean(watchLinks[q]));
    const hasWatchLinks = watchQualities.length > 0;

    const dlQualitiesObj = ep.downloadQualities || {};
    const dlQualities = qualityOrder.filter(q => Boolean(dlQualitiesObj[q]));

    const buildWatchSectionHtml = () => {
      if (!hasWatchLinks) return "";
      return `
        <div class="watch-options-block">
          <div class="download-section-heading watch-section-heading">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z"/>
            </svg>
            <span>Watch Online:</span>
          </div>
          <div class="download-buttons-stack">
            ${watchQualities.map(q => {
              const meta = qualityMeta[q];
              const url = watchLinks[q];
              return `
                <a href="${url}" target="_blank" rel="noopener noreferrer" class="btn-download-server watch-stream-btn" data-quality="${q}">
                  <div class="server-btn-left">
                    <span class="server-badge ${meta.badgeClass}">${meta.badgeText}</span>
                    <div class="server-details">
                      <span class="server-name">${meta.label} (${activeLangLabel})</span>
                      <span class="server-meta">Instant Online Player</span>
                    </div>
                  </div>
                  <div class="server-btn-action watch-btn-action">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                    <span>Watch</span>
                  </div>
                </a>
              `;
            }).join("")}
          </div>
        </div>
      `;
    };

    const buildDownloadSectionHtml = () => {
      const dlButtonsHtml = dlQualities.length > 0
        ? dlQualities.map(q => {
            const meta = qualityMeta[q];
            const url = dlQualitiesObj[q];
            return `
              <a href="${url}" target="_blank" rel="noopener noreferrer" class="btn-download-server direct-dl-btn" data-quality="${q}" data-url="${url}" data-has-link="true">
                <div class="server-btn-left">
                  <span class="server-badge ${meta.badgeClass}">${meta.badgeText}</span>
                  <div class="server-details">
                    <span class="server-name">${isMovie ? 'Full Movie' : `Episode ${ep.number}`} &bull; ${meta.label} (${activeLangLabel})</span>
                    <span class="server-meta">Direct Fast Download</span>
                  </div>
                </div>
                <div class="server-btn-action">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM17 13l-5 5-5-5h3V9h4v4h3z"/></svg>
                  <span>Download</span>
                </div>
              </a>
            `;
          }).join("")
        : `
          <!-- Single Download Option with Season & Episode Info -->
          <a href="${directDlUrl || 'javascript:void(0)'}" ${directDlUrl ? 'target="_blank" rel="noopener noreferrer"' : ''} class="btn-download-server direct-dl-btn single-hq-download" data-quality="High Quality" data-has-link="${Boolean(directDlUrl)}">
            <div class="server-btn-left">
              <span class="server-badge res-1080" style="background: linear-gradient(135deg, #3a86ff, #00b4d8); font-weight: 800; font-size: 0.82rem; padding: 4px 9px;">${anime.type === "Movie" ? 'MOVIE' : (isNoSeason ? `EP ${ep.number}` : `S${sNum} E${ep.number}`)}</span>
              <div class="server-details">
                <span class="server-name" id="dl-server-title" style="font-size: 0.98rem; font-weight: 700; color: #fff;">${anime.type === "Movie" ? 'Full Movie' : (isNoSeason ? `Episode ${ep.number}` : `Season ${sNum} • Episode ${ep.number}`)} (${activeLangLabel})</span>
              </div>
            </div>
            <div class="server-btn-action">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM17 13l-5 5-5-5h3V9h4v4h3z"/></svg>
              <span>Download</span>
            </div>
          </a>
        `;

      return `
        <div class="download-options-block">
          <div class="download-section-heading">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM17 13l-5 5-5-5h3V9h4v4h3z"/>
            </svg>
            <span>Download:</span>
          </div>

          <div class="download-buttons-stack">
            ${dlButtonsHtml}

            <!-- TELEGRAM OPTION: ONLY RENDERED IF ANIME WAS ACTUALLY ADDED VIA TELEGRAM -->
            ${hasTelegram ? `
              <a href="https://t.me/Auto_737_upload_bot?start=${deepLinkKey}" target="_blank" rel="noopener noreferrer" class="btn-download-server telegram-server">
                <div class="server-btn-left">
                  <img src="assets/telegram.webp" class="tg-server-icon" alt="" />
                  <div class="server-details">
                    <span class="server-name">Download via Telegram Bot</span>
                    <span class="server-meta">Instant file delivery in Telegram app</span>
                  </div>
                </div>
                <div class="server-btn-action">
                  <span>Open Bot</span>
                </div>
              </a>
            ` : ''}
          </div>
        </div>
      `;
    };

    const orderedSectionsHtml = (mode === "watch" && hasWatchLinks)
      ? `${buildWatchSectionHtml()}${buildDownloadSectionHtml()}`
      : `${buildDownloadSectionHtml()}${buildWatchSectionHtml()}`;

    container.innerHTML = `
      <div class="download-page-wrapper">
        <div class="download-page-bg" style="background-image: url('${anime.banner || anime.poster}');"></div>
        <div class="download-page-overlay"></div>

        <div class="download-card-container">
          <div class="download-hub-card">
            <!-- Header Pill -->
            <div class="download-header-pill">
              <a href="#anime/${anime.id}?s=${sNum}&ep=${ep.number}" class="dl-back-link">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>
                <span>Back</span>
              </a>
              <span class="dl-ep-tag">${anime.type === "Movie" ? "🎬 Movie" : (isNoSeason ? `Episode ${ep.number}` : `Season ${sNum} &bull; Ep ${ep.number}`)}</span>
            </div>

            <!-- Anime & Episode Preview -->
            <div class="download-anime-preview">
              <div class="download-thumb-box">
                <img src="${ep.thumbnail || anime.poster}" alt="${ep.title}" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.onerror=null; this.src=window.FALLBACK_THUMB;" />
                <span class="dl-thumb-runtime">${ep.runtime || (anime.type === "Movie" ? '1h 45m' : '24m')}</span>
              </div>
              <div class="download-anime-meta">
                <h3 class="download-ep-title">${anime.type === "Movie" ? `${anime.title} (Full Movie)` : (ep.title && !ep.title.toLowerCase().startsWith('episode') ? `Episode ${ep.number}: ${ep.title}` : `Episode ${ep.number}`)}</h3>
              </div>
            </div>

            <!-- Direct Download & Watch Servers Stack -->
            <div class="download-servers-section">
              <!-- Audio Track Selector on Download Card -->
              <div class="dl-lang-selector-box">
                <span class="dl-lang-label">🎧 Audio Track:</span>
                <div class="language-toggle-group" id="stream-lang-toggle">
                  ${hasHindi && hasOriginal ? `
                    <button class="lang-toggle-btn ${currentLang === 'hindi' ? 'active' : ''}" data-lang="hindi" type="button">
                      <span class="lang-text">${langLabels.hindi}</span>
                    </button>
                    <button class="lang-toggle-btn ${currentLang === 'original' ? 'active' : ''}" data-lang="original" type="button">
                      <span class="lang-text">${langLabels.original}</span>
                    </button>
                  ` : (hasHindi ? `
                    <button class="lang-toggle-btn active single-lang" data-lang="hindi" type="button" style="cursor: default;">
                      <span class="lang-text">${langLabels.hindi}</span>
                    </button>
                  ` : `
                    <button class="lang-toggle-btn active single-lang" data-lang="original" type="button" style="cursor: default;">
                      <span class="lang-text">${langLabels.original}</span>
                    </button>
                  `)}
                </div>
              </div>

              ${orderedSectionsHtml}
            </div>

            <!-- Episode Navigation Footer -->
            <div class="download-nav-footer">
              ${anime.type === "Movie" ? `
                <a href="#anime/${anime.id}?s=1&ep=1" class="btn-ep-nav-all" style="flex: 1; text-align: center;">&larr; Back to Movie Details</a>
              ` : `
                ${prevEp ? `<a href="#stream/${anime.id}/${prevEp.number}?s=${sNum}&mode=download&lang=${currentLang}" class="btn-ep-nav">&larr; Ep ${prevEp.number}</a>` : `<span></span>`}
                <a href="#anime/${anime.id}?s=${sNum}&ep=${ep.number}" class="btn-ep-nav-all">All Episodes (${currentSeason.title})</a>
                ${nextEp ? `<a href="#stream/${anime.id}/${nextEp.number}?s=${sNum}&mode=download&lang=${currentLang}" class="btn-ep-nav">Ep ${nextEp.number} &rarr;</a>` : `<span></span>`}
              `}
            </div>
          </div>
        </div>
      </div>
    `;

    // Language Switcher on Download Card
    const streamLangToggle = container.querySelector("#stream-lang-toggle");
    streamLangToggle?.querySelectorAll(".lang-toggle-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const selectedLang = btn.dataset.lang || "hindi";
        if (selectedLang === currentLang) return;
        currentLang = selectedLang;

        streamLangToggle.querySelectorAll(".lang-toggle-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        const titleEl = container.querySelector("#dl-server-title");
        const metaEl = container.querySelector("#dl-server-meta");

        if (titleEl) {
          titleEl.textContent = isMovie
            ? `Full Movie (${currentLang === 'original' ? langLabels.original : langLabels.hindi})`
            : (isNoSeason
                ? `Episode ${ep.number} (${currentLang === 'original' ? langLabels.original : langLabels.hindi})`
                : `Season ${sNum} • Episode ${ep.number} (${currentLang === 'original' ? langLabels.original : langLabels.hindi})`);
        }
        if (metaEl) {
          const epDetailText = isMovie
            ? 'Full Feature Film'
            : (ep.title && !ep.title.toLowerCase().startsWith('episode') ? ep.title : `Episode ${ep.number}`);
          const audioText = currentLang === 'original' ? `${langLabels.original} Audio + Sub` : `${langLabels.hindi} Audio`;
          metaEl.innerHTML = `${epDetailText} &bull; ${audioText}`;
        }

        // Dynamically switch download URL to active language track
        const activeUrl = btn.dataset.url || getActiveDlUrl(currentLang);
        const dlBtn = container.querySelector(".direct-dl-btn");
        if (dlBtn) {
          dlBtn.href = activeUrl || "javascript:void(0)";
          dlBtn.dataset.hasLink = Boolean(activeUrl);
          if (activeUrl) {
            dlBtn.setAttribute("target", "_blank");
            dlBtn.setAttribute("rel", "noopener noreferrer");
          } else {
            dlBtn.removeAttribute("target");
            dlBtn.removeAttribute("rel");
          }
        }
      });
    });

    // Direct Download Click Listener (2-Step Direct Ad-to-Download Gate)
    // Click 1: Opens high-CPM Adsterra Direct Link in a new tab (100% permitted, never blocked)
    // Click 2: Opens the episode download link (PixelDrain/Mega) in a new tab
    // ShinobiHub stays completely open and active in the original tab!
    container.querySelectorAll(".direct-dl-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const hasLink = btn.dataset.hasLink === "true";
        if (!hasLink) {
          e.preventDefault();
          UIRenderer.showToast("Fast Direct Server ready! Link will start download once active.", "default");
          return;
        }

        const activeUrl = btn.dataset.url || getActiveDlUrl(currentLang);
        if (!activeUrl) {
          e.preventDefault();
          UIRenderer.showToast("Direct download link is not available for this episode.", "default");
          return;
        }

        e.preventDefault();

        const adsConfig = window.SHINOBI_ADS_CONFIG;
        const adUrl = adsConfig?.adsterraDirectLink || "https://araplhn.org/4/d5d532ee1d0dbff08355fad531688de0";

        // STEP 1: First click -> Open High-CPM Adsterra Direct Link in a new tab!
        if (!btn._adUnlocked && adUrl && adsConfig?.enabled !== false) {
          btn._adUnlocked = true;

          try {
            window.open(adUrl, "_blank", "noopener,noreferrer");
          } catch (adErr) {
            console.warn("Direct link popup blocked:", adErr);
          }

          // Visual transformation: Button turns glowing green indicating download is unlocked!
          btn.classList.add("btn-unlocked");
          const actionEl = btn.querySelector(".server-btn-action");
          if (actionEl) {
            actionEl.innerHTML = `
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
              <span>Download Ready</span>
            `;
          }

          UIRenderer.showToast("⚡ Sponsor unlocked in new tab! Click button to get your file.", "success");

          // Reset unlock state after 45 seconds so subsequent downloads monetize again
          clearTimeout(btn._resetTimer);
          btn._resetTimer = setTimeout(() => {
            btn._adUnlocked = false;
            btn.classList.remove("btn-unlocked");
            if (actionEl) {
              actionEl.innerHTML = `
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM17 13l-5 5-5-5h3V9h4v4h3z"/></svg>
                <span>Download</span>
              `;
            }
          }, 45000);

          return;
        }

        // STEP 2: Second click (or ads disabled) -> Open Download link in a new tab!
        try {
          window.open(activeUrl, "_blank", "noopener,noreferrer");
        } catch (dlErr) {
          console.warn("Download tab open error, fallback to click:", dlErr);
          window.location.href = activeUrl;
        }

        UIRenderer.showToast("Opening download in a new tab...", "success");

        // After successful download click, reset button appearance smoothly
        setTimeout(() => {
          btn._adUnlocked = false;
          btn.classList.remove("btn-unlocked");
          const actionEl = btn.querySelector(".server-btn-action");
          if (actionEl) {
            actionEl.innerHTML = `
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM17 13l-5 5-5-5h3V9h4v4h3z"/></svg>
              <span>Download</span>
            `;
          }
        }, 3500);
      });
    });
  }

  // --------------------------------------------------------------------------
  // Direct Download & Adsterra Direct Link Redirect (Waiting Modal Removed)
  // --------------------------------------------------------------------------
  static openDownloadCountdownModal({ downloadUrl }) {
    const config = window.SHINOBI_ADS_CONFIG;
    const adUrl = config?.adsterraDirectLink || "https://araplhn.org/4/d5d532ee1d0dbff08355fad531688de0";

    if (adUrl && config?.enabled !== false) {
      try {
        window.open(adUrl, "_blank", "noopener,noreferrer");
      } catch (_) {}
    }

    if (downloadUrl) {
      try {
        window.open(downloadUrl, "_blank", "noopener,noreferrer");
      } catch (_) {}
    }
    return;
  }

  static _legacyDownloadModal({ downloadUrl, animeTitle, epTitle, lang, quality }) {
    const config = window.SHINOBI_ADS_CONFIG || {};
    return;
    const totalSeconds = 0;
    let secondsLeft = totalSeconds;

    const modal = document.createElement("div");
    modal.id = "download-ad-modal";
    modal.className = "dl-ad-modal-backdrop active";

    modal.innerHTML = `
      <div class="dl-ad-modal-card">
        <!-- Prominent Top Bar with Bigger Cancel X Button -->
        <div class="dl-ad-top-bar">
          <div class="dl-ad-badge-server">
            <span class="pulse-dot"></span>
            <span>Fast Cloud CDN</span>
          </div>
          <button class="dl-modal-close-x-btn" id="dl-ad-close" type="button" aria-label="Cancel and Close" title="Cancel">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="pointer-events: none;">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        <div class="dl-ad-header">
          <div class="dl-ad-icon-badge">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM17 13l-5 5-5-5h3V9h4v4h3z"/>
            </svg>
          </div>
          <div class="dl-ad-title-group">
            <h3>Preparing Direct Download</h3>
            <p class="dl-ad-subtitle">${animeTitle || 'Shinobi HUB'} &bull; ${epTitle || 'Episode'} (${lang || 'HQ'})</p>
          </div>
        </div>

        <div class="dl-ad-timer-section">
          <div class="dl-timer-circle-wrap">
            <div class="dl-timer-circle" id="dl-timer-ring">
              <span class="dl-timer-number" id="dl-timer-number">${secondsLeft}</span>
              <span class="dl-timer-unit">SEC</span>
            </div>
          </div>
          <div class="dl-timer-info">
            <div class="dl-timer-status" id="dl-status-text">${config.statusMessage || 'Preparing high-speed 1080p download link...'}</div>
            <div class="dl-progress-track">
              <div class="dl-progress-fill" id="dl-progress-bar" style="width: 100%;"></div>
            </div>
            <div class="dl-timer-meta">
              <span>⚡ Cloud Direct Server</span>
              <span>${quality || 'Full HD 1080p'}</span>
            </div>
          </div>
        </div>

        <div class="dl-ad-actions">
          <button id="dl-action-btn" class="btn-dl-locked" disabled>
            <span class="dl-btn-spinner"></span>
            <span>Download unlocks in <strong id="dl-btn-sec">${secondsLeft}</strong>s...</span>
          </button>
          <button type="button" class="btn-dl-cancel-link" id="dl-ad-cancel-bottom">✕ Cancel Download</button>
          <p class="dl-ad-guarantee">✨ Direct file link unlocks automatically once countdown finishes.</p>
        </div>
      </div>
    `;

    document.body.appendChild(modal);

    const timerNumber = modal.querySelector("#dl-timer-number");
    const btnSec = modal.querySelector("#dl-btn-sec");
    const progressBar = modal.querySelector("#dl-progress-bar");
    const statusText = modal.querySelector("#dl-status-text");
    const actionBtn = modal.querySelector("#dl-action-btn");
    const closeBtn = modal.querySelector("#dl-ad-close");

    const closeModal = (e) => {
      if (e) {
        try { e.preventDefault(); } catch (_) {}
        try { e.stopPropagation(); } catch (_) {}
      }
      if (UIRenderer._dlModalTimer) {
        clearInterval(UIRenderer._dlModalTimer);
        UIRenderer._dlModalTimer = null;
      }
      document.removeEventListener("keydown", onModalKeyDown);
      modal.classList.remove("active");
      setTimeout(() => {
        try { modal.remove(); } catch (_) {}
      }, 60);
    };

    const onModalKeyDown = (e) => {
      if (e.key === "Escape") closeModal(e);
    };
    document.addEventListener("keydown", onModalKeyDown);

    if (closeBtn) {
      closeBtn.addEventListener("click", closeModal);
      closeBtn.addEventListener("touchstart", (e) => {
        closeModal(e);
      }, { passive: false });
    }
    const cancelBottom = modal.querySelector("#dl-ad-cancel-bottom");
    if (cancelBottom) {
      cancelBottom.addEventListener("click", closeModal);
      cancelBottom.addEventListener("touchstart", (e) => {
        closeModal(e);
      }, { passive: false });
    }
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal(e);
    });

    // Start 20-second countdown
    UIRenderer._dlModalTimer = setInterval(() => {
      secondsLeft--;
      if (timerNumber) timerNumber.textContent = secondsLeft;
      if (btnSec) btnSec.textContent = secondsLeft;

      const pct = Math.max(0, (secondsLeft / totalSeconds) * 100);
      if (progressBar) progressBar.style.width = pct + "%";

      if (secondsLeft <= 0) {
        clearInterval(UIRenderer._dlModalTimer);
        UIRenderer._dlModalTimer = null;

        if (progressBar) {
          progressBar.style.width = "100%";
          progressBar.classList.add("ready");
        }
        if (statusText) {
          statusText.textContent = "🎉 Direct Download Unlocked! Enjoy your episode.";
          statusText.style.color = "#10b981";
        }
        if (timerNumber) {
          timerNumber.textContent = "✓";
          timerNumber.style.color = "#10b981";
        }

        // Transform locked button into a native direct download link
        const dlLink = document.createElement("a");
        dlLink.id = "dl-action-btn";
        dlLink.href = downloadUrl;
        dlLink.target = "_blank";
        dlLink.rel = "noopener noreferrer";
        dlLink.className = "btn-dl-ready";
        dlLink.innerHTML = `
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM17 13l-5 5-5-5h3V9h4v4h3z"/>
          </svg>
          <span>START INSTANT DOWNLOAD (1080p HQ)</span>
        `;
        if (actionBtn && actionBtn.parentNode) {
          actionBtn.parentNode.replaceChild(dlLink, actionBtn);
        }

        // Trigger Popunder ad on direct download click
        dlLink.addEventListener("click", () => {
          window.SHINOBI_ADS_CONFIG?.triggerPopunder(true);
        });

        // Auto trigger download if enabled
        if (config.autoStartDownloadOnUnlock) {
          try {
            const tempTrigger = document.createElement("a");
            tempTrigger.href = downloadUrl;
            tempTrigger.target = "_blank";
            tempTrigger.rel = "noopener noreferrer";
            document.body.appendChild(tempTrigger);
            tempTrigger.click();
            setTimeout(() => tempTrigger.remove(), 1000);
          } catch (err) {
            console.warn("Auto download blocked, user can click button", err);
          }
        }

        UIRenderer.showToast("Direct download link ready! Instant download unlocked.", "success");
      }
    }, 1000);
  }

  // --------------------------------------------------------------------------
  // Browse View
  // --------------------------------------------------------------------------
  static renderBrowseCatalog(animeList, batchSize = 48) {
    const grid = document.getElementById("browse-grid");
    const countEl = document.getElementById("browse-count");
    if (!grid) return;

    if (countEl) countEl.style.display = "none";

    // Clean up previous observer and scroll listener if active
    if (this._browseObserver) {
      this._browseObserver.disconnect();
      this._browseObserver = null;
    }
    if (this._browseScrollListener) {
      window.removeEventListener("scroll", this._browseScrollListener);
      this._browseScrollListener = null;
    }

    if (!animeList || animeList.length === 0) {
      grid.innerHTML = `
        <div class="empty-state-box" style="grid-column: 1 / -1;">
          <h3>No Anime Found</h3>
          <p>Try searching for a different anime or category.</p>
        </div>
      `;
      return;
    }

    // Render first batch of cards immediately
    let renderedCount = 0;
    const initialBatch = animeList.slice(0, batchSize);
    grid.innerHTML = initialBatch.map(anime => this.renderAnimeCard(anime)).join("");
    renderedCount = initialBatch.length;

    // Fast-mark any already loaded/cached images
    requestAnimationFrame(() => {
      grid.querySelectorAll(".anime-card-poster img:not(.loaded)").forEach(img => {
        if (img.complete && img.naturalWidth > 0) {
          img.classList.add("loaded");
          img.parentElement?.classList.add("has-loaded");
        }
      });
    });

    // If all titles fit in the initial batch, we're done
    if (renderedCount >= animeList.length) return;

    // Set up smooth infinite scroll sentinel if more titles remain
    const sentinel = document.createElement("div");
    sentinel.id = "browse-sentinel";
    sentinel.style.cssText = "grid-column: 1 / -1; height: 48px; margin: 20px 0 10px; display: flex; align-items: center; justify-content: center; cursor: pointer;";
    sentinel.innerHTML = `<span style="color: var(--cr-text-muted, #94a3b8); font-size: 0.86rem; font-weight: 600; letter-spacing: 0.03em;">Loading more titles...</span>`;
    grid.appendChild(sentinel);

    let isLoading = false;

    const cleanup = () => {
      if (sentinel && sentinel.parentNode) {
        sentinel.remove();
      }
      if (this._browseObserver) {
        this._browseObserver.disconnect();
        this._browseObserver = null;
      }
      if (this._browseScrollListener) {
        window.removeEventListener("scroll", this._browseScrollListener);
        this._browseScrollListener = null;
      }
    };

    const loadNextBatch = () => {
      if (isLoading || renderedCount >= animeList.length) return;
      isLoading = true;

      try {
        const nextBatch = animeList.slice(renderedCount, renderedCount + batchSize);
        if (nextBatch.length > 0) {
          const nextHtml = nextBatch.map(anime => this.renderAnimeCard(anime)).join("");
          sentinel.insertAdjacentHTML("beforebegin", nextHtml);
          renderedCount += nextBatch.length;

          // Check if newly rendered images are already cached
          requestAnimationFrame(() => {
            grid.querySelectorAll(".anime-card-poster img:not(.loaded)").forEach(img => {
              if (img.complete && img.naturalWidth > 0) {
                img.classList.add("loaded");
                img.parentElement?.classList.add("has-loaded");
              }
            });
          });
        }

        if (renderedCount >= animeList.length) {
          cleanup();
          return;
        }

        isLoading = false;

        // Auto-fill check: if sentinel is still near the viewport, load more immediately
        requestAnimationFrame(() => {
          if (sentinel && sentinel.isConnected) {
            const rect = sentinel.getBoundingClientRect();
            if (rect.top <= window.innerHeight + 800) {
              loadNextBatch();
            }
          }
        });
      } catch (err) {
        console.error("Browse infinite scroll error:", err);
        isLoading = false;
      }
    };

    // 1. Intersection Observer with 800px preloading margin
    this._browseObserver = new IntersectionObserver((entries) => {
      if (entries[0] && entries[0].isIntersecting) {
        loadNextBatch();
      }
    }, {
      root: null,
      rootMargin: "800px",
      threshold: 0
    });
    this._browseObserver.observe(sentinel);

    // 2. Window scroll event backup
    let scrollTicking = false;
    this._browseScrollListener = () => {
      if (!scrollTicking && renderedCount < animeList.length) {
        scrollTicking = true;
        requestAnimationFrame(() => {
          scrollTicking = false;
          if (sentinel && sentinel.isConnected) {
            const rect = sentinel.getBoundingClientRect();
            if (rect.top <= window.innerHeight + 800) {
              loadNextBatch();
            }
          }
        });
      }
    };
    window.addEventListener("scroll", this._browseScrollListener, { passive: true });

    // 3. Click-to-load backup on the sentinel
    sentinel.addEventListener("click", () => {
      loadNextBatch();
    });

    // Check if initial viewport needs more cards right away
    requestAnimationFrame(() => {
      if (sentinel && sentinel.isConnected) {
        const rect = sentinel.getBoundingClientRect();
        if (rect.top <= window.innerHeight + 800) {
          loadNextBatch();
        }
      }
    });
  }

  // --------------------------------------------------------------------------
  // Watchlist View
  // --------------------------------------------------------------------------
  static renderWatchlistView() {
    const grid = document.getElementById("watchlist-grid");
    const countEl = document.getElementById("watchlist-count");
    if (!grid) return;

    const watchlistIds = StorageService.getWatchlist();
    const list = watchlistIds.map(id => getAnimeById(id)).filter(Boolean);

    if (countEl) countEl.textContent = `${list.length} Titles`;

    if (list.length === 0) {
      grid.innerHTML = `
        <div class="empty-state-box" style="grid-column: 1 / -1;">
          <h3>Your Watchlist is Empty</h3>
          <p>Explore Shinobi HUB and click "Add to Watchlist" to save shows you love.</p>
          <a href="#browse" class="btn btn-primary">EXPLORE ALL</a>
        </div>
      `;
      return;
    }

    grid.innerHTML = list.map(anime => this.renderAnimeCard(anime)).join("");
  }

  // --------------------------------------------------------------------------
  // Watch History View
  // --------------------------------------------------------------------------
  static renderHistoryView() {
    const grid = document.getElementById("history-grid");
    const countEl = document.getElementById("history-count");
    if (!grid) return;

    const history = StorageService.getWatchHistory();
    if (countEl) countEl.textContent = `${history.length} Entries`;

    if (history.length === 0) {
      grid.innerHTML = `
        <div class="empty-state-box" style="grid-column: 1 / -1;">
          <h3>No Watch History</h3>
          <p>Shows and episodes you stream will appear here so you can easily jump back in.</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = history.map(item => {
      const anime = getAnimeById(item.animeId);
      if (!anime) return "";
      const ep = (anime.episodes || []).find(e => e.number === item.episodeNumber) || anime.episodes?.[0];
      return `
        <a href="#stream/${anime.id}/${item.episodeNumber}?s=${item.seasonNumber || 1}&mode=download" class="continue-card play-episode-btn" data-anime-id="${anime.id}" data-ep="${item.episodeNumber}">
          <div class="continue-thumb">
            <img src="${ep?.thumbnail || anime.banner || anime.poster}" alt="${anime.title}" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.onerror=null; this.src=window.FALLBACK_THUMB;" />
            <div class="continue-play-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
            </div>

          </div>
          <div class="continue-body">
            <h4 class="continue-title">${anime.title}</h4>
            <div class="continue-sub">
              <span>Episode ${item.episodeNumber}</span>
              <span>${item.percent}%</span>
            </div>
          </div>
        </a>
      `;
    }).join("");
  }
}
