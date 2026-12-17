# Generic_DS — Project context archive

> Generated 2026-12-18 from `Projects/Generic_DS`. Complete included text files are embedded below.

## Project metadata

- Name: `Generic_DS`
- Greek sin: sigma
- Era: III — The Sins of Chaos and Judgment
- Sin: Sigma
- Subtitle: Generic_DS project
- Description: Generic_DS collects singly and doubly linked lists, a queue, stack, binary tree, integer binary search tree, hash-set project, and integer-array utilities. Several containers dispatch on a small set of runtime type flags.
- GitHub repository: https://github.com/IhitplayzYT/Generics_Data_Structure
- Technology stack: C, Header-only Library, Data Structures, Memory Management
- Source directory: `Projects/Generic_DS/`
- Included readable files: 9 (58,906 bytes)
- Excluded paths/assets: 0 (0 bytes)

## Directory and file inventory

```text
Generic_DS/
  Binary_Search_tree.h
  Binary_tree.h
  Doubly_Linked_List.h
  Hashset.h
  Queue.h
  README.md
  Singly_Linked_List.h
  Stack.h
  utils.h
```

## Pruned directories

Generated builds, dependency checkouts/caches, and runtime output directories are not embedded. Their paths and total on-disk sizes at archive time are listed here.
- `.git/` — pruned directory; 55,353 bytes across files.

## README documentation and usage

### `README.md`

# Generics Data Structures

A comprehensive collection of generic data structure implementations in C, providing type-safe operations for multiple data types through a unified interface.

## Description

Generics Data Structures is a C library that implements fundamental data structures with generic type support. Unlike traditional C data structures that are tied to specific types, this library uses void pointers and type flags to handle multiple data types (int, char, float, string, long, double) within the same data structure implementation.

The library provides header-only implementations that can be easily included in any C project, offering a clean API for common data structure operations without the need for code duplication or complex template systems.

## Why This Library?

### The Need
C lacks built-in generic programming features like C++ templates. Developers typically have to:
- Write separate implementations for each data type
- Use complex macro systems that are hard to debug
- Cast everything to void* and lose type safety
- Duplicate code extensively

### The Solution
This library provides:
- **Type Safety**: Uses bit flags to track data types at runtime
- **Code Reusability**: Single implementation handles multiple types
- **Memory Safety**: Proper allocation and deallocation functions

## Features

- **Singly Linked List**: Insert, delete, search, reverse operations
- **Doubly Linked List**: Bidirectional traversal with all list operations
- **Stack**: LIFO operations with dynamic expansion support
- **Queue**: FIFO operations for sequential data processing
- **Binary Tree**: Generic binary tree with traversal methods
- **Binary Search Tree**: Ordered binary tree with search operations
- **HashSet**: Hash-based set for O(1) average case lookups
- **Utils**: Sorting algorithms and utility functions

## Supported Data Types

The library supports the following data types through type flags:

| Type | Flag Value | Description |
|------|------------|-------------|
| int | `0` (int_f) | Integer values |
| char | `1` (char_f) | Character values |
| float | `2` (float_f) | Floating-point values |
| string | `3` (str_f) | String values (char*) |
| long | `4` (long_f) | Long integer values |
| double | `5` (double_f) | Double precision values |

## Installation

Simply copy the header files to your project directory and include them:

```c
#include "Singly_Linked_List.h"
#include "Doubly_Linked_List.h"
#include "Stack.h"
#include "Queue.h"
#include "Binary_tree.h"
#include "Binary_Search_tree.h"
#include "Hashset.h"
#include "utils.h"
```

## Usage Examples

### Singly Linked List

```c
#include "Singly_Linked_List.h"
#include <stdio.h>

int main() {
    Node *head = NULL;
    
    // Add integers
    int a = 10, b = 20, c = 30;
    add_beggining(&head, &a, 0);  // 0 = int_f
    add_end(&head, &b, 0);
    add_end(&head, &c, 0);
    
    // Print list
    printlist(head);  // Output: /HEAD/ -> < 10 > -> < 20 > -> < 30 > -> /TAIL/
    
    // Delete element
    int to_delete = 20;
    delete_elem(&head, &to_delete);
    
    // Reverse list
    reverse_list(&head);
    
    // Clean up
    dealloc_list(&head);
    return 0;
}
```

### Doubly Linked List

```c
#include "Doubly_Linked_List.h"
#include <stdio.h>

int main() {
    Node_d *head = NULL;
    
    // Add strings
    char *str1 = "Hello", *str2 = "World", *str3 = "Generics";
    add_beggining(&head, str1, 3);  // 3 = str_f
    add_end(&head, str2, 3);
    add_end(&head, str3, 3);
    
    // Pretty print
    prettyprintlist(head);
    
    // Insert after specific element
    char *new_str = "Data";
    insert_after(&head, new_str, 3, str2);
    
    // Reverse
    reverse_list(&head);
    
    // Clean up
    dealloc_list(&head);
    return 0;
}
```

### Stack

```c
#include "Stack.h"
#include <stdio.h>

int main() {
    Stack *stack = init_stack(10);
    
    // Push various types
    int x = 42;
    char c = 'A';
    float f = 3.14f;
    
    push(stack, &x, 0);  // int
    push(stack, &c, 1);  // char
    push(stack, &f, 2);  // float
    
    // Peek at top element
    void *top = peek(stack);
    
    // Pop elements
    void *popped = pop(stack);
    
    // Print stack
    printStack(stack);
    prettyprintstack(stack);
    
    // Check if full/empty
    if (is_full(stack)) printf("Stack is full\n");
    if (is_empty(stack)) printf("Stack is empty\n");
    
    // Expand stack if needed
    expand_stack(&stack);
    
    // Clean up
    deallocate(&stack);
    return 0;
}
```

### Queue

```c
#include "Queue.h"
#include <stdio.h>

int main() {
    Queue *queue = init_queue();
    
    // Enqueue elements
    int a = 1, b = 2, c = 3;
    enque(queue, &a, 0);
    enque(queue, &b, 0);
    enque(queue, &c, 0);
    
    // Print queue
    print_queue(queue);
    
    // Dequeue
    deque(queue);
    
    // Check if empty
    if (is_empty(queue)) printf("Queue is empty\n");
    
    // Clean up
    deallocate_queue(&queue);
    return 0;
}
```

### Binary Tree

```c
#include "Binary_tree.h"
#include <stdio.h>

int main() {
    // Create root with integer
    int root_val = 10;
    Node_t *root = init_node(&root_val, 0);
    
    // Add children
    int left_val = 5, right_val = 15;
    add_left(root, &left_val, 0);
    add_right(root, &right_val, 0);
    
    // Add child to specific node
    int new_val = 7;
    int found = 0;
    addchild(&root, &left_val, &new_val, 0, &found);
    
    // Traversals
    printf("Inorder: ");
    inorder(root);
    printf("\n");
    
    printf("Preorder: ");
    preorder(root);
    printf("\n");
    
    printf("Postorder: ");
    postorder(root);
    printf("\n");
    
    // Pretty print
    prettyprint_tree(root, "", 0);
    
    // Get tree properties
    int height = get_height(root);
    int size = get_size(root);
    printf("Height: %d, Size: %d\n", height, size);
    
    // Clean up
    dealloc_tree(&root);
    return 0;
}
```

### Binary Search Tree

```c
#include "Binary_Search_tree.h"
#include <stdio.h>

int main() {
    // Initialize BST
    Node_Bst *root = init_tree(50);
    
    // Insert values
    insert(root, 30);
    insert(root, 70);
    insert(root, 20);
    insert(root, 40);
    
    // Search
    if (find(root, 40)) {
        printf("Found 40 in tree\n");
    }
    
    // Print (inorder traversal)
    printf("Tree contents: ");
    print(root);
    printf("\n");
    
    // Note: Manual memory management needed for BST
    free(root);
    return 0;
}
```

### HashSet

```c
#include "Hashset.h"
#include <stdio.h>

int main() {
    // Initialize hashset with size 10
    Node_h **hashset = init_set(10);
    
    // Add integers
    int x = 10, y = 20, z = 30;
    add(hashset, &x, 0);  // 0 = int flag
    add(hashset, &y, 0);
    add(hashset, &z, 0);
    
    // Add strings
    char *str = "hello";
    add(hashset, str, 1);  // 1 = string flag
    
    // Check if element exists
    if (in_set(hashset, &x)) {
        printf("Found element in set\n");
    }
    
    // Print hashset
    print_set(hashset);
    
    // Find element
    void *found = find_hash(hashset, &y, 0);
    
    // Clean up
    free_hashset(hashset);
    return 0;
}
```

### Utils (Sorting and Searching)

```c
#include "utils.h"
#include <stdio.h>

int main() {
    int arr[] = {64, 34, 25, 12, 22, 11, 90};
    int n = sizeof(arr) / sizeof(arr[0]);
    
    printf("Original array: ");
    print_array(arr, n);
    
    // Insertion sort (ascending)
    insertion_sort(arr, n, 1);
    printf("After insertion sort: ");
    print_array(arr, n);
    
    // Binary search
    int to_find = 25;
    int index = binary_search(arr, n, to_find);
    if (index != -1) {
        printf("Found %d at index %d\n", to_find, index);
    }
    
    // Merge sort
    merge_sort(arr, n, 0);  // descending
    printf("After merge sort (descending): ");
    print_array(arr, n);
    
    // Concatenate arrays
    int arr2[] = {100, 200};
    int *concatenated = concat(arr, arr2, n, 2);
    printf("Concatenated: ");
    print_array(concatenated, n + 2);
    free(concatenated);
    
    return 0;
}
```

## API Reference

### Type Flags

```c
#define int_f    0b000001  // 0 - Integer
#define char_f   0b000010  // 1 - Character
#define float_f  0b000100  // 2 - Float
#define str_f    0b001000  // 3 - String
#define long_f   0b010000  // 4 - Long
#define double_f 0b100000  // 5 - Double
```

### Common Operations

Most data structures support these operations:
- **Initialization**: `init_*()` functions
- **Insertion**: `add_*()`, `push()`, `enque()`, `insert()`
- **Deletion**: `delete_*()`, `pop()`, `deque()`, `remove()`
- **Search**: `find()`, `search()`, `in_set()`
- **Traversal**: `print_*()`, `traverse()`
- **Memory Management**: `dealloc_*()`, `free_*()`

## Memory Management


```c
// Linked Lists
dealloc_list(&head);

// Stack
deallocate(&stack);

// Queue
deallocate_queue(&queue);

// Trees
dealloc_tree(&root);

// HashSet
free_hashset(hashset);
```

