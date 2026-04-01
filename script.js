// 1. إظهار Alert عند الضغط على أي مدينة
function loading() {
    alert("Loading weather report...");
}

// 2. إخفاء صندوق الكوكيز عند الضغط على الزر
function acceptCookies() {
    var cookieBox = document.querySelector("#cookie-box");
    cookieBox.remove();
}

// 3. تحويل درجات الحرارة (C <-> F)
function convert(element) {
    // بنمسك كل العناصر اللي عندها class اسمه high و low
    var highs = document.querySelectorAll(".high");
    var lows = document.querySelectorAll(".low");

    for (var i = 0; i < highs.length; i++) {
        // بنحول النص لرقم عشان نقدر نحسب عليه
        var highVal = parseInt(highs[i].innerText);
        var lowVal = parseInt(lows[i].innerText);

        if (element.value == "f") {
            // معادلة التحويل من مئوي لفهرنهايت: (C * 9/5) + 32
            highs[i].innerText = Math.round((highVal * 9 / 5) + 32);
            lows[i].innerText = Math.round((lowVal * 9 / 5) + 32);
        } else {
            // معادلة التحويل من فهرنهايت لمئوي: (F - 32) * 5/9
            highs[i].innerText = Math.round((highVal - 32) * 5 / 9);
            lows[i].innerText = Math.round((lowVal - 32) * 5 / 9);
        }
    }
}