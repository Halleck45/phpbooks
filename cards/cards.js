// Says who? Turning cards over, opening one in large, sharing it. The pages
// work without this file: both faces are in the markup, and every card has its
// own page at <slug>/, which is the link people share.
(function () {
    'use strict';

    var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var served = /^https?:$/.test(location.protocol);

    function turn(card, toBack) {
        var back = toBack === undefined ? !card.classList.contains('is-turned') : toBack;
        card.classList.toggle('is-turned', back);
        var front = card.querySelector('.front');
        var rear = card.querySelector('.back');
        front.inert = back;
        rear.inert = !back;
        var focused = document.activeElement && card.contains(document.activeElement);
        if (focused) (back ? rear : front).querySelector('.turn').focus({ preventScroll: true });
    }

    // Hand the card over the way you would at a table: the claim first, then
    // the answer. A click before that keeps it where the reader put it.
    function deal(card) {
        setTimeout(function () {
            if (!card.dataset.touched) turn(card, true);
        }, still ? 500 : 1000);
    }

    // Sharing: the system sheet where there is one (phones, some desktops),
    // otherwise a small menu with the link and the usual places to post it.
    function shareMenu(button) {
        var menu = button.parentNode.querySelector('.share-menu');
        if (menu) return menu;
        menu = document.createElement('div');
        menu.className = 'share-menu';
        menu.hidden = true;
        menu.innerHTML =
            '<button type="button" data-copy-link>Copy the link</button>' +
            '<a data-net="linkedin" target="_blank" rel="noopener">LinkedIn</a>' +
            '<a data-net="bluesky" target="_blank" rel="noopener">Bluesky</a>' +
            '<a data-net="x" target="_blank" rel="noopener">X</a>';
        button.parentNode.appendChild(menu);
        return menu;
    }

    function share(button, url, claim) {
        var text = '\u201c' + claim + '\u201d Says who?';
        if (navigator.share && matchMedia('(pointer: coarse)').matches) {
            navigator.share({ title: text, text: text, url: url }).catch(function () {});
            return;
        }
        var menu = shareMenu(button);
        var q = encodeURIComponent;
        var links = {
            linkedin: 'https://www.linkedin.com/sharing/share-offsite/?url=' + q(url),
            bluesky: 'https://bsky.app/intent/compose?text=' + q(text + ' ' + url),
            x: 'https://x.com/intent/post?text=' + q(text) + '&url=' + q(url)
        };
        Array.prototype.forEach.call(menu.querySelectorAll('[data-net]'), function (a) {
            a.href = links[a.dataset.net];
        });
        var copy = menu.querySelector('[data-copy-link]');
        copy.textContent = 'Copy the link';
        copy.onclick = function () {
            navigator.clipboard.writeText(url).then(function () {
                copy.textContent = 'Copied';
                setTimeout(function () { menu.hidden = true; }, 900);
            });
        };
        menu.hidden = !menu.hidden;
        if (!menu.hidden) copy.focus();
    }

    document.addEventListener('click', function (event) {
        // A click outside an open share menu closes it.
        Array.prototype.forEach.call(document.querySelectorAll('.share-menu:not([hidden])'), function (menu) {
            if (!menu.parentNode.contains(event.target)) menu.hidden = true;
        });
    });

    function cardUrl(slug, base) {
        return new URL(slug + '/', base).href;
    }

    // The page of one card.
    var single = document.querySelector('.one .stage .card');
    if (single) {
        if (!/[?&]front\b/.test(location.search)) deal(single);
        single.addEventListener('click', function (event) {
            if (event.target.closest('.turn')) { turn(single); single.dataset.touched = '1'; }
        });

        document.addEventListener('keydown', function (event) {
            if (event.altKey || event.ctrlKey || event.metaKey) return;
            var rel = { ArrowLeft: 'prev', ArrowRight: 'next' }[event.key];
            if (rel) {
                var link = document.querySelector('a[rel=' + rel + ']');
                if (link) location.href = link.href;
            }
        });

        var shareButton = document.querySelector('.one [data-share]');
        shareButton.addEventListener('click', function () {
            share(shareButton, location.origin + location.pathname, single.querySelector('.claim').textContent);
        });

        var dealButton = document.querySelector('[data-deal]');
        if (dealButton && window.DECK) {
            dealButton.addEventListener('click', function (event) {
                var here = single.dataset.slug;
                var others = window.DECK.filter(function (slug) { return slug !== here; });
                event.preventDefault();
                location.href = '../' + others[Math.floor(Math.random() * others.length)] + '/';
            });
        }
        return;
    }

    // The deck.
    var deck = Array.prototype.slice.call(document.querySelectorAll('.cards .card'));
    if (!deck.length) return;
    var base = location.href.replace(/[?#].*$/, '').replace(/[^/]*$/, '');
    var viewer = document.querySelector('.viewer');
    var slot = viewer.querySelector('.slot');
    var current = null;
    var opener = null;

    deck.forEach(function (card) {
        var button = card.querySelector('.front .turn');
        button.setAttribute('aria-label', 'Open the card: ' + card.querySelector('.claim').textContent);
        button.setAttribute('aria-haspopup', 'dialog');
    });

    function show(slug, push) {
        var source = document.getElementById(slug);
        if (!source) return;
        current = slug;
        var card = document.createElement('div');
        card.className = source.className.replace(/\bis-turned\b/, '');
        card.dataset.slug = slug;
        card.innerHTML = source.innerHTML;
        card.querySelector('.front').inert = false;
        card.querySelector('.back').inert = true;
        slot.replaceChildren(card);
        viewer.querySelector('[data-page]').href = slug + '/';
        var menu = viewer.querySelector('.share-menu');
        if (menu) menu.hidden = true;
        if (!viewer.open) viewer.showModal();
        viewer.querySelector('[data-share]').focus({ preventScroll: true });
        deal(card);
        if (push) {
            if (served) history.pushState({ card: slug }, '', cardUrl(slug, base));
            else history.replaceState(null, '', '#' + slug);
        }
        document.title = '\u201c' + source.querySelector('.claim').textContent + '\u201d Says who?';
    }

    function hide(push) {
        if (!viewer.open) return;
        viewer.close();
        current = null;
        document.title = homeTitle;
        if (push) {
            if (served) history.pushState(null, '', base);
            else history.replaceState(null, '', location.pathname + location.search);
        }
        if (opener) opener.focus({ preventScroll: true });
    }

    var homeTitle = document.title;

    document.querySelector('.cards').addEventListener('click', function (event) {
        var button = event.target.closest('.front .turn');
        if (!button) return;
        opener = button;
        show(button.closest('.card').id, true);
    });

    slot.addEventListener('click', function (event) {
        if (!event.target.closest('.turn')) return;
        var card = slot.querySelector('.card');
        card.dataset.touched = '1';
        turn(card);
    });

    viewer.addEventListener('click', function (event) {
        if (event.target === viewer || event.target.closest('[data-close]')) return hide(true);
        var go = event.target.closest('[data-go]');
        if (go) return step(Number(go.dataset.go));
        var shareButton = event.target.closest('[data-share]');
        if (shareButton) share(shareButton, cardUrl(current, base), slot.querySelector('.claim').textContent);
    });
    viewer.addEventListener('cancel', function (event) { event.preventDefault(); hide(true); });
    viewer.addEventListener('keydown', function (event) {
        if (event.key === 'ArrowLeft') step(-1);
        if (event.key === 'ArrowRight') step(1);
    });

    function step(by) {
        var visible = deck.filter(function (card) { return !card.hidden; });
        var i = visible.findIndex(function (card) { return card.id === current; });
        var next = visible[(i + by + visible.length) % visible.length];
        if (served) history.replaceState({ card: next.id }, '', cardUrl(next.id, base));
        else history.replaceState(null, '', '#' + next.id);
        show(next.id, false);
    }

    window.addEventListener('popstate', function (event) {
        if (event.state && event.state.card) show(event.state.card, false);
        else hide(false);
    });

    // index.html#<slug> opens that card, for links made before the card pages.
    if (location.hash.length > 1) show(decodeURIComponent(location.hash.slice(1)), false);

    // The finder: type what was said, keep the cards that match.
    var finder = document.getElementById('q');
    var count = document.querySelector('.count');
    var empty = document.querySelector('.empty');
    var norm = function (s) {
        return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9.]+/g, ' ');
    };
    var texts = deck.map(function (card) {
        return { claim: norm(card.querySelector('.claim').textContent), all: norm(card.textContent) };
    });
    finder.addEventListener('input', function () {
        var words = norm(finder.value).split(' ').filter(Boolean);
        var shown = 0;
        deck.forEach(function (card, i) {
            // A word in the claim counts; the rest of the card only for longer words.
            var hit = words.every(function (w) {
                return texts[i].claim.indexOf(w) !== -1 || (w.length > 3 && texts[i].all.indexOf(w) !== -1);
            });
            card.hidden = !hit;
            if (hit) shown++;
        });
        count.textContent = words.length ? (shown === 1 ? '1 card' : shown + ' cards') : '';
        empty.hidden = shown !== 0;
    });
})();
