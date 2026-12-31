## 1. Class and Object

### What is a Class?

A class is a blueprint used to define properties and methods for creating objects.

### What is an Object?

An object is an instance of a class. It contains its own data and can use the methods defined by that class.

### Example

```dart
class Student {
  String name = '';
  int age = 0;
}

void main() {
  // Creating first object
  Student student1 = Student();

  student1.name = 'Arun';
  student1.age = 22;

  // Creating second object
  Student student2 = Student();

  student2.name = 'Kumar';
  student2.age = 24;

  print(student1.name);
  print(student1.age);

  print(student2.name);
  print(student2.age);
}
```

**Interview definition:**

A class is a blueprint that defines properties and methods. An object is an instance of that class, created to access and use those properties and methods.

---

## 2. Instance Variables and Instance Methods

### A. Instance Variables

Variables declared inside a class, but outside its methods, are called instance variables.

```dart
class Student {
  String name = '';
  int age = 0;
  int mark = 0;
}
```

Here:
- `name`
- `age`
- `mark`

These are instance variables.

Each object has its own instance variables.

### B. Instance Methods

An instance method is a function declared inside a class that performs an action using an object's data.

```dart
class Student {
  String name = '';
  int age = 0;
  int mark = 0;

  void displayDetails() {
    print('Name: $name');
    print('Age: $age');
    print('Mark: $mark');
  }
}

void main() {
  Student student1 = Student();

  student1.name = 'Arun';
  student1.age = 22;
  student1.mark = 85;

  student1.displayDetails();
}
```

**Remember:**
- Instance variables store an object's data.
- Instance methods define an object's behaviour.
- Instance members are accessed through an object.

---

## 3. Constructors in Dart

### A. Why do we need constructors?

Consider a class called Employee.

```dart
class Employee {
  String name = '';
  int age = 0;
  double salary = 0;
}
```

We can create an object and assign values afterwards:

```dart
void main() {
  Employee e1 = Employee();

  e1.name = 'Muthu';
  e1.age = 25;
  e1.salary = 33000;
}
```

Here, we are doing two separate things:

1. Creating an object.
2. Assigning values to that object afterwards.

Instead, we can pass values while creating the object. That's why constructors are useful.

### B. What is a Constructor?

A constructor is a special function of a class that executes when an object is created.

Its main purpose is to initialize an object's properties.

**Important characteristics:**
- An unnamed constructor has the same name as its class.
- It has no return type, not even `void`.
- It executes during object creation.
- It can accept parameters.
- A class can have one unnamed constructor and multiple named constructors.
- Constructors are not inherited by subclasses.

### C. Default / Implicit Constructor

An implicit constructor is automatically provided by Dart when you don't define any constructor in your class.

```dart
class Student {
  String name = 'Muthu';
}

void main() {
  Student s1 = Student();

  print(s1.name);
}
```

Dart automatically provides a no-argument constructor.

```dart
Student() {
}
```

**Important:**
- Dart provides an implicit no-argument constructor if no constructor is declared.
- Once you declare a constructor, Dart does not automatically provide the implicit no-argument constructor.

### D. Explicit Constructor

An explicit constructor is a constructor manually defined by the developer.

```dart
class Student {
  String name = 'Muthu';

  Student() {
    print('Student object created');
  }
}

void main() {
  Student s1 = Student();

  print(s1.name);
}
```

**Difference:**

| Implicit | Explicit |
|---|---|
| Automatically provided by Dart | Written by developer |
| No constructor code needed | We define the constructor |
| No-argument constructor | Can accept parameters or no parameters |

### E. Parameterized Constructor

A parameterized constructor accepts parameters to initialize object properties.

```dart
class Student {
  String name;
  int age;

  Student(String studentName, int studentAge)
      : name = studentName,
        age = studentAge;
}

void main() {
  Student s1 = Student('Muthu', 25);

  print(s1.name);
  print(s1.age);
}
```

**Understanding parameter vs instance variable:**

| Variable | Meaning |
|---|---|
| `name` | Instance variable |
| `age` | Instance variable |
| `studentName` | Constructor parameter |
| `studentAge` | Constructor parameter |

