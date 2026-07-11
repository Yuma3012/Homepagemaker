// DOMが完全に読み込まれたら実行
document.addEventListener('DOMContentLoaded', function() {

    /**
     * IDを指定して要素にテキストを設定するヘルパー関数
     * @param {string} id - 要素のID
     * @param {string} text - 設定するテキスト
     */
    const setText = (id, text) => {
        const element = document.getElementById(id);
        if (element && text) {
            element.textContent = text;
        }
    };

    // --- sessionStorageから各データを取得 ---
    const name_text = sessionStorage.getItem('name_text');
    const rome_text = sessionStorage.getItem('rome_text');
    const image_data = sessionStorage.getItem('image_data');
    const ymd = sessionStorage.getItem('ymd');
    const blood_type = sessionStorage.getItem('blood_type');
    const free_text = sessionStorage.getItem('free_text');

    // --- 取得したデータを各要素に設定 ---

    // 名前の設定
    if (name_text) {
        document.title = name_text + 'のホームページ';
        setText('name_header', name_text);
        setText('name_text', name_text);
    }

    // ローマ字とメールアドレスの設定
    if (rome_text) {
        setText('rome_text', rome_text);
        const email = rome_text.toLowerCase().replace(/\s/g, '.') + '@example.com';
        const emailLink = document.getElementById('email_link');
        if (emailLink) {
            emailLink.textContent = email;
            emailLink.href = 'mailto:' + email;
        }
    }
    
    // 画像の設定
    const profileImage = document.getElementById('profile_image');
    if (profileImage && image_data) {
        profileImage.src = image_data;
    }

    // 生年月日の設定
    if (ymd) {
        const date = new Date(ymd);
        const formattedDate = date.getFullYear() + '年' + (date.getMonth() + 1) + '月' + date.getDate() + '日';
        setText('birth_date', formattedDate);
    }

    // 血液型の設定
    if (blood_type) {
        setText('blood_type', blood_type);
    }

    // 自由記述欄の設定（改行を<br>に変換）
    const freeTextElement = document.getElementById('free_text');
    if (freeTextElement && free_text) {
        freeTextElement.innerHTML = free_text.replace(/\n/g, '<br>');
    }

    // --- 背景文字の生成 ---
    const backStr = document.querySelector(".backStr");
    const backTextElem = document.getElementById('back');
    if (backStr && backTextElem && rome_text) {
        backTextElem.textContent = rome_text;
        // パフォーマンスのため、追加する文字列を一度に生成
        const repeatedText = (rome_text + " ").repeat(500);
        backStr.innerHTML = repeatedText;
    }
});