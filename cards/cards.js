// Says who? Turning cards over, opening one in large, sharing it. Without this
// file the pages still work: both faces are in the markup, and a card's own
// page at <slug>/ shows it prerendered over the deck.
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


    // The deck. A card's own page is the same deck with that card already
    // open, so a shared link and a click show the same thing.
    var main = document.querySelector('main[data-base]');
    if (!main) return;
    var deck = Array.prototype.slice.call(document.querySelectorAll('.cards .card'));
    var base = new URL(main.dataset.base || './', location.href).href;
    var homeTitle = main.dataset.homeTitle;
    var viewer = document.querySelector('.viewer');
    var slot = viewer.querySelector('.slot');
    var current = null;
    var opener = null;

    function cardUrl(slug) { return new URL(slug + '/', base).href; }
    function go(url, slug, replace) {
        if (served) history[replace ? 'replaceState' : 'pushState']({ card: slug || null }, '', url);
    }

    deck.forEach(function (card) {
        var button = card.querySelector('.front .turn');
        button.setAttribute('aria-label', 'Open the card: ' + card.querySelector('.claim').textContent);
        button.setAttribute('aria-haspopup', 'dialog');
    });

    function show(slug, autoTurn) {
        var source = document.getElementById(slug);
        if (!source) return false;
        current = slug;
        var card = document.createElement('div');
        card.className = source.className.replace(/\bis-turned\b/, '');
        card.dataset.slug = slug;
        card.innerHTML = source.innerHTML;
        card.querySelector('.front').inert = false;
        card.querySelector('.back').inert = true;
        slot.replaceChildren(card);
        var menu = viewer.querySelector('.share-menu');
        if (menu) menu.hidden = true;
        if (!viewer.open) viewer.showModal();
        viewer.querySelector('[data-share]').focus({ preventScroll: true });
        if (autoTurn !== false) deal(card);
        document.title = '\u201c' + source.querySelector('.claim').textContent + '\u201d Says who?';
        return true;
    }

    function hide(push) {
        if (!viewer.open) return;
        viewer.close();
        current = null;
        document.title = homeTitle;
        if (push) go(base, null, false);
        if (opener) opener.focus({ preventScroll: true });
    }

    document.querySelector('.cards').addEventListener('click', function (event) {
        var button = event.target.closest('.front .turn');
        if (!button) return;
        opener = button;
        var slug = button.closest('.card').id;
        if (show(slug)) go(cardUrl(slug), slug, false);
    });

    // The fan in the hero links to the card pages; with the script it opens the
    // card in place instead of loading the page again.
    document.querySelector('.fan').addEventListener('click', function (event) {
        var link = event.target.closest('a[data-slug]');
        if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.button) return;
        event.preventDefault();
        opener = null;
        if (show(link.dataset.slug)) go(cardUrl(link.dataset.slug), link.dataset.slug, false);
    });

    slot.addEventListener('click', function (event) {
        if (!event.target.closest('.turn')) return;
        var card = slot.querySelector('.card');
        card.dataset.touched = '1';
        turn(card);
    });

    function step(by) {
        var i = deck.findIndex(function (card) { return card.id === current; });
        var next = deck[(i + by + deck.length) % deck.length];
        show(next.id);
        go(cardUrl(next.id), next.id, true);
    }

    viewer.addEventListener('click', function (event) {
        if (event.target === viewer || event.target.closest('[data-close]')) {
            event.preventDefault();
            return hide(true);
        }
        var stepButton = event.target.closest('[data-go]');
        if (stepButton) return step(Number(stepButton.dataset.go));
        if (event.target.closest('[data-deal]')) {
            var others = deck.filter(function (card) { return card.id !== current; });
            var pick = others[Math.floor(Math.random() * others.length)].id;
            show(pick);
            return go(cardUrl(pick), pick, true);
        }
        var shareButton = event.target.closest('[data-share]');
        if (shareButton) share(shareButton, cardUrl(current), slot.querySelector('.claim').textContent);
    });
    viewer.addEventListener('cancel', function (event) { event.preventDefault(); hide(true); });
    viewer.addEventListener('keydown', function (event) {
        if (event.key === 'ArrowLeft') step(-1);
        if (event.key === 'ArrowRight') step(1);
    });

    window.addEventListener('popstate', function (event) {
        if (event.state && event.state.card) show(event.state.card);
        else hide(false);
    });

    // Arriving on a card's page: the server already put the card in the
    // viewer; reopen it as a modal so it behaves like one opened by a click.
    var opened = main.dataset.open || (location.hash.length > 1 && decodeURIComponent(location.hash.slice(1)));
    if (opened && document.getElementById(opened)) {
        if (viewer.open) viewer.close();
        show(opened, !/[?&]front\b/.test(location.search));
        go(location.href, opened, true);
        opener = document.getElementById(opened).querySelector('.front .turn');
    }
})();
