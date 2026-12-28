const t = (key, arg) => chrome.i18n.getMessage(key, arg === undefined ? [] : [String(arg)]);
document.documentElement.lang = chrome.i18n.getUILanguage();
document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });

const button = document.getElementById('go');
const status = document.getElementById('status');
const withTime = document.getElementById('time');

// 記住上次的勾選狀態
try { withTime.checked = localStorage.getItem('withTime') !== 'false'; } catch {}
withTime.addEventListener('change', () => {
  try { localStorage.setItem('withTime', withTime.checked); } catch {}
});

// 在影片頁面內執行，因此不需要額外的網站權限
async function collectDanmaku(includeTime, fileSuffix) {
  try {
    const match = location.pathname.match(/^\/video\/(BV\w+)/);
    if (!match) return { error: 'notVideo' };
    const bvid = match[1];
    const p = Number(new URLSearchParams(location.search).get('p') || 1);
    const get = async url => {
      const r = await fetch(url, { credentials: 'include' });
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      return r;
    };
    const info = await (await get(`https://api.bilibili.com/x/web-interface/view?bvid=${bvid}`)).json();
    const page = info.data?.pages[p - 1];
    if (!page) return { error: 'noInfo' };

    const xml = await (await get(`https://api.bilibili.com/x/v1/dm/list.so?oid=${page.cid}`)).text();
    const fmt = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
    const list = [...new DOMParser().parseFromString(xml, 'text/xml').querySelectorAll('d')]
      .map(d => ({ t: Number(d.getAttribute('p').split(',')[0]), text: d.textContent }))
      .sort((a, b) => a.t - b.t);
    if (!list.length) return { error: 'empty' };

    const suffix = info.data.pages.length > 1 ? `_P${p}` : '';
    // 移除檔名不允許的字元，並限制長度
    const title = Array.from(info.data.title.replace(/[\\/:*?"<>|\u0000-\u001f]/g, '_').replace(/^[.\s]+/, ''))
      .slice(0, 100).join('').trim() || bvid;
    return {
      name: `${title}${suffix}_${fileSuffix}.txt`,
      count: list.length,
      content: list.map(x => includeTime ? `[${fmt(x.t)}] ${x.text}` : x.text).join('\r\n')
    };
  } catch (e) {
    return { error: 'failed', detail: e.message };
  }
}

button.addEventListener('click', async () => {
  button.disabled = true;
  status.textContent = t('loading');
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    const [{ result }] = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      world: 'MAIN',
      func: collectDanmaku,
      args: [withTime.checked, t('fileSuffix')]
    });
    if (result.error) {
      status.textContent = t(result.error, result.detail);
    } else {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([result.content], { type: 'text/plain;charset=utf-8' }));
      a.download = result.name;
      a.click();
      status.textContent = t('done', result.count);
    }
  } catch (e) {
    status.textContent = t('badPage');
  }
  button.disabled = false;
});