## Compilation

Compile your program with the header files:

```bash
gcc your_program.c -o your_program
```

## Limitations

- **Manual Memory Management**: Users must handle allocation/deallocation
- **Type Restrictions**: Limited to the 6 predefined types

## Contributing

Contributions are welcome! Please ensure:
- Code follows existing style
- Memory management is handled correctly
- All data types are supported
- Examples are provided for new features

## Author

Created to provide generic data structure capabilities in C without external dependencies.

## Declared code symbols

The index below is extracted from source declarations; full source follows.

### `Binary_Search_tree.h`
- 7: `typedef struct node_bst {`
- 9: `struct node_bst *left;`
- 10: `struct node_bst *right;`
- 20: `void insert(Node_Bst *root, int x) {`
- 49: `bool find(Node_Bst *root, int x) {`
- 66: `void print(Node_Bst *root) {`

### `Binary_tree.h`
- 3: `#define BINTREE`
- 9: `#define int_f 0b000001    // 0`
- 10: `#define char_f 0b000010   // 1`
- 11: `#define float_f 0b000100  // 2`
- 12: `#define str_f 0b001000    // 3`
- 13: `#define long_f 0b010000   // 4`
- 14: `#define double_f 0b100000 // 5`
- 15: `#define Epsilon 0.001`
- 18: `typedef struct node_t {`
- 21: `struct node_t *left;`
- 22: `struct node_t *right;`
- 33: `void add_left(Node_t *root, void *data, int flag) {`
- 42: `void add_right(Node_t *root, void *data, int flag) {`
- 51: `int is_empty(Node_t *root) { return root == NULL ? 1 : 0; }`
- 167: `void free_subtree(Node_t **node_ptr) {`
- 178: `void deletechild(Node_t **root, void *data_to_find, int *found) {`
- 257: `void print_tree(Node_t *root, int method) {`
- 287: `void prettyprint_tree(Node_t *root, const char *prefix, int isLeft) {`
- 321: `void inorder(Node_t *root) {`
- 341: `void preorder(Node_t *root) {`
- 361: `void postorder(Node_t *root) {`
- 382: `void dealloc_tree(Node_t **root) {`
- 387: `int get_height(Node_t *node) {`
- 396: `int get_size(Node_t *root) {`

### `Doubly_Linked_List.h`
- 3: `#define INCLUDES`
- 10: `#define int_f 0b000001`
- 11: `#define char_f 0b000010`
- 12: `#define float_f 0b000100`
- 13: `#define str_f 0b001000`
- 14: `#define long_f 0b010000`
- 15: `#define double_f 0b100000`
- 16: `typedef struct Data {`
- 22: `typedef struct Node {`
- 24: `struct Node *next;`
- 25: `struct Node *prev;`
- 28: `int fill_data(Node_d **node, void *data) {`
- 109: `void dealloc_list(Node_d **head) {`
- 123: `void prettyprintlist(Node_d *head) {`
- 154: `int list_length(Node_d *head) {`
- 165: `void insert_at(Node_d **head, void *data, int type, int index) {`
- 192: `void insert_after(Node_d **head, void *data, int flag_s, void *data_compare) {`
- 233: `else if (cur->data.flag == float_f) {`
- 276: `void delete_at(Node_d **head, int index) {`
- 302: `void delete_elem(Node_d **head, void *data) {`
- 412: `void insert_before(Node_d **head, void *data, int flag_s, void *data_compare) {`
- 493: `void reverse_list(Node_d **head) {`

### `Hashset.h`
- 2: `#define HASH`
- 9: `typedef struct node_h {`
- 10: `struct node_h *next;`
- 11: `struct node_h *prev;`
- 31: `int compute_hash(char *data) {`
- 40: `void add(Node_h **hashtable, void *val, int flag) {`
- 95: `void print_set_list(Node_h *a) {`
- 111: `void print_set(Node_h **a) {`
- 144: `void clear_hash(Node_h *l) {`
- 163: `void free_hashset(Node_h **arr) {`
- 171: `bool in_set(Node_h **arr, void *data) {`

### `Queue.h`
- 6: `#define int_f 0b000001`
- 7: `#define char_f 0b000010`
- 8: `#define float_f 0b000100`
- 9: `#define str_f 0b001000`
- 10: `#define long_f 0b010000`
- 11: `#define double_f 0b100000`
- 13: `typedef struct node {`
- 16: `struct node *next;`
- 19: `typedef struct queue {`
- 35: `void enque(Queue *queue, void *data, int flag) {`
- 55: `void deque(Queue *queue) {`
- 73: `int is_empty(Queue *queue) { return queue->start == NULL ? 1 : 0; }`
- 75: `void print_queue(Queue *queue) {`
- 104: `void deallocate_queue(Queue **queue) {`

### `Singly_Linked_List.h`
- 2: `#define INCLUDES`
- 9: `#define int_f 0b000001`
- 10: `#define char_f 0b000010`
- 11: `#define float_f 0b000100`
- 12: `#define str_f 0b001000`
- 13: `#define long_f 0b010000`
- 14: `#define double_f 0b100000`
- 25: `typedef struct Data {`
- 30: `typedef struct Node {`
- 32: `struct Node *next;`
- 35: `int fill_data(Node **node, void *data) {`
- 105: `void dealloc_list(Node **head) {`
- 122: `void printlist(Node *head) {`
- 153: `int list_length(Node *head) {`
- 164: `void insert_at(Node **head, void *data, int type, int index) {`
- 188: `void insert_after(Node **head, void *data, int flag_s, void *data_compare) {`
- 227: `else if (cur->data.flag == float_f) {`
- 267: `void delete_at(Node **head, int index) {`
- 286: `void delete_elem(Node **head, void *data) {`
- 387: `void insert_before(Node **head, void *data, int flag_s, void *data_compare) {`
- 464: `void reverse_list(Node **head) {`

### `Stack.h`
- 6: `typedef struct data {`
- 11: `typedef struct stack {`
- 17: `#define int_f 0b000001    // 0`
- 18: `#define char_f 0b000010   // 1`
- 19: `#define float_f 0b000100  // 2`
- 20: `#define str_f 0b001000    // 3`
- 21: `#define long_f 0b010000   // 4`
- 22: `#define double_f 0b100000 // 5`
- 37: `int is_empty(Stack *start) { return (start->size == 0) ? 1 : 0; }`
- 38: `int is_full(Stack *start) { return (start->size == start->capacity) ? 1 : 0; }`
- 40: `void deallocate(Stack **start) {`
- 70: `void push(Stack *start, void *data, int flag) {`
- 119: `void printStack(Stack *start) {`
- 145: `void prettyprintstack(Stack *start) {`
- 190: `void emptyStack(Stack *start) {`
- 195: `void expand_stack(Stack **start) {`

### `utils.h`
- 6: `void insertion_sort(int *arr, int m, int asc) {`
- 30: `void print_array(int *arr, int m) {`
- 37: `void print_array2d(int **arr, int m, int n) {`
- 46: `void read_array(int *arr, int m) {`
- 52: `void read_array2d(int **arr, int m, int n) {`
- 60: `void binary_sort(int *arr, int m, int asc) {`
- 80: `void selection_sort(int *arr, int m, int asc) {`
- 106: `void merge(int *larr, int *rarr, int *arr, int m, int asc) {`
- 134: `void merge_sort(int *arr, int m, int asc) {`
- 147: `int binary_search(int *arr, int m, int to_find) {`
- 174: `int min(int a, int b) { return a <= b ? a : b; }`
- 175: `int max(int a, int b) { return a >= b ? a : b; }`

## Complete included file contents

Each file below is included in full as UTF-8 text. SHA-256 refers to the original file before any secret-like values are redacted.

### `Binary_Search_tree.h`

- 1,325 bytes; 73 lines; SHA-256 `e622ea3ca08c69f8d6ea3058eec40186ede6c6cc4ba85054f0fa8231a51ea167`.

```c
#include <stdbool.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>

typedef struct node_bst {
  int val;
  struct node_bst *left;
  struct node_bst *right;
} Node_Bst;

Node_Bst *init_tree(int x) {
  Node_Bst *root = (Node_Bst *)malloc(sizeof(Node_Bst));
  root->val = x;
  root->left = root->right = NULL;
  return root;
}

void insert(Node_Bst *root, int x) {
  if (!root) {
    return;
  }
  Node_Bst *ptr = root;
  Node_Bst *prev;
  int l = 0;
  while (ptr != NULL) {
    if (x > ptr->val) {
      prev = ptr;
      l = 0;
      ptr = ptr->right;
    } else if (x < ptr->val) {
      prev = ptr;
      l = 1;
      ptr = ptr->left;
    } else {
      return;
    }
  }
  Node_Bst *node = (Node_Bst *)malloc(sizeof(Node_Bst));
  node->val = x;
  node->left = node->right = NULL;
  if (l == 0) {
    prev->right = node;
  } else {
    prev->left = node;
  }
}
bool find(Node_Bst *root, int x) {
  if (root == NULL) {
    return false;
  }
  Node_Bst *ptr = root;
  while (ptr != NULL) {
    if (x > ptr->val) {
      ptr = ptr->right;
    } else if (x < ptr->val) {
      ptr = ptr->left;
    } else {
      return true;
    }
  }
  return false;
}

void print(Node_Bst *root) {
  if (root == NULL) {
    return;
  }
  print(root->left);
  printf("%d ", root->val);
  print(root->right);
}
```

### `Binary_tree.h`

- 10,566 bytes; 400 lines; SHA-256 `07c06eb36a5fbb42e30b2186ff4373f2c4cb3d20e8c28d094b07e533a87bc280`.