Constructor parameters receive values, and the initializer list assigns those values to the object's properties.

### F. Dart Shorthand Constructor (`this`)

Dart provides a shorter way to initialize instance variables directly from constructor parameters.

**Traditional constructor:**

```dart
class Calculation {
  int number1;
  int number2;

  Calculation(int calNum1, int calNum2)
      : number1 = calNum1,
        number2 = calNum2;
}
```

**Shorthand constructor:**

```dart
class Calculation {
  int number1;
  int number2;

  Calculation(this.number1, this.number2);
}
```

Both perform the same initialization.

**What does `this` mean?**

`this` refers to the current object.

For example:

```dart
Calculation(this.number1, this.number2);
```

- `this.number1` refers to the current object's `number1` property.
- `this.number2` refers to the current object's `number2` property.

Dart automatically assigns the received parameter values to those properties.

### G. Named Constructor

A named constructor allows a class to provide multiple ways of creating and initializing objects.

```dart
class Student {
  String name;
  int age;

  Student(this.name, this.age);

  Student.guest()
      : name = 'Guest',
        age = 18;
}

void main() {
  Student s1 = Student('Muthu', 25);
  Student s2 = Student.guest();

  print(s1.name);
  print(s2.name);
}
```

**Key points:**
- `Student('Muthu', 25)` → Unnamed constructor.
- `Student.guest()` → Named constructor.
- A class can have multiple named constructors.
- Useful when objects need different initialization methods.

### H. Named Parameters in Constructors

Named parameters allow us to pass arguments using parameter names instead of relying on their position.

```dart
class Student {
  String name;
  int age;

  Student({
    required this.name,
    required this.age,
  });
}

void main() {
  Student s1 = Student(name: 'Muthu', age: 25);

  print(s1.name);
  print(s1.age);
}
```

**Key points:**
- `{}` defines named parameters.
- `required` makes passing the parameter compulsory.
- `this.name` assigns the value to the instance variable.
- `name: 'Muthu'` passes a named argument.

**Difference:**

| Positional parameters | Named parameters |
|---|---|
| `Student('Muthu', 25)` | `Student(name: 'Muthu', age: 25)` |
| Order matters | Order doesn't matter |
| Values passed by position | Values passed by name |

### I. Constant Constructor (`const`)

A constant constructor allows objects to be created as compile-time constants.

```dart
class Student {
  final String name;
  final int age;

  const Student(this.name, this.age);
}

void main() {
  const Student s1 = Student('Muthu', 25);

  print(s1.name);
  print(s1.age);
}
```

**Key points:**
- `const` defines a constant constructor.
- Instance fields must be `final`.
- Constant objects require compile-time constant arguments.
- A constant constructor cannot have a constructor body.
- Flutter uses const constructors frequently.

**Interview definition:**

A constant constructor allows objects to be created as compile-time constants when their values are known at compile time.

### J. Compile-Time Constant

A compile-time constant is a value that Dart can determine before the program starts running.

```dart
const int age = 25;
const String name = 'Muthu';
```

Dart already knows these values.

**Difference between `const` and `final`:**

| `const` | `final` |
|---|---|
| Value must be known at compile time | Value can be known at runtime |
| Cannot be reassigned | Cannot be reassigned |
| Compile-time constant | Can hold a runtime value |

Example:

```dart
int getAge() {
  return 25;
}

void main() {
  final age = getAge();
}
```

Here, `age` gets its value when the function executes at runtime.

### K. Factory Constructor

A factory constructor controls object creation. It can return a newly created object or an existing object.

It can:
1. Return a newly created object.
2. Return an existing object.
3. Choose an object based on conditions.

```dart
class User {
  String name;

  User(this.name);

  factory User.guest() {
    return User('Guest');
  }
}

void main() {
  User u1 = User.guest();

  print(u1.name);
}
```

**Key points:**
- Uses the `factory` keyword.
- Must explicitly return an object.
- Can return a new or existing object.
- Useful when object creation requires conditions or logic.

