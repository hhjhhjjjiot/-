const btn = document.getElementById('mainButton');
const app = document.querySelector('.app-container');
const statusText = document.getElementById('statusLabel');
const subStatus = document.getElementById('subStatus');

let isConnected = false;

// إعدادات الـ WARP "الوحش" لضمان عدم الفصل
const shadowConfig = {
    dns: "1.1.1.1",
    mtu: 1280, // الحجم المثالي لمنع التقطيع في روبلوكس
    keepAlive: 15, // النبضة اللي بتخلي النت شغال غصب عن أي حد
    endpoint: "engage.cloudflareclient.com:2408"
};

btn.addEventListener('click', () => {
    if (!isConnected) {
        awakenVoid();
    } else {
        slumberVoid();
    }
});

function awakenVoid() {
    isConnected = true;
    app.classList.add('connected');
    statusText.innerText = "VOID AWAKENED";
    subStatus.innerText = "Connection Shield Active (1.1.1.1)";
    
    // محاكاة تشغيل الـ VPN في الخلفية
    console.log(`Connecting to ${shadowConfig.endpoint} with MTU ${shadowConfig.mtu}...`);
}

function slumberVoid() {
    isConnected = false;
    app.classList.remove('connected');
    statusText.innerText = "DORMANT";
    subStatus.innerText = "Tap to Awaken the Void";
}