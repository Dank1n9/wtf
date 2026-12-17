// 莫名其妙 - 页面逻辑
(function () {
  'use strict';

  var $ = function (id) { return document.getElementById(id); };

  // ---------- 通用对话框 ----------
  var dialog = $('dialog');
  var dialogTitle = $('dialog-title');
  var dialogText = $('dialog-text');
  var dialogOk = $('dialog-ok');
  var dialogCancel = $('dialog-cancel');

  function showDialog(title, text, okLabel, cancelLabel) {
    dialogTitle.textContent = title;
    dialogText.textContent = text;
    dialogOk.textContent = okLabel || '确定';
    dialogCancel.textContent = cancelLabel || '也确定';
    dialog.hidden = false;
  }

  function hideDialog() {
    dialog.hidden = true;
  }

  dialogOk.addEventListener('click', hideDialog);
  dialogCancel.addEventListener('click', hideDialog);
  $('dialog-x').addEventListener('click', hideDialog);

  // ---------- 随机工具 ----------
  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function pad(n, len) {
    var s = String(n);
    while (s.length < len) s = '0' + s;
    return s;
  }

  // ---------- 访客计数器 ----------
  var counterEl = $('hit-counter');
  var baseHits = 1337;
  var visits = 0;
  try {
    visits = parseInt(localStorage.getItem('wtf_visits') || '0', 10) || 0;
    visits += 1;
    localStorage.setItem('wtf_visits', String(visits));
    var last = localStorage.getItem('wtf_last_visit');
    if (last) {
      $('last-visit').textContent = last;
    }
    var now = new Date();
    localStorage.setItem(
      'wtf_last_visit',
      now.getFullYear() + '-' + pad(now.getMonth() + 1, 2) + '-' + pad(now.getDate(), 2) +
      ' ' + pad(now.getHours(), 2) + ':' + pad(now.getMinutes(), 2)
    );
  } catch (e) {
    visits = 1;
  }
  var hits = baseHits + visits;
  counterEl.textContent = pad(hits, 8);
  $('popup-number').textContent = String(hits);

  // 今日莫名其妙指数
  var indexVal = 60 + Math.floor(Math.random() * 40);
  $('nonsense-index').textContent = String(indexVal);
  $('index-bar').style.width = indexVal + '%';

  // ---------- 按钮区 ----------
  var reply = $('reply');
  var scoreEl = $('nonsense-score');
  var score = 0;

  function say(text) {
    reply.textContent = text;
    score += 1;
    scoreEl.textContent = String(score);
  }

  var repliesMe = [
    '点了，然后呢？',
    '什么也没发生。',
    '你点的这个按钮暂时不在。',
    '恭喜你触发了隐藏剧情：没有隐藏剧情。',
    '按钮表示很舒服，谢谢。',
    '这句话是随机生成的，别当真。',
    '已收到你的点击，将转交给有关部门。',
    '叮！获得莫名其妙 ×1。'
  ];

  var repliesDont = [
    '说了别点。',
    '你还是点了。',
    '人类的好奇心真是可怕。',
    '好吧，再点一次试试。',
    '这个按钮的名字就是它的全部功能。'
  ];

  var repliesAgain = [
    '行。',
    '好了。',
    '点到为止。',
    '没了。',
    '再点也没有了。',
    '你真的很闲。'
  ];

  var repliesReallyDont = [
    '都说了真的别点。',
    '你点了。我记下了。',
    '站长正在赶来。',
    '好吧，其实点了也没事。',
    '恭喜，你什么都没获得。'
  ];

  var dontCount = 0;

  $('btn-me').addEventListener('click', function () {
    say(pick(repliesMe));
  });

  $('btn-dont').addEventListener('click', function () {
    dontCount += 1;
    if (dontCount >= 5) {
      say('你已连续无视警告 ' + dontCount + ' 次，已通知站长，站长在吃饭。');
    } else {
      say(pick(repliesDont));
    }
  });

  $('btn-again').addEventListener('click', function () {
    say(pick(repliesAgain));
  });

  $('btn-really-dont').addEventListener('click', function () {
    say(pick(repliesReallyDont));
  });

  // ---------- 公告轮换 ----------
  var announcements = [
    '本站今日暂停服务，原因：没有原因。',
    '本站已升级至 HTML 3.2，性能提升 0%。',
    '站长正在吃饭，有事请留言，反正也不看。',
    '今日莫名其妙指数偏高，请注意防护。',
    '本站所有内容均为原创，如有雷同，纯属你也莫名其妙。'
  ];
  var annIdx = Math.floor(Math.random() * announcements.length);
  var annEl = $('announce-text');
  annEl.textContent = announcements[annIdx];
  setInterval(function () {
    annIdx = (annIdx + 1) % announcements.length;
    annEl.textContent = announcements[annIdx];
  }, 6000);

  // ---------- 标题栏按钮 ----------
  $('title-bar').addEventListener('click', function (e) {
    var act = e.target.getAttribute('data-act');
    if (act === 'min') {
      showDialog('提示', '最小化？这里没有别的东西可以看。', '好吧', '也行');
    } else if (act === 'max') {
      showDialog('提示', '已经最大了，再大就出屏了。', '知道了', '哦');
    } else if (act === 'close') {
      showDialog(
        '系统错误',
        '莫名其妙.exe 执行了非法操作：原因是它想这么做。',
        '关闭',
        '详细'
      );
      dialogCancel.addEventListener('click', function () {
        // 详细
        setTimeout(function () {
          showDialog('详细', '没有详细信息。该程序拒绝解释。', '确定', '确定');
        }, 50);
      }, { once: true });
    }
  });

  // ---------- 菜单栏 ----------
  var menuReplies = {
    '文件': '文件是什么？这里没有文件。',
    '编辑': '编辑功能已于 1999 年丢失。',
    '查看': '看吧，随便看，反正看不出什么。',
    '帮助': '帮助？本站自己都需要帮助。'
  };

  document.querySelectorAll('.menu-item').forEach(function (el) {
    el.addEventListener('click', function () {
      var name = el.getAttribute('data-menu');
      showDialog(name, menuReplies[name] || '没事。', '确定', '也确定');
    });
  });

  // ---------- 桌面图标 ----------
  $('icon-mycomputer').addEventListener('dblclick', function () {
    showDialog('我的电脑', '里面什么也没有。', '确定', '也确定');
  });
  $('icon-recycle').addEventListener('dblclick', function () {
    showDialog('回收站', '回收站是空的，就像本站的内容一样。', '确定', '也确定');
  });
  $('icon-nonsense').addEventListener('dblclick', function () {
    showDialog('莫名其妙.txt', '内容：莫名其妙。', '确定', '也确定');
  });

  // 单点图标也提示（移动端没有双击）
  document.querySelectorAll('.desk-icon').forEach(function (el) {
    el.addEventListener('click', function () {
      var name = el.querySelector('span').textContent;
      if (name === '我的电脑') showDialog('我的电脑', '里面什么也没有。', '确定', '也确定');
      if (name === '回收站') showDialog('回收站', '回收站是空的，就像本站的内容一样。', '确定', '也确定');
      if (name === '莫名其妙.txt') showDialog('莫名其妙.txt', '内容：莫名其妙。', '确定', '也确定');
    });
  });

  // ---------- 弹窗广告 ----------
  var popup = $('popup');
  var popupClosed = false;

  function closePopup() {
    popup.hidden = true;
    popupClosed = true;
  }

  setTimeout(function () {
    if (!popupClosed) popup.hidden = false;
  }, 1200);

  // 先隐藏，等定时器出现
  popup.hidden = true;

  $('popup-claim').addEventListener('click', function () {
    closePopup();
    showDialog('恭喜', '领取成功！您获得了：莫名其妙。', '好的', '谢谢');
  });
  $('popup-later').addEventListener('click', function () {
    closePopup();
    showDialog('提示', '以后也不会有了。', '确定', '也确定');
  });
  popup.querySelector('[data-act="popup-close"]').addEventListener('click', closePopup);

  // ---------- 死链接 ----------
  document.querySelectorAll('.dead-link').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      showDialog('无法访问', '此链接已失效于 2001 年。', '确定', '也确定');
    });
  });

  // ---------- 开始菜单 ----------
  var startBtn = $('start-btn');
  var startMenu = $('start-menu');

  startBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    var open = startMenu.hidden;
    startMenu.hidden = !open;
    startBtn.classList.toggle('open', open);
  });

  document.addEventListener('click', function () {
    if (!startMenu.hidden) {
      startMenu.hidden = true;
      startBtn.classList.remove('open');
    }
  });

  var startReplies = {
    '程序': '程序都跑了。',
    '文档': '没有文档。',
    '设置': '没什么可设置的，就这样吧。',
    '关机': '关不了。'
  };

  document.querySelectorAll('.start-menu-item').forEach(function (el) {
    el.addEventListener('click', function () {
      var name = el.getAttribute('data-start');
      startMenu.hidden = true;
      startBtn.classList.remove('open');
      showDialog(name, startReplies[name] || '没事。', '确定', '也确定');
    });
  });

  // ---------- 任务栏时钟 ----------
  var clockEl = $('clock');
  function tick() {
    var d = new Date();
    clockEl.textContent = pad(d.getHours(), 2) + ':' + pad(d.getMinutes(), 2);
  }
  tick();
  setInterval(tick, 15000);

  // ---------- 点空白处关对话框 ----------
  dialog.addEventListener('click', function (e) {
    if (e.target === dialog) hideDialog();
  });
})();