```c

#ifndef BINTREE
#define BINTREE
#include <math.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#define int_f 0b000001    // 0
#define char_f 0b000010   // 1
#define float_f 0b000100  // 2
#define str_f 0b001000    // 3
#define long_f 0b010000   // 4
#define double_f 0b100000 // 5
#define Epsilon 0.001
#endif

typedef struct node_t {
  void *data;
  int flag;
  struct node_t *left;
  struct node_t *right;
} Node_t;

Node_t *init_node(void *data, int flag) {
  Node_t *root = (Node_t *)malloc(sizeof(Node_t));
  root->flag = 1 << flag;
  root->left = root->right = NULL;
  root->data = data;
  return root;
}

void add_left(Node_t *root, void *data, int flag) {
  Node_t *temp = root;
  while (temp->left != NULL) {
    temp = temp->left;
  }
  Node_t *node = init_node(data, flag);
  temp->left = node;
}

void add_right(Node_t *root, void *data, int flag) {
  Node_t *temp = root;
  while (temp->right != NULL) {
    temp = temp->right;
  }
  Node_t *node = init_node(data, flag);
  temp->right = node;
}

int is_empty(Node_t *root) { return root == NULL ? 1 : 0; }

void addchild(Node_t **root, void *data_to_find, void *data_to_insert, int flag,
              int *found) {
  if (*found == 1) {
    return;
  }

  if (*root == NULL) {
    printf("Please init tree");
    return;
  }
  Node_t *temp = *root;
  if (temp->flag == int_f && *((int *)temp->data) == *((int *)data_to_find)) {
    if (temp->left == NULL) {
      temp->left = init_node(data_to_insert, flag);
      *found = 1;
      return;
    } else if (temp->right == NULL) {
      temp->right = init_node(data_to_insert, flag);
      *found = 1;
      return;
    } else {
      printf("Found node already has two children\n");
      *found = 1;
      return;
    }

  } else if (temp->flag == char_f &&
             *(char *)temp->data == *(char *)data_to_find) {
    if (temp->left == NULL) {
      temp->left = init_node(data_to_insert, flag);
      *found = 1;
      return;
    } else if (temp->right == NULL) {
      temp->right = init_node(data_to_insert, flag);
      *found = 1;
      return;
    } else {
      printf("Found node already has two children\n");
      *found = 1;
      return;
    }

  } else if (temp->flag == float_f &&
             *(float *)temp->data == *(float *)data_to_find) {
    if (temp->left == NULL) {
      temp->left = init_node(data_to_insert, flag);
      *found = 1;
      return;
    } else if (temp->right == NULL) {
      temp->right = init_node(data_to_insert, flag);
      *found = 1;
      return;
    } else {
      printf("Found node already has two children\n");
      *found = 1;
      return;
    }

  } else if (temp->flag == str_f &&
             strcmp((char *)temp->data, (char *)data_to_find) == 0) {
    if (temp->left == NULL) {
      temp->left = init_node(data_to_insert, flag);
      *found = 1;
      return;
    } else if (temp->right == NULL) {
      temp->right = init_node(data_to_insert, flag);
      *found = 1;
      return;
    } else {
      printf("Found node already has two children\n");
      *found = 1;
      return;
    }

  } else if (temp->flag == long_f &&
             *(long *)temp->data == *(long *)data_to_find) {
    if (temp->left == NULL) {
      temp->left = init_node(data_to_insert, flag);
      *found = 1;
      return;
    } else if (temp->right == NULL) {
      temp->right = init_node(data_to_insert, flag);
      *found = 1;
      return;
    } else {
      printf("Found node already has two children\n");
      *found = 1;
      return;
    }

  } else if (temp->flag == double_f &&
             *(double *)temp->data == *(double *)data_to_find) {
    if (temp->left == NULL) {
      temp->left = init_node(data_to_insert, flag);
      *found = 1;
      return;
    } else if (temp->right == NULL) {
      temp->right = init_node(data_to_insert, flag);
      *found = 1;
      return;
    } else {
      printf("Found node already has two children\n");
      *found = 1;
      return;
    }

  } else {
    addchild(&(temp->left), data_to_find, data_to_insert, flag, found);
    addchild(&(temp->right), data_to_find, data_to_insert, flag, found);
  }

  return;
}

void free_subtree(Node_t **node_ptr) {
  if (node_ptr == NULL || *node_ptr == NULL)
    return;

  Node_t *node = *node_ptr;
  free_subtree(&(node->left));
  free_subtree(&(node->right));
  free(node);
  *node_ptr = NULL;
}

void deletechild(Node_t **root, void *data_to_find, int *found) {
  if (*found == 1 || *root == NULL) {
    return;
  }
  Node_t *t = *root;
  if (t->flag == int_f) {
    if (t->left && *(int *)t->left->data == *(int *)data_to_find) {
      *found = 1;
      free_subtree(&t->left);
      return;
    } else if (t->right && *(int *)t->right->data == *(int *)data_to_find) {
      *found = 1;
      free_subtree(&t->right);
      return;
    }
  } else if (t->flag == char_f) {

    if (t->left && *(char *)t->left->data == *(char *)data_to_find) {
      *found = 1;
      free_subtree(&t->left);
      return;

    } else if (t->right && *(char *)t->right->data == *(char *)data_to_find) {
      *found = 1;
      free_subtree(&t->right);
      return;
    }

  } else if (t->flag == float_f) {
    if (fabs(*(float *)t->left->data - *(float *)data_to_find) < Epsilon) {
      *found = 1;
      free_subtree(&t->left);
      return;
    } else if (fabs(*(float *)t->right->data - *(float *)data_to_find) <
               Epsilon) {
      *found = 1;
      free_subtree(&t->right);
      return;
    }
  } else if (t->flag == str_f) {
    if (t->left && strcmp((char *)t->left->data, (char *)data_to_find) == 0) {
      *found = 1;
      free_subtree(&t->left);
      return;
    } else if (t->right &&
               strcmp((char *)t->right->data, (char *)data_to_find) == 0) {
      *found = 1;
      free_subtree(&t->right);
      return;
    }
  } else if (t->flag == long_f) {
    if (t->left && *(long *)t->left->data == *(long *)data_to_find) {
      *found = 1;
      free_subtree(&t->left);
      return;
    } else if (t->right && *(long *)t->right->data == *(long *)data_to_find) {
      *found = 1;
      free_subtree(&t->right);
      return;
    }

  } else if (t->flag == double_f) {
    if (fabs(*(double *)t->left->data - *(double *)data_to_find) < Epsilon) {
      *found = 1;
      free_subtree(&t->left);
      return;
    } else if (fabs(*(double *)t->right->data - *(double *)data_to_find) <
               Epsilon) {
      *found = 1;
      free_subtree(&t->right);
      return;
    }
  }
  if (*found == 0) {
    deletechild(&(t->left), data_to_find, found);
    deletechild(&(t->right), data_to_find, found);
  }
}

void print_tree(Node_t *root, int method) {
  if (root == NULL) {
    return;
  }

  if (root->flag == int_f) {
    printf("%d ", *(int *)root->data);
  } else if (root->flag == char_f) {
    printf("%c ", *(char *)root->data);
  } else if (root->flag == float_f) {
    printf("%f ", *(float *)root->data);
  } else if (root->flag == str_f) {
    printf("%s ", (char *)root->data);
  } else if (root->flag == long_f) {
    printf("%ld ", *(long *)root->data);
  } else if (root->flag == double_f) {
    printf("%lf ", *(double *)root->data);
  } else {
  }

  if (root->left != NULL) {
    print_tree(root->left, method);
  }

  if (root->right != NULL) {
    print_tree(root->right, method);
  }
  return;
}

void prettyprint_tree(Node_t *root, const char *prefix, int isLeft) {
  if (root == NULL)
    return;

  printf("%s", prefix);
  printf(isLeft ? "├── " : "└── ");

  if (root->flag == int_f) {
    printf("%d\n ", *(int *)root->data);
  } else if (root->flag == char_f) {
    printf("%c\n ", *(char *)root->data);
  } else if (root->flag == float_f) {
    printf("%.2f\n ", *(float *)root->data);
  } else if (root->flag == str_f) {
    printf("%s\n ", (char *)root->data);
  } else if (root->flag == long_f) {
    printf("%.4ld\n ", *(long *)root->data);
  } else if (root->flag == double_f) {
    printf("%lf\n ", *(double *)root->data);
  } else {
  }

  char newPrefix[256];
  strcpy(newPrefix, prefix);
  strcat(newPrefix, isLeft ? "│   " : "    ");

  if (root->left || root->right) {
    if (root->left)
      prettyprint_tree(root->left, newPrefix, 1);
    if (root->right)
      prettyprint_tree(root->right, newPrefix, 0);
  }
}

void inorder(Node_t *root) {
  if (root) {
    inorder(root->left);
    if (root->flag == int_f) {
      printf("%d ", *(int *)root->data);
    } else if (root->flag == char_f) {
      printf("%c ", *(char *)root->data);
    } else if (root->flag == float_f) {
      printf("%.2f ", *(float *)root->data);
    } else if (root->flag == str_f) {
      printf("%s ", (char *)root->data);
    } else if (root->flag == long_f) {
      printf("%.4ld ", *(long *)root->data);
    } else if (root->flag == double_f) {
      printf("%lf ", *(double *)root->data);
    } else {
    }
    inorder(root->right);
  }
}
void preorder(Node_t *root) {
  if (root) {
    if (root->flag == int_f) {
      printf("%d ", *(int *)root->data);
    } else if (root->flag == char_f) {
      printf("%c ", *(char *)root->data);
    } else if (root->flag == float_f) {
      printf("%.2f ", *(float *)root->data);
    } else if (root->flag == str_f) {
      printf("%s ", (char *)root->data);
    } else if (root->flag == long_f) {
      printf("%.4ld ", *(long *)root->data);
    } else if (root->flag == double_f) {
      printf("%lf ", *(double *)root->data);
    } else {
    }
    preorder(root->left);
    preorder(root->right);
  }
}
void postorder(Node_t *root) {
  if (root) {
    postorder(root->left);
    postorder(root->right);
    if (root->flag == int_f) {
      printf("%d ", *(int *)root->data);
    } else if (root->flag == char_f) {
      printf("%c ", *(char *)root->data);
    } else if (root->flag == float_f) {
      printf("%.2f ", *(float *)root->data);
    } else if (root->flag == str_f) {
      printf("%s ", (char *)root->data);
    } else if (root->flag == long_f) {
      printf("%.4ld ", *(long *)root->data);
    } else if (root->flag == double_f) {
      printf("%lf ", *(double *)root->data);
    } else {
    }
  }
}

void dealloc_tree(Node_t **root) {
  free_subtree(root);
  *root = NULL;
}

int get_height(Node_t *node) {
  if (node == NULL) {
    return -1;
  }
  int left_height = get_height(node->left);
  int right_height = get_height(node->right);
  return 1 + (left_height > right_height ? left_height : right_height);
}

int get_size(Node_t *root) {
  if (root == NULL)
    return 0;
  return 1 + get_size(root->left) + get_size(root->right);
}
```

### `Doubly_Linked_List.h`

- 11,452 bytes; 513 lines; SHA-256 `a32f4d2977e803906168f9ecdb29ea466d6e7d58df563760a5e8a717b5dd017d`.

