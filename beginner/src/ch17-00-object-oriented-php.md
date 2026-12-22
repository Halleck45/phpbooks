# Object-Oriented PHP

In Chapter 5, you wrote classes, and in Chapter 11, interfaces. **In this chapter, you write classes that build on other classes**, as you will see in most libraries and frameworks.

One example runs through the whole chapter: a shop that accepts several kinds of payment. With `extends`, you write a `CreditCard` class that builds on a `PaymentMethod` class, and with `parent::`, you call the code of the original class. You can then write a function that accepts any payment method, including the ones you add later. This is called polymorphism.

You then compare abstract classes and interfaces, and learn when to use each.

The second half of the chapter covers magic methods, which PHP calls for you in some situations, for example when you use an object as a string. Some are useful every day, and others make your code harder to read.

At the end, you use the payment example to write a common design pattern, called Strategy.
