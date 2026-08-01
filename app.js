(() => {
      const svg = document.querySelector('.svg-stage > svg');
      if (!svg) return;

      const homeScreen = document.querySelector('.svg-stage');
      const loadingScreen = document.querySelector('.loading-screen');
      const resultScreen = document.querySelector('.result-screen');
      const resultImage = resultScreen.querySelector(':scope > img');
      const currentDishArt = document.querySelector('.current-dish-art');
      const shareOverlay = document.querySelector('.share-overlay');
      const friendSharePreview = document.querySelector('.friend-share-preview');
      const previewImage = friendSharePreview.querySelector('img');
      const shareDishImage = document.querySelector('.share-dish-image');
      const dishes = [
        { name: '肠粉', file: 'dish-changfen.jpg' },
        { name: '牛肉面', file: 'dish-beef-noodles.jpg' },
        { name: '烧烤', file: 'dish-barbecue.jpg' },
        { name: '烤鱼', file: 'dish-grilled-fish.jpg' },
        { name: '泡面', file: 'dish-instant-noodles.jpg' },
        { name: '盖浇饭', file: 'dish-rice-bowl.jpg' },
        { name: '战斧牛排', file: 'dish-tomahawk-steak.jpg' },
        { name: '火锅', file: 'dish-hotpot.jpg' },
        { name: '私房菜', file: 'dish-private-kitchen.jpg' },
        { name: '关东煮', file: 'dish-oden.jpg' }
      ];
      let currentDishIndex = -1;
      const chooseRandomDish = () => {
        let nextIndex;
        do {
          nextIndex = Math.floor(Math.random() * dishes.length);
        } while (dishes.length > 1 && nextIndex === currentDishIndex);
        currentDishIndex = nextIndex;
        const dish = dishes[currentDishIndex];
        currentDishArt.src = dish.file;
        currentDishArt.alt = dish.name;
        resultImage.alt = `这一顿推荐：${dish.name}`;
      };
      const retryCountNodes = document.querySelectorAll('.result-count-badge, .retry-count, .retry-tip-count');
      let retryCount = 8;
      let loadingTimer;
      const updateRetryCount = () => {
        retryCountNodes.forEach((node) => { node.textContent = retryCount; });
      };
      const spendRetry = () => {
        retryCount = Math.max(0, retryCount - 1);
        updateRetryCount();
      };
      const showHome = () => {
        clearTimeout(loadingTimer);
        homeScreen.style.display = '';
        loadingScreen.style.display = 'none';
        resultScreen.style.display = 'none';
        resultScreen.classList.remove('retry-open', 'limit-open');
      };
      const showLoadingThenResult = () => {
        clearTimeout(loadingTimer);
        chooseRandomDish();
        homeScreen.style.display = 'none';
        resultScreen.style.display = 'none';
        resultScreen.classList.remove('retry-open', 'limit-open');
        loadingScreen.style.display = 'block';
        loadingTimer = setTimeout(() => {
          loadingScreen.style.display = 'none';
          resultScreen.style.display = 'block';
        }, 1000);
      };
      document.querySelector('.result-back').addEventListener('click', showHome);
      document.querySelector('.result-share').addEventListener('click', () => {
        shareDishImage.setAttribute('href', currentDishArt.getAttribute('src'));
        shareOverlay.classList.add('is-open');
      });
      document.querySelector('.share-close').addEventListener('click', () => shareOverlay.classList.remove('is-open'));
      shareOverlay.addEventListener('click', (event) => {
        if (event.target === shareOverlay) shareOverlay.classList.remove('is-open');
      });
      document.querySelector('.share-friend').addEventListener('click', () => {
        previewImage.src = 'friend-share.jpg';
        previewImage.alt = '放心，你失落100次，我会打捞你101次';
        shareOverlay.classList.remove('is-open');
        friendSharePreview.classList.add('is-open');
      });
      document.querySelector('.share-save').addEventListener('click', () => {
        previewImage.src = 'local-save.jpg';
        previewImage.alt = '希望你好好吃饭';
        shareOverlay.classList.remove('is-open');
        friendSharePreview.classList.add('is-open');
      });
      const closeFriendSharePreview = () => {
        friendSharePreview.classList.remove('is-open');
        shareOverlay.classList.add('is-open');
      };
      document.querySelector('.friend-share-close').addEventListener('click', closeFriendSharePreview);
      friendSharePreview.addEventListener('click', (event) => {
        if (event.target === friendSharePreview || event.target.tagName === 'IMG') closeFriendSharePreview();
      });
      document.querySelector('.result-retry').addEventListener('click', (event) => {
        event.stopPropagation();
        if (retryCount <= 0) {
          resultScreen.classList.add('limit-open');
          return;
        }
        resultScreen.classList.add('retry-open');
      });
      resultScreen.addEventListener('click', (event) => {
        if (!resultScreen.classList.contains('retry-open')) return;
        if (event.target.closest('.retry-sheet')) return;
        resultScreen.classList.remove('retry-open');
      });
      document.querySelector('.retry-confirm').addEventListener('click', () => {
        if (retryCount <= 0) {
          resultScreen.classList.remove('retry-open');
          resultScreen.classList.add('limit-open');
          return;
        }
        spendRetry();
        resultScreen.classList.remove('retry-open');
        showLoadingThenResult();
      });
      document.querySelector('.limit-remind').addEventListener('click', () => {
        resultScreen.classList.remove('limit-open');
      });

      const svgNS = 'http://www.w3.org/2000/svg';
      const makeTrack = (className, nodes, duplicateOffset) => {
        const track = document.createElementNS(svgNS, 'g');
        track.setAttribute('class', `annotation-track ${className}`);

        const sequence = document.createElementNS(svgNS, 'g');
        nodes.filter(Boolean).forEach((node) => sequence.appendChild(node));
        track.appendChild(sequence);

        const duplicate = sequence.cloneNode(true);
        duplicate.setAttribute('transform', `translate(${duplicateOffset} 0)`);
        track.appendChild(duplicate);
        svg.appendChild(track);
      };

      const pathStartingWith = (prefix) =>
        [...svg.querySelectorAll('path[d]')].find((node) => node.getAttribute('d').startsWith(prefix));

      const topRow = [
        pathStartingWith('M67 105H-9'),
        pathStartingWith('M54 126H-6'),
        pathStartingWith('M193 105H117'),
        svg.querySelector('rect[x="115"][y="117"]'),
        pathStartingWith('M319 105H243'),
        pathStartingWith('M316 121H246')
      ];

      const bottomMaskedCard = svg.querySelector('g[mask="url(#mask1_29_2)"]');
      const bottomRow = [
        bottomMaskedCard,
        pathStartingWith('M193 232H117'),
        pathStartingWith('M187 250H122'),
        pathStartingWith('M319 232H243'),
        pathStartingWith('M310 239H252')
      ];

      [pathStartingWith('M445 105H369'), pathStartingWith('M445 232H369')]
        .filter(Boolean)
        .forEach((node) => node.remove());

      makeTrack('annotation-track--left', topRow, 378);
      makeTrack('annotation-track--right', bottomRow, -378);

      const nodeByPath = (prefix) =>
        [...svg.querySelectorAll('path[d]')].find((node) => node.getAttribute('d').startsWith(prefix));
      const centerSelectedNodes = [
        nodeByPath('M157.689 598.457'),
        nodeByPath('M160.798 601.177'),
        svg.querySelector('g[filter="url(#filter0_f_29_2)"]')
      ].filter(Boolean);
      const leftIdleNodes = [
        nodeByPath('M108.305 588H44.3049'),
        nodeByPath('M62.98 634.94'),
        nodeByPath('M79 611H86.5'),
        nodeByPath('M62 611H69.5'),
        nodeByPath('M64 612C64 610.343'),
        nodeByPath('M82 612C82 610.343')
      ].filter(Boolean);
      const rightIdleNodes = [
        nodeByPath('M331.695 588H267.695'),
        nodeByPath('M287.148 636.69'),
        nodeByPath('M288 609.644L296.005'),
        nodeByPath('M311.511 610.273L303.505'),
        nodeByPath('M292.005 612.129'),
        nodeByPath('M308.005 612.129')
      ].filter(Boolean);

      const selectionLayer = document.createElementNS(svgNS, 'g');
      selectionLayer.setAttribute('id', 'random-choice-selected');
      selectionLayer.setAttribute('pointer-events', 'none');
      selectionLayer.style.display = 'none';
      selectionLayer.innerHTML = `
        <rect x="147" y="595" width="94" height="101" rx="15"
          fill="white" stroke="#EAEAEA" stroke-width="2"/>
        <g fill="#050505">
          <path d="M180 609h7c1.7 0 2.8 1.2 2.8 2.7v3.2a4.6 4.6 0 0 1-9.2 0v-1.4H179c-1.7 0-2.8-1.2-2.8-2.5 0-1.2 1.1-2 3.8-2Z"/>
          <path d="M196 609h7c1.7 0 2.8 1.2 2.8 2.7v3.2a4.6 4.6 0 0 1-9.2 0v-1.4H195c-1.7 0-2.8-1.2-2.8-2.5 0-1.2 1.1-2 3.8-2Z"/>
        </g>
        <image x="24" y="577" width="113" height="123"
          href="Group10.svg" preserveAspectRatio="xMidYMid meet"/>
      `;
      [nodeByPath('M179.839 633.019'), nodeByPath('M184.973 652.117')]
        .filter(Boolean)
        .forEach((node) => selectionLayer.appendChild(node.cloneNode(true)));
      svg.appendChild(selectionLayer);

      const rightSelectionLayer = document.createElementNS(svgNS, 'g');
      rightSelectionLayer.setAttribute('id', 'good-choice-selected');
      rightSelectionLayer.setAttribute('pointer-events', 'none');
      rightSelectionLayer.style.display = 'none';
      rightSelectionLayer.innerHTML = `
        <rect x="147" y="595" width="94" height="101" rx="15"
          fill="white" stroke="#EAEAEA" stroke-width="2"/>
        <g fill="#050505">
          <path d="M180 609h7c1.7 0 2.8 1.2 2.8 2.7v3.2a4.6 4.6 0 0 1-9.2 0v-1.4H179c-1.7 0-2.8-1.2-2.8-2.5 0-1.2 1.1-2 3.8-2Z"/>
          <path d="M196 609h7c1.7 0 2.8 1.2 2.8 2.7v3.2a4.6 4.6 0 0 1-9.2 0v-1.4H195c-1.7 0-2.8-1.2-2.8-2.5 0-1.2 1.1-2 3.8-2Z"/>
        </g>
        <path d="M278 579
          C263 579 255 585 254 597
          C253 603 257 607 260 611
          C255 615 253 620 254 626
          C255 631 258 634 261 637
          C256 641 254 646 255 652
          C256 658 259 661 262 664
          L262 682 C262 691 268 696 278 696
          H332 C342 696 348 691 348 682
          V664 C351 661 354 657 355 652
          C356 646 354 641 349 637
          C352 634 355 631 356 626
          C357 620 355 615 350 611
          C353 607 357 603 356 597
          C355 585 347 579 332 579 Z"
          fill="#FFE115" stroke="#FFC20A" stroke-width="5" stroke-linejoin="round"/>
        <path opacity=".34" d="M278 585C267 585 261 589 260 598C260 602 263 606 266 610V680C266 687 270 690 280 690H330C340 690 344 687 344 680V610C347 606 350 602 350 598C349 589 343 585 332 585Z" fill="#FFE83A"/>
      `;
      [
        nodeByPath('M179.839 633.019'),
        nodeByPath('M184.973 652.117'),
        ...rightIdleNodes.slice(1)
      ].filter(Boolean).forEach((node) => rightSelectionLayer.appendChild(node.cloneNode(true)));
      svg.appendChild(rightSelectionLayer);

      const setSelectedChoice = (choice) => {
        const isCenter = choice === 'center';
        const isRandom = choice === 'random';
        const isGood = choice === 'good';
        centerSelectedNodes.forEach((node) => { node.style.display = isCenter ? '' : 'none'; });
        leftIdleNodes.forEach((node) => { node.style.display = isRandom ? 'none' : ''; });
        rightIdleNodes.forEach((node) => { node.style.display = isGood ? 'none' : ''; });
        selectionLayer.style.display = isRandom ? '' : 'none';
        rightSelectionLayer.style.display = isGood ? '' : 'none';
      };

      const retryChoiceCanvas = document.querySelector('.retry-choice-canvas');
      const idleCard = (x, labelTop, labelBottom, angry = false) => `
        <g>
          <rect x="${x}" y="595" width="94" height="101" rx="15"
            fill="#FFFFFF" stroke="#E1E1E1" stroke-width="2"/>
          ${angry ? `
            <path d="M${x + 34} 611l8 3M${x + 60} 614l8-3" stroke="#050505" stroke-width="4" stroke-linecap="round"/>
            <circle cx="${x + 40}" cy="617" r="4" fill="#050505"/>
            <circle cx="${x + 64}" cy="617" r="4" fill="#050505"/>` : `
            <path d="M${x + 31} 610h8c2 0 3 1.3 3 3v3a5 5 0 0 1-10 0v-1h-2c-2 0-3-1.2-3-2.5 0-1.5 1.3-2.5 4-2.5Z" fill="#050505"/>
            <path d="M${x + 55} 610h8c2 0 3 1.3 3 3v3a5 5 0 0 1-10 0v-1h-2c-2 0-3-1.2-3-2.5 0-1.5 1.3-2.5 4-2.5Z" fill="#050505"/>`}
          <text x="${x + 47}" y="648" text-anchor="middle" fill="#050505"
            font-family="Microsoft YaHei, sans-serif" font-size="14" font-weight="700">${labelTop}</text>
          <text x="${x + 47}" y="669" text-anchor="middle" fill="#050505"
            font-family="Microsoft YaHei, sans-serif" font-size="14" font-weight="700">${labelBottom}</text>
        </g>`;
      const centerSelectedCard = `
        <g>
          <path d="M158 599C155 589 163 584 174 587C180 578 195 577 202 587C213 584 221 589 218 599C231 612 239 634 239 655C239 681 225 689 188 689C151 689 137 681 137 655C137 634 145 612 158 599Z"
            fill="#FFE25B" stroke="#F6C638" stroke-width="5" stroke-linejoin="round"/>
          <path d="M174 609h8c2 0 3 1.5 3 3.2v4a5.5 5.5 0 0 1-11 0v-1.4h-2c-2 0-3.2-1.4-3.2-2.8 0-1.7 1.5-3 5.2-3Z" fill="#050505"/>
          <path d="M195 609h8c2 0 3 1.5 3 3.2v4a5.5 5.5 0 0 1-11 0v-1.4h-2c-2 0-3.2-1.4-3.2-2.8 0-1.7 1.5-3 5.2-3Z" fill="#050505"/>
          <text x="188" y="648" text-anchor="middle" fill="#050505" font-family="Microsoft YaHei, sans-serif" font-size="14" font-weight="700">正在</text>
          <text x="188" y="669" text-anchor="middle" fill="#050505" font-family="Microsoft YaHei, sans-serif" font-size="14" font-weight="700">纠结</text>
        </g>`;
      const goodSelectedCard = `
        <g>
          <path d="M278 579C263 579 255 585 254 597C253 603 257 607 260 611C255 615 253 620 254 626C255 631 258 634 261 637C256 641 254 646 255 652C256 658 259 661 262 664V682C262 691 268 696 278 696H332C342 696 348 691 348 682V664C351 661 354 657 355 652C356 646 354 641 349 637C352 634 355 631 356 626C357 620 355 615 350 611C353 607 357 603 356 597C355 585 347 579 332 579Z"
            fill="#FFE115" stroke="#FFC20A" stroke-width="5" stroke-linejoin="round"/>
          <path d="M288 609l8 3M312 609l-8 3" stroke="#050505" stroke-width="4" stroke-linecap="round"/>
          <circle cx="292" cy="617" r="4" fill="#050505"/><circle cx="308" cy="617" r="4" fill="#050505"/>
          <text x="305" y="648" text-anchor="middle" fill="#050505" font-family="Microsoft YaHei, sans-serif" font-size="14" font-weight="700">整点</text>
          <text x="305" y="669" text-anchor="middle" fill="#050505" font-family="Microsoft YaHei, sans-serif" font-size="14" font-weight="700">好的</text>
        </g>`;
      const renderRetryChoices = (choice) => {
        if (choice === 'random') {
          retryChoiceCanvas.innerHTML = `
            <image x="24" y="577" width="113" height="123" href="Group10.svg"/>
            ${idleCard(147, '正在', '纠结')}${idleCard(253, '整点', '好的', true)}`;
        } else if (choice === 'good') {
          retryChoiceCanvas.innerHTML = `${idleCard(29, '随便', '吃点')}${idleCard(147, '正在', '纠结')}${goodSelectedCard}`;
        } else {
          retryChoiceCanvas.innerHTML = `${idleCard(29, '随便', '吃点')}${centerSelectedCard}${idleCard(253, '整点', '好的', true)}`;
        }
      };
      renderRetryChoices('center');
      document.querySelectorAll('[data-retry-choice]').forEach((button) => {
        button.addEventListener('click', () => renderRetryChoices(button.dataset.retryChoice));
      });

      const addHitArea = (x, y, width, height, label, onClick) => {
        const hit = document.createElementNS(svgNS, 'rect');
        hit.setAttribute('class', 'choice-hit-area');
        hit.setAttribute('x', x);
        hit.setAttribute('y', y);
        hit.setAttribute('width', width);
        hit.setAttribute('height', height);
        hit.setAttribute('rx', '14');
        hit.setAttribute('fill', 'transparent');
        hit.setAttribute('aria-label', label);
        hit.setAttribute('tabindex', '0');
        hit.addEventListener('click', onClick);
        hit.addEventListener('keydown', (event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            onClick();
          }
        });
        svg.appendChild(hit);
      };

      addHitArea(24, 577, 113, 123, '选择随便吃点', () => setSelectedChoice('random'));
      addHitArea(147, 588, 94, 108, '选择正在纠结', () => setSelectedChoice('center'));
      addHitArea(252, 577, 104, 123, '选择整点好的', () => setSelectedChoice('good'));
      addHitArea(29, 726, 318, 56, '帮我选', showLoadingThenResult);
    })();