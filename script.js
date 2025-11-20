// 取得卡片和按鈕
const card = document.querySelector('.card');
const button = document.getElementById('colorButton');

// 設定點擊事件
button.addEventListener('click', () => {
    // 切換 card 上的 active class
    card.classList.toggle('active');

    // 依狀態改變按鈕文字
    if (card.classList.contains('active')) {
        button.textContent = '換回原本顏色';
    } else {
        button.textContent = '點我換顏色';
    }
});
