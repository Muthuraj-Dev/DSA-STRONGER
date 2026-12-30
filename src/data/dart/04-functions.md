## 1. What is a Function?

A function is a reusable block of code designed to perform a specific task.

Instead of writing the same logic multiple times, we can define a function once and call it whenever needed.

```dart
void greet() {
  print("Hello Muthu");
}

void main() {
  greet();
}
```

## 2. Function Syntax

```dart
returnType functionName(parameters) {
  // Function body
  return value;
}
```

Example:

```dart
int add(int a, int b) {
  return a + b;
}

void main() {
  int result = add(10, 20);
  print(result);
}
```

- `int` – Return type.
- `add` – Function name.
- `a` and `b` – Parameters.
- `10` and `20` – Arguments.
- `return` – Sends the result back to the caller.

## 3. Function Parameters

Parameters allow us to pass data into a function.

### A. Required Positional Parameters

Arguments must be passed in the same order.

```dart
void employeeDetails(String name, int age) {
  print(name);
  print(age);
}

void main() {
  employeeDetails("Muthu", 26);
}
```

### B. Optional Positional Parameters

Square brackets `[]` make positional parameters optional.

```dart
void greet(String name, [String city = "Chennai"]) {
  print("$name lives in $city");
}

void main() {
  greet("Muthu");
  greet("King", "Bangalore");
}
```

### C. Named Parameters

Named parameters allow arguments to be passed using their names instead of their positions.

```dart
void employeeDetails({
  required String name,
  required int age,
  String city = "Chennai",
}) {
  print(name);
  print(age);
  print(city);
}

void main() {
  employeeDetails(
    name: "Muthu",
    age: 26,
  );
}
```

- `{}` – Defines named parameters.
- `required` – Makes a named parameter mandatory.
- Default values – Used when an optional parameter is not supplied.

**Important:** Named parameters are commonly used in Flutter widget constructors and configuration methods.

## 4. Return Types

A return type specifies what type of value a function returns.

### A. void

Used when a function does not return a usable value.

```dart
void displayMessage() {
  print("Welcome");
}
```

### B. Returning a value

```dart
int calculateTotal(int a, int b) {
  return a + b;
}

void main() {
  int total = calculateTotal(100, 200);
  print(total);
}
```

### C. Nullable Return Type

A function can return null when its return type is nullable.

```dart
String? getUsername(bool isAvailable) {
  if (isAvailable) {
    return "Muthu";
  }

  return null;
}
```

## 5. Arrow Functions

Arrow syntax is a shorter way to write a function containing a single expression.

```dart
int add(int a, int b) => a + b;
```

Equivalent normal function:

```dart
int add(int a, int b) {
  return a + b;
}
```

Useful for simple calculations, callbacks and collection operations.

## 6. Anonymous Functions and Callbacks

### A. Anonymous Functions

An anonymous function is a function without a name.

```dart
List<int> numbers = [10, 20, 30];

numbers.forEach((number) {
  print(number);
});
```

Here, the function passed to `forEach()` is anonymous.

### B. Callback Functions

A callback is a function passed to another function so that it can be executed at a particular time or event.

Example:

```dart
void processOrder(void Function() callback) {
  print("Processing Order");

  callback();
}

void main() {
  processOrder(() {
    print("Order Completed");
  });
}
```

### C. Callbacks in Flutter

Callbacks are commonly used to handle user interactions.

```dart
ElevatedButton(
  onPressed: () {
    print("Button clicked");
  },
  child: Text("Submit"),
)
```

Other examples:
- `onTap`
- `onChanged`
- `onSubmitted`
- `onPressed`

The function executes when the corresponding event occurs.

## 7. Functions as Parameters

Dart allows us to pass one function into another function.

Example:

```dart
int add(int a, int b) {
  return a + b;
}

void calculate(int Function(int, int) operation) {
  int result = operation(10, 20);
  print(result);
}

void main() {
  calculate(add);
}
```

Here, `calculate()` accepts another function as an argument.

This is useful when we want to pass different behaviours into reusable logic.

## 8. Scope of Variables

Scope determines where a variable can be accessed.

### A. Local Variables

Declared inside a function or block and accessible only within that scope.

```dart
void main() {
  int age = 26;

  print(age);
}
```

### B. Top-Level Variables

Declared outside functions and classes.

```dart
String appName = "QueueKart";

void displayAppName() {
  print(appName);
}
```

They can be accessed throughout the same Dart library, subject to visibility rules.

## 9. Practical Usage in Flutter

Functions are commonly used for:

| Purpose | Example |
|---|---|
| Button actions | `onPressed()` |
| Text input | `onChanged()` |
| API operations | `fetchUsers()` |
| Form validation | `validateEmail()` |
| Calculations | `calculateTotal()` |
| State management | Controller methods |
| Data processing | `filterProducts()` |

Example of an API function:

```dart
Future<void> fetchUsers() async {
  // API call logic
}
```

This function performs an asynchronous operation. We will study `Future`, `async` and `await` in Dart Advanced.

## 10. Important Points to Remember

1. A function is a reusable block of code.
2. Parameters receive input; arguments are the actual values passed.
3. Return types define what a function sends back.
4. `void` means no usable return value.
5. Named parameters improve readability.
6. Optional parameters can have default values.
7. Arrow functions simplify single-expression functions.
8. Anonymous functions do not have names.
9. Callbacks are functions passed to other functions.
10. Functions are used extensively in Flutter for event handling and reusable logic.