```c

#ifndef INCLUDES
#define INCLUDES
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#endif

#define int_f 0b000001
#define char_f 0b000010
#define float_f 0b000100
#define str_f 0b001000
#define long_f 0b010000
#define double_f 0b100000
typedef struct Data {
  int flag;
  void *data;
  int len;
} Data;

typedef struct Node {
  Data data;
  struct Node *next;
  struct Node *prev;
} Node_d;

int fill_data(Node_d **node, void *data) {
  switch ((*node)->data.flag) {
  case int_f:
    (*node)->data.data = ((int *)data);
    break;
  case char_f:
    (*node)->data.data = ((char *)data);
    break;
  case float_f:
    (*node)->data.data = ((float *)data);
    break;
  case str_f:
    (*node)->data.data = ((char *)data);
    break;
  case long_f:
    (*node)->data.data = ((long *)data);
    break;
  case double_f:
    (*node)->data.data = ((double *)data);
    break;
  default:
    return -1;
  }
  return 0;
}

Node_d *add_beggining(Node_d **head, void *data, int type) {
  Node_d *node = (Node_d *)malloc(sizeof(Node_d));
  node->data.len = 0;
  if (node == NULL) {
    return NULL;
  }
  node->data.flag = type = (1 << type);
  if (fill_data(&node, data) == -1) {
    printf("Invalid type provided\n");
    return NULL;
  }

  if (*head == NULL) {
    *head = node;
    node->next = node->prev = NULL;
    node->data.len++;
    return node;
  }

  node->prev = NULL;
  node->next = *head;
  node->next->prev = node;
  *head = node;
  (*head)->data.len = (*head)->next->data.len + 1;
  return node;
}

Node_d *add_end(Node_d **head, void *data, int type) {
  Node_d *node = (Node_d *)malloc(sizeof(Node_d));
  node->data.len = 0;
  if (node == NULL) {
    return NULL;
  }
  node->data.flag = (1 << type);
  if (fill_data(&node, data) == -1) {
    printf("Invalid type provided\n");
    return NULL;
  }
  if (*head == NULL) {
    *head = node;
    node->prev = NULL;
    node->next = NULL;
    node->data.len++;
    return node;
  }
  Node_d *ptr;
  for (ptr = *head; ptr->next != NULL; ptr = ptr->next)
    ;
  ptr->next = node;
  node->next = NULL;
  node->prev = ptr;
  (*head)->data.len++;
  return node;
}

void dealloc_list(Node_d **head) {
  if (*head == NULL)
    return;

  Node_d *cur = *head;

  while (cur->next != NULL) {
    cur = cur->next;
    free(cur->prev);
  }
  free(cur);
  *head = NULL;
}

void prettyprintlist(Node_d *head) {
  printf("/HEAD/ <-> ");
  for (Node_d *cur = head; cur != NULL; cur = cur->next) {
    switch (cur->data.flag) {
    case int_f:
      printf("< %d >", *((int *)cur->data.data));
      break;
    case char_f:
      printf("< %c >", *((char *)cur->data.data));
      break;
    case float_f:
      printf("< %.2f >", *((float *)cur->data.data));
      break;
    case str_f:
      printf("< %s >", (char *)cur->data.data);
      break;
    case long_f:
      printf("< %ld >", *((long *)cur->data.data));
      break;
    case double_f:
      printf("< %.4lf >", *((double *)cur->data.data));
      break;
    default:
      break;
    }
    printf(" <-> ");
  }
  printf("/TAIL/");
  printf("\n");
}

int list_length(Node_d *head) {
  if (head == NULL) {
    return 0;
  }
  int c = 0;
  for (Node_d *cur = head; cur != NULL; cur = cur->next) {
    c++;
  }
  return c;
}

void insert_at(Node_d **head, void *data, int type, int index) {
  if (list_length(*head) <= index) {
    add_end(head, data, type);
  }
  if (*head == NULL || index == 0) {
    add_beggining(head, data, type);
    return;
  }
  Node_d *cur = *head;
  for (int i = 0; i < index - 1; i++) {
    cur = cur->next;
  }
  Node_d *node = (Node_d *)malloc(sizeof(Node_d));
  if (node == NULL) {
    return;
  }
  node->data.flag = (1 << type);
  if (fill_data(&node, data) == -1) {
    return;
  }
  node->next = cur->next;
  node->next->prev = node;
  cur->next = node;
  node->prev = cur;
  (*head)->data.len++;
}

void insert_after(Node_d **head, void *data, int flag_s, void *data_compare) {
  Node_d *node = (Node_d *)malloc(sizeof(Node_d));
  node->data.len = 1;
  if (node == NULL) {
    return;
  }
  node->data.flag = (1 << flag_s);
  if (*head == NULL) {
    if (fill_data(&node, data) == -1) {
      return;
    }
    *head = node;
    (*head)->data.len++;
    return;
  }
  int found = 0;
  Node_d *cur;
  for (cur = *head; cur != NULL; cur = cur->next) {
    if (cur->data.flag == char_f) {
      if (*(char *)cur->data.data == *(char *)data_compare) {
        found = 1;
        break;
      } else {
        found = 0;
      }
    } else if (cur->data.flag == int_f) {
      if (*(int *)cur->data.data == *(int *)data_compare) {
        found = 1;
        break;
      } else {
        found = 0;
      }
    } else if (cur->data.flag == str_f) {
      if (strcmp((char *)cur->data.data, (char *)data_compare) == 0) {
        found = 1;
        break;
      } else {
        found = 0;
      }
    }

    else if (cur->data.flag == float_f) {
      if (*(float *)cur->data.data == *(float *)data_compare) {
        found = 1;
        break;
      } else {
        found = 0;
      }
    } else if (cur->data.flag == long_f) {
      if (*(long *)cur->data.data == *(long *)data_compare) {
        found = 1;
        break;
      } else {
        found = 0;
      }
    } else if (cur->data.flag == double_f) {
      if (*(double *)cur->data.data == *(double *)data_compare) {
        found = 1;
        break;
      } else {
        found = 0;
      }
    } else {
      found = 0;
      return;
    }
  }
  if (found == 0) {
    free(node);
    printf("Not found\n");
    return;
  }
  if (fill_data(&node, data) == -1) {
    free(node);
    return;
  }
  node->next = cur->next;
  node->next->prev = node;
  node->prev = cur;
  cur->next = node;
  (*head)->data.len++;
  return;
}

void delete_at(Node_d **head, int index) {
  if (*head == NULL || list_length(*head) <= index) {
    return;
  }
  Node_d *cur = *head;
  if (index == 0) {
    if ((*head)->next != NULL) {
      Node_d *temp = *head;
      *head = (*head)->next;
      (*head)->prev = NULL;
      free(temp);
    } else {
      free(*head);
      *head = NULL;
    }
    return;
  }
  for (int i = 0; i < index - 1; i++) {
    cur = cur->next;
  }
  cur->next = cur->next->next;
  free(cur->next->prev);
  cur->next->prev = cur;
  (*head)->data.len--;
}

void delete_elem(Node_d **head, void *data) {
  if (*head == NULL) {
    return;
  }
  Node_d *cur = *head;
  int found = 0;
  if (cur->data.flag == char_f) {
    if (*(char *)cur->data.data == *(char *)data) {
      *head = cur->next;
      if (*head) (*head)->prev = NULL;
      free(cur);
      return;
    }
  } else if (cur->data.flag == int_f) {
    if (*(int *)cur->data.data == *(int *)data) {
      *head = cur->next;
      if (*head) (*head)->prev = NULL;
      free(cur);
      return;
    }
  } else if (cur->data.flag == str_f) {
    if (strcmp((char *)cur->data.data, (char *)data) == 0) {
      *head = cur->next;
      if (*head) (*head)->prev = NULL;
      free(cur);
      return;
    }
  } else if (cur->data.flag == float_f) {
    if ((int)((*(float *)cur->data.data) * 100) ==
        (int)(*(float *)data * 100)) {
      *head = cur->next;
      if (*head) (*head)->prev = NULL;
      free(cur);
      return;
    }
  } else if (cur->data.flag == long_f) {
    if (*(long *)cur->data.data == *(long *)data) {
      *head = cur->next;
      if (*head) (*head)->prev = NULL;
      free(cur);
      return;
    }
  } else if (cur->data.flag == double_f) {
    if ((int)(*(double *)cur->data.data * 100) ==
        (int)(*(double *)data * 100)) {
      *head = cur->next;
      if (*head) (*head)->prev = NULL;
      free(cur);
      return;
    }
  }

  for (cur = *head; cur->next != NULL; cur = cur->next) {
    if (cur->next->data.flag == char_f) {
      if (*(char *)cur->next->data.data == *(char *)data) {
        found = 1;
        break;
      } else {
        found = 0;
      }
    } else if (cur->next->data.flag == int_f) {
      if (*(int *)cur->next->data.data == *(int *)data) {
        found = 1;
        break;
      } else {
        found = 0;
      }
    } else if (cur->next->data.flag == str_f) {
      if (strcmp((char *)cur->next->data.data, (char *)data) == 0) {
        found = 1;
        break;
      } else {
        found = 0;
      }
    } else if (cur->next->data.flag == float_f) {
      if ((int)(*(float *)cur->next->data.data * 100) ==
          (int)(*(float *)data * 100)) {
        found = 1;
        break;
      } else {
        found = 0;
      }
    } else if (cur->next->data.flag == long_f) {
      if (*(long *)cur->next->data.data == *(long *)data) {
        found = 1;
        break;
      } else {
        found = 0;
      }

    } else if (cur->next->data.flag == double_f) {
      if ((int)(*(double *)cur->next->data.data * 100) ==
          (int)(*(double *)data * 100)) {
        found = 1;
        break;
      } else {
        found = 0;
      }
    }
  }
  if (found == 0) {
    printf("Element not found");
    return;
  }
  cur->next = cur->next->next;
  free(cur->next->prev);
  cur->next->prev = cur;
  (*head)->data.len--;
}

void insert_before(Node_d **head, void *data, int flag_s, void *data_compare) {
  Node_d *node = (Node_d *)malloc(sizeof(Node_d));
  int found = 1;
  if (node == NULL) {
    return;
  }
  node->data.flag = (1 << flag_s);
  if (*head == NULL) {
    if (fill_data(&node, data) == -1) {
      return;
    }
    node->next = node->prev = NULL;
    *head = node;
    (*head)->data.len = 1;
    return;
  }

  Node_d *cur;
  for (cur = *head; cur->next != NULL; cur = cur->next) {
    if (cur->next->data.flag == char_f) {
      if (*(char *)cur->next->data.data == *(char *)data_compare) {
        found = 1;
        break;
      } else {
        found = 0;
      }
    } else if (cur->next->data.flag == int_f) {
      if (*(int *)cur->next->data.data == *(int *)data_compare) {
        found = 1;
        break;
      } else {
        found = 0;
      }
    } else if (cur->next->data.flag == str_f) {
      if (strcmp((char *)cur->next->data.data, (char *)data_compare) == 0) {
        found = 1;
        break;
      } else {
        found = 0;
      }
    } else if (cur->next->data.flag == float_f) {
      if (*(float *)cur->next->data.data == *(float *)data_compare) {
        found = 1;
        break;
      } else {
        found = 0;
      }
    } else if (cur->next->data.flag == long_f) {
      if (*(long *)cur->next->data.data == *(long *)data_compare) {
        found = 1;
        break;
      } else {
        found = 0;
      }

    } else if (cur->next->data.flag == double_f) {
      if (*(double *)cur->next->data.data == *(double *)data_compare) {
        found = 1;
        break;
      } else {
        found = 0;
      }
    }
  }
  if (found == 0) {
    free(node);
    printf("Not found\n");
    return;
  }
  if (fill_data(&node, data) == -1) {
    free(node);
    return;
  }
  cur->next->prev = node;
  node->next = cur->next;
  node->prev = cur;
  cur->next = node;
  (*head)->data.len++;
  return;
}

void reverse_list(Node_d **head) {
  if (*head == NULL || list_length(*head) == 1) {
    return;
  }
  int siz = (*head)->data.len;
  Node_d *cur = (*head)->next;
  Node_d *prev = *head;
  Node_d *temp;
  prev->next = NULL;
  while (cur != NULL) {
    prev->prev = cur;
    temp = cur->next;
    cur->next = prev;
    cur->prev = temp;
    prev = cur;
    cur = temp;
  }
  *head = prev;
  (*head)->data.len = siz;
  return;
}
```

