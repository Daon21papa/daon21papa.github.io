/* 다온파파 허브 암호 다운로드 (AES-GCM + PBKDF2, 브라우저 복호화)
   사용법: <button data-hub-download="downloads/파일.enc" data-filename="원본파일명.pdf">다운로드</button>
   이 스크립트를 페이지에 한 번 포함하면 됩니다. 암호는 소스에 없습니다. */
(function () {
  async function decryptDownload(url, filename, password) {
    const res = await fetch(url);
    if (!res.ok) throw new Error('파일을 불러오지 못했습니다 (' + res.status + ')');
    const buf = new Uint8Array(await res.arrayBuffer());
    const salt = buf.slice(0, 16), iv = buf.slice(16, 28), cipher = buf.slice(28);
    const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveKey']);
    const key = await crypto.subtle.deriveKey(
      { name: 'PBKDF2', salt, iterations: 200000, hash: 'SHA-256' },
      base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
    const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, cipher); // 암호 틀리면 여기서 실패
    const blob = new Blob([plain]);
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  }

  document.addEventListener('click', async function (e) {
    const btn = e.target.closest('[data-hub-download]');
    if (!btn) return;
    const password = prompt('다운로드 암호를 입력하세요');
    if (!password) return;
    const original = btn.textContent;
    btn.disabled = true; btn.textContent = '복호화 중…';
    try {
      await decryptDownload(btn.dataset.hubDownload, btn.dataset.filename || 'download', password);
      btn.textContent = '다운로드 완료';
    } catch (err) {
      alert('암호가 맞지 않거나 파일을 불러오지 못했습니다.');
      btn.textContent = original;
    } finally {
      btn.disabled = false;
      setTimeout(() => { btn.textContent = original; }, 3000);
    }
  });
})();
