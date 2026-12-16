// Only PHP 8.5 ships; every other version of @php-wasm/web resolves here.
export async function getPHPLoaderModule() {
    throw new Error('Only PHP 8.5 is available');
}
export async function getIntlExtensionPath() {
    throw new Error('Only PHP 8.5 is available');
}
