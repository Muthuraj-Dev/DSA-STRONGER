## 1. Strings in Dart

### What is a String?

A String is a sequence of characters used to store text.

```dart
String name = "Muthu";
String message = 'Hello World';
```

### A. String Interpolation

String interpolation allows us to insert variables or expressions inside a String.

**Using `$` for variables:**

```dart
String name = "Muthu";

print("Hello $name");
```

Output: `Hello Muthu`

**Using `${}` for expressions:**

```dart
int a = 10;
int b = 20;

print("Total: ${a + b}");
```

Output: `Total: 30`

### B. String Properties and Methods

```dart
String name = "Flutter";
```

| Property / Method | Purpose |
|---|---|
| `name.length` | Returns the String length in UTF-16 code units |
| `name.isEmpty` | Checks whether the String is empty |
| `name.isNotEmpty` | Checks whether it is not empty |
| `name.toUpperCase()` | Converts to uppercase |
| `name.toLowerCase()` | Converts to lowercase |
| `name.trim()` | Removes leading and trailing whitespace |
| `name.contains("u")` | Checks whether text exists |
| `name.startsWith("Fl")` | Checks the starting characters |
| `name.endsWith("er")` | Checks the ending characters |
| `name.replaceAll("Fl", "D")` | Replaces matching text |
| `name.substring(0, 3)` | Extracts a portion of the String |
| `name.indexOf("t")` | Returns the first matching index, or -1 |
| `name.split("t")` | Splits the String into a List |

Example:

```dart
void main() {
  String name = " Flutter ";

  print(name.trim());
  print(name.toUpperCase());
  print(name.contains("Fl"));
  print(name.substring(1, 4));
}
```

### C. String Immutability

Strings in Dart are immutable.

This means an existing String cannot be modified directly. String methods return a new String.

```dart
String name = "flutter";

name.toUpperCase();

print(name); // flutter
```

To keep the converted value:

```dart
name = name.toUpperCase();

print(name); // FLUTTER
```

### D. Multiline Strings

Use triple quotes for multiline text.

```dart
String message = '''
Hello,
Welcome to Dart.
Learning Flutter.
''';
```

### E. Raw Strings

A raw String treats backslashes and interpolation characters as literal characters.

```dart
String path = r'C:\Users\Muthu\Documents';

print(path);
```

---

## 2. Lists in Dart

### What is a List?

A List is an ordered collection of elements.

- Allows duplicate values.
- Maintains element order.
- Elements can be accessed using indexes.
- A List can be growable or fixed-length.

### A. List Declaration

```dart
List<int> numbers = [10, 20, 30, 40];

List<String> names = ["Muthu", "King", "Raja"];
```

Dart can also infer the type:

```dart
var numbers = [10, 20, 30];
```

### B. Accessing List Elements

List indexing starts from zero.

```dart
List<String> names = ["Muthu", "King", "Raja"];

print(names[0]); // Muthu
print(names[1]); // King
print(names[2]); // Raja
```

Useful properties:

```dart
print(names.length); // 3
print(names.first);  // Muthu
print(names.last);   // Raja
print(names.isEmpty);
print(names.isNotEmpty);
```

Accessing an invalid index or using `first` or `last` on an empty List throws an error.

### C. Adding Elements

```dart
List<int> numbers = [10, 20, 30];

numbers.add(40);

numbers.addAll([50, 60]);

numbers.insert(1, 15);

numbers.insertAll(2, [18, 19]);
```

### D. Updating Elements

```dart
List<int> numbers = [10, 20, 30];

numbers[1] = 25;

print(numbers); // [10, 25, 30]
```

### E. Removing Elements

```dart
List<int> numbers = [10, 20, 30, 40];

numbers.remove(20);       // Removes the first matching value
numbers.removeAt(0);      // Removes element at index 0
numbers.removeLast();     // Removes the last element
numbers.removeWhere((n) => n > 25);
numbers.clear();          // Removes all elements
```

