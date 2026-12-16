// Stands in for @php-wasm/web-8-5 in the bundle. The real package resolves the
// 21 MB php_8_5.wasm next to its loader with import.meta.url, so the loader is
// imported from jsDelivr as is and the binary never enters this repository.
import { jspi } from 'wasm-feature-detect';

const CDN = 'https://cdn.jsdelivr.net/npm/@php-wasm/web-8-5@3.1.71/';

export async function getPHPLoaderModule() {
    const mode = (await jspi()) ? 'jspi' : 'asyncify';
    return import(/* webpackIgnore: true */ CDN + mode + '/php_8_5.js');
}

export async function getIntlExtensionPath() {
    throw new Error('intl is not bundled');
}
