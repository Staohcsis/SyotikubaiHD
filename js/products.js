/**
 * =========================================================================
 * 【商品追加テンプレート】
 * 新しい商品を追加したい場合は、下の { ... }, のブロックをコピーして
 * PRODUCTS 配列の先頭（または末尾）に貼り付けて書き換えてください。
 * 10件を超えると自動的にページ切り替えボタンが表示されます。
 * =========================================================================
 *
 *  {
 *    id: "STB-000",
 *    title: "ここに商品名を入力",
 *    maker: "製造・監修グループ会社名（例：松竹梅パラダイス㈱）",
 *    category: "カテゴリ名（電子機器 / 食品 / インテリア / 衣類 / 本 / おもちゃ / その他）",
 *    badge: "Mamazon出品中",
 *    url: "#", // 商品ページのURL（あとから差し替え）
 *    image: "", // 画像パス（空欄 "" でチクパラのブランク画像を表示）
 *    desc: "ここに商品の説明文を入力します。"
 *  },
 *
 * =========================================================================
 */

const PRODUCTS = [
  {
    id: "STB-001",
    title: "BamBooNote7i",
    maker: "STBテック株式会社 / 松竹梅物産株式会社",
    category: "電子機器",
    badge: "Mamazon出品中",
    url: "https://mamazon.seatail.net/product/1f459421-ba29-4af7-8879-464cf0072edb",
    image: "images/products/STB001.jpg",
    desc: "厳選された天然竹材ボディを採用した2026年最新型ハイスペックノートPC。デスクに置くだけで森林浴気分と圧倒的な処理性能を両立します。"
  },
  {
    id: "STB-002",
    title: "UmePad X1",
    maker: "STBテック株式会社 / STBエレクトロニクス株式会社",
    category: "電子機器",
    badge: "Mamazon出品中",
    url: "https://mamazon.seatail.net/product/f2546026-bc66-45ce-827e-ffcf02c2bb3a",
    image: "images/products/STB002.jpg",
    desc: "独自開発の梅カーボンボディにより約980gを実現した超軽量モバイルPC。軽さと剛性、そしてほのかな和の佇まいを追求しました。"
  },
  {
    id: "STB-003",
    title: "MatsuPhone18Pro",
    maker: "STBエレクトロニクス株式会社",
    category: "電子機器",
    badge: "Mamazon出品中",
    url: "https://mamazon.seatail.net/product/22eaa6fa-1318-4155-be5c-39284a208d89",
    image: "images/products/STB003.jpg",
    desc: "天然松材を贅沢に削り出したフラッグシップスマートフォン。手に馴染む木肌と過剰なまでのフラッグシップ仕様が自慢の一台です。"
  },
  {
    id: "STB-004",
    title: "UmePods",
    maker: "STBエレクトロニクス株式会社 / 松竹梅食品株式会社（監修）",
    category: "電子機器",
    badge: "Mamazon出品中",
    url: "https://mamazon.seatail.net/product/fba183a4-3b01-4b16-ba1b-99394f9a74ce",
    image: "images/products/STB004.jpg",
    desc: "見れば見るほど梅干しにしか見えない完全ワイヤレスイヤホン。高音質サウンドを奏でますが、くれぐれも食べられないためご注意ください。"
  },
  {
    id: "STB-005",
    title: "笹舟28",
    maker: "松竹梅食品株式会社 / 松竹梅物産株式会社",
    category: "食品",
    badge: "Mamazon出品中",
    url: "https://mamazon.seatail.net/product/172cee29-478c-471f-b695-227630fd279f",
    image: "images/products/STB005.jpg",
    desc: "香り高い竹の葉で丁寧に包んだ紙巻き風20本入り。タール28mg相当の圧倒的パンチ力を誇る、常識の斜め上を行く嗜好品です。"
  },
  {
    id: "STB-006",
    title: "竹製砂時計",
    maker: "松竹梅パラダイス㈱",
    category: "インテリア",
    badge: "Mamazon出品中",
    url: "https://mamazon.seatail.net/product/374d3cc5-d012-44e2-a009-34e8b3fe6259",
    image: "images/products/STB006.jpg",
    desc: "天然竹フレームで仕立てた美しい砂時計。計測時間は3分でも5分でもなく謎の『4分18秒』。カップ麺にも会議にも微妙に合わない絶妙な時間を刻みます。"
  },
  {
    id: "STB-007",
    title: "中山峠店舗物件",
    maker: "松竹梅不動産株式会社",
    category: "その他",
    badge: "売却済み",
    url: "https://mamazon.seatail.net/product/5f1bbadd-8f40-4770-9511-db19e1cd856c",
    image: "images/products/STB007.jpg",
    desc: "北海道・中山峠に佇む旧峠の茶屋・木造平屋ロードサイド店舗物件。癖のある不動産を手掛ける松竹梅不動産ならではの物件出品です。"
  },
  {
    id: "STB-008",
    title: "北海道の初雪",
    maker: "松竹梅物産株式会社 / 松竹梅気象研究所",
    category: "インテリア",
    badge: "Mamazon出品中",
    url: "https://mamazon.seatail.net/product/98a38633-1fc8-4e12-a05c-8e4339bb8f59",
    image: "images/products/STB008.jpg",
    desc: "大雪山系・旭岳で採取した純白の初雪を特製断熱ボトルに封入した限定100個の記念アイテム。創業期の『大雪山の雪』伝説を現代へ受け継ぎます。"
  },
  {
    id: "STB-009",
    title: "初雪ジャケット",
    maker: "松竹梅商事株式会社 / 松竹梅パラダイス㈱",
    category: "衣類",
    badge: "Mamazon出品中",
    url: "https://mamazon.seatail.net/product/68c30a50-5c9d-4f87-8b4c-aca4ddf1e480",
    image: "images/products/STB009.jpg",
    desc: "『北海道の初雪』断熱ボトルを最大6本まで収納できる専用ポケット付きダウンジャケット。なおジャケット自体の冷却機能はゼロです。"
  },
  {
    id: "STB-010",
    title: "私と松竹梅（本）",
    maker: "松竹梅出版株式会社",
    category: "本",
    badge: "Mamazon出品中",
    url: "https://mamazon.seatail.net/product/5f117433-830c-462d-8400-6fa05a259f4e",
    image: "images/products/STB010.jpg",
    desc: "創業者・松竹梅之助の波乱万丈な一代記を綴った全384ページ。帯および奥付にて『経営の参考にはならない』と堂々明記された必読書。"
  },
  // ▼ 11件目以降（2ページ目） ▼
  {
    id: "STB-011",
    title: "UMEGA（特注路線バス）",
    maker: "松竹梅車体株式会社 / 松竹梅交通株式会社",
    category: "おもちゃ",
    badge: "Mamazon出品中",
    url: "https://mamazon.seatail.net/product/c0a499e5-799d-4e76-842d-600826899dbd",
    image: "images/products/STB011.jpg",
    desc: "いすゞ・エルガをベースに松・竹・梅の天然木インテリアを施した特注路線バス『UMEGA』がまさかのまるごと出品。"
  },
  {
    id: "STB-012",
    title: "STB ORDINARY",
    maker: "STBモータース inc.",
    category: "その他",
    badge: "Mamazon出品中",
    url: "https://mamazon.seatail.net/product/404bba2a-f27c-4d1b-8089-ff3460e75dc2",
    image: "images/products/STB012.jpg",
    desc: "完全受注生産で仕立てる重厚な黒塗り高級セダン。圧倒的な貫禄を備えつつ、独自基準により『免許不要』と称する謎のフラッグシップモデル。"
  },
  {
    id: "STB-013",
    title: "ゴジラ・エルニーニョ",
    maker: "松竹梅気象研究所 / 松竹梅総合研究所（STB総研）",
    category: "おもちゃ",
    badge: "販売終了",
    url: "https://mamazon.seatail.net/product/73877b40-1f33-4f11-86cf-fc4aded89574",
    image: "images/products/STB013.jpg",
    desc: "自然現象そのものをパッケージ化した概念的ネタ商品。配送不可のため現地受け取り限定という潔すぎる仕様です。"
  },
  {
    id: "STB-014",
    title: "運転手",
    maker: "松竹梅交通株式会社",
    category: "その他",
    badge: "Mamazon出品中",
    url: "https://mamazon.seatail.net/product/83c8a997-219b-4296-a2e1-f96f988dee4e",
    image: "images/products/STB014.jpg",
    desc: "専用制服に身を包み颯爽と参上する、松竹梅交通所属の専属運転手。日々の移動から特別な送迎まで丁寧かつ重厚にサポートします。"
  },
  {
    id: "STB-015",
    title: "屈強な黒服（3人）",
    maker: "松竹梅警備保障株式会社",
    category: "その他",
    badge: "Mamazon出品中",
    url: "https://mamazon.seatail.net/product/93fd0c93-75d6-42f1-884f-e7de3d3e7633",
    image: "images/products/STB015.jpg",
    desc: "近所のコンビニへの買い物にも一糸乱れず整列して付き添う、用心棒サービス風の屈強な黒服3名セット。"
  },
  {
    id: "STB-016",
    title: "COLT Single Action Army .45 Colt セオドア・ルーズベルト大統領 特別記念モデル ",
    maker: "松竹梅商事株式会社 / 公益財団法人 松竹梅文化振興財団 / ビック・シソガンショップ",
    category: "おもちゃ",
    badge: "販売終了",
    url: "https://mamazon.seatail.net/product/7b1d6cc1-7c11-4ae7-8a7c-3c86da3e95e0",
    image: "images/products/STB016.jpg",
    desc: "ルーズベルト大統領特別記念モデルのSAAリボルバー。博物館級の希少性と圧倒的存在感を放つコレクターズアイテム。"
  },
  {
    id: "STB-017",
    title: "竹を割るだけのゲーム（PS5専用）",
    maker: "STBインタラクティブ・エンタテインメント株式会社（SIEI）",
    category: "おもちゃ",
    badge: "Mamazon出品中",
    url: "https://mamazon.seatail.net/product/e33f9f61-c2b3-48aa-8c1d-d4d167eb4fbb",
    image: "images/products/STB017.jpg",
    desc: "PS5専用ソフト。ただひたすら竹を割り続けるだけのストイックな内容ながら、クリアまで約400時間を要する狂気のボリューム作。"
  },
  {
    id: "STB-018",
    title: "気持ちばかりの香ばしさ」！成層圏帰還・純竹製つまようじ",
    maker: "松竹梅航空宇宙科学株式会社 / 松竹梅物産株式会社",
    category: "インテリア",
    badge: "完売御礼",
    url: "https://mamazon.seatail.net/product/a29d7c4d-43aa-474e-85c8-a6573ee32f35",
    image: "images/products/STB018.jpg",
    desc: "高度100kmの宇宙空間を体験し帰還した純竹製つまようじ1本。特製桐箱に収められた、世界で最も壮大な経歴を持つ爪楊枝です。"
  },
  {
    id: "STB-019",
    title: "しまむらを脱いだ大天使",
    maker: "松竹梅総合研究所（STB総研） / 松竹梅フィナンシャル株式会社",
    category: "その他",
    badge: "完売御礼",
    url: "https://mamazon.seatail.net/product/8646a206-b520-42a7-ad23-aee40f2a58e0",
    image: "images/products/STB019.jpg",
    desc: "しまむらを脱いだ大天使本人。購入と同時に強制扶養義務が発生すると称する、禁断シリーズ記念すべき第1弾。"
  },
  {
    id: "STB-020",
    title: "STB Standard",
    maker: "STBモータース inc.",
    category: "その他",
    badge: "Mamazon出品中",
    url: "https://mamazon.seatail.net/product/3d3e55ba-8037-40b9-a6e0-60376e5a67e3",
    image: "images/products/STB020.jpg",
    desc: "1.8L・5ナンバーの新車セダン。あまりに標準的かつ王道すぎる佇まいのため、駅前に停めると高確率でタクシーと間違えられます。"
  },
  // ▼ 21件目以降（3ページ目） ▼
  {
    id: "STB-021",
    title: "しまむらを脱いだ堕天使",
    maker: "松竹梅総合研究所（STB総研） / 松竹梅フィナンシャル株式会社",
    category: "その他",
    badge: "Mamazon出品中",
    url: "https://mamazon.seatail.net/product/581b8985-39da-46cb-ba6b-414bd261b450",
    image: "images/products/STB021.jpg",
    desc: "完売した大天使ミカエルに続く禁断シリーズ第2弾。強制扶養義務に加えてタワマン家賃負担義務まで発生すると称する問題作。"
  },
  {
    id: "STB-022",
    title: "北京ダックの「北京」の部分",
    maker: "松竹梅商事株式会社 / 松竹梅食品株式会社",
    category: "おもちゃ",
    badge: "Mamazon出品中",
    url: "https://mamazon.seatail.net/product/b6b4e02a-ea9c-46a1-8d76-aefb82a3f5b2",
    image: "images/products/STB022.jpg",
    desc: "北京ダックではなく『北京』そのものが商品化された謎の一品。スケールの大きさと意味の分からなさでチクパラらしさを体現。"
  },
  {
    id: "STB-023",
    title: "竹軸綿棒 200本入 抗菌タイプ",
    maker: "松竹梅パラダイス㈱",
    category: "インテリア",
    badge: "Mamazon出品中",
    url: "https://mamazon.seatail.net/product/bbba4e11-72ac-4e4f-82bc-ccaabb3c2df9",
    image: "images/products/STB023.jpg",
    desc: "ごく普通の竹軸綿棒200本入り抗菌タイプ。狂気と奇策が並ぶラインナップの中で『あまりに普通すぎること』が逆に最大のネタになっています。"
  }
];

