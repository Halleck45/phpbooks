// Runs in a Web Worker, so an endless loop freezes the worker and not the page:
// the page terminates it after a timeout and starts a fresh one.
import { loadWebRuntime } from '@php-wasm/web';
import { PHP } from '@php-wasm/universal';

const RUNNER = `<?php
ini_set('display_errors', '1');
ini_set('html_errors', '0');
ini_set('log_errors', '0');
error_reporting(E_ALL);
// The CLI defines these; the runtime here answers a web request.
defined('STDIN') || define('STDIN', fopen('php://stdin', 'r'));
defined('STDOUT') || define('STDOUT', fopen('php://output', 'w'));
defined('STDERR') || define('STDERR', fopen('php://output', 'w'));
$argv = ['script.php'];
$argc = 1;
foreach (json_decode(file_get_contents('/tmp/book/context.json')) as $__file) {
    ob_start();
    try { include $__file; } catch (\\Throwable $__error) {}
    ob_end_clean();
}
unset($__file, $__error);
include '/tmp/book/main.php';
`;

let php = null;

async function boot() {
    if (!php) {
        php = new PHP(await loadWebRuntime('8.5'));
        php.mkdirTree('/tmp/book');
        php.writeFile('/tmp/book/runner.php', RUNNER);
        self.postMessage({ ready: true });
    }
    return php;
}

function withOpenTag(code) {
    return /<\?(php|=)/.test(code) ? code : '<?php\n' + code;
}

self.onmessage = async (event) => {
    const { id, code, context } = event.data;
    try {
        const runtime = await boot();
        const files = (context || []).map((source, i) => {
            const path = '/tmp/book/context-' + i + '.php';
            runtime.writeFile(path, withOpenTag(source));
            return path;
        });
        runtime.writeFile('/tmp/book/context.json', JSON.stringify(files));
        runtime.writeFile('/tmp/book/main.php', withOpenTag(code));
        const started = performance.now();
        let output;
        try {
            const response = await runtime.run({ scriptPath: '/tmp/book/runner.php' });
            output = response.text + (response.errors ? '\n' + response.errors : '');
        } catch (error) {
            // A fatal error can leave the runtime unusable: start over next time.
            output = (error.response ? error.response.text : '') || String(error.message || error);
            php = null;
        }
        self.postMessage({ id, output, ms: Math.round(performance.now() - started) });
    } catch (error) {
        php = null;
        self.postMessage({ id, failed: true, output: String(error && error.message || error) });
    }
};