**Normal vs Factory:**
- Normal constructor initializes a new instance.
- Factory constructor controls which instance is returned.

### L. Constructor Initializer List

A constructor initializer list is used to initialize instance variables or call a parent constructor before the constructor body executes.

It starts with a colon (`:`).

**1. Initialize variables**

```dart
class Student {
  String name;
  int age;

  Student(String name, int age)
      : name = name,
        age = age;
}
```

Here:
- `name` on the left is the class property.
- `name` on the right is the constructor parameter.
- `age` works the same way.

**2. Call parent constructor using `super`**

```dart
class Person {
  String name;

  Person(this.name);
}

class Student extends Person {
  int age;

  Student(String name, this.age) : super(name);
}
```

Here:
- `this.age` initializes the Student's age.
- `super(name)` calls the Person constructor to initialize the name.

**3. Initialize a value using an expression**

```dart
class Product {
  double price;
  double finalPrice;

  Product(this.price)
      : finalPrice = price + 100;
}

void main() {
  Product p = Product(500);

  print(p.finalPrice); // 600
}
```

The initializer list calculates `finalPrice` before the constructor body runs.

### M. `this` vs `super`

| `this` | `super` |
|---|---|
| Refers to the current object | Refers to the parent class |
| Accesses current class members | Accesses parent class members |
| Used for current object initialization | Used to call parent constructors or access parent members |

---

## 4. Encapsulation

### A. What is Encapsulation?

Encapsulation means hiding internal data inside a class and controlling how it can be accessed or modified.

### B. Example

```dart
class BankAccount {
  double _balance = 5000;

  double getBalance() {
    return _balance;
  }

  void deposit(double amount) {
    if (amount > 0) {
      _balance += amount;
    }
  }
}

void main() {
  BankAccount account = BankAccount();

  account.deposit(1000);

  print(account.getBalance());
}
```

Output:

```text
6000.0
```

### C. Understanding the code

| Code | Purpose |
|---|---|
| `_balance` | Private variable |
| `getBalance()` | Reads the balance |
| `deposit()` | Controls how balance is updated |
| `account.deposit(1000)` | Calls the public method |

### D. Why use `_`?

In Dart, adding `_` before a variable or method makes it private to its library.

```dart
double _balance = 5000;
```

Other libraries cannot directly access `_balance`.

**Important:** Dart privacy is library-level, not class-level. Classes in the same library can access private members.

### E. Getters and Setters

Getters and setters provide controlled access to properties.

**Getter:** Used to read a value.

**Setter:** Used to update a value with optional validation.

```dart
class BankAccount {
  double _balance = 5000;

  double get balance => _balance;

  set balance(double amount) {
    if (amount >= 0) {
      _balance = amount;
    }
  }
}

void main() {
  BankAccount account = BankAccount();

  account.balance = 6000;

  print(account.balance);
}
```

**Why use Encapsulation?**

It prevents unwanted direct modification of data and allows us to validate values before updating them.

**Interview definition:**

Encapsulation is an OOP principle that hides internal data and provides controlled access through methods, getters and setters.

---

## 5. Inheritance

### What is Inheritance?

Inheritance allows one class to acquire properties and methods from another class.

### Example

```dart
class Animal {
  void eat() {
    print('Animal is eating');
  }
}

class Dog extends Animal {
  void bark() {
    print('Dog is barking');
  }
}

void main() {
  Dog d1 = Dog();

  d1.eat();
  d1.bark();
}
```

Output:

```text
Animal is eating
Dog is barking
```

### Understanding the code

| Code | Meaning |
|---|---|
| `Animal` | Parent class |
| `Dog` | Child class |
| `extends` | Inherits from parent |
| `d1.eat()` | Uses parent's method |
| `d1.bark()` | Uses its own method |

**Why use Inheritance?**

To reuse existing code instead of writing the same properties and methods repeatedly.

**Interview definition:**

Inheritance is an OOP principle where a child class acquires properties and methods from a parent class using `extends`.

---

## 6. Polymorphism

### What is Polymorphism?

Polymorphism means different classes can provide different implementations of the same method.

### Example

