## 1. Variables in Dart

### What is a variable?

A variable is a named storage location used to store data in a program.

Example:

```dart
void main() {
  String name = "Muthu";
  int age = 26;
  double salary = 33000.50;

  print(name);
  print(age);
  print(salary);
}
```

Here:
- `String`, `int`, and `double` are data types.
- `name`, `age`, and `salary` are variable names.
- `"Muthu"`, `26`, and `33000.50` are values.

### A. Explicit data types

We specify the data type when declaring a variable.

```dart
String name = "Muthu";
int age = 26;
double salary = 33000.50;
bool isEmployee = true;
```

Dart checks that the assigned values match the declared types.

### B. var

`var` allows Dart to automatically infer the data type from the assigned value.

```dart
var name = "Muthu";
var age = 26;
var salary = 33000.50;
```

Dart infers:
- `name` → String
- `age` → int
- `salary` → double

Once Dart infers the type, it cannot be changed.

```dart
var age = 26;

age = 30;       // Allowed
// age = "Muthu"; // Error
```

### C. dynamic

`dynamic` allows a variable to hold values of different data types.

```dart
dynamic value = 10;

value = "Muthu";
value = true;
value = 25.5;
```

Unlike `var`, `dynamic` does not restrict the variable to the initially inferred type.

However, it reduces compile-time type checking, so use it only when necessary.

### Difference between var, dynamic and explicit types

| Feature | var | dynamic | Explicit type |
|---|---|---|---|
| Type | Inferred | Dynamic | Specified |
| Type can change? | No | Yes | No |
| Value can change? | Yes | Yes | Yes |

---

## 2. Variable Modifiers — final, const and late

### A. final

`final` means a variable can be assigned only once.

```dart
final String name = "Muthu";

print(name);
```

You cannot assign another value to it.

```dart
final age = 26;

// age = 30; // Error
```

A `final` variable can be initialized at runtime.

Example:

```dart
final currentTime = DateTime.now();
```

**Important:** `final` prevents reassignment, but it does not automatically make the object itself immutable.

```dart
final numbers = [10, 20, 30];

numbers.add(40); // Allowed

// numbers = [50, 60]; // Error
```

### B. const

`const` is used for compile-time constant values.

```dart
const double pi = 3.14;
const int maxUsers = 100;
```

A constant value must be known at compile time.

```dart
// const currentTime = DateTime.now(); // Error
```

A const collection is also immutable.

```dart
const numbers = [10, 20, 30];

// numbers.add(40); // Error
```

### Difference between final and const

| Feature | final | const |
|---|---|---|
| Assignment | Only once | Only once |
| Value known at compile time? | Not required | Required |
| Runtime initialization | Allowed | Not allowed |
| Collection contents | Can be mutable | Immutable |

### C. late

`late` tells Dart that a non-nullable variable will be initialized later, before it is accessed.

```dart
late String name;

void main() {
  name = "Muthu";

  print(name);
}
```

It is useful when initialization needs to happen later.

**Lazy initialization example:**

```dart
late String message = getMessage();

String getMessage() {
  print("Function called");
  return "Hello Dart";
}

void main() {
  print("Program started");

  print(message);
}
```

The initializer runs only when `message` is accessed.

### late final

You can combine `late` and `final` when a variable needs delayed initialization but should only be assigned once.

```dart
late final String username;

void main() {
  username = "Muthu";

  print(username);
}
```

---

## 3. Data Types in Dart

A data type defines what kind of value a variable can store.

### A. int

Stores whole numbers.

```dart
int age = 26;
int quantity = 100;
```

### B. double

Stores decimal numbers.

```dart
double price = 99.50;
double height = 5.8;
```

### C. num

Can store both integer and decimal numbers.

```dart
num value = 10;

value = 20.5;
```

`int` and `double` are both subtypes of `num`.

### D. String

Stores text.

```dart
String name = "Muthu";
String city = "Chennai";
```

### E. bool

Stores either `true` or `false`.

```dart
bool isLoggedIn = true;
bool isAvailable = false;
```

### F. Collections

Dart also provides collection types to store multiple values.

**List:** Stores an ordered collection of values.

```dart
List<int> numbers = [10, 20, 30];
```

**Set:** Stores unique values.

```dart
Set<int> numbers = {10, 20, 30};
```

**Map:** Stores key-value pairs.

```dart
Map<String, int> employee = {
  "age": 26,
  "salary": 33000,
};
```