// ページネーション＆絞り込み制御
document.addEventListener("DOMContentLoaded", () => {
  const ITEMS_PER_PAGE = 10; // 1ページあたりの表示件数（10件超でページ切替）
  let currentPage = 1;
  let currentCat = "すべて";

  const grid = document.getElementById("productGrid");
  const pagination = document.getElementById("pagination");
  const catWrap = document.getElementById("productCats");
  const countLabel = document.getElementById("productCount");

  if (!grid) return;

  const categories = ["すべて", ...new Set(PRODUCTS.map(p => p.category))];

  function renderCategories() {
    catWrap.innerHTML = categories.map(cat =>
      `<button type="button" class="seg-btn ${cat === currentCat ? 'active' : ''}" data-cat="${cat}">${cat}</button>`
    ).join("");
    catWrap.querySelectorAll("button").forEach(btn => {
      btn.addEventListener("click", () => {
        currentCat = btn.dataset.cat;
        currentPage = 1;
        renderCategories();
        renderProducts();
      });
    });
  }

  function renderProducts() {
    const filtered = currentCat === "すべて"
      ? PRODUCTS
      : PRODUCTS.filter(p => p.category === currentCat);

    const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
    if (currentPage > totalPages) currentPage = totalPages;

    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    const pageItems = filtered.slice(start, start + ITEMS_PER_PAGE);

    countLabel.textContent = `全 ${filtered.length} 件中 ${start + 1}〜${start + pageItems.length} 件を表示（${currentPage} / ${totalPages} ページ）`;

    const IMAGE_BASE_PATH = "../";
    const NO_IMAGE_PATH = `${IMAGE_BASE_PATH}images/no-image-chikupara.jpg`;

    grid.innerHTML = pageItems.map(item => {
      const hasCustomImage = item.image && item.image.trim() !== "";
      const imgSrc = hasCustomImage ? `${IMAGE_BASE_PATH}${item.image}` : NO_IMAGE_PATH;
      const imgClass = hasCustomImage ? "prod-photo" : "prod-photo is-blank";
      const itemUrl = item.url && item.url.trim() !== "" ? item.url : "#";

      return `
        <article class="prod-card">
          <div class="img-slot prod-img">
            <img
              src="${imgSrc}"
              alt="${item.title}"
              class="${imgClass}"
              onerror="this.onerror=null; this.src='${NO_IMAGE_PATH}'; this.classList.add('is-blank');"
            >
            <span class="prod-badge">${item.badge}</span>
          </div>
          <div class="prod-body">
            <div class="prod-meta">${item.category} | ${item.id}</div>
            <h3 class="prod-title">${item.title}</h3>
            <div class="prod-maker">開発・監修：${item.maker}</div>
            <p class="prod-desc">${item.desc}</p>
            <div class="prod-footer">
              <span class="prod-price">オープン価格</span>
              <a href="${itemUrl}" class="prod-link-btn">商品ページへ</a>
            </div>
          </div>
        </article>
      `;
    }).join("");

    renderPagination(totalPages);
  }

  function renderPagination(totalPages) {
    if (totalPages <= 1) {
      pagination.innerHTML = "";
      return;
    }
    let html = `<button type="button" class="page-btn" ${currentPage === 1 ? "disabled" : ""} data-page="${currentPage - 1}">← 前へ</button>`;
    for (let i = 1; i <= totalPages; i++) {
      html += `<button type="button" class="page-btn ${i === currentPage ? "active" : ""}" data-page="${i}">${i}</button>`;
    }
    html += `<button type="button" class="page-btn" ${currentPage === totalPages ? "disabled" : ""} data-page="${currentPage + 1}">次へ →</button>`;
    pagination.innerHTML = html;

    pagination.querySelectorAll(".page-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        if (btn.disabled) return;
        currentPage = Number(btn.dataset.page);
        renderProducts();
        document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  renderCategories();
  renderProducts();
});