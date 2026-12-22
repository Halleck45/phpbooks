# Enums and Pattern Matching

An order is pending, shipped, or cancelled. A playing card belongs to one of four suits. A traffic light is red, amber, or green. In each case, the value comes from a short, fixed list.

Before PHP 8.1 you used a string such as `'shipped'`, or an integer constant. If a colleague typed `'shiped'`, PHP did not complain, and you had no single place to look up the valid values.

<img src="images/ch06-fixed-set.png" alt="A free text field with the misspelled word shiped written in it, next to a selector knob that can only point at one of three engraved positions: pending, shipped, cancelled" width="560">

**With an enum, you turn that list into a type, and PHP only accepts the cases you declared.** Compare a text field, where anyone can type anything, with a knob that has three positions.

You met `match` briefly in [Control Flow](ch03-05-control-flow.md), with an HTTP status code, and classes in [Chapter 5](ch05-00-classes.md). An enum looks like a small class, and you will often use `match` with one. The chapter ends with the nullsafe operator, `?->`, for values that may be `null`.
