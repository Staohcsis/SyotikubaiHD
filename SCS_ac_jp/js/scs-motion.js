(() => {
  'use strict';

  const addFavicon = (href, rel = 'icon', sizes = '') => {
    const selector = `link[rel="${rel}"]${sizes ? `[sizes="${sizes}"]` : ''}`;
    if (document.querySelector(selector)) return;
    const link = document.createElement('link');
    link.rel = rel;
    if (sizes) link.sizes = sizes;
    link.type = 'image/png';
    link.href = href;
    document.head.appendChild(link);
  };

  document.addEventListener('DOMContentLoaded', () => {
    // 現在の階層判定（SCS_ac_jp 直下か、その下のサブフォルダか）
    const segments = location.pathname.split('/').filter(Boolean);
    const lastSeg = segments[segments.length - 1] || '';
    const subFolders = ['courses', 'strengths', 'campus', 'opencampus'];
    const currentFolder = subFolders.includes(lastSeg) ? lastSeg : '';
    const basePath = currentFolder ? '../' : '';
    const logoPath = `${basePath}images/SCSrogo2.png`;

    const logoImgHTML = `
      <img src="${logoPath}" alt="SCS 松竹梅情報専門学校 ロゴ" style="width: 100%; height: 100%; object-fit: contain; border-radius: 10px;">
    `;

    // ファビコン設定
    addFavicon(logoPath, 'icon', '32x32');
    addFavicon(logoPath, 'icon', '192x192');
    addFavicon(logoPath, 'apple-touch-icon');

    // 1. スクロール進捗バー挿入
    const progressHTML = `
      <div class="scroll-progress" aria-hidden="true">
        <div id="scrollProgressBar" class="scroll-progress__bar"></div>
      </div>
    `;

    // 2. 共通モバイルドロワー＆ヘッダー挿入
    const headerHTML = `
      <div id="mobileDrawer" class="drawer" aria-label="モバイルメニュー">
        <div class="drawer__head">
          <strong>SCS 松竹梅情報専門学校</strong>
          <button type="button" id="closeDrawerBtn" class="drawer__close">閉じる</button>
        </div>
        <ul class="drawer__nav">
          <li><a href="${basePath}">トップページ <span>&gt;</span></a></li>
          <li><a href="${basePath}courses/">学科コース案内 <span>&gt;</span></a></li>
          <li><a href="${basePath}strengths/">資格・就職・実践力 <span>&gt;</span></a></li>
          <li><a href="${basePath}campus/">キャンパスライフ＆制度 <span>&gt;</span></a></li>
          <li><a href="${basePath}opencampus/">オープンキャンパス・入試 <span>&gt;</span></a></li>
          <li><a href="${basePath}../">松竹梅HD 公式サイトへ戻る <span>&gt;</span></a></li>
        </ul>
      </div>

      <header class="scs-header">
        <div class="scs-header__inner">
          <a href="${basePath}" class="scs-logo">
            <span class="scs-logo__mark">${logoImgHTML}</span>
            <span>
              <span class="scs-logo__name">松竹梅情報専門学校</span>
              <span class="scs-logo__sub">Syotikubai Computer School｜松竹梅HD</span>
            </span>
          </a>

          <nav class="scs-nav" aria-label="メインナビゲーション">
            <a href="${basePath}" class="${currentFolder === '' ? 'is-current' : ''}">TOP</a>
            <a href="${basePath}courses/" class="${currentFolder === 'courses' ? 'is-current' : ''}">学科コース</a>
            <a href="${basePath}strengths/" class="${currentFolder === 'strengths' ? 'is-current' : ''}">資格・就職・実践</a>
            <a href="${basePath}campus/" class="${currentFolder === 'campus' ? 'is-current' : ''}">キャンパスライフ</a>
            <a href="${basePath}opencampus/" class="${currentFolder === 'opencampus' ? 'is-current' : ''}">オーキャン・入試</a>
          </nav>

          <div class="scs-cta-group">
            <a href="${basePath}opencampus/" class="pill-btn pill-btn--oc ff-en">OPEN CAMPUS</a>
            <a href="${basePath}../IRRecruit/" class="pill-btn pill-btn--ghost">資料請求・採用</a>
          </div>

          <button type="button" id="openDrawerBtn" class="burger-btn" aria-label="メニューを開く" aria-expanded="false" aria-controls="mobileDrawer">☰</button>
        </div>
      </header>
    `;

    // 3. 共通フッター挿入
    const footerHTML = `
      <footer class="scs-footer">
        <div class="scs-footer__audience">
          <ul>
            <li><a href="${basePath}opencampus/">高校生の皆様</a></li>
            <li><a href="${basePath}opencampus/#admission">保護者の皆様</a></li>
            <li><a href="${basePath}campus/">在校生の皆様</a></li>
            <li><a href="${basePath}strengths/">企業の皆様（グループ31法人）</a></li>
            <li><a href="${basePath}../About/">松竹梅HD 理念・沿革</a></li>
          </ul>
        </div>

        <div class="scs-footer__main">
          <div>
            <div class="scs-logo">
              <span class="scs-logo__mark">${logoImgHTML}</span>
              <span>
                <span class="scs-logo__name" style="color:#fff;">松竹梅情報専門学校</span>
                <span class="scs-logo__sub" style="color:rgba(255,255,255,0.7);">https://staohcsis.github.io/SyotikubaiHD/SCS_ac_jp/</span>
              </span>
            </div>
            <p class="scs-footer__addr">
              〒060-0000 北海道札幌市中央区松竹梅通1丁目1-1（松竹梅ビル隣接キャンパス）<br>
              TEL：011-000-0000（平日 9:00〜17:30）<br>
              Mail：info@scs.ac.jp
            </p>
          </div>

          <ul class="scs-footer__grid">
            <li><a href="${basePath}">SCS トップページ</a></li>
            <li><a href="${basePath}courses/">学科コース案内</a></li>
            <li><a href="${basePath}strengths/">資格・就職・実践力</a></li>
            <li><a href="${basePath}campus/">キャンパスライフ＆制度</a></li>
            <li><a href="${basePath}opencampus/">オープンキャンパス・入試</a></li>
            <li><a href="${basePath}../">松竹梅HD 公式サイトへ戻る</a></li>
          </ul>
        </div>

        <div class="scs-footer__copy ff-en">
          Copyright &copy; 2026 SYOTIKUBAI COMPUTER SCHOOL / SYOTIKUBAI HOLDINGS CO., LTD. All rights reserved.
        </div>
      </footer>
    `;

    document.body.insertAdjacentHTML('afterbegin', progressHTML + headerHTML);
    document.body.insertAdjacentHTML('beforeend', footerHTML);

    const pageLoader = document.getElementById('scsPageLoader');
    if (pageLoader) {
      const startedAt = performance.now();
      const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const minimumVisibleTime = prefersReducedMotion ? 0 : 450;
      let isHiding = false;
      let fallbackTimer;

      const hidePageLoader = () => {
        if (isHiding) return;
        isHiding = true;
        window.clearTimeout(fallbackTimer);
        const delay = Math.max(0, minimumVisibleTime - (performance.now() - startedAt));
        window.setTimeout(() => {
          pageLoader.classList.add('is-hidden');
          pageLoader.setAttribute('aria-hidden', 'true');
        }, delay);
      };

      fallbackTimer = window.setTimeout(hidePageLoader, 5000);
      if (document.readyState === 'complete') {
        hidePageLoader();
      } else {
        window.addEventListener('load', hidePageLoader, { once: true });
      }
    }

    // 4. スクロール進捗（CSS Scroll-driven Animations非対応ブラウザ向けフォールバック）
    const progressBar = document.getElementById('scrollProgressBar');
    if (progressBar && !CSS.supports('animation-timeline: scroll()')) {
      const updateProgress = () => {
        const doc = document.documentElement;
        const maxScroll = doc.scrollHeight - doc.clientHeight;
        const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
        progressBar.style.setProperty('--scroll-p', ratio.toFixed(4));
      };
      window.addEventListener('scroll', updateProgress, { passive: true });
      updateProgress();
    }

    // 5. オープニング演出制御（セッション開始時・初回表示のみ再生）
    const opOverlay = document.getElementById('opOverlay');
    const skipOpBtn = document.getElementById('skipOpBtn');
    const STORAGE_KEY = 'scs_session_op_shown';

    if (opOverlay) {
      let timerId = null;
      let alreadyShown = false;

      try {
        alreadyShown = window.sessionStorage.getItem(STORAGE_KEY) === '1';
      } catch (e) {
        alreadyShown = false;
      }

      const hideOpening = () => {
        if (timerId) {
          window.clearTimeout(timerId);
          timerId = null;
        }
        opOverlay.classList.add('is-hidden');
        try {
          window.sessionStorage.setItem(STORAGE_KEY, '1');
        } catch (e) {}
      };

      const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (alreadyShown || reduced) {
        opOverlay.classList.add('is-hidden');
      } else {
        opOverlay.classList.remove('is-hidden');
        try {
          window.sessionStorage.setItem(STORAGE_KEY, '1');
        } catch (e) {}
        timerId = window.setTimeout(hideOpening, 3800);
      }

      if (skipOpBtn) {
        skipOpBtn.addEventListener('click', hideOpening);
      }
    }

    // 6. モバイルドロワー開閉
    const drawer = document.getElementById('mobileDrawer');
    const openBtn = document.getElementById('openDrawerBtn');
    const closeBtn = document.getElementById('closeDrawerBtn');
    const closeDrawer = () => {
      if (!drawer || !openBtn) return;
      drawer.classList.remove('is-open');
      openBtn.setAttribute('aria-expanded', 'false');
      openBtn.setAttribute('aria-label', 'メニューを開く');
    };
    if (drawer && openBtn) {
      openBtn.addEventListener('click', () => {
        const isOpen = drawer.classList.toggle('is-open');
        openBtn.setAttribute('aria-expanded', String(isOpen));
        openBtn.setAttribute('aria-label', isOpen ? 'メニューを閉じる' : 'メニューを開く');
      });
    }
    if (drawer && closeBtn) {
      closeBtn.addEventListener('click', closeDrawer);
    }
    if (drawer) {
      drawer.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', closeDrawer);
      });
    }
    if (drawer && openBtn) {
      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && drawer.classList.contains('is-open')) {
          closeDrawer();
          openBtn.focus();
        }
      });
    }

    // 7. スクロール出現アニメーション
    const revealTargets = document.querySelectorAll('.anim-reveal, .anim-slide-left');
    if ('IntersectionObserver' in window && revealTargets.length > 0) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
      );
      revealTargets.forEach((el) => io.observe(el));
    } else {
      revealTargets.forEach((el) => el.classList.add('is-visible'));
    }

    // 8. タブ切り替え機能
    const tabButtons = document.querySelectorAll('[data-tab-target]');
    if (tabButtons.length > 0) {
      tabButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
          const group = btn.getAttribute('data-tab-group') || 'default';
          const targetId = btn.getAttribute('data-tab-target');

          document.querySelectorAll(`[data-tab-group="${group}"][data-tab-target]`).forEach((b) => {
            b.classList.remove('is-active');
            b.setAttribute('aria-selected', 'false');
          });
          document.querySelectorAll(`[data-tab-group="${group}"].tab-panel`).forEach((panel) => {
            panel.classList.remove('is-active');
          });

          btn.classList.add('is-active');
          btn.setAttribute('aria-selected', 'true');
          const targetPanel = document.getElementById(targetId);
          if (targetPanel) {
            targetPanel.classList.add('is-active');
          }
        });
      });
    }

    // 9. オープンキャンパス体験シミュレーター（opencampus/index.html に存在）
    const simBtn = document.getElementById('simRunBtn');
    if (simBtn) {
      simBtn.addEventListener('click', () => {
        const majorEl = document.getElementById('simMajor');
        const moveEl = document.getElementById('simMove');
        const nameEl = document.getElementById('simName');
        const outEl = document.getElementById('simOutput');
        if (!majorEl || !moveEl || !outEl) return;

        const major = majorEl.value;
        const move = moveEl.value;
        const name = (nameEl && nameEl.value.trim()) || '受験生';

        const labDesc = {
          '高度情報システム・過剰開発学科（4年制）': '仕様書の余白に「余計な機能3つ」を安全に組み込むAPI＆例外処理演習',
          '宇宙・組込みハードウェア工学科（3年制）': 'センサー制御と、辞書並みに丁寧な取扱説明書づくり体験',
          '重厚ゲーム・やり込みクリエイター学科（3年制）': '400時間遊べるステージ設計＆隠し要素の演出トリガー体験',
          'チクパラ・リテールDX＆珍品企画学科（2年制）': 'チクパラ売場データ分析と、珍品パッケージ企画ワークショップ'
        };

        const benefitDesc = {
          '札幌市内・近郊アクセス': '学食体験チケット＋SCSオリジナル竹茶スティック進呈',
          '道内各地 無料送迎バス利用': '無料送迎バス座席確保＋学食体験チケット進呈',
          'オンライン参加': 'オンライン体験ルーム案内＋デジタル資料パック送付'
        };

        outEl.innerHTML =
          `<p style="margin:0 0 8px; font-weight:900; color:#12543b;">${name} さんの体験プラン案</p>` +
          `<p style="margin:0 0 8px; font-size:0.9rem;"><strong>選択学科：</strong>${major}<br><strong>移動方法：</strong>${move}</p>` +
          `<p style="margin:0 0 8px; font-size:0.9rem;"><strong>体験実習：</strong>${labDesc[major] || '実践プログラミング体験'}</p>` +
          `<p style="margin:0; font-size:0.86rem; color:#0a1e38;"><strong>サポート特典：</strong>${benefitDesc[move] || '各種サポートあり'}</p>`;
      });
    }
  });
})();