### `Hashset.h`

- 3,751 bytes; 184 lines; SHA-256 `e124236b59374cc769747f1c9f8a607c2d5d504b9f41db29a3cd9fd8a371d8c4`.

```c
#ifndef HASH
#define HASH
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#endif

typedef struct node_h {
  struct node_h *next;
  struct node_h *prev;
  void *data;
  int flag;
  int len;
} Node_h;

Node_h **init_set(int m) {
  Node_h **arr = (Node_h **)malloc(sizeof(Node_h *) * m);
  if (arr == NULL) {
    return NULL;
  }
  for (int i = 0; i < m; i++) {
    arr[i] = (Node_h *)malloc(sizeof(Node_h));
    arr[i]->data = arr[i]->next = arr[i]->prev = NULL;
    arr[i]->len = m;
    arr[i]->flag = 0;
  }
  return arr;
}

int compute_hash(char *data) {
  int l = strlen(data);
  int hash = 5381;
  for (int i = 0; i < l; i++) {
    hash = ((hash << 5) + hash) + data[i];
  }
  return hash;
}

void add(Node_h **hashtable, void *val, int flag) {
  if (flag == 0) {
    Node_h *ptr = hashtable[*((int *)val) % hashtable[0]->len];
    if (ptr->data != NULL && *(int *)ptr->data == *(int *)val) {
      return;
    }
    if (ptr->data == NULL) {
      ptr->data = (int *)val;
      ptr->flag = 0;
      ptr->next = NULL;
      return;
    }
    while (ptr->next != NULL) {
      if (*(int *)(ptr->data) == *(int *)val) {
        return;
      }
      if (ptr->data == NULL) {
        break;
      }
      ptr = ptr->next;
    }
    ptr->next = (Node_h *)malloc(sizeof(Node_h));
    ptr->next->flag = 0;
    ptr->next->data = (int *)val;
    ptr->next->prev = ptr;
  } else {
    int l = hashtable[0]->len;
    int z = compute_hash((char *)val) % l;
    Node_h *ptr = hashtable[z];
    if (ptr->data != NULL && strcmp((char *)ptr->data, (char *)val) == 0) {
      return;
    }
    if (ptr->data == NULL) {
      ptr->data = (char *)val;
      ptr->flag = 1;
      ptr->next = NULL;
      return;
    }

    while (ptr->next != NULL) {
      if (strcmp((char *)(ptr->data), (char *)val) == 0) {
        return;
      }
      if (ptr->data == NULL) {
        break;
      }
      ptr = ptr->next;
    }
    ptr->next = (Node_h *)malloc(sizeof(Node_h));
    ptr->next->flag = 1;
    ptr->next->data = (char *)val;
    ptr->next->prev = ptr;
  }
}

void print_set_list(Node_h *a) {
  Node_h *ptr = a;
  while (ptr != NULL) {
    if (ptr->data != NULL) {
      if (ptr->flag == 0) {
        printf("%d ", *(int *)ptr->data);
      } else {
        printf("%s ", (char *)ptr->data);
      }
    } else {
      printf("_ ");
    }
    ptr = ptr->next;
  }
}

void print_set(Node_h **a) {
  if (a == NULL) {
    return;
  }
  int k = a[0]->len;
  for (int i = 0; i < k; i++) {
    print_set_list(a[i]);
    printf("\n");
  }
}

void *find_hash(Node_h **arr, void *data, int flag) {
  if (arr == NULL) {
    return NULL;
  }
  int k = 0;
  if (flag == 0) {
    int t = *(int *)data % arr[0]->len;
    Node_h *ptr = arr[t];
    while (ptr != NULL) {
      if (*(int *)ptr->data == *(int *)data) {
        k = 1;
        break;
      }
      ptr = ptr->next;
    }
    if (k == 1)
      return ptr->data;
  } else {
  }
  return NULL;
}

void clear_hash(Node_h *l) {
  if (l == NULL) {
    return;
  }
  l->data = NULL;
  l->flag = 0;
  l->len = 0;
  Node_h *ptr = l->next;
  l->next = NULL;
  if (ptr == NULL) {
    return;
  }
  while (l->next != NULL) {
    l = l->next;
    free(l->prev);
  }
  free(l);
}

void free_hashset(Node_h **arr) {
  for (int i = 0; i < arr[0]->len; i++) {
    clear_hash(arr[i]);
  }
  free(arr);
  arr = NULL;
}

bool in_set(Node_h **arr, void *data) {
  for (int i = 0; i < arr[0]->len; i++) {
    Node_h *ptr = arr[i];
    while (ptr != NULL) {
      if (ptr->flag == 0 && *((int *)ptr->data) == *((int *)data)) {
        return true;
      } else if (ptr->flag == 1 && strcmp((char *)data, (char *)ptr->data) == 0) {
        return true;
      }
      ptr = ptr->next;
    }
  }
  return false;
}
```

### `Queue.h`

- 2,313 bytes; 110 lines; SHA-256 `224ac6db34bf70b0613d48c6ff1f53e322606fab3a3c90ac7fda380aa02e33f4`.

```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>

#define int_f 0b000001
#define char_f 0b000010
#define float_f 0b000100
#define str_f 0b001000
#define long_f 0b010000
#define double_f 0b100000

typedef struct node {
  int flag;
  void *data;
  struct node *next;
} Node;

typedef struct queue {
  int len;
  Node *start;
  Node *end;
} Queue;

Queue *init_queue() {
  Queue *queue = (Queue *)malloc(sizeof(Queue));
  if (queue == NULL) {
    return NULL;
  }
  queue->end = queue->start = NULL;
  queue->len = 0;
  return queue;
}

void enque(Queue *queue, void *data, int flag) {
  Node *node = (Node *)malloc(sizeof(Node));
  if (node == NULL) {
    return;
  }
  node->flag = 1 << flag;
  node->data = data;
  node->next = NULL;
  if (queue->start == NULL) {
    queue->start = node;
    queue->end = node;
    queue->len++;
    return;
  }
  queue->end->next = node;
  queue->end = node;
  queue->len++;
  return;
}

void deque(Queue *queue) {
  if (queue->start == NULL) {
    printf("Queue is empty\n");
    return;
  }

  if (queue->len == 1) {
    free(queue->start);
    queue->len--;
    queue->start = queue->end = NULL;
    return;
  }
  Node *temp = queue->start;
  queue->start = queue->start->next;
  queue->len--;
  free(temp);
}

int is_empty(Queue *queue) { return queue->start == NULL ? 1 : 0; }

void print_queue(Queue *queue) {
  printf("< START >");
  Node *node = queue->start;
  if (node == NULL) {
    printf(" -> < END >\n ");
    return;
  }
  for (int i = 0; i < queue->len; i++) {
    printf(" -> ");
    if (node->flag == int_f) {
      printf("< %d >", *(int *)(node->data));
    } else if (node->flag == char_f) {
      printf("< %c >", *(char *)(node->data));
    } else if (node->flag == float_f) {
      printf("< %f >", *(float *)(node->data));
    } else if (node->flag == str_f) {
      printf("< %s >", (char *)(node->data));
    } else if (node->flag == long_f) {
      printf("< %ld >", *(long *)(node->data));
    } else if (node->flag == double_f) {
      printf("< %lf >", *(double *)(node->data));
    } else {
    }
    node = node->next;
  }
  printf(" -> < END >\n");
  return;
}

void deallocate_queue(Queue **queue) {
  while ((*queue)->start != NULL) {
    deque(*queue);
  }
  (*queue)->start = (*queue)->end = NULL;
  return;
}
```

### `README.md`

- 9,557 bytes; 424 lines; SHA-256 `a334773315483522a9257fca266736c9df41eafbdb1a1d9f673d518cf22afa52`.

````md
# Generics Data Structures

A comprehensive collection of generic data structure implementations in C, providing type-safe operations for multiple data types through a unified interface.

## Description

Generics Data Structures is a C library that implements fundamental data structures with generic type support. Unlike traditional C data structures that are tied to specific types, this library uses void pointers and type flags to handle multiple data types (int, char, float, string, long, double) within the same data structure implementation.

The library provides header-only implementations that can be easily included in any C project, offering a clean API for common data structure operations without the need for code duplication or complex template systems.

## Why This Library?

### The Need
C lacks built-in generic programming features like C++ templates. Developers typically have to:
- Write separate implementations for each data type
- Use complex macro systems that are hard to debug
- Cast everything to void* and lose type safety
- Duplicate code extensively

