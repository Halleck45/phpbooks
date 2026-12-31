# WordPress: The Media Library at Scale

**With the Media Library, you have uploads, thumbnail generation, and a searchable grid without any plugin, which is enough for most content sites.**

```php
$attachment_id = media_handle_upload('file', $post_id);
$url = wp_get_attachment_url($attachment_id);
$thumb = wp_get_attachment_image_url($attachment_id, 'medium');
```

Once a site holds thousands of images, you usually run short of disk space and bandwidth first. To fix that, move the files to S3-compatible object storage with a plugin; editors keep the same interface:

```bash
wp plugin install amazon-s3-and-cloudfront --activate
wp media-offload run
```

From then on, uploads go through the same screen, and files are stored on and served from object storage instead of the server's disk.

The second problem is image processing. Generating several thumbnail sizes for every upload is CPU-heavy at volume, and the usual answer is to let a CDN resize on the fly instead of pre-generating every size at upload time.

## When to reach for this

Any WordPress site with more than a handful of images, which is nearly all of them.

## When it's the wrong fit

Video hosting, or an application that handles a very large volume of media. Use a dedicated media platform through its API instead.

> **Under the hood:** WordPress generates thumbnail sizes at upload time with PHP's GD or Imagick extension, whichever the server has. It creates every size for every upload, even the sizes nobody requests, which is why large libraries need the offloading described above.
