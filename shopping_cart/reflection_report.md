# Reflection Report

## Challenges During Refactor
Refactoring from procedural to the Module pattern required reorganizing global variables and functions into a closure. The main challenge was ensuring that all cart operations accessed the same internal state without exposing the cart array globally. Adjusting function calls to use the module interface also required careful attention.

## Improvements from Using a Design Pattern
The Module pattern encapsulates the cart logic, preventing accidental modification of the cart from outside the module. This improves maintainability, as all cart operations are managed through a single interface. It also enhances scalability, making it easier to extend functionality without risking global scope pollution or conflicts.

## When to Choose a Design Pattern
A design pattern is preferable when code complexity increases, or when you need to manage state, dependencies, or scalability. For small scripts, procedural code may suffice, but for larger applications or when code reuse and maintainability are priorities, design patterns like the Module pattern are highly beneficial.