### The Solution
This library provides:
- **Type Safety**: Uses bit flags to track data types at runtime
- **Code Reusability**: Single implementation handles multiple types
- **Memory Safety**: Proper allocation and deallocation functions

## Features

- **Singly Linked List**: Insert, delete, search, reverse operations
- **Doubly Linked List**: Bidirectional traversal with all list operations
- **Stack**: LIFO operations with dynamic expansion support
- **Queue**: FIFO operations for sequential data processing
- **Binary Tree**: Generic binary tree with traversal methods
- **Binary Search Tree**: Ordered binary tree with search operations
- **HashSet**: Hash-based set for O(1) average case lookups
- **Utils**: Sorting algorithms and utility functions

## Supported Data Types

The library supports the following data types through type flags:

| Type | Flag Value | Description |
|------|------------|-------------|
| int | `0` (int_f) | Integer values |
| char | `1` (char_f) | Character values |
| float | `2` (float_f) | Floating-point values |
| string | `3` (str_f) | String values (char*) |
| long | `4` (long_f) | Long integer values |
| double | `5` (double_f) | Double precision values |

## Installation

Simply copy the header files to your project directory and include them:

```c
#include "Singly_Linked_List.h"
#include "Doubly_Linked_List.h"
#include "Stack.h"
#include "Queue.h"
#include "Binary_tree.h"
#include "Binary_Search_tree.h"
#include "Hashset.h"
#include "utils.h"
```

## Usage Examples

### Singly Linked List

```c
#include "Singly_Linked_List.h"
#include <stdio.h>

int main() {
    Node *head = NULL;
    
    // Add integers
    int a = 10, b = 20, c = 30;
    add_beggining(&head, &a, 0);  // 0 = int_f
    add_end(&head, &b, 0);
    add_end(&head, &c, 0);
    
    // Print list
    printlist(head);  // Output: /HEAD/ -> < 10 > -> < 20 > -> < 30 > -> /TAIL/
    
    // Delete element
    int to_delete = 20;
    delete_elem(&head, &to_delete);
    
    // Reverse list
    reverse_list(&head);
    
    // Clean up
    dealloc_list(&head);
    return 0;
}
```

### Doubly Linked List

```c
#include "Doubly_Linked_List.h"
#include <stdio.h>

int main() {
    Node_d *head = NULL;
    
    // Add strings
    char *str1 = "Hello", *str2 = "World", *str3 = "Generics";
    add_beggining(&head, str1, 3);  // 3 = str_f
    add_end(&head, str2, 3);
    add_end(&head, str3, 3);
    
    // Pretty print
    prettyprintlist(head);
    
    // Insert after specific element
    char *new_str = "Data";
    insert_after(&head, new_str, 3, str2);
    
    // Reverse
    reverse_list(&head);
    
    // Clean up
    dealloc_list(&head);
    return 0;
}
```

### Stack

```c
#include "Stack.h"
#include <stdio.h>

int main() {
    Stack *stack = init_stack(10);
    
    // Push various types
    int x = 42;
    char c = 'A';
    float f = 3.14f;
    
    push(stack, &x, 0);  // int
    push(stack, &c, 1);  // char
    push(stack, &f, 2);  // float
    
    // Peek at top element
    void *top = peek(stack);
    
    // Pop elements
    void *popped = pop(stack);
    
    // Print stack
    printStack(stack);
    prettyprintstack(stack);
    
    // Check if full/empty
    if (is_full(stack)) printf("Stack is full\n");
    if (is_empty(stack)) printf("Stack is empty\n");
    
    // Expand stack if needed
    expand_stack(&stack);
    
    // Clean up
    deallocate(&stack);
    return 0;
}
```

### Queue

```c
#include "Queue.h"
#include <stdio.h>

int main() {
    Queue *queue = init_queue();
    
    // Enqueue elements
    int a = 1, b = 2, c = 3;
    enque(queue, &a, 0);
    enque(queue, &b, 0);
    enque(queue, &c, 0);
    
    // Print queue
    print_queue(queue);
    
    // Dequeue
    deque(queue);
    
    // Check if empty
    if (is_empty(queue)) printf("Queue is empty\n");
    
    // Clean up
    deallocate_queue(&queue);
    return 0;
}
```

### Binary Tree

```c
#include "Binary_tree.h"
#include <stdio.h>

int main() {
    // Create root with integer
    int root_val = 10;
    Node_t *root = init_node(&root_val, 0);
    
    // Add children
    int left_val = 5, right_val = 15;
    add_left(root, &left_val, 0);
    add_right(root, &right_val, 0);
    
    // Add child to specific node
    int new_val = 7;
    int found = 0;
    addchild(&root, &left_val, &new_val, 0, &found);
    
    // Traversals
    printf("Inorder: ");
    inorder(root);
    printf("\n");
    
    printf("Preorder: ");
    preorder(root);
    printf("\n");
    
    printf("Postorder: ");
    postorder(root);
    printf("\n");
    
    // Pretty print
    prettyprint_tree(root, "", 0);
    
    // Get tree properties
    int height = get_height(root);
    int size = get_size(root);
    printf("Height: %d, Size: %d\n", height, size);
    
    // Clean up
    dealloc_tree(&root);
    return 0;
}
```

### Binary Search Tree

```c
#include "Binary_Search_tree.h"
#include <stdio.h>

int main() {
    // Initialize BST
    Node_Bst *root = init_tree(50);
    
    // Insert values
    insert(root, 30);
    insert(root, 70);
    insert(root, 20);
    insert(root, 40);
    
    // Search
    if (find(root, 40)) {
        printf("Found 40 in tree\n");
    }
    
    // Print (inorder traversal)
    printf("Tree contents: ");
    print(root);
    printf("\n");
    
    // Note: Manual memory management needed for BST
    free(root);
    return 0;
}
```

### HashSet

```c
#include "Hashset.h"
#include <stdio.h>

int main() {
    // Initialize hashset with size 10
    Node_h **hashset = init_set(10);
    
    // Add integers
    int x = 10, y = 20, z = 30;
    add(hashset, &x, 0);  // 0 = int flag
    add(hashset, &y, 0);
    add(hashset, &z, 0);
    
    // Add strings
    char *str = "hello";
    add(hashset, str, 1);  // 1 = string flag
    
    // Check if element exists
    if (in_set(hashset, &x)) {
        printf("Found element in set\n");
    }
    
    // Print hashset
    print_set(hashset);
    
    // Find element
    void *found = find_hash(hashset, &y, 0);
    
    // Clean up
    free_hashset(hashset);
    return 0;
}
```

### Utils (Sorting and Searching)

```c
#include "utils.h"
#include <stdio.h>

int main() {
    int arr[] = {64, 34, 25, 12, 22, 11, 90};
    int n = sizeof(arr) / sizeof(arr[0]);
    
    printf("Original array: ");
    print_array(arr, n);
    
    // Insertion sort (ascending)
    insertion_sort(arr, n, 1);
    printf("After insertion sort: ");
    print_array(arr, n);
    
    // Binary search
    int to_find = 25;
    int index = binary_search(arr, n, to_find);
    if (index != -1) {
        printf("Found %d at index %d\n", to_find, index);
    }
    
    // Merge sort
    merge_sort(arr, n, 0);  // descending
    printf("After merge sort (descending): ");
    print_array(arr, n);
    
    // Concatenate arrays
    int arr2[] = {100, 200};
    int *concatenated = concat(arr, arr2, n, 2);
    printf("Concatenated: ");
    print_array(concatenated, n + 2);
    free(concatenated);
    
    return 0;
}
```

## API Reference

### Type Flags

```c
#define int_f    0b000001  // 0 - Integer
#define char_f   0b000010  // 1 - Character
#define float_f  0b000100  // 2 - Float
#define str_f    0b001000  // 3 - String
#define long_f   0b010000  // 4 - Long
#define double_f 0b100000  // 5 - Double
```

### Common Operations

Most data structures support these operations:
- **Initialization**: `init_*()` functions
- **Insertion**: `add_*()`, `push()`, `enque()`, `insert()`
- **Deletion**: `delete_*()`, `pop()`, `deque()`, `remove()`
- **Search**: `find()`, `search()`, `in_set()`
- **Traversal**: `print_*()`, `traverse()`
- **Memory Management**: `dealloc_*()`, `free_*()`

## Memory Management


```c
// Linked Lists
dealloc_list(&head);

// Stack
deallocate(&stack);

// Queue
deallocate_queue(&queue);

// Trees
dealloc_tree(&root);

// HashSet
free_hashset(hashset);
```

## Compilation

Compile your program with the header files:

```bash
gcc your_program.c -o your_program
```

## Limitations

- **Manual Memory Management**: Users must handle allocation/deallocation
- **Type Restrictions**: Limited to the 6 predefined types

## Contributing

Contributions are welcome! Please ensure:
- Code follows existing style
- Memory management is handled correctly
- All data types are supported
- Examples are provided for new features

## Author

Created to provide generic data structure capabilities in C without external dependencies.
````

### `Singly_Linked_List.h`

- 10,283 bytes; 478 lines; SHA-256 `889ab831670e643461c446732d36e1bcaa89b32f858c04c832076d453ecb58bf`.

