document.addEventListener("DOMContentLoaded", function () {
    // 全てのt1-item要素を取得
    const menuItems = document.querySelectorAll(".t1-item");

    menuItems.forEach((item) => {
        const subMenu = item.querySelector(".t2-list");
        const banner = item.querySelector(".global-banner");

        // サブメニューが存在する場合のみ処理
        if (subMenu) {
            // マウスがホバーしたときの処理
            item.addEventListener("mouseenter", () => {
                subMenu.style.display = "flex"; // サブメニューを表示
                if (banner) {
                    banner.style.display = "block"; // バナーを表示
                }
            });

            // マウスが離れたときの処理
            item.addEventListener("mouseleave", () => {
                subMenu.style.display = "none"; // サブメニューを非表示
                if (banner) {
                    banner.style.display = "none"; // バナーを非表示
                }
            });
        }
    });
});

document.addEventListener("DOMContentLoaded", function () {
    // 外部リンク遷移時にリファラを送らずWAFブロックを回避
    const externalLinks = document.querySelectorAll('a[href^="http"]');
    externalLinks.forEach((link) => link.setAttribute("referrerpolicy", "no-referrer"));
});

document.addEventListener("DOMContentLoaded", function () {
    const imgBoxes = document.querySelectorAll(".item__img-box");

    imgBoxes.forEach((imgBox) => {
        const img = imgBox.querySelector(".item-img");
        const pick = imgBox.querySelector(".item-deco-pick");

        // ホバー時の動作
        imgBox.addEventListener("mouseenter", () => {
            // 画像を傾ける＆拡大
            img.style.transform = "rotate(-5deg) scale(1.05)"; // 5度傾けて少し拡大

            // Pick Meを表示
            pick.style.opacity = "1";
        });

        // ホバーが外れたときの動作
        imgBox.addEventListener("mouseleave", () => {
            // 画像を元に戻す
            img.style.transform = "rotate(0deg) scale(1)"; // 元の状態に戻す

            // Pick Meを非表示
            pick.style.opacity = "0";
        });
    });
});