```dart
class Animal {
  void sound() {
    print('Animal makes a sound');
  }
}

class Dog extends Animal {
  @override
  void sound() {
    print('Dog barks');
  }
}

class Cat extends Animal {
  @override
  void sound() {
    print('Cat meows');
  }
}

void main() {
  Dog dog = Dog();
  Cat cat = Cat();

  dog.sound();
  cat.sound();
}
```

Output:

```text
Dog barks
Cat meows
```

### What is happening?

- Animal has a `sound()` method.
- Dog overrides the parent's `sound()` method.
- Cat also overrides the parent's `sound()` method.
- Each object provides its own behaviour.

### Method Overriding

Method overriding means a child class provides its own implementation of a method inherited from its parent class.

The `@override` annotation indicates that a child class is overriding an inherited member.

**Interview definition:**

Polymorphism allows different classes to provide different implementations of the same method.

Method overriding is a common way to achieve runtime polymorphism in Dart.

### Practical Example – Payment Processing

```dart
abstract class Payment {
  void pay();
}

class UPIPayment extends Payment {
  @override
  void pay() {
    print('Processing UPI payment');
  }
}

class CardPayment extends Payment {
  @override
  void pay() {
    print('Processing Card payment');
  }
}

class CashPayment extends Payment {
  @override
  void pay() {
    print('Processing Cash payment');
  }
}

void main() {
  List<Payment> payments = [
    UPIPayment(),
    CardPayment(),
    CashPayment(),
  ];

  for (Payment payment in payments) {
    payment.pay();
  }
}
```

Output:

```text
Processing UPI payment
Processing Card payment
Processing Cash payment
```

The same `pay()` method behaves differently depending on the actual object.

### Method Overloading

Method overloading means having multiple methods with the same name but different parameters.

Dart does not support traditional method overloading.

Instead, we can use optional parameters.

```dart
class Calculator {
  int add(int a, int b, [int c = 0]) {
    return a + b + c;
  }
}

void main() {
  Calculator calc = Calculator();

  print(calc.add(10, 20));     // 30
  print(calc.add(10, 20, 30)); // 60
}
```

**Remember:** Dart supports method overriding but not traditional method overloading.

---

## 7. Abstraction – Abstract Classes

### What is Abstraction?

Abstraction means hiding internal implementation details and exposing only the essential functionality.

### What is an Abstract Class?

An abstract class is a class that cannot be used to create objects directly.

It is mainly used as a base class for other classes.

### A. Normal Class

```dart
class Payment {
  void pay() {
    print('Payment processing');
  }
}

void main() {
  Payment p = Payment(); // Allowed

  p.pay();
}
```

We can create an object directly from Payment.

### B. Abstract Class

```dart
abstract class Payment {
  void pay();
}
```

Here:
- `abstract` makes the class abstract.
- `void pay();` declares an abstract method without implementation.
- A concrete child class must provide the implementation.

You cannot create an object directly:

```dart
Payment p = Payment(); // Error
```

### C. Child Class Implements the Behaviour

```dart
abstract class Payment {
  void pay();
}

class UPIPayment extends Payment {
  @override
  void pay() {
    print('UPI payment processing');
  }
}

void main() {
  UPIPayment payment = UPIPayment();

  payment.pay();
}
```

Output:

```text
UPI payment processing
```

**Important points:**
- Abstract classes cannot be instantiated directly.
- They can contain abstract methods and implemented methods.
- Concrete child classes must implement inherited abstract members.
- Abstract classes help define common functionality and structure.

**Interview definition:**

Abstraction hides implementation details and exposes only essential functionality. In Dart, abstract classes are commonly used to achieve abstraction.

---

## 8. Interfaces in Dart

### What is an Interface?

An interface defines a contract that specifies which methods and properties a class must implement.

In Dart, every class implicitly defines an interface.

### Example

```dart
class Animal {
  void sound() {
    print('Animal sound');
  }

  void eat() {
    print('Animal eating');
  }
}

class Dog implements Animal {
  @override
  void sound() {
    print('Dog barking');
  }

  @override
  void eat() {
    print('Dog eating');
  }
}

void main() {
  Dog dog = Dog();

  dog.sound();
  dog.eat();
}
```