```c
#ifndef INCLUDES
#define INCLUDES
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#endif

#define int_f 0b000001
#define char_f 0b000010
#define float_f 0b000100
#define str_f 0b001000
#define long_f 0b010000
#define double_f 0b100000

/*typedef union data {
  int int_data;       //  pass 0
  char str_data[50];  // pass 1
  double double_data; // pass 2
  float float_data;   // pass 3
  char char_data;     // pass 4
  long long_data;     // pass 5
} u_data;*/

typedef struct Data {
  int flag;
  void *data;
} Data;

typedef struct Node {
  Data data;
  struct Node *next;
} Node;

int fill_data(Node **node, void *data) {
  switch ((*node)->data.flag) {
  case int_f:
    (*node)->data.data = ((int *)data);
    break;
  case char_f:
    (*node)->data.data = ((char *)data);
    break;
  case float_f:
    (*node)->data.data = ((float *)data);
    break;
  case str_f:
    (*node)->data.data = ((char *)data);
    break;
  case long_f:
    (*node)->data.data = ((long *)data);
    break;
  case double_f:
    (*node)->data.data = ((double *)data);
    break;
  default:
    return -1;
  }
  return 0;
}

Node *add_beggining(Node **head, void *data, int type) {
  Node *node = (Node *)malloc(sizeof(Node));
  if (node == NULL) {
    return NULL;
  }
  node->data.flag = type = (1 << type);
  if (fill_data(&node, data) == -1) {
    printf("Error occured due to invalidtype provided");
    return NULL;
  }

  if (*head == NULL) {
    *head = node;
    node->next = NULL;
    return node;
  }
  node->next = *head;
  *head = node;
  return node;
}

Node *add_end(Node **head, void *data, int type) {
  Node *node = (Node *)malloc(sizeof(Node));
  if (node == NULL) {
    return NULL;
  }
  node->data.flag = (1 << type);
  if (fill_data(&node, data) == -1) {
    printf("Error occured due to invalidtype provided");
    return NULL;
  }
  if (*head == NULL) {
    *head = node;
    node->next = NULL;
    return node;
  }
  Node *ptr;
  for (ptr = *head; ptr->next != NULL; ptr = ptr->next)
    ;
  ptr->next = node;
  node->next = NULL;
  return node;
}

void dealloc_list(Node **head) {
  if (*head == NULL)
    return;

  Node *cur = *head;
  Node *prev = cur;

  while (cur != NULL) {
    cur = cur->next;
    free(prev);
    prev = cur;
  }

  free(prev);
  *head = NULL;
}

void printlist(Node *head) {
  printf("/HEAD/ -> ");
  for (Node *cur = head; cur != NULL; cur = cur->next) {
    switch (cur->data.flag) {
    case int_f:
      printf("< %d >", *((int *)cur->data.data));
      break;
    case char_f:
      printf("< %c >", *((char *)cur->data.data));
      break;
    case float_f:
      printf("< %.2f >", *((float *)cur->data.data));
      break;
    case str_f:
      printf("< %s >", (char *)cur->data.data);
      break;
    case long_f:
      printf("< %ld >", *((long *)cur->data.data));
      break;
    case double_f:
      printf("< %.4lf >", *((double *)cur->data.data));
      break;
    default:
      break;
    }
    printf(" -> ");
  }
  printf("/TAIL/");
  printf("\n");
}

int list_length(Node *head) {
  if (head == NULL) {
    return 0;
  }
  int c = 0;
  for (Node *cur = head; cur != NULL; cur = cur->next) {
    c++;
  }
  return c;
}

void insert_at(Node **head, void *data, int type, int index) {
  if (list_length(*head) <= index) {
    add_end(head, data, type);
  }
  if (*head == NULL || index == 0) {
    add_beggining(head, data, type);
    return;
  }
  Node *cur = *head;
  for (int i = 0; i < index - 1; i++) {
    cur = cur->next;
  }
  Node *node = (Node *)malloc(sizeof(Node));
  if (node == NULL) {
    return;
  }
  node->data.flag = (1 << type);
  if (fill_data(&node, data) == -1) {
    return;
  }
  node->next = cur->next;
  cur->next = node;
}

void insert_after(Node **head, void *data, int flag_s, void *data_compare) {
  Node *node = (Node *)malloc(sizeof(Node));
  if (node == NULL) {
    return;
  }
  node->data.flag = (1 << flag_s);
  if (*head == NULL) {
    if (fill_data(&node, data) == -1) {
      return;
    }
    *head = node;
    return;
  }
  int found = 0;
  Node *cur;
  for (cur = *head; cur != NULL; cur = cur->next) {
    if (cur->data.flag == char_f) {
      if (*(char *)cur->data.data == *(char *)data_compare) {
        found = 1;
        break;
      } else {
        found = 0;
      }
    } else if (cur->data.flag == int_f) {
      if (*(int *)cur->data.data == *(int *)data_compare) {
        found = 1;
        break;
      } else {
        found = 0;
      }
    } else if (cur->data.flag == str_f) {
      if (strcmp((char *)cur->data.data, (char *)data_compare) == 0) {
        found = 1;
        break;
      } else {
        found = 0;
      }
    }

    else if (cur->data.flag == float_f) {
      if (*(float *)cur->data.data == *(float *)data_compare) {
        found = 1;
        break;
      } else {
        found = 0;
      }
    } else if (cur->data.flag == long_f) {
      if (*(long *)cur->data.data == *(long *)data_compare) {
        found = 1;
        break;
      } else {
        found = 0;
      }
    } else if (cur->data.flag == double_f) {
      if (*(double *)cur->data.data == *(double *)data_compare) {
        found = 1;
        break;
      } else {
        found = 0;
      }
    } else {
      found = 0;
      return;
    }
  }
  if (found == 0) {
    free(node);
    printf("Not found\n");
    return;
  }
  if (fill_data(&node, data) == -1) {
    free(node);
    return;
  }
  node->next = cur->next;
  cur->next = node;
  return;
}

void delete_at(Node **head, int index) {
  Node *cur = *head;
  if (*head == NULL || list_length(*head) <= index) {
    return;
  }
  if (index == 0) {
    cur = *head;
    *head = (*head)->next;
    free(cur);
    return;
  }
  for (int i = 0; i < index - 1; i++) {
    cur = cur->next;
  }
  Node *temp = cur->next;
  cur->next = temp->next;
  free(temp);
}

void delete_elem(Node **head, void *data) {
  if (*head == NULL) {
    return;
  }
  Node *cur = *head;
  int found = 0;

  if (cur->data.flag == char_f) {
    if (*(char *)cur->data.data == *(char *)data) {
      *head = cur->next;
      free(cur);
      return;
    }
  } else if (cur->data.flag == int_f) {
    if (*(int *)cur->data.data == *(int *)data) {
      *head = cur->next;
      free(cur);
      return;
    }
  } else if (cur->data.flag == str_f) {
    if (strcmp((char *)cur->data.data, (char *)data) == 0) {
      *head = cur->next;
      free(cur);
      return;
    }
  } else if (cur->data.flag == float_f) {
    if (*(float *)cur->data.data == *(float *)data) {
      *head = cur->next;
      free(cur);
      return;
    }
  } else if (cur->data.flag == long_f) {
    if (*(long *)cur->data.data == *(long *)data) {
      *head = cur->next;
      free(cur);
      return;
    }
  } else if (cur->data.flag == double_f) {
    if (*(double *)cur->data.data == *(double *)data) {
      *head = cur->next;
      free(cur);
      return;
    }
  }

  for (cur = *head; cur->next != NULL; cur = cur->next) {
    if (cur->next->data.flag == char_f) {
      if (*(char *)cur->next->data.data == *(char *)data) {
        found = 1;
        break;
      } else {
        found = 0;
      }
    } else if (cur->next->data.flag == int_f) {
      if (*(int *)cur->next->data.data == *(int *)data) {
        found = 1;
        break;
      } else {
        found = 0;
      }
    } else if (cur->next->data.flag == str_f) {
      if (strcmp((char *)cur->next->data.data, (char *)data) == 0) {
        found = 1;
        break;
      } else {
        found = 0;
      }
    } else if (cur->next->data.flag == float_f) {
      if (*(float *)cur->next->data.data == *(float *)data) {
        found = 1;
        break;
      } else {
        found = 0;
      }
    } else if (cur->next->data.flag == long_f) {
      if (*(long *)cur->next->data.data == *(long *)data) {
        found = 1;
        break;
      } else {
        found = 0;
      }

    } else if (cur->next->data.flag == double_f) {
      if (*(double *)cur->next->data.data == *(double *)data) {
        found = 1;
        break;
      } else {
        found = 0;
      }
    }
  }

  if (found == 0) {
    printf("Element not found");
    return;
  }
  Node *temp = cur->next;
  cur->next = temp->next;
  free(temp);
}

void insert_before(Node **head, void *data, int flag_s, void *data_compare) {
  Node *node = (Node *)malloc(sizeof(Node));
  int found = 1;
  if (node == NULL) {
    return;
  }
  node->data.flag = (1 << flag_s);
  if (*head == NULL) {
    if (fill_data(&node, data) == -1) {
      return;
    }
    *head = node;
    return;
  }

  Node *cur;
  for (cur = *head; cur->next != NULL; cur = cur->next) {
    if (cur->next->data.flag == char_f) {
      if (*(char *)cur->next->data.data == *(char *)data_compare) {
        found = 1;
        break;
      } else {
        found = 0;
      }
    } else if (cur->next->data.flag == int_f) {
      if (*(int *)cur->next->data.data == *(int *)data_compare) {
        found = 1;
        break;
      } else {
        found = 0;
      }
    } else if (cur->next->data.flag == str_f) {
      if (strcmp((char *)cur->next->data.data, (char *)data_compare) == 0) {
        found = 1;
        break;
      } else {
        found = 0;
      }
    } else if (cur->next->data.flag == float_f) {
      if (*(float *)cur->next->data.data == *(float *)data_compare) {
        found = 1;
        break;
      } else {
        found = 0;
      }
    } else if (cur->next->data.flag == long_f) {
      if (*(long *)cur->next->data.data == *(long *)data_compare) {
        found = 1;
        break;
      } else {
        found = 0;
      }

    } else if (cur->next->data.flag == double_f) {
      if (*(double *)cur->next->data.data == *(double *)data_compare) {
        found = 1;
        break;
      } else {
        found = 0;
      }
    }
  }
  if (found == 0) {
    free(node);
    printf("Not found\n");
    return;
  }
  if (fill_data(&node, data) == -1) {
    free(node);
    return;
  }

  node->next = cur->next;
  cur->next = node;
  return;
}

void reverse_list(Node **head) {

  Node *cur = (*head)->next;
  Node *prev = *head;
  Node *temp;
  prev->next = NULL;
  while (cur != NULL) {
    temp = cur->next;
    cur->next = prev;
    prev = cur;
    cur = temp;
  }
  *head = prev;
  return;
}
```

### `Stack.h`

- 6,052 bytes; 207 lines; SHA-256 `16d0e292c1cab89a8fcec7e6a05efa3d80a2dcc7db49795579d386513a84ae7b`.

