# Interfaces, Traits, and Generic-Style Code

This chapter is about code that several classes have in common.

For example, you may want to print a summary of an invoice line and of a shipping fee, with the same function. You may also want to write to a log from a payment processor and from a report generator, without copying the logging code. **For the first need, you use an interface; for the second, a trait.**

An interface is a list of methods that a class promises to have, without the code of those methods. A trait is code that PHP copies into the classes that ask for it.

<img src="images/ch11-shape-vs-borrow.png" alt="On the left, several different objects all fit through the same cut-out shape, labeled interface. On the right, the same page of code is photocopied and pasted into two unrelated binders, labeled trait" width="600">

The chapter also covers generics, which PHP does not have. You cannot write `Collection<Product>` and have PHP refuse a `Banana`. Instead, you write the type in a comment, and check it with a separate program before you put your code in production.
