/* ============================================================
   密码配置 —— 只需要改下面这一行
   PASSWORD_HASH = 你的密码的 SHA-256 哈希（64 位十六进制）
   ★ 不是填密码本身！生成方法见教程第 4 步，或用 hash-tool.html
   ★ 如果这一行不是 64 位十六进制，网站会当作「没设密码」直接打开
   ============================================================ */
const PASSWORD_HASH = "36bee6a5b33fd8df31f022ee6383a2d603b421e73b284c35e0e59b3710e4282c";

/* ============ 下面的代码不用改 ============ */

function sha256(str) {
  function rr(v, n) { return (v >>> n) | (v << (32 - n)); }

  // 1. UTF-8 编码成字节（支持中文密码）
  var utf8 = unescape(encodeURIComponent(str));
  var bytes = [];
  for (var i = 0; i < utf8.length; i++) bytes.push(utf8.charCodeAt(i));

  // 2. 初始哈希值
  var H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
           0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];

  // 3. 常量 K：前 64 个素数的立方根小数部分（× 2^32）
  function isPrime(n) {
    for (var i = 2; i * i <= n; i++) if (n % i === 0) return false;
    return true;
  }
  var primes = [];
  for (var n = 2; primes.length < 64; n++) if (isPrime(n)) primes.push(n);
  var K = [];
  for (var i = 0; i < 64; i++) {
    K[i] = (Math.pow(2, 32) * (Math.pow(primes[i], 1 / 3) % 1)) | 0;
  }

  // 4. 补位：加 0x80，补 0 到长度 % 64 === 56，再追加 64 位长度
  var bitLen = bytes.length * 8;
  bytes.push(0x80);
  while (bytes.length % 64 !== 56) bytes.push(0);
  var high = Math.floor(bitLen / 0x100000000);
  var low = bitLen >>> 0;
  for (var i = 24; i >= 0; i -= 8) bytes.push((high >>> i) & 0xff);
  for (var i = 24; i >= 0; i -= 8) bytes.push((low >>> i) & 0xff);

  // 5. 主循环（64 轮）
  for (var b = 0; b < bytes.length; b += 64) {
    var w = new Array(64);
    for (var i = 0; i < 16; i++) {
      w[i] = (bytes[b + i * 4] << 24) | (bytes[b + i * 4 + 1] << 16) | (bytes[b + i * 4 + 2] << 8) | bytes[b + i * 4 + 3];
    }
    for (var i = 16; i < 64; i++) {
      var s0 = rr(w[i - 15], 7) ^ rr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
      var s1 = rr(w[i - 2], 17) ^ rr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0;
    }
    var a = H[0], b2 = H[1], c = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
    for (var i = 0; i < 64; i++) {
      var S1 = rr(e, 6) ^ rr(e, 11) ^ rr(e, 25);
      var ch = (e & f) ^ (~e & g);
      var temp1 = (h + S1 + ch + K[i] + w[i]) | 0;
      var S0 = rr(a, 2) ^ rr(a, 13) ^ rr(a, 22);
      var maj = (a & b2) ^ (a & c) ^ (b2 & c);
      var temp2 = (S0 + maj) | 0;
      h = g; g = f; f = e; e = (d + temp1) | 0;
      d = c; c = b2; b2 = a; a = (temp1 + temp2) | 0;
    }
    H[0] = (H[0] + a) | 0;
    H[1] = (H[1] + b2) | 0;
    H[2] = (H[2] + c) | 0;
    H[3] = (H[3] + d) | 0;
    H[4] = (H[4] + e) | 0;
    H[5] = (H[5] + f) | 0;
    H[6] = (H[6] + g) | 0;
    H[7] = (H[7] + h) | 0;
  }

  // 6. 输出 64 位十六进制
  var hex = "";
  for (var i = 0; i < 8; i++) {
    var v = (H[i] >>> 0).toString(16);
    while (v.length < 8) v = "0" + v;
    hex += v;
  }
  return hex;
}

/* ============ 密码锁逻辑 ============ */
(function () {
  var HASH = String(PASSWORD_HASH || "").trim().toLowerCase();
  var lockScreen = document.getElementById("lockScreen");

  // 没配置密码（不是 64 位十六进制）：直接放行，不锁
  if (!/^[a-f0-9]{64}$/.test(HASH)) {
    if (lockScreen) lockScreen.style.display = "none";
    return;
  }

  var lockCard = lockScreen.querySelector(".lock-card");
  var pwInput = document.getElementById("pwInput");
  var pwBtn = document.getElementById("pwBtn");
  var lockErr = document.getElementById("lockErr");
  var UNLOCK_KEY = "album_unlocked_" + HASH.substring(0, 8);

  function unlock() {
    lockScreen.style.display = "none";
    document.body.classList.remove("locked");
    pwInput.value = "";
  }

  // 同一个标签页里解锁过一次，刷新不用再输；关掉标签页重开要重新输
  if (sessionStorage.getItem(UNLOCK_KEY) === "1") { unlock(); return; }

  document.body.classList.add("locked");

  function tryUnlock() {
    if (sha256(pwInput.value) === HASH) {
      sessionStorage.setItem(UNLOCK_KEY, "1");
      unlock();
    } else {
      lockErr.textContent = "密码不对，再试试～";
      lockCard.classList.remove("shake");
      void lockCard.offsetWidth; // 重新触发动画
      lockCard.classList.add("shake");
      pwInput.select();
    }
  }

  pwBtn.addEventListener("click", tryUnlock);
  pwInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") tryUnlock();
  });
  pwInput.focus();
})();
