# Shipping to Production

Once a feature is live, someone, possibly you, has to keep it running, install security patches, and handle the traffic. **This chapter covers how to deploy and host the application you built, with very little new code.**

<img src="images/ch16-loading-dock.png" alt="A loading dock. A delivery truck pulls away toward a city skyline. A small elephant lifts the ramp and holds a clipboard with every box ticked, while a person waves at the truck with a wrench in the other hand" width="560">

Choose according to your framework, and check first whether your client already has a hosting contract.

- [Laravel: Forge and Vapor ($)](ch16-01-laravel-forge-vapor.md): the Laravel team's own deployment products, one for servers, one for serverless.
- [Cloud Hosting: AWS, GCP, and Azure](ch16-02-cloud-hosting-aws-gcp-azure.md): the least-effort option on each cloud when the client already has a contract there.
- [Platform.sh ($): One Deployment Setup for Several Frameworks](ch16-03-platform-sh.md): a managed platform that works with any framework.
- [WordPress: Managed Hosting (Kinsta, WP Engine $)](ch16-04-wordpress-managed-hosting.md): hosting built around what WordPress needs.
- [Nextcloud: All-in-One Docker Deployment](ch16-05-nextcloud-aio-docker.md): the self-hosted path Nextcloud itself recommends.
