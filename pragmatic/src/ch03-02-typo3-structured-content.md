# TYPO3: Structured Content at Enterprise Scale

Some content sites have a few thousand pages across a dozen departments, in six languages, with an approval workflow before anything goes live. **TYPO3 is a CMS built for that scale**: it has a content tree, fine-grained permissions, and multilingual support (see [Shipping Multi-Language, Multi-Site](ch13-00-shipping-multi-language-multi-site.md)) in its core.

```bash
composer create-project typo3/cms-base-distribution my-site
cd my-site
./vendor/bin/typo3 setup
```

Content lives in a page tree. Each page is built from "content elements," structured blocks (text, images, a form, an embedded plugin) that editors arrange without touching code. When the built-in set doesn't cover a client's need, you add a custom element:

```php
<?php
// Configuration/TCA/Overrides/tt_content.php
use TYPO3\CMS\Core\Utility\ExtensionManagementUtility;

ExtensionManagementUtility::addTcaSelectItem(
    'tt_content',
    'CType',
    ['label' => 'Team Member Card', 'value' => 'teammember_card'],
);
```

Permissions are set per page and per user group. A regional editor manages their department's branch of the tree and cannot touch anyone else's.

## When to reach for this

Large institutional or enterprise sites: universities, government agencies, multinational companies. Several teams own the content, and the editorial workflow is a requirement.

## When it's the wrong fit

A small business site or a single-editor blog. You would spend time setting up a structure you don't need, and with WordPress you would ship the same result faster.

> **Under the hood:** TYPO3's TCA (Table Configuration Array) is a large PHP array that describes how each content type behaves: its fields, their validation, how they render in the backend. TYPO3 generates the editing screens from that array. [API Platform's admin panels](ch05-03-api-platform-auto-admin.md) work in a similar way, from the description of an API.