### F. Searching in a List

```dart
List<int> numbers = [10, 20, 30, 40];

print(numbers.contains(20)); // true
print(numbers.indexOf(30));  // 2
print(numbers.indexOf(50));  // -1
```

### G. Sorting and Reversing

```dart
List<int> numbers = [40, 10, 30, 20];

numbers.sort();

print(numbers); // [10, 20, 30, 40]
```

Descending order:

```dart
numbers.sort((a, b) => b.compareTo(a));
```

Reversing:

```dart
var reversedNumbers = numbers.reversed.toList();
```

Important:
- `sort()` modifies the original List.
- `reversed` returns an Iterable in reverse order.
- `toList()` converts that Iterable into a List.

### H. Looping Through a List

**Using for loop:**

```dart
for (int i = 0; i < numbers.length; i++) {
  print(numbers[i]);
}
```

**Using for-in:**

```dart
for (int number in numbers) {
  print(number);
}
```

**Using forEach:**

```dart
numbers.forEach((number) {
  print(number);
});
```

Use a regular `for` loop when you need the index, and `for-in` when you only need the values.

### I. Growable and Fixed-Length Lists

A growable List allows adding and removing elements.

```dart
List<int> numbers = [10, 20, 30];

numbers.add(40);
numbers.remove(10);
```

A fixed-length List does not allow changing its length, but existing elements can be updated.

```dart
List<int> numbers = List.filled(3, 0);

numbers[0] = 10;

// numbers.add(20); // Error
```

An unmodifiable List does not allow changing its elements or length.

```dart
List<int> numbers = List.unmodifiable([10, 20, 30]);

// numbers[0] = 50; // Error
// numbers.add(40); // Error
```

---

## 3. Maps in Dart

### What is a Map?

A Map stores data as key-value pairs.

- Each key must be unique.
- Values can be duplicated.
- Values are accessed using their keys.

Example:

```dart
Map<String, dynamic> employee = {
  "name": "Muthu",
  "age": 26,
  "salary": 33000,
};
```

Here:
- `name`, `age`, and `salary` are keys.
- `"Muthu"`, `26`, and `33000` are values.

### A. Map Declaration

```dart
Map<String, int> marks = {
  "Maths": 90,
  "Science": 85,
  "English": 80,
};
```

The first generic type represents the key type, and the second represents the value type.

### B. Accessing Map Values

```dart
print(marks["Maths"]); // 90
print(marks["Science"]); // 85
```

If a key does not exist, accessing it returns null.

### C. Adding and Updating Values

Use the same syntax for both adding a new key and updating an existing key.

```dart
marks["Computer"] = 95; // Adds a new entry

marks["Maths"] = 98; // Updates existing entry
```

### D. Removing Values

```dart
marks.remove("Science");

marks.clear();
```

### E. Checking Keys and Values

```dart
Map<String, int> marks = {
  "Maths": 90,
  "Science": 85,
  "English": 80,
};

print(marks.containsKey("Maths")); // true
print(marks.containsValue(90));    // true
```

### F. Map Properties

```dart
print(marks.length);
print(marks.isEmpty);
print(marks.isNotEmpty);
```

### G. Accessing Keys, Values and Entries

```dart
print(marks.keys);
print(marks.values);
print(marks.entries);
```

- `keys` returns all keys.
- `values` returns all values.
- `entries` returns key-value entries.

### H. Looping Through a Map

**Using forEach:**

```dart
marks.forEach((key, value) {
  print("$key : $value");
});
```

**Using entries:**

```dart
for (var entry in marks.entries) {
  print("${entry.key} : ${entry.value}");
}
```

**Using keys:**

```dart
for (var key in marks.keys) {
  print("$key : ${marks[key]}");
}
```

### I. Map with Different Value Types

Use `dynamic` when the values have different types.

```dart
Map<String, dynamic> employee = {
  "name": "Muthu",
  "age": 26,
  "isActive": true,
};
```

