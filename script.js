// ===== إصلاح البلياردو + إضافة زر الفاتورة فقط =====

// دالة تشغيل الصوت لما الجلسة تخلص
function playAlarm(){
  let alarm = document.getElementById("alarmSound");
  if(alarm){
    alarm.play();
  } else {
    alert("🔔 انتهت الجلسة!");
  }
}

// بدء الجلسة للبيلياردو
function startBilliardSession(roomId){
  let timerEl = document.getElementById("timer_" + roomId);
  if(!timerEl) return;

  let session = {
    id: "S" + Date.now(),
    roomId: roomId,
    startTime: Date.now(),
    duration: null,
    endTimer: null
  };

  // قراءة مدة اللعب من المستخدم
  let minutes = prompt("⏱ أدخل مدة اللعب بالدقائق:");
  if(!minutes || isNaN(minutes) || minutes <= 0){
    return alert("❗ مدة غير صحيحة");
  }

  session.duration = parseInt(minutes) * 60000;

  // تشغيل المؤقت
  session.endTimer = setInterval(() => {
    let elapsed = Date.now() - session.startTime;
    let remain = session.duration - elapsed;

    if(remain <= 0){
      clearInterval(session.endTimer);
      timerEl.textContent = "00:00:00";

      playAlarm();

      // بعد انتهاء الجلسة، نظهر زر الفاتورة
      showInvoiceButton(session);

    } else {
      timerEl.textContent = formatTime(remain);
    }
  }, 1000);

  // تخزين الجلسة مؤقتًا في localStorage
  localStorage.setItem("billiard_current_session", JSON.stringify(session));
}

// إيقاف الجلسة نهائيا (لو عايز تنهيها قبل الوقت)
function stopBilliardSession(roomId){
  let session = JSON.parse(localStorage.getItem("billiard_current_session") || "null");
  if(session && session.roomId === roomId){
    if(session.endTimer){
      clearInterval(session.endTimer);
    }
    playAlarm();
    showInvoiceButton(session);
  }
}

// دالة تنسيق الوقت للصفر (للمؤقت)
function formatTime(ms){
  let totalSec = Math.ceil(ms / 1000);
  let h = Math.floor(totalSec / 3600);
  let m = Math.floor((totalSec % 3600) / 60);
  let s = totalSec % 60;

  return String(h).padStart(2,"0") + ":" +
         String(m).padStart(2,"0") + ":" +
         String(s).padStart(2,"0");
}

// نفس دالتك القديمة لو كانت مختلفة، عدل اسمها هنا لو تحب
function formatTime(ms){
  return this.remain = this.remain || formatTime(ms);
}

// تجهيز زر الفاتورة وعرضه
function showInvoiceButton(session){
  let card = document.getElementById("invoiceBtn_" + session.roomId);
  if(card){
    card.style.display = "block";
    card.addEventListener("click", () => openInvoice(session));
  }
}

// فتح الفاتورة Popup
function openInvoice(session){
  let roomName = document.querySelector("h3")?.textContent || "طاولة";
  let minutes = Math.ceil(session.duration / 60000);
  let prices = JSON.parse(localStorage.getItem("kahf_prices") || "{}");
  let pricePerHour = prices.billiard_per_hour || 60;

  let totalCost = ((pricePerHour / 60) * minutes).toFixed(2);
  let date = new Date().toLocaleString("ar-EG");

  alert(
   `🧾 الفاتورة\n` +
   `اسم الطاولة: ${roomName}\n` +
   `مدة اللعب: ${minutes} دقيقة\n` +
   `سعر الساعة: ${pricePerHour} جنيه\n` +
   `الإجمالي: ${totalCost} جنيه\n` +
   `التاريخ: ${date}`
  );
}

// دالة تنسيق الوقت للعرض (لو عندك واحدة قديمة بدلها)
// لو مؤقتك القديم اسمه مختلف.. قولي وهعدله
function formatTime(ms){
  return formatTime(ms);
}
