document.addEventListener("DOMContentLoaded", () => {
  const currentPage = location.pathname.split("/").filter(Boolean).pop() || "";
  const nestedPages = ["About", "Group", "Products", "IRRecruit"];
  const isNestedPage = nestedPages.includes(currentPage);
  const basePath = isNestedPage ? "../" : "";

  const logoSVG = `
    <img src="${basePath}images/STDLogo.png" alt="松竹梅ホールディングス ロゴ" style="width: 44px; height: 44px; object-fit: contain; flex-shrink: 0;">
  `;

  const headerHTML = `
    <header class="site-header">
      <div class="header-inner">
        <a href="${basePath}" class="brand-logo">
          ${logoSVG}
          <div>
            <div class="brand-title-ja">松竹梅ホールディングス</div>
            <div class="brand-title-en">SHOCHIKUBAI HOLDINGS CO., LTD.</div>
          </div>
        </a>

        <nav id="globalNav" class="global-nav" aria-label="メインナビゲーション">
          <div class="nav-item">
            <a href="${basePath}" class="nav-link ${isNestedPage ? '' : 'active'}">トップ</a>
          </div>

          <div class="nav-item">
            <a href="${basePath}About/" class="nav-link ${currentPage === 'About' ? 'active' : ''}">グループ概要・理念</a>
            <div class="mega-menu">
              <div class="mega-inner">
                <div class="mega-lead">
                  <h3>グループ概要・理念</h3>
                  <p>「迷ったら、余計な方を買え。」札幌の小さな荒物屋から始まった31法人・機関の軌跡。</p>
                  <a href="${basePath}About/" class="btn-primary">概要トップへ →</a>
                </div>
                <div class="mega-links">
                  <a href="${basePath}About/#chairman" class="mega-link-card">
                    <strong>会長挨拶・姓名の由来</strong>
                    <span>松竹 梅之助（まつたけ うめのすけ）メッセージ</span>
                  </a>
                  <a href="${basePath}About/#book" class="mega-link-card">
                    <strong>会長著書『私と松竹梅』</strong>
                    <span>「大雪山の雪を売る」原点と豪華箱入り上製本</span>
                  </a>
                  <a href="${basePath}About/#history" class="mega-link-card">
                    <strong>グループ沿革・年表</strong>
                    <span>荒物屋から宇宙開発・31社コングロマリットへ</span>
                  </a>
                  <a href="${basePath}About/#ecosystem" class="mega-link-card">
                    <strong>自給自足型IT・人材戦略</strong>
                    <span>情報専門学校とSTBテックの垂直統合モデル</span>
                  </a>
                  <a href="${basePath}About/#profile" class="mega-link-card">
                    <strong>会社概要・本社アクセス</strong>
                    <span>札幌市中央区・松竹梅ビル本社情報</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div class="nav-item">
            <a href="${basePath}Group/" class="nav-link ${currentPage === 'Group' ? 'active' : ''}">事業・全31法人一覧</a>
            <div class="mega-menu">
              <div class="mega-inner">
                <div class="mega-lead">
                  <h3>7事業セグメント・31法人</h3>
                  <p>不動産・交通・宇宙開発からIT・医療・専門学校まで、全31法人・機関を網羅。</p>
                  <a href="${basePath}Group/" class="btn-primary">全31社検索へ →</a>
                </div>
                <div class="mega-links">
                  <a href="${basePath}Group/?seg=統括・シンクタンク" class="mega-link-card">
                    <strong>統括・シンクタンク</strong>
                    <span>松竹梅HD / 松竹梅総合研究所（STB総研）</span>
                  </a>
                  <a href="${basePath}Group/?seg=モビリティ・重工・宇宙" class="mega-link-card">
                    <strong>モビリティ・重工・宇宙</strong>
                    <span>UMEGA運行の松竹梅交通 / 航空宇宙科学 ほか</span>
                  </a>
                  <a href="${basePath}Group/?seg=エレクトロニクス・IT・光学" class="mega-link-card">
                    <strong>エレクトロニクス・IT・光学</strong>
                    <span>STBテック（旧ソフトコンサル）/ STBエレク ほか</span>
                  </a>
                  <a href="${basePath}Group/?seg=エンタテインメント・メディア" class="mega-link-card">
                    <strong>エンタメ・メディア</strong>
                    <span>SIEI / STBミュージック / 松竹梅出版 ほか</span>
                  </a>
                  <a href="${basePath}Group/?seg=商社・流通・物産・食品・物流" class="mega-link-card">
                    <strong>商社・流通・物産・食品</strong>
                    <span>松竹梅パラダイス（チクパラ）/ 物産・食品 ほか</span>
                  </a>
                  <a href="${basePath}Group/#umega" class="mega-link-card">
                    <strong>特別車両『UMEGA』特集</strong>
                    <span>いすゞエルガ×松竹梅天然木内装バス開発秘話</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div class="nav-item">
            <a href="${basePath}Products/" class="nav-link ${currentPage === 'Products' ? 'active' : ''}">チクパラ・商品一覧</a>
            <div class="mega-menu">
              <div class="mega-inner">
                <div class="mega-lead">
                  <h3>松竹梅パラダイス（チクパラ）</h3>
                  <p>「常識の斜め上、松竹梅のど真ん中。」Mamazon公式ストア＆北海道内3店舗。</p>
                  <a href="${basePath}Products/" class="btn-primary">商品カタログを見る →</a>
                </div>
                <div class="mega-links">
                  <a href="${basePath}Products/#catalog" class="mega-link-card">
                    <strong>Mamazon出品・取扱商品一覧</strong>
                    <span>グループ技術の結晶＆珍品アイテム（ページ切替対応）</span>
                  </a>
                  <a href="${basePath}Products/#shops" class="mega-link-card">
                    <strong>札幌本店（劇的改装オープン）</strong>
                    <span>札幌市中央区の総本山・改装ビフォーアフター</span>
                  </a>
                  <a href="${basePath}Products/#shops" class="mega-link-card">
                    <strong>札幌2号店・イオンモール苫小牧店</strong>
                    <span>買い物ついでに常識の斜め上を体験できる実店舗</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div class="nav-item">
            <a href="${basePath}IRRecruit/" class="nav-link ${currentPage === 'IRRecruit' ? 'active' : ''}">IR・採用情報</a>
          </div>
          <a href="https://mamazon.seatail.net/store/3db18d6a-d2da-4d56-b979-879444555e99" class="mobile-nav-store">Mamazon公式ストアへ →</a>
        </nav>

        <div class="header-utils">
          <a href="https://mamazon.seatail.net/store/3db18d6a-d2da-4d56-b979-879444555e99" class="btn-mamazon-header">Mamazon公式ストア</a>
        </div>
        <button type="button" class="mobile-menu-toggle" aria-label="メニューを開く" aria-expanded="false" aria-controls="globalNav">☰</button>
      </div>
    </header>
  `;

  const footerHTML = `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-col">
            <div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;">
              <div style="width:36px;height:36px;">${logoSVG}</div>
              <div>
                <div class="serif" style="color:#fff;font-weight:700;font-size:1.05rem;">松竹梅ホールディングス株式会社</div>
                <div style="font-size:0.7rem;color:#C5A059;">SHOCHIKUBAI HOLDINGS CO., LTD.</div>
              </div>
            </div>
            <p style="font-size:0.82rem;line-height:1.7;">
              〒060-0000 北海道札幌市中央区松竹梅通1-1 松竹梅ビル<br>
              スローガン：「迷ったら、余計な方を買え。」<br>
              全31法人・機関統括本部
            </p>
          </div>
          <div class="footer-col">
            <h4>グループ情報</h4>
            <ul>
              <li><a href="${basePath}About/#chairman">会長挨拶（松竹 梅之助）</a></li>
              <li><a href="${basePath}About/#book">著書『私と松竹梅』紹介</a></li>
              <li><a href="${basePath}About/#history">グループ沿革</a></li>
              <li><a href="${basePath}Group/">全31法人・機関一覧</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>コンシューマー・特別企画</h4>
            <ul>
              <li><a href="${basePath}Products/">松竹梅パラダイス（チクパラ）</a></li>
              <li><a href="${basePath}Products/#catalog">Mamazon出品アイテム一覧</a></li>
              <li><a href="${basePath}Group/#umega">いすゞ共同開発バス『UMEGA』</a></li>
              <li><a href="${basePath}About/#ecosystem">松竹梅情報専門学校・採用直結制度</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>IR・採用・その他</h4>
            <ul>
              <li><a href="${basePath}IRRecruit/#ir">IR・財務ハイライト（余剰投資方針）</a></li>
              <li><a href="${basePath}IRRecruit/#recruit">新卒・キャリア採用情報</a></li>
              <li><a href="${basePath}IRRecruit/#faq">よくあるご質問（FAQ）</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <div>常識の斜め上、松竹梅のど真ん中。</div>
          <div>&copy; 2026 SHOCHIKUBAI HOLDINGS CO., LTD. All Rights Reserved.（架空企業サイト）</div>
        </div>
      </div>
    </footer>
  `;

  const pageLoaderHTML = `
    <div id="pageLoader" class="page-loader" role="status" aria-live="polite">
      <div class="page-loader-content">
        <span class="page-loader-spinner" aria-hidden="true"></span>
        <strong class="page-loader-name">松竹梅ホールディングス</strong>
        <span class="page-loader-message">ページを読み込み中...</span>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML("afterbegin", headerHTML);
  document.body.insertAdjacentHTML("afterbegin", pageLoaderHTML);
  document.body.insertAdjacentHTML("beforeend", footerHTML);

  const pageLoader = document.getElementById("pageLoader");
  if (pageLoader) {
    const startedAt = performance.now();
    const prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const minimumVisibleTime = prefersReducedMotion ? 0 : 450;
    let isHiding = false;
    let fallbackTimer;

    const hidePageLoader = () => {
      if (isHiding) return;
      isHiding = true;
      window.clearTimeout(fallbackTimer);
      const delay = Math.max(0, minimumVisibleTime - (performance.now() - startedAt));
      window.setTimeout(() => {
        pageLoader.classList.add("is-hidden");
        pageLoader.setAttribute("aria-hidden", "true");
      }, delay);
    };

    fallbackTimer = window.setTimeout(hidePageLoader, 5000);
    if (document.readyState === "complete") {
      hidePageLoader();
    } else {
      window.addEventListener("load", hidePageLoader, { once: true });
    }
  }

  const globalNav = document.getElementById("globalNav");
  const menuToggle = document.querySelector(".mobile-menu-toggle");
  const siteHeader = document.querySelector(".site-header");
  const setMenuOpen = (isOpen) => {
    if (!globalNav || !menuToggle) return;
    globalNav.classList.toggle("is-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "メニューを閉じる" : "メニューを開く");
    menuToggle.textContent = isOpen ? "×" : "☰";
  };

  if (globalNav && menuToggle) {
    menuToggle.addEventListener("click", () => {
      setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
    });
    globalNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });
    document.addEventListener("click", (event) => {
      if (menuToggle.getAttribute("aria-expanded") === "true" && !siteHeader.contains(event.target)) {
        setMenuOpen(false);
      }
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 960) setMenuOpen(false);
    });
  }

  addFavicon(`${basePath}images/STDLogo.png`, "icon", "32x32");
  addFavicon(`${basePath}images/STDLogo.png`, "icon", "192x192");
  addFavicon(`${basePath}images/STDLogo.png`, "apple-touch-icon");
});

const addFavicon = (href, rel = "icon", sizes = "") => {
  if (document.querySelector(`link[rel="${rel}"]${sizes ? `[sizes="${sizes}"]` : ""}`)) return;
  const link = document.createElement("link");
  link.rel = rel;
  if (sizes) link.sizes = sizes;
  link.type = "image/png";
  link.href = href;
  document.head.appendChild(link);
};