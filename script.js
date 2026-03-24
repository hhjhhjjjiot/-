/* =========================================
   Shadow VPN | Void Heart Logic
   Created by: SHADOW TEAM
   Description: The logic core for connecting custom UI to system VPN services.
=========================================
*/

// --- 1. الـ DOM Elements: (اربط العناصر اللي في الـ HTML بالـ JS) ---
const btn = document.getElementById('mainButton'); // زرار الروح المركزي
const app = document.querySelector('.app-container'); // حاوية التطبيق كلها
const statusText = document.getElementById('statusLabel'); // نص الحالة الرئيسية (مثلاً "DORMANT")
const subStatus = document.getElementById('subStatus'); // نص الحالة الفرعية (مثلاً "Tap to Awaken")

// --- 2. الـ Configuration (الإعدادات): (عشان تعدل براحتك) ---
const shadowConfig = {
    appName: "Shadow VPN", // اسم الأبلكيشن بتاعك
    vpnProvider: "1.1.1.1 WARP", // اسم موفر الـ VPN (كمرجع)
    
    // 👇 الرابط الخارق: ده هو "الخدعة" اللي بتخلي نظام الأندرويد يفتح الـ VPN الحقيقي ويظهر المفتاح فوق.
    // هو مكتوب كدا بالظبط عشان ينادي على الـ Activity بتاعة تطبيق 1.1.1.1 الأصلي ويقولها "اشتغلي".
    vpnIntent: "intent://com.cloudflare.onedotonedotonedotone/#Intent;scheme=warp;package=com.cloudflare.onedotonedotonedotone;end",
    
    animations: {
        awakenDelay: 600, // تأخير قبل ما نبعت أمر الـ VPN (بالمللي ثانية)
        pulseInterval: 8000 // مدة الـ Orbit Animation
    }
};

// --- 3. حالة الاتصال (Connection State): (ده اللي بيحدد لو الـ VPN شغال ولا لأ) ---
let isConnected = false;

// --- 4. الـ Event Listeners (لما تدوس على الزرار): ---
btn.addEventListener('click', () => {
    console.log("الزرار انداس! جاري التعامل مع الـ Void...");
    
    if (!isConnected) {
        awakenVoid(); // لو مش متصل، صحي الـ Void
    } else {
        slumberVoid(); // لو متصل، خليه ينام تاني
    }
});

// --- 5. الـ Function اللي بتعمل "الاستيقاظ" (Awaken): ---
function awakenVoid() {
    isConnected = true;
    
    // أ. تشغيل الأنيماشين والتعديلات البصرية:
    app.classList.add('connected'); // بنضيف الـ Class اللي بيعمل التوهج والأنيماشين في الـ CSS
    statusText.innerText = "VOID AWAKENED"; // تعديل النص الرئيسي
    subStatus.innerText = `Connecting via ${shadowConfig.vpnProvider}...`; // تعديل النص الفرعي
    console.log("الواجهة استيقظت! جاري إرسال الـ Intent..." );

    // ب. تنفيذ "الخدعة" (النداء على الـ VPN الحقيقي):
    // بنعمل تأخير بسيط عشان الأنيماشين يبان الأول، وبعدين نبعت الأمر للأندرويد.
    setTimeout(() => {
        try {
            console.log("جاري محاولة فتح تطبيق 1.1.1.1...");
            // 👇 السطر ده هو "المفتاح" اللي بيجعل الأندرويد يفتح تطبيق WARP في الخلفية
            window.location.assign(shadowConfig.vpnIntent); 
        } catch (e) {
            console.error("فشل في إرسال الـ Intent! تأكد إن تطبيق 1.1.1.1 متثبت.", e);
            alert("لازم يكون تطبيق 1.1.1.1 (WARP) متثبت عندك عشان المفتاح يظهر فوق يا بطل!");
            slumberVoid(); // لو فشل، خليه يرجع لحالة السكون
        }
    }, shadowConfig.animations.awakenDelay); // التأخير
}

// --- 6. الـ Function اللي بتعمل "السكون" (Slumber): ---
function slumberVoid() {
    isConnected = false;
    
    // أ. إيقاف الأنيماشين والتعديلات البصرية:
    app.classList.remove('connected'); // حذف الـ Class بتاع التوهج
    statusText.innerText = "DORMANT"; // إرجاع النص الرئيسي
    subStatus.innerText = "Tap to Awaken the Void"; // إرجاع النص الفرعي
    console.log("الواجهة نامت تاني. الـ VPN مفروض يفصل.");
    
    // ب. محاولة "فصل" الـ VPN:
    // ملحوظة: في أغلب الحالات، أنت كمتصفح متقدرش "تقفل" أبلكيشن تاني (1.1.1.1).
    // الطريقة دي غالباً مش هتقفل الـ VPN الحقيقي، والمستخدم لازم يقفله يدوياً من الـ Quick Panel.
    // بس إحنا بنفصل الواجهة وبنطلع رسالة للمستخدم عشان يعرف.
    alert("لقد أعدت الواجهة إلى حالة السكون. تذكر أن تفصل الـ VPN يدوياً من لوحة الإشعارات لو أردت.");
    }
