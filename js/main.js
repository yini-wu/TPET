
document.addEventListener("DOMContentLoaded", function () {
 // --- Tab 切換功能 ---
  
    // 初始化：顯示第一個 .list（全部）並隱藏其他 .list
    $('.tabContent').find('.list').hide().first().show();
  
    // 綁定按鈕點擊與鍵盤事件
    $('.tabNav').find('.btnTopRounded').on('click keydown', function (e) {
      if (e.type === 'click' || (e.type === 'keydown' && (e.key === 'Enter' || e.key === ' '))) {
        e.preventDefault();
    
        // 為當前按鈕添加 'current' 類別，並移除其他按鈕的 'current'
        $(this).addClass('current').siblings('.btnTopRounded').removeClass('current'); // 排除分隔線
    
        // 根據 .btnTopRounded 的索引顯示對應的 .list
        var index = $('.tabNav .btnTopRounded').index(this);
        $('.tabContent').find('.list').hide().css('display', 'none').eq(index).show().css('display', 'block');
      }
    });
    
  
  // --- 密碼顯示切換功能 ---
  $('.toggle-password').on('click', function () {
    const targetId = $(this).attr('data-target');
    const $passwordInput = $(`#${targetId}`);
    const $toggleIcon = $(this).find('i');

    // 切換密碼可見性
    if ($passwordInput.attr('type') === 'password') {
        $passwordInput.attr('type', 'text');
        $toggleIcon.removeClass('bi-eye-slash').addClass('bi-eye');
    } else {
        $passwordInput.attr('type', 'password');
        $toggleIcon.removeClass('bi-eye').addClass('bi-eye-slash');
    }
});
  
  
     // --- 驗證碼功能 ---
  const $captchaImage = $('#captcha-image');
  const $refreshCaptchaButton = $('#refresh-captcha');
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  
  canvas.width = 100;
  canvas.height = 40;
  $captchaImage.replaceWith(canvas); // 替換 img 為 canvas
  
  function generateCaptcha() {
    const randomCaptcha = Math.random().toString(36).substring(2, 8).toUpperCase();
    drawCaptcha(randomCaptcha);
    return randomCaptcha;
  }
  
  function drawCaptcha(text) {
    // 清空畫布
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  
    // 設定背景顏色
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  
    // 設定文字樣式
    ctx.font = '20px Arial'; 
    ctx.fillStyle = '#000000'; 
    ctx.fillText(text, 10, 30); // 在畫布上繪製文字
  }
  
  // 初始化驗證碼
  let currentCaptcha = generateCaptcha();
  
  // 點擊重新產生驗證碼
  $refreshCaptchaButton.on('click', function () {
    currentCaptcha = generateCaptcha();
  });
  // --- 驗證碼功能尾 ---
  
  // --- 點擊「立即註冊」自動切換到註冊清單 ---
  $('a[href="#register"]').on('click', function (e) {
    e.preventDefault(); // 防止預設跳轉行為
  
    // 顯示註冊清單（假設註冊清單是第二個 .list）
    $('.tabContent').find('.list').hide().eq(1).show();
  
    // 切換 .btnTopRounded 樣式（假設註冊按鈕是第二個 .btnTopRounded）
    $('.tabNav').find('.btnTopRounded').removeClass('current').eq(1).addClass('current');
  });
  
  // --- 點擊「立即登入」自動切換到登入清單 ---
  $('a[href="#login"]').on('click', function (e) {
    e.preventDefault(); // 防止預設跳轉行為
  
    // 顯示登入清單（登入清單是第一個 .list）
    $('.tabContent').find('.list').hide().eq(0).show();
  
    // 切換 .btnTopRounded 樣式（假設登入按鈕是第一個 .btnTopRounded）
    $('.tabNav').find('.btnTopRounded').removeClass('current').eq(0).addClass('current');
  });

  //main html icon切換
   // 取得所有 accordion 按鈕
   let accordionButtons = document.querySelectorAll(".accordion-button");

   accordionButtons.forEach(button => {
       let icon = button.querySelector(".icon-toggle");

       button.addEventListener("click", function () {
           // 檢查按鈕目前的狀態（是否已展開）
           let isExpanded = button.getAttribute("aria-expanded") === "true";

           // 根據狀態切換圖示
           icon.textContent = isExpanded ? "keyboard_arrow_down" : "keyboard_arrow_up";
       });
   });

   // 教師報名服務年資3-3取得所有 checkbox
   const toggleSections = document.querySelectorAll(".toggle-question");

toggleSections.forEach(input => {
    input.addEventListener("change", () => {
        const questionDivs = document.querySelectorAll(`[id^='question-${input.value}']`); // 找到所有以 `question-` 開頭的區塊

        if (questionDivs.length === 0) return;

        // 如果是 checkbox，顯示/隱藏所有對應的區塊
        questionDivs.forEach(questionDiv => {
            questionDiv.classList.toggle("d-none", !input.checked);
            
            // 若隱藏，則清空該區塊內的所有 `input`
            if (questionDiv.classList.contains("d-none")) {
                questionDiv.querySelectorAll("input").forEach(i => i.value = "");
                questionDiv.querySelectorAll("input[type='radio']").forEach(radio => radio.checked = false);
            }
        });
    });

    // 頁面載入時，確保已選擇的選項正確顯示對應區塊
    if (input.checked) {
        document.querySelectorAll(`[id^='question-${input.value}']`).forEach(questionDiv => {
            questionDiv.classList.remove("d-none");
        });
    }
});

   //加分項目
   document.querySelectorAll(".toggle-question").forEach(input => {
    input.addEventListener("change", () => {
        const targetDiv = document.getElementById(`question-${input.id}`);

        if (!targetDiv) return;

        if (input.type === "checkbox") {
            // 對於 checkbox，根據勾選與否顯示/隱藏
            targetDiv.classList.toggle("d-none", !input.checked);
        } else if (input.type === "radio") {
            // 對於 radio，先隱藏所有 `question-` 開頭的區塊
            document.querySelectorAll("[id^='question-']").forEach(div => div.classList.add("d-none"));

            // 只有選擇 "是" 才顯示
            if (input.checked) targetDiv.classList.remove("d-none");
        }

        // 清空被隱藏區塊的輸入內容
        if (targetDiv.classList.contains("d-none")) {
            targetDiv.querySelectorAll("input").forEach(i => i.value = "");
            targetDiv.querySelectorAll("input[type='radio']").forEach(radio => radio.checked = false);
        }
    });

    // 頁面載入時，確保 `checked` 狀態決定顯示/隱藏
    if (input.checked) {
        const targetDiv = document.getElementById(`question-${input.id}`);
        if (targetDiv) targetDiv.classList.remove("d-none");
    }
});

//免經初試教師報名-加分項目
const checkboxes = document.querySelectorAll(".toggle-upload");

checkboxes.forEach(checkbox => {
    checkbox.addEventListener("change", function () {
        const targetId = `upload-section-${this.id.replace("upload-proof-", "")}`;
        const targetDiv = document.getElementById(targetId);

        if (targetDiv) {
            if (this.checked) {
                targetDiv.classList.remove("d-none");
            } else {
                targetDiv.classList.add("d-none");

                // 清空隱藏的 file input
                targetDiv.querySelectorAll("input[type='file']").forEach(fileInput => fileInput.value = "");
            }
        }
    });
});

//持久展開手風琴
const menuItems = document.querySelectorAll('.accordion-menu-title');
const accordionItems = document.querySelectorAll('.accordion2-item');
const currentPath = window.location.pathname;

let matchedMenuItem = null;
let matchedAccordionItem = null;

// 找到符合當前網址的 a
menuItems.forEach(item => {
    const href = item.getAttribute('href');
    if (href && href !== '#' && currentPath === href) {
        matchedMenuItem = item;
        matchedAccordionItem = item.closest('.accordion2-item');
    }
});

// 展開符合網址的手風琴區塊
if (matchedAccordionItem) {
    accordionItems.forEach(item => {
        const collapseElement = item.querySelector('.accordion-collapse');
        const buttonElement = item.querySelector('.accordion-button');

        const isMatched = item === matchedAccordionItem;

        if (collapseElement && buttonElement) {
            collapseElement.classList.toggle('show', isMatched);
            buttonElement.classList.toggle('collapsed', !isMatched);
            buttonElement.setAttribute('aria-expanded', isMatched ? 'true' : 'false');
        }
    });
}

// 標記目前選中的選單項目
if (matchedMenuItem) {
    menuItems.forEach(i => i.classList.remove('current'));
    matchedMenuItem.classList.add('current');
}



});
