document.addEventListener('DOMContentLoaded', function() {
    const mainForm = document.getElementById('main-form');
    if (mainForm) {
        mainForm.addEventListener('submit', function(event) {
            event.preventDefault(); // フォームの通常の送信を中止

            // フォームのデータを取得
            const romeText = document.getElementById('rome-text').value;
            const nameText = document.getElementById('name-text').value;
            const ymd = document.querySelector('input[name="ymd"]').value;
            const bloodType = document.querySelector('select[name="blood-type"]').value;
            const freeText = document.getElementById('free-text').value;
            const imageInput = document.getElementById('file-input');

            // sessionStorageにテキストデータを保存
            sessionStorage.setItem('rome_text', romeText);
            sessionStorage.setItem('name_text', nameText);
            sessionStorage.setItem('ymd', ymd);
            sessionStorage.setItem('blood_type', bloodType);
            sessionStorage.setItem('free_text', freeText.replace(/\n/g, '\\n'));


            const file = imageInput.files[0];
            if (file) {
                // 画像が選択されている場合
                const reader = new FileReader();
                reader.onload = function(e) {
                    sessionStorage.setItem('image_data', e.target.result);
                    // データの保存が完了したらページを移動
                    window.location.href = 'result.html';
                };
                reader.readAsDataURL(file);
            } else {
                // 画像が選択されていない場合、プレビューのデフォルト画像を使用
                const defaultImageSrc = document.getElementById('image-preview').src;
                sessionStorage.setItem('image_data', defaultImageSrc);
                // ページを移動
                window.location.href = 'result.html';
            }
        });
    }
});


function insertTemplate() {
    // テキスト「こんにちは」を取得
    var templateText = "・ドラマ\n「リオレウス桜」New!\nテレビ東京 10月13日（金）深夜24時52分スタート!\n日曜劇場「VALORANT」\n2023年7月16日(日)スタート\n2023年 大河ドラマ「どうもしません家康」\n2023年1月8日(日)スタート";
    
    // 自由記入欄の要素を取得
    var freeTextElement = document.getElementById("free-text");
    
    // 自由記入欄にテンプレートテキストを挿入
    freeTextElement.value = templateText;
}

// 入力された画像のプレビュー表示
function previewImage(event) {
    const input = event.target;
    const imagePreview = document.getElementById('image-preview');

    if (input.files && input.files[0]) {
        const reader = new FileReader();

        reader.onload = function (e) {
            imagePreview.src = e.target.result;
        };

        reader.readAsDataURL(input.files[0]);
    } else {
        // ファイルが選択されなかった場合、デフォルト画像に戻すなど
        imagePreview.src = 'images/default/preview.png';
    }
}