```c

#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
typedef struct data {
  void *arr;
  int *flag;
} Data;

typedef struct stack {
  Data data;
  int size;
  int capacity;
} Stack;

#define int_f 0b000001    // 0
#define char_f 0b000010   // 1
#define float_f 0b000100  // 2
#define str_f 0b001000    // 3
#define long_f 0b010000   // 4
#define double_f 0b100000 // 5

Stack *init_stack(int x) {
  if (x <= 0)
    return NULL;
  Stack *start = (Stack *)malloc(sizeof(Stack));
  start->capacity = x;
  start->size = 0;
  start->data.arr = (void *)malloc(sizeof(void *) * x);
  start->data.flag = (int *)malloc(sizeof(int) * x);
  memset(start->data.flag, 0, sizeof(int) * x);
  memset(start->data.arr, 0, sizeof(void *) * x);
  return start;
}

int is_empty(Stack *start) { return (start->size == 0) ? 1 : 0; }
int is_full(Stack *start) { return (start->size == start->capacity) ? 1 : 0; }

void deallocate(Stack **start) {
  free((*start)->data.arr);
  free((*start)->data.flag);
  free(*start);
  *start = NULL;
  return;
}

void *peek(Stack *start) {
  if (is_empty(start)) {
    return NULL;
  }
  int temp = start->data.flag[start->size - 1];
  if (temp == int_f) {
    return &((int *)(start->data.arr))[start->size - 1];
  } else if (temp == char_f) {
    return &((char *)(start->data.arr))[start->size - 1];
  } else if (temp == float_f) {
    return &((float *)(start->data.arr))[start->size - 1];
  } else if (temp == str_f) {
    return ((char **)(start->data.arr))[start->size - 1];
  } else if (temp == long_f) {
    return &((long *)(start->data.arr))[start->size - 1];
  } else if (temp == double_f) {
    return &((double *)(start->data.arr))[start->size - 1];
  } else {
    return NULL;
  }
}

void push(Stack *start, void *data, int flag) {
  if (is_full(start)) {
    printf("Stack full\n");
    return;
  }
  if (flag == 0) {
    ((int *)(start->data.arr))[start->size] = *((int *)data);
  } else if (flag == 1) {
    ((char *)(start->data.arr))[start->size] = *((char *)data);
  } else if (flag == 2) {
    ((float *)(start->data.arr))[start->size] = *((float *)data);
  } else if (flag == 3) {
    ((char **)(start->data.arr))[start->size] = ((char *)data);
  } else if (flag == 4) {
    ((long *)(start->data.arr))[start->size] = *((long *)data);
  } else if (flag == 5) {
    ((double *)(start->data.arr))[start->size] = *((double *)data);
  } else {
    return;
  }
  start->data.flag[start->size] = (1 << flag);
  start->size++;

  return;
}

void *pop(Stack *start) {
  if (is_empty(start)) {
    return NULL;
  }
  start->size--;
  int temp = start->data.flag[start->size];
  if (temp == int_f) {
    return &((int *)(start->data.arr))[start->size];
  } else if (temp == char_f) {
    return &((char *)(start->data.arr))[start->size];
  } else if (temp == float_f) {
    return &((float *)(start->data.arr))[start->size];
  } else if (temp == str_f) {
    return ((char **)(start->data.arr))[start->size];
  } else if (temp == long_f) {
    return &((long *)(start->data.arr))[start->size];
  } else if (temp == double_f) {
    return &((double *)(start->data.arr))[start->size];
  } else {
    return NULL;
  }
}

void printStack(Stack *start) {

  for (int i = start->size - 1; i >= 0; i--) {
    if (start->data.flag[i] == int_f) {
      printf("\t%d\n", ((int *)(start->data.arr))[i]);
    } else if (start->data.flag[i] == char_f) {
      printf("\t%c\n", ((char *)(start->data.arr))[i]);
    } else if (start->data.flag[i] == float_f) {
      printf("\t%10.2f\n", ((float *)(start->data.arr))[i]);
    } else if (start->data.flag[i] == str_f) {
      printf("\t%s\n", ((char **)(start->data.arr))[i]);
    } else if (start->data.flag[i] == long_f) {
      printf("\t%10ld\n", ((long *)(start->data.arr))[i]);
    } else if (start->data.flag[i] == double_f) {
      printf("\t%10.4lf\n", ((double *)(start->data.arr))[i]);
    } else {
      return;
    }

    printf(" |\n");
  }

  printf(" START ");
  printf("----------------------------\n");
}

void prettyprintstack(Stack *start) {

  for (int i = start->size - 1; i >= 0; i--) {
    if (start->data.flag[i] == int_f) {
      printf("╭--------------------╮\n|       %d        "
             "|\n╰--------------------╯\n",
             ((int *)(start->data.arr))[i]);
    } else if (start->data.flag[i] == char_f) {

      printf("╭--------------------╮\n|         %c          "
             "|\n╰--------------------╯\n",
             ((char *)(start->data.arr))[i]);
    } else if (start->data.flag[i] == float_f) {
      printf("╭--------------------╮\n|    %10.2f     "
             " |\n╰--------------------╯\n",
             ((float *)(start->data.arr))[i]);
    } else if (start->data.flag[i] == str_f) {

      printf("╭--------------------╮\n|       %s        "
             "|\n╰--------------------╯\n",
             ((char **)(start->data.arr))[i]);
    } else if (start->data.flag[i] == long_f) {

      printf("╭--------------------╮\n|     %10ld     "
             "|\n╰--------------------╯\n",
             ((long *)(start->data.arr))[i]);

    } else if (start->data.flag[i] == double_f) {

      printf("╭--------------------╮\n|     %10.4lf    "
             " |\n╰--------------------╯\n",
             ((double *)(start->data.arr))[i]);
    } else {
      return;
    }

    printf("           |\n");
  }

  printf("╭--------------------╮\n|        START      "
         " |\n╰--------------------╯\n\n");

  printf("----------------------------\n");
}

void emptyStack(Stack *start) {
  start->size = 0;
  return;
}

void expand_stack(Stack **start) {
  if (is_full(*start)) {
    void *new_arr = realloc((*start)->data.arr, (*start)->capacity * 2 * sizeof(void *));
    int *new_flag = realloc((*start)->data.flag, (*start)->capacity * 2 * sizeof(int));
    if (new_arr && new_flag) {
      (*start)->data.arr = new_arr;
      (*start)->data.flag = new_flag;
      (*start)->capacity *= 2;
    }
  } else {
    printf("Stack still not full !\n");
  }
}
```

### `utils.h`

- 3,607 bytes; 175 lines; SHA-256 `05b16a090fb5b15ea99ac522f50dbc88987cae541394f14018a2ec5243f2e315`.

```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>

void insertion_sort(int *arr, int m, int asc) {
  if (asc) {
    for (int i = 1; i < m; i++) {
      int t = arr[i];
      int j = i - 1;
      while (j >= 0 && arr[j] > t) {
        arr[j + 1] = arr[j];
        j--;
      }
      arr[j + 1] = t;
    }
  } else {
    for (int i = 1; i < m; i++) {
      int t = arr[i];
      int j = i - 1;
      while (j >= 0 && arr[j] < t) {
        arr[j + 1] = arr[j];
        j--;
      }
      arr[j + 1] = t;
    }
  }
}

void print_array(int *arr, int m) {
  for (int i = 0; i < m; i++) {
    printf("%d ", arr[i]);
  }
  printf("\n");
}

void print_array2d(int **arr, int m, int n) {
  for (int i = 0; i < m; i++) {
    for (int j = 0; j < n; j++) {
      printf("%d ", arr[i][j]);
    }
    printf("\n");
  }
}

void read_array(int *arr, int m) {
  for (int i = 0; i < m; i++) {
    scanf("%d", &arr[i]);
  }
}

void read_array2d(int **arr, int m, int n) {
  for (int i = 0; i < m; i++) {
    for (int j = 0; j < n; j++) {
      scanf("%d", &arr[i][j]);
    }
  }
}

void binary_sort(int *arr, int m, int asc) {
  if (asc) {
    for (int i = 0; i < m - 1; i++) {
      for (int j = 0; j < m - i - 1; j++) {
        if (arr[j] > arr[j + 1]) {
          arr[j] ^= arr[j + 1] ^= arr[j] ^= arr[j + 1];
        }
      }
    }
  } else {
    for (int i = 0; i < m - 1; i++) {
      for (int j = 0; j < m - i - 1; j++) {
        if (arr[j] > arr[j + 1]) {
          arr[j] ^= arr[j + 1] ^= arr[j] ^= arr[j + 1];
        }
      }
    }
  }
}

void selection_sort(int *arr, int m, int asc) {
  if (asc) {
    for (int i = 0; i < m; i++) {
      int min = i;
      for (int j = i + 1; j < m; j++) {
        if (arr[j] < arr[min])
          min = j;
      }
      int temp = arr[i];
      arr[i] = arr[min];
      arr[min] = temp;
    }
  } else {
    for (int i = 0; i < m; i++) {
      int min = i;
      for (int j = i + 1; j < m; j++) {
        if (arr[j] > arr[min])
          min = j;
      }
      int temp = arr[i];
      arr[i] = arr[min];
      arr[min] = temp;
    }
  }
}

void merge(int *larr, int *rarr, int *arr, int m, int asc) {
  int j = 0;
  int l = (int)(m / 2);
  int L, R;
  L = R = 0;
  if (asc == 1) {
    while (L < l && R < m - l) {
      if (larr[L] <= rarr[R])
        arr[j++] = larr[L++];
      else
        arr[j++] = rarr[R++];
    }
  } else {
    while (L < l && R < m - l) {
      if (larr[L] >= rarr[R])
        arr[j++] = larr[L++];
      else
        arr[j++] = rarr[R++];
    }
  }

  while (L < l)
    arr[j++] = larr[L++];

  while (R < m - l)
    arr[j++] = rarr[R++];
}

void merge_sort(int *arr, int m, int asc) {
  if (m <= 1)
    return;
  int l = (int)(m / 2);
  int *t1 = (int *)malloc(sizeof(int) * l);
  int *t2 = (int *)malloc(sizeof(int) * (m - l));
  memcpy(t1, arr, l * sizeof(int));
  memcpy(t2, arr + l, (m - l) * sizeof(int));
  merge_sort(t1, l, asc);
  merge_sort(t2, m - l, asc);
  merge(t1, t2, arr, m, asc);
}

int binary_search(int *arr, int m, int to_find) {
  int L = 0;
  int R = m - 1;
  while (L <= R) {
    int mid = L + (R - L) / 2;
    if (arr[mid] > to_find) {
      R = mid - 1;
    } else if (arr[mid] < to_find) {
      L = mid + 1;
    } else {
      return mid;
    }
  }

  return -1;
}

int *concat(int *a, int *b, int m, int n) {
  int *arr = (int *)malloc(sizeof(int) * (m + n));
  if (arr == NULL) {
    return NULL;
  }
  memcpy(arr, a, m * sizeof(int));
  memcpy(arr + m, b, n * sizeof(int));
  return arr;
}

int min(int a, int b) { return a <= b ? a : b; }
int max(int a, int b) { return a >= b ? a : b; }
```