Output:

```text
Dog barking
Dog eating
```

### What is happening?

- Animal defines an interface.
- `Dog implements Animal` means Dog agrees to implement that interface.
- Dog must implement the required instance members.
- Dog does not automatically inherit Animal's method implementations.

### Difference: `extends` vs `implements`

| `extends` | `implements` |
|---|---|
| Inherits implementation | Follows an interface contract |
| Can reuse parent methods | Must implement required members |
| Uses parent-child inheritance | Does not inherit method implementations |

### Where is it useful in Flutter?

Imagine an application supports multiple payment providers:
- Razorpay
- Cashfree
- Stripe

You can define a common payment contract and make each provider implement it.

This makes it easier to switch payment providers without changing the rest of the application.

**Interview definition:**

An interface defines a contract that a class must follow. In Dart, we use `implements` to implement another class's interface.

---

## 9. Mixins in Dart

### What is a Mixin?

Mixins allow a class to reuse methods and properties from another class without using a traditional parent-child inheritance relationship.

### Example

```dart
mixin Logger {
  void logMessage() {
    print('Logging message');
  }
}

class User with Logger {}

void main() {
  User user = User();

  user.logMessage();
}
```

Output:

```text
Logging message
```

### Understanding the code

- `mixin Logger` defines reusable functionality.
- `with Logger` adds that functionality to User.
- User can use `logMessage()` without extending Logger.

### Mixin with `on` constraint

The `on` keyword restricts which classes can use a mixin.

```dart
class Animal {
  void eat() {
    print('Eating');
  }
}

mixin Walker on Animal {
  void walk() {
    print('Walking');
  }
}

class Dog extends Animal with Walker {}

void main() {
  Dog dog = Dog();

  dog.eat();
  dog.walk();
}
```

Here, the `Walker` mixin can only be applied to a class that is a subtype of `Animal`.

### Important Differences

| Keyword | Purpose |
|---|---|
| `extends` | Inheritance |
| `implements` | Follow an interface contract |
| `with` | Reuse mixin functionality |
| `on` | Restrict which classes can use a mixin |

**Where useful?**

Mixins are useful when multiple classes need to share common functionality without creating unnecessary inheritance relationships.

---

## 10. Static Variables and Methods

### What is Static?

`static` means a variable or method belongs to the class itself, not to individual objects.

### A. Static Variable

```dart
class Employee {
  static String company = 'Google';

  String name;

  Employee(this.name);
}

void main() {
  Employee e1 = Employee('Arun');
  Employee e2 = Employee('Muthu');

  print(Employee.company);
  print(e1.name);
  print(e2.name);
}
```

Output:

```text
Google
Arun
Muthu
```

Notice:
- `company` belongs to the class.
- `name` belongs to each object.
- Access a static variable using the class name: `Employee.company`.

### B. Static Method

```dart
class Calculator {
  static int add(int a, int b) {
    return a + b;
  }
}

void main() {
  print(Calculator.add(10, 20));
}
```

Output:

```text
30
```

We don't need to create a Calculator object.

We call the method directly using:

```dart
Calculator.add(10, 20);
```

### Normal vs Static

| Normal | Static |
|---|---|
| Belongs to an object | Belongs to a class |
| Access through an object | Access through class name |
| Instance-specific | Shared at class level |

**Important:** A static method cannot directly access instance variables or instance methods because it does not belong to an individual object.

---

## OOP – Quick Revision

| Concept | Meaning |
|---|---|
| Class | Blueprint for creating objects |
| Object | Instance of a class |
| Instance Variable | Stores object data |
| Instance Method | Defines object behaviour |
| Constructor | Initializes an object |
| Encapsulation | Hides data and controls access |
| Inheritance | Reuses parent class functionality |
| Polymorphism | Different behaviours through a common method |
| Abstraction | Hides implementation details |
| Interface | Defines a contract |
| Mixin | Reuses functionality across classes |
| Static | Belongs to the class rather than an object |
