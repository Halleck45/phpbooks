// Makes every ```php block of a book runnable in the browser: a Run button next
// to mdBook's copy button, the code editable in place, the output underneath.
// PHP 8.5 is WordPress Playground's WebAssembly build, loaded from jsDelivr on
// the first click only. A block fenced as ```php,norun gets no button.
//
// A block first runs alone. If PHP reports an error, it runs again with the
// page's previous blocks loaded silently before it, for the classes, functions
// and variables they define; that second output wins only if it is clean.
(function () {
    'use strict';

    var WORKER_SOURCE = __WORKER_SOURCE__;
    var TIMEOUT_MS = 10000;

    var fr = document.documentElement.lang === 'fr';
    var t = fr ? {
        run: 'Exécuter ce code (Ctrl+Entrée)',
        reset: 'Revenir au code du livre',
        loading: 'Chargement de PHP 8.5 dans le navigateur (8 Mo, une seule fois)…',
        running: 'Exécution…',
        empty: '(aucune sortie)',
        timeout: 'Arrêté après 10 secondes.',
        failed: 'PHP n’a pas pu démarrer dans ce navigateur : ',
        label: 'Sortie, PHP 8.5'
    } : document.documentElement.lang === 'zh-CN' ? {
        run: '运行代码（Ctrl+Enter）',
        reset: '还原书中的代码',
        loading: '正在浏览器中加载 PHP 8.5（8 MB，仅首次加载）…',
        running: '正在运行…',
        empty: '（无输出）',
        timeout: '已超时，运行 10 秒后停止。',
        failed: '无法在此浏览器中启动 PHP：',
        label: '输出，PHP 8.5'
    } : {
        run: 'Run this code (Ctrl+Enter)',
        reset: 'Back to the code in the book',
        loading: 'Loading PHP 8.5 in your browser (8 MB, once)…',
        running: 'Running…',
        empty: '(no output)',
        timeout: 'Stopped after 10 seconds.',
        failed: 'PHP could not start in this browser: ',
        label: 'Output, PHP 8.5'
    };

    var playIcon = '<svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M4 2.5v11l9-5.5z"/></svg>';
    var resetIcon = '<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 8a5 5 0 1 0 1.5-3.5M3 2.5V5h2.5"/></svg>';

    var css = [
        '.php-run-button, .php-reset-button { cursor: pointer; }',
        'pre > code.php-editable { outline: none; }',
        'pre > code.php-editable:focus { box-shadow: inset 0 0 0 1px var(--links); }',
        '.php-output { margin: -12px 0 16px; padding: 10px 14px; border: 1px solid var(--table-border-color);',
        '  border-top: none; border-radius: 0 0 4px 4px; background: var(--quote-bg);',
        '  font-family: var(--mono-font, monospace); font-size: 0.85em; white-space: pre-wrap; overflow-x: auto; }',
        '.php-output-label { display: block; margin-bottom: 4px; font-family: inherit; font-size: 0.8em; opacity: 0.6; }',
        '.php-output.php-pending { opacity: 0.7; }',
        '@media print { .php-run-button, .php-reset-button, .php-output { display: none !important; } }'
    ].join('\n');

    var worker = null;
    var booted = false;
    var pending = {};
    var nextId = 0;

    function startWorker() {
        var url = URL.createObjectURL(new Blob([WORKER_SOURCE], { type: 'text/javascript' }));
        worker = new Worker(url, { type: 'module' });
        worker.onmessage = function (event) {
            if (event.data.ready) {
                booted = true;
                Object.keys(pending).forEach(function (id) {
                    if (!pending[id].timer) pending[id].timer = setTimeout(function () { kill(id); }, TIMEOUT_MS);
                });
                return;
            }
            var job = pending[event.data.id];
            if (!job) return;
            delete pending[event.data.id];
            clearTimeout(job.timer);
            if (!event.data.failed) booted = true;
            job.resolve(event.data);
        };
    }

    function execute(code, context) {
        if (!worker) startWorker();
        var id = ++nextId;
        return new Promise(function (resolve) {
            pending[id] = {
                resolve: resolve,
                // The first run also downloads PHP: the clock starts once it is up.
                timer: booted ? setTimeout(function () { kill(id); }, TIMEOUT_MS) : null
            };
            worker.postMessage({ id: id, code: code, context: context });
        });
    }

    function kill(id) {
        var job = pending[id];
        delete pending[id];
        worker.terminate();
        worker = null;
        booted = false;
        Object.keys(pending).forEach(function (other) {
            pending[other].resolve({ output: t.timeout });
            delete pending[other];
        });
        if (job) job.resolve({ output: t.timeout });
    }

    // Names a block declares at top level: class, interface, trait, enum, function.
    function declared(code) {
        var names = [];
        var re = /^[ \t]*(?:(?:final|abstract|readonly)\s+)*(?:class|interface|trait|enum|function)\s+([A-Za-z_]\w*)/gm;
        var m;
        while ((m = re.exec(code))) names.push(m[1].toLowerCase());
        return names;
    }

    // The page's earlier runnable blocks, minus any that would redeclare a name
    // the block itself or a later block declares (PHP cannot catch that error).
    function contextFor(block) {
        var before = [];
        for (var i = 0; i < blocks.length && blocks[i] !== block; i++) before.push(original(blocks[i]));
        var taken = {};
        declared(source(block)).forEach(function (n) { taken[n] = true; });
        var kept = [];
        for (var j = before.length - 1; j >= 0; j--) {
            var names = declared(before[j]);
            if (names.some(function (n) { return taken[n]; })) continue;
            names.forEach(function (n) { taken[n] = true; });
            kept.unshift(before[j]);
        }
        return kept;
    }

    var ERROR = /^(PHP )?(Fatal error|Warning|Parse error|Deprecated|Notice):/m;
    var MISSING = /(not found|does not exist|Undefined variable|undefined function|Undefined constant)/;

    function tidy(output) {
        return output
            .replace(/\/tmp\/book\/main\.php/g, 'code.php')
            .replace(/\/tmp\/book\/context-\d+\.php/g, 'an earlier block')
            .replace(/\/tmp\/book\//g, '')
            .replace(/^PHP (Fatal error|Warning|Notice|Deprecated|Parse error):[^\n]*\n(?=(Fatal error|Warning|Notice|Deprecated|Parse error):)/gm, '')
            .replace(/\s+$/, '');
    }

    function run(block) {
        var out = outputFor(block);
        out.classList.add('php-pending');
        out.lastChild.textContent = booted ? t.running : t.loading;
        var code = source(block);
        execute(code, []).then(function (alone) {
            if (alone.failed || !ERROR.test(alone.output)) return alone;
            var context = contextFor(block);
            if (!context.length) return alone;
            // Keep the context run when it is clean, or when it supplies the
            // names the block was missing and leaves only an error the book
            // shows on purpose. Otherwise the block's own error is the answer.
            return execute(code, context).then(function (withContext) {
                if (!ERROR.test(withContext.output)) return withContext;
                return MISSING.test(alone.output) && !MISSING.test(withContext.output) ? withContext : alone;
            });
        }).then(function (result) {
            out.classList.remove('php-pending');
            out.lastChild.textContent = result.failed ? t.failed + result.output : (tidy(result.output) || t.empty);
        });
    }

    function outputFor(block) {
        var pre = block.parentNode;
        var out = pre.nextElementSibling;
        if (out && out.classList.contains('php-output')) return out;
        out = document.createElement('div');
        out.className = 'php-output';
        out.setAttribute('role', 'status');
        out.setAttribute('aria-live', 'polite');
        var label = document.createElement('span');
        label.className = 'php-output-label';
        label.textContent = t.label;
        out.appendChild(label);
        out.appendChild(document.createTextNode(''));
        pre.parentNode.insertBefore(out, pre.nextSibling);
        return out;
    }

    var originals = new WeakMap();
    function source(block) { return block.innerText.replace(/\n$/, ''); }
    function original(block) { return originals.get(block).text; }

    function button(className, title, icon) {
        var b = document.createElement('button');
        b.className = className;
        b.title = title;
        b.setAttribute('aria-label', title);
        b.innerHTML = icon;
        return b;
    }

    var style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);

    var blocks = Array.prototype.filter.call(
        document.querySelectorAll('#mdbook-content pre > code.language-php, main pre > code.language-php'),
        function (code) { return !code.classList.contains('norun'); }
    ).filter(function (code, i, all) { return all.indexOf(code) === i; });

    blocks.forEach(function (block) {
        var pre = block.parentNode;
        originals.set(block, { html: block.innerHTML, text: source(block) });

        var buttons = pre.querySelector('.buttons');
        if (!buttons) {
            buttons = document.createElement('div');
            buttons.className = 'buttons';
            pre.insertBefore(buttons, pre.firstChild);
        }
        var runButton = button('php-run-button', t.run, playIcon);
        var resetButton = button('php-reset-button', t.reset, resetIcon);
        resetButton.hidden = true;
        buttons.insertBefore(resetButton, buttons.firstChild);
        buttons.insertBefore(runButton, buttons.firstChild);

        block.setAttribute('contenteditable', 'plaintext-only');
        block.setAttribute('spellcheck', 'false');
        block.classList.add('php-editable');

        runButton.addEventListener('click', function () { run(block); });
        resetButton.addEventListener('click', function () {
            block.innerHTML = originals.get(block).html;
            resetButton.hidden = true;
        });
        block.addEventListener('input', function () { resetButton.hidden = false; });
        block.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                e.preventDefault();
                run(block);
            }
        });
    });
})();