We will study List, Map and Set in detail in Topic 3 — Strings and Collections.

---

## 4. Type Conversion and Type Checking

### A. Type Conversion

Type conversion means converting a value from one data type to another.

**1. int to double**

```dart
int number = 10;

double result = number.toDouble();

print(result); // 10.0
```

**2. double to int**

```dart
double price = 99.99;

int result = price.toInt();

print(result); // 99
```

Note: `toInt()` removes the decimal part; it does not round the number.

**3. Number to String**

```dart
int age = 26;

String result = age.toString();

print(result); // 26
```

**4. String to int**

```dart
String value = "100";

int number = int.parse(value);

print(number);
```

**5. String to double**

```dart
String value = "25.5";

double number = double.parse(value);

print(number);
```

**6. Safe conversion using tryParse**

If the input is invalid, `parse()` throws a FormatException. `tryParse()` returns null instead.

```dart
String value = "hello";

int? number = int.tryParse(value);

print(number); // null
```

### B. Type Checking

Dart provides operators to check and cast types.

**1. is**

Checks whether a value belongs to a particular type.

```dart
var value = "Hello";

print(value is String); // true
print(value is int);    // false
```

**2. is!**

Checks whether a value does not belong to a particular type.

```dart
var value = "Hello";

print(value is! int); // true
```

**3. as**

Used to explicitly cast a value to a particular type.

```dart
Object value = "Hello";

String name = value as String;

print(name);
```

A cast using `as` can fail at runtime if the value is not of the requested type.

---

## 5. Operators in Dart

Operators are symbols used to perform operations on values and variables.

### A. Arithmetic Operators

Used for mathematical calculations.

| Operator | Meaning | Example |
|---|---|---|
| + | Addition | 10 + 5 = 15 |
| - | Subtraction | 10 - 5 = 5 |
| * | Multiplication | 10 * 5 = 50 |
| / | Division | 10 / 5 = 2.0 |
| ~/ | Integer division | 10 ~/ 3 = 3 |
| % | Modulus (remainder) | 10 % 3 = 1 |

Example:

```dart
void main() {
  int a = 10;
  int b = 3;

  print(a + b);
  print(a - b);
  print(a * b);
  print(a / b);
  print(a ~/ b);
  print(a % b);
}
```

### B. Comparison Operators

Used to compare two values. The result is always a boolean (`true` or `false`).

| Operator | Meaning |
|---|---|
| == | Equal to |
| != | Not equal to |
| > | Greater than |
| < | Less than |
| >= | Greater than or equal to |
| <= | Less than or equal to |

Example:

```dart
int age = 26;

print(age == 26); // true
print(age != 20); // true
print(age > 18);  // true
print(age < 18);  // false
```

### C. Logical Operators

Used to combine or reverse boolean conditions.

| Operator | Meaning |
|---|---|
| && | AND — both conditions must be true |
| \|\| | OR — at least one condition must be true |
| ! | NOT — reverses the boolean value |

Example:

```dart
int age = 26;
bool hasLicense = true;

print(age >= 18 && hasLicense); // true
print(age >= 18 || hasLicense); // true
print(!hasLicense);             // false
```

### D. Assignment Operators

Used to assign or update variable values.

| Operator | Example | Equivalent |
|---|---|---|
| = | a = 10 | Assign 10 |
| += | a += 5 | a = a + 5 |
| -= | a -= 5 | a = a - 5 |
| *= | a *= 2 | a = a * 2 |
| /= | a /= 2 | a = a / 2 |
| ~/= | a ~/= 2 | a = a ~/ 2 |
| %= | a %= 2 | a = a % 2 |

Example:

```dart
int number = 10;

number += 5;

print(number); // 15
```

### E. Increment and Decrement Operators

Used to increase or decrease a variable by one.

| Operator | Meaning |
|---|---|
| ++ | Increase by 1 |
| -- | Decrease by 1 |

**Pre-increment:**

```dart
int a = 5;

print(++a); // 6
```

The value increases first, then it is used.

**Post-increment:**

```dart
int a = 5;

print(a++); // 5
print(a);   // 6
```

The current value is used first, then it increases.

The same principle applies to `--a` and `a--`.

### F. Conditional (Ternary) Operator

A shorter way to write a simple if-else expression.

Syntax:

```dart
condition ? valueIfTrue : valueIfFalse;
```

Example:

```dart
int age = 20;

String result = age >= 18 ? "Eligible" : "Not Eligible";

print(result);
```
