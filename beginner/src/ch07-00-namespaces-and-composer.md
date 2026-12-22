# Namespaces, Packages, and Composer

Every example so far has fit in one file. After [Chapter 5](ch05-00-classes.md) and [Chapter 6](ch06-00-enums.md) you have classes and enums, and a project made of a dozen of them does not belong in a single script. This chapter shows how to split code into several files.

You also need to avoid conflicts between names. When you install a package with Composer, PHP's package manager, your project contains code you did not write and cannot rename. If that package defines a class called `Product`, and you have a `Product` too, PHP has no way to tell them apart. **A namespace is a prefix on a name, so that `App\Models\Product` and `Vendor\Package\Product` are two different names.**

You start with Composer. Then you give your own classes a namespace, import them with `use` so you can keep writing short names, and lay out a `src/` folder that mirrors those namespaces. The chapter ends with PSR-4, the convention that Composer uses to find the file of a class from its name.

With the line `require 'vendor/autoload.php'`, you can use every package you install. By the end of the chapter, the same line will load *your own* classes too, so you will not have to write a list of `require` lines at the top of every file.

<img src="images/ch07-one-key.png" alt="A single key labeled vendor/autoload.php opening two doors at once, one marked vendor/ for installed packages and one marked src/ for your own classes" width="560">