For predictable data structures, prefer specific value types or a model class when appropriate.

---

## 4. Sets in Dart

### What is a Set?

A Set is a collection that stores unique elements.

- Duplicate values are not stored.
- Supports adding and removing elements.
- Does not support index-based access like a List.
- The default Set implementation in Dart is a LinkedHashSet, which preserves insertion order.

### A. Set Declaration

```dart
Set<int> numbers = {10, 20, 30, 40};
```

An empty Set must be declared with its type:

```dart
Set<int> numbers = {};
```

Note: `{}` by itself creates an empty Map, not an empty Set.

### B. Adding Elements

```dart
Set<int> numbers = {10, 20, 30};

numbers.add(40);

numbers.addAll([50, 60, 10]);
```

The duplicate value `10` is not added again.

### C. Removing Elements

```dart
numbers.remove(20);

numbers.clear();
```

### D. Checking Elements

```dart
print(numbers.contains(10));
print(numbers.length);
print(numbers.isEmpty);
print(numbers.isNotEmpty);
```

### E. Looping Through a Set

```dart
Set<String> names = {"Muthu", "King", "Raja"};

for (String name in names) {
  print(name);
}
```

### F. Set Operations

Sets support mathematical operations.

**Union:** Combines elements from both Sets without duplicates.

```dart
Set<int> a = {1, 2, 3};
Set<int> b = {3, 4, 5};

print(a.union(b)); // {1, 2, 3, 4, 5}
```

**Intersection:** Returns elements common to both Sets.

```dart
print(a.intersection(b)); // {3}
```

**Difference:** Returns elements present in the first Set but not in the second.

```dart
print(a.difference(b)); // {1, 2}
```

---

## 5. Difference Between List, Set and Map

| Feature | List | Set | Map |
|---|---|---|---|
| Stores | Values | Unique values | Key-value pairs |
| Duplicates | Allowed | Not allowed | Keys must be unique |
| Access | Index | No index | Key |
| Maintains insertion order | Yes | Default LinkedHashSet does | Default LinkedHashMap does |
| Main use | Ordered data | Unique data | Related key-value data |

### When to use each?

**List:** When order and index-based access matter.

Example: Product list, shopping cart items, employee records.

**Set:** When only unique values are required.

Example: Unique user IDs, selected categories, removing duplicates.

**Map:** When information is stored using keys and values.

Example: Employee details, API JSON responses, configuration data.

---

## 6. Iterating Through Strings and Collections

Dart supports different ways to iterate through data.

**String:**

```dart
String name = "Dart";

for (int i = 0; i < name.length; i++) {
  print(name[i]);
}
```

**List:**

```dart
List<int> numbers = [10, 20, 30];

for (int number in numbers) {
  print(number);
}
```

**Set:**

```dart
Set<int> numbers = {10, 20, 30};

for (int number in numbers) {
  print(number);
}
```

**Map:**

```dart
Map<String, int> marks = {
  "Maths": 90,
  "Science": 85,
};

for (var entry in marks.entries) {
  print("${entry.key}: ${entry.value}");
}
```

Note: Dart String indexing and `length` use UTF-16 code units. For complex Unicode characters such as some emojis, one visible character may occupy multiple code units. For full Unicode grapheme-cluster handling, Dart provides the `characters` package.

---

## 7. Important Concepts to Remember

1. Strings are immutable.
2. List allows duplicate values and supports index-based access.
3. Set stores unique values and does not support index-based access.
4. Map stores key-value pairs, and keys must be unique.
5. `sort()` modifies the original List.
6. `reversed` returns an Iterable, so use `toList()` when a List is required.
7. `remove(value)` removes the first matching List element.
8. `indexOf()` returns `-1` when the value is not found.
9. An empty `{}` creates a Map; use `Set<int> numbers = {};` for an empty Set.
10. Default Dart Set and Map implementations preserve insertion order, but their interfaces should not be treated as index-based collections.
