## 1. Conditional Statements

Conditional statements allow a program to make decisions based on conditions.

For example, checking whether a user is eligible to log in, whether an order is paid, or whether an employee is eligible for a bonus.

### A. if Statement

Executes a block of code when a condition is true.

```dart
void main() {
  int age = 25;

  if (age >= 18) {
    print("Eligible");
  }
}
```

### B. if-else Statement

Executes one block when the condition is true and another when it is false.

```dart
void main() {
  int age = 16;

  if (age >= 18) {
    print("Eligible");
  } else {
    print("Not Eligible");
  }
}
```

### C. if-else-if Statement

Used when we need to check multiple conditions.

```dart
void main() {
  int mark = 85;

  if (mark >= 90) {
    print("Grade A");
  } else if (mark >= 75) {
    print("Grade B");
  } else if (mark >= 50) {
    print("Grade C");
  } else {
    print("Fail");
  }
}
```

Dart checks conditions from top to bottom. Once a condition is true, its block executes and the remaining conditions are skipped.

### D. Nested if

An if statement inside another if statement.

```dart
void main() {
  bool isLoggedIn = true;
  bool isAdmin = true;

  if (isLoggedIn) {
    if (isAdmin) {
      print("Admin Dashboard");
    } else {
      print("User Dashboard");
    }
  } else {
    print("Please Login");
  }
}
```

Useful when one decision depends on another decision.

---

## 2. switch Statement

A `switch` statement is used when we need to compare one value against multiple possible cases.

Example:

```dart
void main() {
  String status = "paid";

  switch (status) {
    case "pending":
      print("Payment Pending");
    case "paid":
      print("Payment Successful");
    case "failed":
      print("Payment Failed");
    default:
      print("Unknown Status");
  }
}
```

Dart switch cases do not automatically fall through to the next case. Each case must complete normally, usually by ending its statement or using an explicit control-flow statement.

### When to use switch?

Use `switch` when checking one value against several specific possibilities.

Example: order status, payment status, user role, or selected menu option.

---

## 3. Ternary Operator

The ternary operator is a shorter way to write a simple if-else expression.

Syntax:

```dart
condition ? valueIfTrue : valueIfFalse;
```

Example:

```dart
void main() {
  int age = 20;

  String result = age >= 18 ? "Eligible" : "Not Eligible";

  print(result);
}
```

Useful when assigning a value based on a simple condition.

Avoid deeply nested ternary expressions because they become difficult to read.

---

## 4. Loops in Dart

Loops are used to execute a block of code repeatedly.

For example:
- Displaying a list of products.
- Calculating the total price of cart items.
- Processing employee records.
- Searching through a collection.

### A. for Loop

A `for` loop is useful when we need control over the iteration or the index.

Syntax:

```dart
for (initialization; condition; update) {
  // Code
}
```

Example:

```dart
void main() {
  for (int i = 1; i <= 5; i++) {
    print(i);
  }
}
```

Execution:
1. Initialize `i = 1`.
2. Check whether `i <= 5`.
3. Execute the loop body.
4. Increase `i` by 1.
5. Repeat until the condition becomes false.

### B. while Loop

A `while` loop executes as long as its condition is true.

```dart
void main() {
  int i = 1;

  while (i <= 5) {
    print(i);
    i++;
  }
}
```

Useful when the number of iterations is not known beforehand and depends on a condition.

### C. do-while Loop

A `do-while` loop executes its body at least once because the condition is checked after execution.

```dart
void main() {
  int i = 1;

  do {
    print(i);
    i++;
  } while (i <= 5);
}
```

Even if the condition is initially false, the loop body executes once.

---

## 5. for-in Loop

A `for-in` loop is used to iterate through values in a collection.

Example:

```dart
void main() {
  List<String> names = ["Muthu", "King", "Raja"];

  for (String name in names) {
    print(name);
  }
}
```

Here, `name` receives each value from the List.

Unlike a traditional `for` loop, we do not need to manage an index manually.

### for vs for-in

**Use for when you need the index:**

```dart
List<String> names = ["Muthu", "King", "Raja"];

for (int i = 0; i < names.length; i++) {
  print("$i : ${names[i]}");
}
```

**Use for-in when you only need the value:**

```dart
for (String name in names) {
  print(name);
}
```

---

## 6. forEach()

`forEach()` is a collection method that executes a callback function for each element.

```dart
void main() {
  List<String> names = ["Muthu", "King", "Raja"];

  names.forEach((name) {
    print(name);
  });
}
```

It can also be written using an arrow function:

```dart
names.forEach((name) => print(name));
```

### for-in vs forEach

- `for-in` is a loop statement and supports `break` and `continue`.
- `forEach()` is a method that executes a callback for each element.
- Use `for-in` when you need more control over the loop.
- Use `forEach()` for simple operations on every element.

---

## 7. break and continue

These statements control loop execution.

### A. break

Stops the loop immediately.

```dart
void main() {
  for (int i = 1; i <= 5; i++) {
    if (i == 3) {
      break;
    }

    print(i);
  }
}
```

Output:

```text
1
2
```

When `i` becomes 3, the loop stops completely.

### B. continue

Skips the current iteration and moves to the next iteration.

```dart
void main() {
  for (int i = 1; i <= 5; i++) {
    if (i == 3) {
      continue;
    }

    print(i);
  }
}
```

Output:

```text
1
2
4
5
```

When `i` becomes 3, that iteration is skipped. The loop continues with 4.

---

## 8. Nested Loops

A nested loop is a loop inside another loop.

Example:

```dart
void main() {
  for (int i = 1; i <= 3; i++) {
    for (int j = 1; j <= 2; j++) {
      print("i = $i, j = $j");
    }
  }
}
```

The inner loop completes all its iterations for every single iteration of the outer loop.

Useful for:
- Working with rows and columns.
- Displaying patterns.
- Processing two-dimensional data.
- Comparing elements from different collections.

---

## 9. Practical Example — Calculate Total Cart Price

```dart
void main() {
  List<int> prices = [100, 200, 300, 400];

  int total = 0;

  for (int price in prices) {
    total += price;
  }

  print("Total Price: $total");
}
```

Explanation:
1. Create a List of product prices.
2. Initialize `total` to zero.
3. Iterate through every price.
4. Add each price to `total`.
5. Print the final amount.

Output:

```text
Total Price: 1000
```

---

## Quick Revision

- `if-else` → Make decisions based on conditions.
- `switch` → Compare one value against multiple cases.
- `ternary` → Short form of a simple if-else expression.
- `for` → Iterate with index or explicit loop control.
- `while` → Repeat while a condition is true.
- `do-while` → Execute at least once, then check the condition.
- `for-in` → Iterate through collection values.
- `forEach()` → Execute a callback for each collection element.
- `break` → Stop the loop.
- `continue` → Skip the current iteration.
- Nested loops → A loop inside another loop.
