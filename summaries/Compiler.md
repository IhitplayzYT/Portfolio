# Compiler — Project context archive

> Generated 2026-12-18 from `Projects/Compiler`. Complete included text files are embedded below.

## Project metadata

- Name: `Compiler`
- Greek sin: chi
- Era: IV — The Sins of the Finality
- Sin: Chi
- Portfolio status: WIP
- Subtitle: A Rust compiler project for the .ihit language, with a growing lexer, parser, and semantic-analysis frontend.
- Description: The current source contains a tokenizer, recursive-descent parser, AST, and semantic analyzer for a Rust-like language with functions, typed and mutable bindings, structs, enums, expressions, and control flow. The compiler frontend includes a tokenizer, parser, AST, and semantic analysis.
- GitHub repository: https://github.com/IhitplayzYT/Compiler
- Technology stack: Rust, Compiler Design, Lexer, Parser, Semantic Analysis, Cranelift
- Source directory: `Projects/Compiler/`
- Included readable files: 17 (198,553 bytes)
- Excluded paths/assets: 0 (0 bytes)

## Directory and file inventory

```text
Compiler/
  Cargo.lock
  Cargo.toml
  LICENSE
  README.md
  src/
  src/Ast.rs
  src/Codegen.rs
  src/Compile.rs
  src/Errors.rs
  src/Frontend.rs
  src/Helper.rs
  src/Lexer_Tok.rs
  src/main.rs
  src/Parser.rs
  src/printer.rs
  src/Semantic_Analysis.rs
  src/Tokeniser.rs
  test.ihit
```

## Pruned directories

Generated builds, dependency checkouts/caches, and runtime output directories are not embedded. Their paths and total on-disk sizes at archive time are listed here.
- `.git/` — pruned directory; 201,898,346 bytes across files.
- `target/` — pruned directory; 415,433,947 bytes across files.

## Dependency and build files

- `Cargo.toml`

## README documentation and usage

### `README.md`

# Ihit Compiler

A modern compiler for the `.ihit` programming language with a custom intermediate representation (IR), optimization passes, and x86-64 code generation.

## Overview

This compiler implements a complete compilation pipeline from source code to machine code:

1. **Lexical Analysis** - Tokenizes the source code
2. **Parsing** - Builds an Abstract Syntax Tree (AST)
3. **Semantic Analysis** - Type checking and semantic validation
4. **IR Generation** - Converts AST to custom Intermediate Representation
5. **Optimization** - Applies various optimization passes based on flags
6. **Code Generation** - Emits x86-64 assembly
7. **Assembly & Linking** - Creates executable binaries

## Why Custom IR?

The compiler uses a custom IR implementation instead of LLVM/Inkwell for several reasons:

- **Version Independence**: No dependency on specific LLVM versions
- **Learning & Control**: Full understanding and control over the IR design
- **Simplicity**: Tailored to the specific needs of the .ihit language
- **Educational Value**: Demonstrates compiler design principles

## Features

- **Custom IR Design**: SSA-like intermediate representation with basic blocks
- **Optimization Passes**: Constant folding, dead code elimination, constant propagation, instruction combining, loop simplification
- **x86-64 Code Generation**: Direct assembly output for Linux x86-64
- **Optimization Levels**: 4 levels (0-3) with increasing optimization
- **Debug Mode**: Token stream, AST, and IR inspection
- **Pretty Printing**: Formatted output for debugging

## Installation

### Prerequisites

- Rust 1.70 or later
- GNU assembler (as)
- GNU linker (ld)

### Build

```bash
cargo build --release
```

## Usage

### Basic Compilation

```bash
./target/release/compiler <file.ihit>
```

### With Optimization

```bash
./target/release/compiler -O2 <file.ihit>
```

### Debug Mode

```bash
./target/release/compiler -d <file.ihit>
```

### Pretty Debug Mode

```bash
./target/release/compiler -df <file.ihit>
```

### Command Line Options

- `-d`: Enable debug mode (shows tokens, AST, IR)
- `-f`: Enable pretty printing (requires debug mode)
- `-df` or `-fd`: Enable both debug and pretty mode
- `-O[0/1/2/3]`: Set optimization level (higher = more optimized)
- `-E=(ENV_VAR=VAL,...)`: Set environment variables
- `<FILES>`: Input files (.ihit or .rs extension)

### Optimization Levels

- **O0**: No optimizations (default)
- **O1**: Basic optimizations (constant folding, dead code elimination)
- **O2**: Default optimizations (adds constant propagation, instruction combining)
- **O3**: Aggressive optimizations (adds loop simplification, memory-to-register promotion)

## Language Syntax

### Variables

```ihit
let x = 42;
let mut y = 10;
let z: int = 100;
```

### Functions

```ihit
fn add(a: int, b: int) -> int {
    return a + b;
}

fn main() {
    let result = add(5, 3);
}
```

### Control Flow

```ihit
if (x > 0) {
    print("positive");
} else {
    print("non-positive");
}

while (x > 0) {
    x = x - 1;
}

for i in 0..10 {
    print(i);
}

loop {
    break;
}
```

### Operators

- Arithmetic: `+`, `-`, `*`, `/`, `%`, `^` (pow)
- Comparison: `==`, `!=`, `<`, `>`, `<=`, `>=`
- Logical: `&&`, `||`, `!`
- Bitwise: `&`, `|`, `~`, `<<`, `>>`

## API Documentation

### Main Compiler API

#### `Compiler`

The main compiler structure that orchestrates the compilation pipeline.

```rust
use crate::Compile::compiler::Compiler;

let mut compiler = Compiler::new();
compiler.Run()?;
```

#### Methods

- `new()` - Creates a new compiler instance
- `Run(&mut self) -> CompilerReturn<bool>` - Executes the compilation pipeline

### Custom IR API

#### `Module`

Represents a compilation unit containing functions and global data.

```rust
use crate::CustomIR::ir::Module;

let mut module = Module::new("my_module".to_string());
module.add_function(function);
```

#### Methods

- `new(name: String) -> Self` - Creates a new module
- `add_function(&mut self, func: Function)` - Adds a function to the module
- `get_function(&self, name: &str) -> Option<&Function>` - Retrieves a function
- `declare_external_function(&mut self, name: String, return_type: IrType, params: Vec<IrType>)` - Declares an external function

#### `Function`

Represents a function with basic blocks.

```rust
use crate::CustomIR::ir::{Function, IrType};

let mut func = Function::new("main".to_string(), IrType::Void);
func.add_param("x".to_string(), IrType::I64);
```

#### Methods

- `new(name: String, return_type: IrType) -> Self` - Creates a new function
- `add_param(&mut self, name: String, ty: IrType)` - Adds a parameter
- `get_block(&mut self, name: &str) -> &mut BasicBlock` - Gets or creates a basic block
- `add_block(&mut self, name: String)` - Adds a new basic block

#### `BasicBlock`

A sequence of instructions with single entry/exit.

```rust
use crate::CustomIR::ir::{BasicBlock, Instruction};

let mut block = BasicBlock::new("entry".to_string());
block.add_instruction(Instruction::Const { ... });
```

#### Methods

- `new(name: String) -> Self` - Creates a new basic block
- `add_instruction(&mut self, instr: Instruction)` - Adds an instruction
- `is_terminated(&self) -> bool` - Checks if block ends with terminator

#### `Instruction`

IR instruction types.

Variants:
- `Alloca { dest, ty }` - Stack allocation
- `Store { src, dest }` - Store to memory
- `Load { dest, src, ty }` - Load from memory
- `Binary { dest, op, left, right, ty }` - Binary operation
- `Unary { dest, op, operand, ty }` - Unary operation
- `Const { dest, value }` - Constant value
- `Call { dest, func, args }` - Function call
- `Return { value }` - Return from function
- `BranchCond { cond, true_block, false_block }` - Conditional branch
- `Branch { block }` - Unconditional branch
- `Phi { dest, incoming, ty }` - Phi node (SSA)
- `Cast { dest, src, from, to }` - Type cast
- `GetElementPtr { dest, base, index }` - Pointer arithmetic
- `Cmp { dest, op, left, right }` - Comparison

### IR Generator API

#### `IRGenerator`

Converts AST to custom IR.

```rust
use crate::IRGen::irgen::IRGenerator;

let mut ir_gen = IRGenerator::new("input.ihit");
ir_gen.set_optimization_level(2);
ir_gen.generate(&ast)?;
```

#### Methods

- `new(fname: &str) -> Self` - Creates a new IR generator
- `set_optimization_level(&mut self, level: usize)` - Sets optimization level (0-3)
- `generate(&mut self, code: &Code) -> CodegenReturn<()>` - Generates IR from AST
- `print_ir(&self)` - Prints IR to stdout
- `get_ir_string(&self) -> String` - Returns IR as string
- `get_module(&self) -> &Module` - Gets the IR module
- `get_module_mut(&mut self) -> &mut Module` - Gets mutable IR module

### Optimizer API

#### `Optimizer`

Applies optimization passes to IR.

```rust
use crate::Optimizer::optimizer::Optimizer;

let optimizer = Optimizer::new(2);
optimizer.optimize(&mut module);
```

#### Methods

- `new(level: usize) -> Self` - Creates optimizer with given level
- `optimize(&self, module: &mut Module)` - Runs optimization passes

#### Optimization Passes

- **Constant Folding**: Evaluates constant expressions at compile time
- **Dead Code Elimination**: Removes unused instructions
- **Constant Propagation**: Replaces variables with constant values
- **Instruction Combining**: Combines instruction sequences
- **Loop Simplification**: Simplifies loop structures
- **Memory to Register Promotion**: Promotes stack variables to registers

### Code Generator API

#### `CodeGenerator`

Converts custom IR to x86-64 assembly.

```rust
use crate::Codegen::codegen::CodeGenerator;

let mut codegen = CodeGenerator::new(module, 2);
let assembly = codegen.generate()?;
codegen.write_to_file("output.s")?;
```

#### Methods

- `new(module: Module, optimization_level: usize) -> Self` - Creates code generator
- `generate(&mut self) -> CodegenReturn<String>` - Generates assembly code
- `write_to_file(&self, filename: &str) -> CodegenReturn<()>` - Writes assembly to file

## Examples

### Example 1: Simple Arithmetic

```ihit
fn main() {
    let a = 10;
    let b = 20;
    let c = a + b;
    let d = a * b;
}
```

Compile:
```bash
./target/release/compiler example1.ihit -O2
```

### Example 2: Function with Parameters

```ihit
fn factorial(n: int) -> int {
    if (n <= 1) {
        return 1;
    } else {
        return n * factorial(n - 1);
    }
}

fn main() {
    let result = factorial(5);
}
```

### Example 3: Loops

```ihit
fn main() {
    let sum = 0;
    for i in 1..10 {
        sum = sum + i;
    }
}
```

### Example 4: String Handling

```ihit
fn main() {
    let message = "Hello, World!";
}
```

## Architecture

### Compilation Pipeline

```
Source Code (.ihit)
    ↓
Lexer (Tokeniser)
    ↓
Parser (AST)
    ↓
Semantic Analyzer
    ↓
IR Generator (CustomIR)
    ↓
Optimizer (Optimizer)
    ↓
Code Generator (x86-64)
    ↓
Assembler (as)
    ↓
Linker (ld)
    ↓
Executable
```

### Module Structure

- `src/Ast.rs` - Abstract Syntax Tree definitions
- `src/Lexer_Tok.rs` - Token definitions
- `src/Tokeniser.rs` - Lexical analyzer
- `src/Parser.rs` - Parser
- `src/Semantic_Analysis.rs` - Semantic analyzer
- `src/CustomIR.rs` - Custom IR representation
- `src/IRGen.rs` - IR generator
- `src/Optimizer.rs` - Optimization passes
- `src/Codegen.rs` - Code generator
- `src/Compile.rs` - Main compiler API
- `src/Frontend.rs` - Frontend orchestration
- `src/Helper.rs` - Helper utilities
- `src/Errors.rs` - Error types
- `src/main.rs` - Entry point

## Error Handling

The compiler uses comprehensive error types:

- `ParserError` - Syntax errors during parsing
- `Semantic_err` - Type checking and semantic errors
- `CodegenError` - IR generation and code generation errors
- `CompilerError` - High-level compiler errors

## Contributing

Contributions are welcome! Please ensure:

- Code follows Rust style guidelines
- All tests pass
- New features include documentation
- Changes don't break existing functionality

## License

GPL-3.0-only - See LICENSE file for details

## Author

Ihit Acharya - Copyright (C) 2025

## Future Work

- [ ] Add support for structs and enums in IR
- [ ] Implement more optimization passes
- [ ] Add register allocation
- [ ] Support for more architectures (ARM, etc.)
- [ ] Standard library
- [ ] Better error messages
- [ ] Incremental compilation
- [ ] LTO (Link Time Optimization)

## Excluded files and assets

Credential files, generated/cache/dependency directories, bulk logs/results, non-standard lockfiles, binary/non-UTF-8 files, and symlinks are inventoried here but not copied into this archive.
- `Cargo.lock` — generated data or dependency lockfile; 15,069 bytes

## Declared code symbols

The index below is extracted from source declarations; full source follows.

### `src/Ast.rs`
- 13: `pub mod AST {`
- 15: `pub type link<T> = Rc<RefCell<T>>;`
- 30: `pub enum Val{`
- 53: `pub enum Type{`
- 75: `pub enum BIN_OP{`
- 92: `pub enum UN_OP{`
- 116: `pub enum Expr{`
- 168: `pub enum EnumVars{`
- 177: `pub enum ControlFlow{`
- 203: `pub enum Declare{`
- 243: `pub enum Statmnt {`
- 293: `pub struct Code{`

### `src/Compile.rs`
- 12: `pub mod compiler{`
- 28: `pub struct Compiler{`
- 35: `impl Compiler{`
- 47: `pub fn new() -> Self{`
- 51: `pub fn Compile(&mut self) -> CompilerReturn<bool>{`
- 65: `pub fn Link(&mut self) -> CompilerReturn<bool>{`
- 70: `pub fn Run(&mut self) -> CompilerReturn<bool>{`

### `src/Errors.rs`
- 13: `pub mod Err{`
- 23: `pub type Parser_ret<T> = Result<T,ParserError>;`
- 32: `pub type Semantic_Ret<T> = Result<T,Semantic_err>;`
- 41: `pub type IRGenReturn<T> = Result<T,IRGenError>;`
- 56: `pub enum IRGenError{`
- 84: `pub enum Semantic_err{`
- 109: `pub enum CompilerError{`
- 115: `pub type CompilerReturn<T> = Result<T,CompilerError>;`
- 131: `pub enum ParserError{`
- 138: `pub enum ERROR{`
- 145: `impl ParserError{`
- 154: `fn show(&mut self) {`

### `src/Frontend.rs`
- 15: `pub mod Frontend {`
- 39: `pub struct Frontend {`
- 45: `impl Frontend{`
- 57: `pub fn new() -> Self{`
- 68: `pub fn Exec(&mut self,clargs: CLI) -> Result<Code,ERROR>{`

### `src/Helper.rs`
- 14: `pub mod collections {`
- 30: `pub fn Counter<T: Hash + Eq + Clone>(vect: &Vec<T>) -> HashMap<T, usize> {`
- 48: `pub fn Set<T: Hash + Eq + Clone>(vect: &Vec<T>) -> HashSet<T> {`
- 57: `pub mod Main{`
- 61: `pub struct CLI{`
- 68: `impl CLI{`
- 69: `pub fn new() -> Self{`
- 78: `pub fn parse_envs(&mut self,args: &str){`
- 93: `pub fn DEBUG_STR(){`
- 101: `pub fn parse_clargs(&mut self) -> CLI_ret<bool>{`
- 154: `pub enum CLI_ERR {`
- 161: `static SUPPORTED_ARGS:&'static [&str;6] = &["<FILES>","-d","-E=(<ENV_VAR_NAME>=<VAL>,...)","-f","-df","-fd"];`
- 163: `pub type CLI_ret<T> = Result<T,CLI_ERR>;`
- 172: `pub mod Checkers {`
- 182: `pub fn is_numeric(c: char) -> bool {`
- 188: `pub mod utilities {`
- 199: `pub fn read_file(x: &str) -> std::io::Result<String> {`

### `src/Lexer_Tok.rs`
- 13: `pub mod Lex_Tok {`
- 27: `pub enum LTOK {`

### `src/main.rs`
- 13: `mod Ast;`
- 14: `mod Errors;`
- 15: `mod Frontend;`
- 16: `mod Helper;`
- 17: `mod Compile;`
- 18: `mod Lexer_Tok;`
- 19: `mod Parser;`
- 20: `mod Semantic_Analysis;`
- 21: `mod Tokeniser;`
- 22: `mod printer;`
- 23: `mod Codegen;`
- 27: `fn main() {`

### `src/Parser.rs`
- 13: `pub mod PARSER {`
- 32: `pub struct Parser {`
- 38: `impl Parser{`
- 54: `pub fn new(v:Vec<LTOK>) -> Self{`
- 72: `pub fn Parse(&mut self) -> Parser_ret<Code> {`
- 97: `pub fn next(&mut self) -> LTOK{`
- 118: `pub fn prev(&mut self) -> LTOK {`
- 140: `pub fn prev_n(&mut self,i: usize) -> LTOK {`
- 160: `pub fn peek(&self) -> &LTOK{`
- 179: `pub fn check(&mut self,e: &LTOK) -> bool{std::mem::discriminant(self.peek()) == std::mem::discriminant(e)}`
- 198: `pub fn match_token(&mut self,token:&[LTOK]) -> bool{`
- 225: `pub fn consume(&mut self,e: &LTOK) -> Parser_ret<LTOK>{`
- 244: `fn eval_declare(&mut self) -> Parser_ret<Declare>{`
- 260: `fn eval_enum(&mut self) -> Parser_ret<Declare> {`
- 280: `fn eval_struct(&mut self) -> Parser_ret<Declare> {`
- 304: `fn eval_fxn(&mut self) -> Parser_ret<Declare>{`
- 328: `fn eval_enum_fields(&mut self) -> Parser_ret<Vec<EnumVars>>{`
- 362: `fn eval_struct_fields(&mut self) -> Parser_ret<Vec<(String,Type)>>{`
- 387: `fn eval_types(&mut self)->Parser_ret<Type>{`
- 407: `fn eval_params(&mut self) -> Parser_ret<Vec<(String,Type,bool)>>{`
- 438: `fn eval_walrus(&mut self,name: String) -> Parser_ret<Statmnt>{`
- 466: `fn eval_let(&mut self) -> Parser_ret<Statmnt> {`
- 508: `fn eval_const(&mut self) -> Parser_ret<Statmnt> {`
- 551: `fn eval_if_else(&mut self) -> Parser_ret<Statmnt>{`
- 593: `fn eval_for(&mut self) -> Parser_ret<Statmnt>{`
- 622: `fn eval_while(&mut self) -> Parser_ret<Statmnt> {`
- 642: `fn eval_loop(&mut self) -> Parser_ret<Statmnt>{`
- 672: `fn eval_return(&mut self) -> Parser_ret<Statmnt> {`
- 690: `fn eval_tuple_types(&mut self) -> Parser_ret<Vec<Type>>{`
- 714: `fn eval_statmnt(&mut self) -> Parser_ret<Statmnt>{`
- 752: `fn eval_block(&mut self) -> Parser_ret<Vec<Statmnt>>{`
- 774: `fn eval_assign(&mut self) -> Parser_ret<Statmnt> {`
- 799: `fn match_assignment(&mut self) -> Option<Option<BIN_OP>>{`
- 857: `fn eval_expr(&mut self) -> Parser_ret<Expr>{`
- 869: `fn eval_logical_or(&mut self) -> Parser_ret<Expr>{`
- 888: `fn eval_logical_and(&mut self) -> Parser_ret<Expr>{`
- 906: `fn eval_bit_or(&mut self) -> Parser_ret<Expr>{`
- 924: `fn eval_bit_caret(&mut self) -> Parser_ret<Expr>{`
- 942: `fn eval_bit_and(&mut self) -> Parser_ret<Expr>{`
- 960: `fn eval_equality(&mut self) -> Parser_ret<Expr>{`
- 979: `fn match_eq_neq(&mut self) -> Option<BIN_OP>{`
- 999: `fn eval_comparator(&mut self) -> Parser_ret<Expr>{`
- 1018: `fn match_comparison(&mut self) -> Option<BIN_OP>{`
- 1036: `fn eval_shift(&mut self) -> Parser_ret<Expr>{`
- 1055: `fn match_shift(&mut self) -> Option<BIN_OP>{`
- 1073: `fn parse_term(&mut self) ->Parser_ret<Expr>{`
- 1092: `fn match_signedness(&mut self) -> Option<BIN_OP>{`
- 1109: `fn parse_factor(&mut self) -> Parser_ret<Expr>{`
- 1129: `fn match_factor_op(&mut self) -> Option<BIN_OP>{`
- 1147: `fn eval_unary(&mut self) -> Parser_ret<Expr>{`
- 1190: `fn eval_fxn_call(&mut self) -> Parser_ret<Expr>{`
- 1242: `fn eval_args(&mut self) -> Parser_ret<Vec<Expr>> {`
- 1264: `fn eval_primary(&mut self) -> Parser_ret<Expr> {`
- 1287: `fn parse_struct_fields(&mut self) -> Parser_ret<Vec<(String,Expr)>> {`

### `src/printer.rs`
- 13: `pub mod printer{`
- 18: `pub trait Components{`
- 19: `fn print(&self);`
- 24: `impl Components for Lexer{`
- 25: `fn print(&self){`
- 114: `impl Components for Parser{`
- 115: `fn print(&self) {`
- 121: `fn print_decl(decl: &Declare, indent: usize) {`
- 183: `fn print_statement(stmt: &Statmnt, indent: usize, is_last: bool) {`
- 307: `fn print_expression(expr: &Expr, indent: usize, extra_prefix: &str) {`

### `src/Semantic_Analysis.rs`
- 19: `pub mod Analyser {`
- 44: `pub struct Semantilizer {`
- 54: `static STDIO_FXNS: LazyLock<HashSet<&str>> = LazyLock::new(|| {`
- 58: `impl Semantilizer {`
- 66: `pub fn new() -> Self {`
- 79: `fn gen_vec() -> Vec<(String,Type,bool)>{`
- 96: `pub fn analyse(&mut self, code: &Code) -> Semantic_Ret<()> {`
- 134: `fn enter_scope(&mut self) {`
- 148: `fn exit_scope(&mut self) {`
- 170: `fn declare_varib(&mut self, name: String, type_: Type, mutable: bool) -> Semantic_Ret<()> {`
- 196: `fn get_varib(&self, name: &str) -> Semantic_Ret<(Type, bool)> {`
- 205: `fn update_varib(&mut self, name: &str) -> Semantic_Ret<()> {`
- 223: `pub fn save_declares(&mut self, decl: &Declare) -> Semantic_Ret<()> {`
- 257: `pub fn root_ident(&self,expr:&Expr) -> Option<String>{`
- 274: `pub fn analyze_decl(&mut self, decl: &Declare) -> Semantic_Ret<()> {`
- 307: `pub fn analyze_stmt(&mut self, stmt: &Statmnt) -> Semantic_Ret<()> {`
- 525: `pub fn eval_type(&self, expr: &Expr) -> Semantic_Ret<Type> {`
- 705: `pub fn is_compatible(&self, t1: &Type, t2: &Type) -> bool {`
- 717: `pub fn check_bin_op_types(`

### `src/Tokeniser.rs`
- 14: `pub mod Tokeniser {`
- 23: `pub static ALLOWED_KEYWORDS: Lazy<HashMap<&'static str, LTOK>> = Lazy::new(|| {`
- 108: `pub struct Lexer {`
- 113: `impl Lexer {`
- 124: `pub fn new(v: String) -> Self {`
- 143: `pub fn print_tok(&self){`
- 161: `pub fn is_lexed(&self) -> bool {`
- 176: `pub fn resolve_ltok(v: &str) -> Option<LTOK> {`
- 253: `pub fn Tokenise(&mut self) -> bool {`

## Complete included file contents

Each file below is included in full as UTF-8 text. SHA-256 refers to the original file before any secret-like values are redacted.

### `Cargo.toml`

- 310 bytes; 13 lines; SHA-256 `490fe1df3c874409af3c85d869a6ed8132d1f711cef2e328502ae605d7bb7078`.

```toml
[package]
name = "Compiler"
version = "0.1.0"
edition = "2024"
license = "GPL-3.0-only"
[dependencies]
once_cell = "1.21.3"
uuid = { version = "1", features = ["v7","v4"] }
cranelift-codegen = "0.125"
cranelift-frontend = "0.125"
cranelift-module = "0.125"
cranelift-native = "0.125"
cranelift-object = "0.125"
```

### `LICENSE`

- 35,149 bytes; 674 lines; SHA-256 `3972dc9744f6499f0f9b2dbf76696f2ae7ad8af9b23dde66d6af86c9dfb36986`.

```text
                    GNU GENERAL PUBLIC LICENSE
                       Version 3, 29 June 2007

 Copyright (C) 2007 Free Software Foundation, Inc. <https://fsf.org/>
 Everyone is permitted to copy and distribute verbatim copies
 of this license document, but changing it is not allowed.

                            Preamble

  The GNU General Public License is a free, copyleft license for
software and other kinds of works.

  The licenses for most software and other practical works are designed
to take away your freedom to share and change the works.  By contrast,
the GNU General Public License is intended to guarantee your freedom to
share and change all versions of a program--to make sure it remains free
software for all its users.  We, the Free Software Foundation, use the
GNU General Public License for most of our software; it applies also to
any other work released this way by its authors.  You can apply it to
your programs, too.

  When we speak of free software, we are referring to freedom, not
price.  Our General Public Licenses are designed to make sure that you
have the freedom to distribute copies of free software (and charge for
them if you wish), that you receive source code or can get it if you
want it, that you can change the software or use pieces of it in new
free programs, and that you know you can do these things.

  To protect your rights, we need to prevent others from denying you
these rights or asking you to surrender the rights.  Therefore, you have
certain responsibilities if you distribute copies of the software, or if
you modify it: responsibilities to respect the freedom of others.

  For example, if you distribute copies of such a program, whether
gratis or for a fee, you must pass on to the recipients the same
freedoms that you received.  You must make sure that they, too, receive
or can get the source code.  And you must show them these terms so they
know their rights.

  Developers that use the GNU GPL protect your rights with two steps:
(1) assert copyright on the software, and (2) offer you this License
giving you legal permission to copy, distribute and/or modify it.

  For the developers' and authors' protection, the GPL clearly explains
that there is no warranty for this free software.  For both users' and
authors' sake, the GPL requires that modified versions be marked as
changed, so that their problems will not be attributed erroneously to
authors of previous versions.

  Some devices are designed to deny users access to install or run
modified versions of the software inside them, although the manufacturer
can do so.  This is fundamentally incompatible with the aim of
protecting users' freedom to change the software.  The systematic
pattern of such abuse occurs in the area of products for individuals to
use, which is precisely where it is most unacceptable.  Therefore, we
have designed this version of the GPL to prohibit the practice for those
products.  If such problems arise substantially in other domains, we
stand ready to extend this provision to those domains in future versions
of the GPL, as needed to protect the freedom of users.

  Finally, every program is threatened constantly by software patents.
States should not allow patents to restrict development and use of
software on general-purpose computers, but in those that do, we wish to
avoid the special danger that patents applied to a free program could
make it effectively proprietary.  To prevent this, the GPL assures that
patents cannot be used to render the program non-free.

  The precise terms and conditions for copying, distribution and
modification follow.

                       TERMS AND CONDITIONS

  0. Definitions.

  "This License" refers to version 3 of the GNU General Public License.

  "Copyright" also means copyright-like laws that apply to other kinds of
works, such as semiconductor masks.

  "The Program" refers to any copyrightable work licensed under this
License.  Each licensee is addressed as "you".  "Licensees" and
"recipients" may be individuals or organizations.

  To "modify" a work means to copy from or adapt all or part of the work
in a fashion requiring copyright permission, other than the making of an
exact copy.  The resulting work is called a "modified version" of the
earlier work or a work "based on" the earlier work.

  A "covered work" means either the unmodified Program or a work based
on the Program.

  To "propagate" a work means to do anything with it that, without
permission, would make you directly or secondarily liable for
infringement under applicable copyright law, except executing it on a
computer or modifying a private copy.  Propagation includes copying,
distribution (with or without modification), making available to the
public, and in some countries other activities as well.

  To "convey" a work means any kind of propagation that enables other
parties to make or receive copies.  Mere interaction with a user through
a computer network, with no transfer of a copy, is not conveying.

  An interactive user interface displays "Appropriate Legal Notices"
to the extent that it includes a convenient and prominently visible
feature that (1) displays an appropriate copyright notice, and (2)
tells the user that there is no warranty for the work (except to the
extent that warranties are provided), that licensees may convey the
work under this License, and how to view a copy of this License.  If
the interface presents a list of user commands or options, such as a
menu, a prominent item in the list meets this criterion.

  1. Source Code.

  The "source code" for a work means the preferred form of the work
for making modifications to it.  "Object code" means any non-source
form of a work.

  A "Standard Interface" means an interface that either is an official
standard defined by a recognized standards body, or, in the case of
interfaces specified for a particular programming language, one that
is widely used among developers working in that language.

  The "System Libraries" of an executable work include anything, other
than the work as a whole, that (a) is included in the normal form of
packaging a Major Component, but which is not part of that Major
Component, and (b) serves only to enable use of the work with that
Major Component, or to implement a Standard Interface for which an
implementation is available to the public in source code form.  A
"Major Component", in this context, means a major essential component
(kernel, window system, and so on) of the specific operating system
(if any) on which the executable work runs, or a compiler used to
produce the work, or an object code interpreter used to run it.

  The "Corresponding Source" for a work in object code form means all
the source code needed to generate, install, and (for an executable
work) run the object code and to modify the work, including scripts to
control those activities.  However, it does not include the work's
System Libraries, or general-purpose tools or generally available free
programs which are used unmodified in performing those activities but
which are not part of the work.  For example, Corresponding Source
includes interface definition files associated with source files for
the work, and the source code for shared libraries and dynamically
linked subprograms that the work is specifically designed to require,
such as by intimate data communication or control flow between those
subprograms and other parts of the work.

  The Corresponding Source need not include anything that users
can regenerate automatically from other parts of the Corresponding
Source.

  The Corresponding Source for a work in source code form is that
same work.

  2. Basic Permissions.

  All rights granted under this License are granted for the term of
copyright on the Program, and are irrevocable provided the stated
conditions are met.  This License explicitly affirms your unlimited
permission to run the unmodified Program.  The output from running a
covered work is covered by this License only if the output, given its
content, constitutes a covered work.  This License acknowledges your
rights of fair use or other equivalent, as provided by copyright law.

  You may make, run and propagate covered works that you do not
convey, without conditions so long as your license otherwise remains
in force.  You may convey covered works to others for the sole purpose
of having them make modifications exclusively for you, or provide you
with facilities for running those works, provided that you comply with
the terms of this License in conveying all material for which you do
not control copyright.  Those thus making or running the covered works
for you must do so exclusively on your behalf, under your direction
and control, on terms that prohibit them from making any copies of
your copyrighted material outside their relationship with you.

  Conveying under any other circumstances is permitted solely under
the conditions stated below.  Sublicensing is not allowed; section 10
makes it unnecessary.

  3. Protecting Users' Legal Rights From Anti-Circumvention Law.

  No covered work shall be deemed part of an effective technological
measure under any applicable law fulfilling obligations under article
11 of the WIPO copyright treaty adopted on 20 December 1996, or
similar laws prohibiting or restricting circumvention of such
measures.

  When you convey a covered work, you waive any legal power to forbid
circumvention of technological measures to the extent such circumvention
is effected by exercising rights under this License with respect to
the covered work, and you disclaim any intention to limit operation or
modification of the work as a means of enforcing, against the work's
users, your or third parties' legal rights to forbid circumvention of
technological measures.

  4. Conveying Verbatim Copies.

  You may convey verbatim copies of the Program's source code as you
receive it, in any medium, provided that you conspicuously and
appropriately publish on each copy an appropriate copyright notice;
keep intact all notices stating that this License and any
non-permissive terms added in accord with section 7 apply to the code;
keep intact all notices of the absence of any warranty; and give all
recipients a copy of this License along with the Program.

  You may charge any price or no price for each copy that you convey,
and you may offer support or warranty protection for a fee.

  5. Conveying Modified Source Versions.

  You may convey a work based on the Program, or the modifications to
produce it from the Program, in the form of source code under the
terms of section 4, provided that you also meet all of these conditions:

    a) The work must carry prominent notices stating that you modified
    it, and giving a relevant date.

    b) The work must carry prominent notices stating that it is
    released under this License and any conditions added under section
    7.  This requirement modifies the requirement in section 4 to
    "keep intact all notices".

    c) You must license the entire work, as a whole, under this
    License to anyone who comes into possession of a copy.  This
    License will therefore apply, along with any applicable section 7
    additional terms, to the whole of the work, and all its parts,
    regardless of how they are packaged.  This License gives no
    permission to license the work in any other way, but it does not
    invalidate such permission if you have separately received it.

    d) If the work has interactive user interfaces, each must display
    Appropriate Legal Notices; however, if the Program has interactive
    interfaces that do not display Appropriate Legal Notices, your
    work need not make them do so.

  A compilation of a covered work with other separate and independent
works, which are not by their nature extensions of the covered work,
and which are not combined with it such as to form a larger program,
in or on a volume of a storage or distribution medium, is called an
"aggregate" if the compilation and its resulting copyright are not
used to limit the access or legal rights of the compilation's users
beyond what the individual works permit.  Inclusion of a covered work
in an aggregate does not cause this License to apply to the other
parts of the aggregate.

  6. Conveying Non-Source Forms.

  You may convey a covered work in object code form under the terms
of sections 4 and 5, provided that you also convey the
machine-readable Corresponding Source under the terms of this License,
in one of these ways:

    a) Convey the object code in, or embodied in, a physical product
    (including a physical distribution medium), accompanied by the
    Corresponding Source fixed on a durable physical medium
    customarily used for software interchange.

    b) Convey the object code in, or embodied in, a physical product
    (including a physical distribution medium), accompanied by a
    written offer, valid for at least three years and valid for as
    long as you offer spare parts or customer support for that product
    model, to give anyone who possesses the object code either (1) a
    copy of the Corresponding Source for all the software in the
    product that is covered by this License, on a durable physical
    medium customarily used for software interchange, for a price no
    more than your reasonable cost of physically performing this
    conveying of source, or (2) access to copy the
    Corresponding Source from a network server at no charge.

    c) Convey individual copies of the object code with a copy of the
    written offer to provide the Corresponding Source.  This
    alternative is allowed only occasionally and noncommercially, and
    only if you received the object code with such an offer, in accord
    with subsection 6b.

    d) Convey the object code by offering access from a designated
    place (gratis or for a charge), and offer equivalent access to the
    Corresponding Source in the same way through the same place at no
    further charge.  You need not require recipients to copy the
    Corresponding Source along with the object code.  If the place to
    copy the object code is a network server, the Corresponding Source
    may be on a different server (operated by you or a third party)
    that supports equivalent copying facilities, provided you maintain
    clear directions next to the object code saying where to find the
    Corresponding Source.  Regardless of what server hosts the
    Corresponding Source, you remain obligated to ensure that it is
    available for as long as needed to satisfy these requirements.

    e) Convey the object code using peer-to-peer transmission, provided
    you inform other peers where the object code and Corresponding
    Source of the work are being offered to the general public at no
    charge under subsection 6d.

  A separable portion of the object code, whose source code is excluded
from the Corresponding Source as a System Library, need not be
included in conveying the object code work.

  A "User Product" is either (1) a "consumer product", which means any
tangible personal property which is normally used for personal, family,
or household purposes, or (2) anything designed or sold for incorporation
into a dwelling.  In determining whether a product is a consumer product,
doubtful cases shall be resolved in favor of coverage.  For a particular
product received by a particular user, "normally used" refers to a
typical or common use of that class of product, regardless of the status
of the particular user or of the way in which the particular user
actually uses, or expects or is expected to use, the product.  A product
is a consumer product regardless of whether the product has substantial
commercial, industrial or non-consumer uses, unless such uses represent
the only significant mode of use of the product.

  "Installation Information" for a User Product means any methods,
procedures, authorization keys, or other information required to install
and execute modified versions of a covered work in that User Product from
a modified version of its Corresponding Source.  The information must
suffice to ensure that the continued functioning of the modified object
code is in no case prevented or interfered with solely because
modification has been made.

  If you convey an object code work under this section in, or with, or
specifically for use in, a User Product, and the conveying occurs as
part of a transaction in which the right of possession and use of the
User Product is transferred to the recipient in perpetuity or for a
fixed term (regardless of how the transaction is characterized), the
Corresponding Source conveyed under this section must be accompanied
by the Installation Information.  But this requirement does not apply
if neither you nor any third party retains the ability to install
modified object code on the User Product (for example, the work has
been installed in ROM).

  The requirement to provide Installation Information does not include a
requirement to continue to provide support service, warranty, or updates
for a work that has been modified or installed by the recipient, or for
the User Product in which it has been modified or installed.  Access to a
network may be denied when the modification itself materially and
adversely affects the operation of the network or violates the rules and
protocols for communication across the network.

  Corresponding Source conveyed, and Installation Information provided,
in accord with this section must be in a format that is publicly
documented (and with an implementation available to the public in
source code form), and must require no special password or key for
unpacking, reading or copying.

  7. Additional Terms.

  "Additional permissions" are terms that supplement the terms of this
License by making exceptions from one or more of its conditions.
Additional permissions that are applicable to the entire Program shall
be treated as though they were included in this License, to the extent
that they are valid under applicable law.  If additional permissions
apply only to part of the Program, that part may be used separately
under those permissions, but the entire Program remains governed by
this License without regard to the additional permissions.

  When you convey a copy of a covered work, you may at your option
remove any additional permissions from that copy, or from any part of
it.  (Additional permissions may be written to require their own
removal in certain cases when you modify the work.)  You may place
additional permissions on material, added by you to a covered work,
for which you have or can give appropriate copyright permission.

  Notwithstanding any other provision of this License, for material you
add to a covered work, you may (if authorized by the copyright holders of
that material) supplement the terms of this License with terms:

    a) Disclaiming warranty or limiting liability differently from the
    terms of sections 15 and 16 of this License; or

    b) Requiring preservation of specified reasonable legal notices or
    author attributions in that material or in the Appropriate Legal
    Notices displayed by works containing it; or

    c) Prohibiting misrepresentation of the origin of that material, or
    requiring that modified versions of such material be marked in
    reasonable ways as different from the original version; or

    d) Limiting the use for publicity purposes of names of licensors or
    authors of the material; or

    e) Declining to grant rights under trademark law for use of some
    trade names, trademarks, or service marks; or

    f) Requiring indemnification of licensors and authors of that
    material by anyone who conveys the material (or modified versions of
    it) with contractual assumptions of liability to the recipient, for
    any liability that these contractual assumptions directly impose on
    those licensors and authors.

  All other non-permissive additional terms are considered "further
restrictions" within the meaning of section 10.  If the Program as you
received it, or any part of it, contains a notice stating that it is
governed by this License along with a term that is a further
restriction, you may remove that term.  If a license document contains
a further restriction but permits relicensing or conveying under this
License, you may add to a covered work material governed by the terms
of that license document, provided that the further restriction does
not survive such relicensing or conveying.

  If you add terms to a covered work in accord with this section, you
must place, in the relevant source files, a statement of the
additional terms that apply to those files, or a notice indicating
where to find the applicable terms.

  Additional terms, permissive or non-permissive, may be stated in the
form of a separately written license, or stated as exceptions;
the above requirements apply either way.

  8. Termination.

  You may not propagate or modify a covered work except as expressly
provided under this License.  Any attempt otherwise to propagate or
modify it is void, and will automatically terminate your rights under
this License (including any patent licenses granted under the third
paragraph of section 11).

  However, if you cease all violation of this License, then your
license from a particular copyright holder is reinstated (a)
provisionally, unless and until the copyright holder explicitly and
finally terminates your license, and (b) permanently, if the copyright
holder fails to notify you of the violation by some reasonable means
prior to 60 days after the cessation.

  Moreover, your license from a particular copyright holder is
reinstated permanently if the copyright holder notifies you of the
violation by some reasonable means, this is the first time you have
received notice of violation of this License (for any work) from that
copyright holder, and you cure the violation prior to 30 days after
your receipt of the notice.

  Termination of your rights under this section does not terminate the
licenses of parties who have received copies or rights from you under
this License.  If your rights have been terminated and not permanently
reinstated, you do not qualify to receive new licenses for the same
material under section 10.

  9. Acceptance Not Required for Having Copies.

  You are not required to accept this License in order to receive or
run a copy of the Program.  Ancillary propagation of a covered work
occurring solely as a consequence of using peer-to-peer transmission
to receive a copy likewise does not require acceptance.  However,
nothing other than this License grants you permission to propagate or
modify any covered work.  These actions infringe copyright if you do
not accept this License.  Therefore, by modifying or propagating a
covered work, you indicate your acceptance of this License to do so.

  10. Automatic Licensing of Downstream Recipients.

  Each time you convey a covered work, the recipient automatically
receives a license from the original licensors, to run, modify and
propagate that work, subject to this License.  You are not responsible
for enforcing compliance by third parties with this License.

  An "entity transaction" is a transaction transferring control of an
organization, or substantially all assets of one, or subdividing an
organization, or merging organizations.  If propagation of a covered
work results from an entity transaction, each party to that
transaction who receives a copy of the work also receives whatever
licenses to the work the party's predecessor in interest had or could
give under the previous paragraph, plus a right to possession of the
Corresponding Source of the work from the predecessor in interest, if
the predecessor has it or can get it with reasonable efforts.

  You may not impose any further restrictions on the exercise of the
rights granted or affirmed under this License.  For example, you may
not impose a license fee, royalty, or other charge for exercise of
rights granted under this License, and you may not initiate litigation
(including a cross-claim or counterclaim in a lawsuit) alleging that
any patent claim is infringed by making, using, selling, offering for
sale, or importing the Program or any portion of it.

  11. Patents.

  A "contributor" is a copyright holder who authorizes use under this
License of the Program or a work on which the Program is based.  The
work thus licensed is called the contributor's "contributor version".

  A contributor's "essential patent claims" are all patent claims
owned or controlled by the contributor, whether already acquired or
hereafter acquired, that would be infringed by some manner, permitted
by this License, of making, using, or selling its contributor version,
but do not include claims that would be infringed only as a
consequence of further modification of the contributor version.  For
purposes of this definition, "control" includes the right to grant
patent sublicenses in a manner consistent with the requirements of
this License.

  Each contributor grants you a non-exclusive, worldwide, royalty-free
patent license under the contributor's essential patent claims, to
make, use, sell, offer for sale, import and otherwise run, modify and
propagate the contents of its contributor version.

  In the following three paragraphs, a "patent license" is any express
agreement or commitment, however denominated, not to enforce a patent
(such as an express permission to practice a patent or covenant not to
sue for patent infringement).  To "grant" such a patent license to a
party means to make such an agreement or commitment not to enforce a
patent against the party.

  If you convey a covered work, knowingly relying on a patent license,
and the Corresponding Source of the work is not available for anyone
to copy, free of charge and under the terms of this License, through a
publicly available network server or other readily accessible means,
then you must either (1) cause the Corresponding Source to be so
available, or (2) arrange to deprive yourself of the benefit of the
patent license for this particular work, or (3) arrange, in a manner
consistent with the requirements of this License, to extend the patent
license to downstream recipients.  "Knowingly relying" means you have
actual knowledge that, but for the patent license, your conveying the
covered work in a country, or your recipient's use of the covered work
in a country, would infringe one or more identifiable patents in that
country that you have reason to believe are valid.

  If, pursuant to or in connection with a single transaction or
arrangement, you convey, or propagate by procuring conveyance of, a
covered work, and grant a patent license to some of the parties
receiving the covered work authorizing them to use, propagate, modify
or convey a specific copy of the covered work, then the patent license
you grant is automatically extended to all recipients of the covered
work and works based on it.

  A patent license is "discriminatory" if it does not include within
the scope of its coverage, prohibits the exercise of, or is
conditioned on the non-exercise of one or more of the rights that are
specifically granted under this License.  You may not convey a covered
work if you are a party to an arrangement with a third party that is
in the business of distributing software, under which you make payment
to the third party based on the extent of your activity of conveying
the work, and under which the third party grants, to any of the
parties who would receive the covered work from you, a discriminatory
patent license (a) in connection with copies of the covered work
conveyed by you (or copies made from those copies), or (b) primarily
for and in connection with specific products or compilations that
contain the covered work, unless you entered into that arrangement,
or that patent license was granted, prior to 28 March 2007.

  Nothing in this License shall be construed as excluding or limiting
any implied license or other defenses to infringement that may
otherwise be available to you under applicable patent law.

  12. No Surrender of Others' Freedom.

  If conditions are imposed on you (whether by court order, agreement or
otherwise) that contradict the conditions of this License, they do not
excuse you from the conditions of this License.  If you cannot convey a
covered work so as to satisfy simultaneously your obligations under this
License and any other pertinent obligations, then as a consequence you may
not convey it at all.  For example, if you agree to terms that obligate you
to collect a royalty for further conveying from those to whom you convey
the Program, the only way you could satisfy both those terms and this
License would be to refrain entirely from conveying the Program.

  13. Use with the GNU Affero General Public License.

  Notwithstanding any other provision of this License, you have
permission to link or combine any covered work with a work licensed
under version 3 of the GNU Affero General Public License into a single
combined work, and to convey the resulting work.  The terms of this
License will continue to apply to the part which is the covered work,
but the special requirements of the GNU Affero General Public License,
section 13, concerning interaction through a network will apply to the
combination as such.

  14. Revised Versions of this License.

  The Free Software Foundation may publish revised and/or new versions of
the GNU General Public License from time to time.  Such new versions will
be similar in spirit to the present version, but may differ in detail to
address new problems or concerns.

  Each version is given a distinguishing version number.  If the
Program specifies that a certain numbered version of the GNU General
Public License "or any later version" applies to it, you have the
option of following the terms and conditions either of that numbered
version or of any later version published by the Free Software
Foundation.  If the Program does not specify a version number of the
GNU General Public License, you may choose any version ever published
by the Free Software Foundation.

  If the Program specifies that a proxy can decide which future
versions of the GNU General Public License can be used, that proxy's
public statement of acceptance of a version permanently authorizes you
to choose that version for the Program.

  Later license versions may give you additional or different
permissions.  However, no additional obligations are imposed on any
author or copyright holder as a result of your choosing to follow a
later version.

  15. Disclaimer of Warranty.

  THERE IS NO WARRANTY FOR THE PROGRAM, TO THE EXTENT PERMITTED BY
APPLICABLE LAW.  EXCEPT WHEN OTHERWISE STATED IN WRITING THE COPYRIGHT
HOLDERS AND/OR OTHER PARTIES PROVIDE THE PROGRAM "AS IS" WITHOUT WARRANTY
OF ANY KIND, EITHER EXPRESSED OR IMPLIED, INCLUDING, BUT NOT LIMITED TO,
THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR
PURPOSE.  THE ENTIRE RISK AS TO THE QUALITY AND PERFORMANCE OF THE PROGRAM
IS WITH YOU.  SHOULD THE PROGRAM PROVE DEFECTIVE, YOU ASSUME THE COST OF
ALL NECESSARY SERVICING, REPAIR OR CORRECTION.

  16. Limitation of Liability.

  IN NO EVENT UNLESS REQUIRED BY APPLICABLE LAW OR AGREED TO IN WRITING
WILL ANY COPYRIGHT HOLDER, OR ANY OTHER PARTY WHO MODIFIES AND/OR CONVEYS
THE PROGRAM AS PERMITTED ABOVE, BE LIABLE TO YOU FOR DAMAGES, INCLUDING ANY
GENERAL, SPECIAL, INCIDENTAL OR CONSEQUENTIAL DAMAGES ARISING OUT OF THE
USE OR INABILITY TO USE THE PROGRAM (INCLUDING BUT NOT LIMITED TO LOSS OF
DATA OR DATA BEING RENDERED INACCURATE OR LOSSES SUSTAINED BY YOU OR THIRD
PARTIES OR A FAILURE OF THE PROGRAM TO OPERATE WITH ANY OTHER PROGRAMS),
EVEN IF SUCH HOLDER OR OTHER PARTY HAS BEEN ADVISED OF THE POSSIBILITY OF
SUCH DAMAGES.

  17. Interpretation of Sections 15 and 16.

  If the disclaimer of warranty and limitation of liability provided
above cannot be given local legal effect according to their terms,
reviewing courts shall apply local law that most closely approximates
an absolute waiver of all civil liability in connection with the
Program, unless a warranty or assumption of liability accompanies a
copy of the Program in return for a fee.

                     END OF TERMS AND CONDITIONS

            How to Apply These Terms to Your New Programs

  If you develop a new program, and you want it to be of the greatest
possible use to the public, the best way to achieve this is to make it
free software which everyone can redistribute and change under these terms.

  To do so, attach the following notices to the program.  It is safest
to attach them to the start of each source file to most effectively
state the exclusion of warranty; and each file should have at least
the "copyright" line and a pointer to where the full notice is found.

    <one line to give the program's name and a brief idea of what it does.>
    Copyright (C) <year>  <name of author>

    This program is free software: you can redistribute it and/or modify
    it under the terms of the GNU General Public License as published by
    the Free Software Foundation, either version 3 of the License, or
    (at your option) any later version.

    This program is distributed in the hope that it will be useful,
    but WITHOUT ANY WARRANTY; without even the implied warranty of
    MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
    GNU General Public License for more details.

    You should have received a copy of the GNU General Public License
    along with this program.  If not, see <https://www.gnu.org/licenses/>.

Also add information on how to contact you by electronic and paper mail.

  If the program does terminal interaction, make it output a short
notice like this when it starts in an interactive mode:

    <program>  Copyright (C) <year>  <name of author>
    This program comes with ABSOLUTELY NO WARRANTY; for details type `show w'.
    This is free software, and you are welcome to redistribute it
    under certain conditions; type `show c' for details.

The hypothetical commands `show w' and `show c' should show the appropriate
parts of the General Public License.  Of course, your program's commands
might be different; for a GUI interface, you would use an "about box".

  You should also get your employer (if you work as a programmer) or school,
if any, to sign a "copyright disclaimer" for the program, if necessary.
For more information on this, and how to apply and follow the GNU GPL, see
<https://www.gnu.org/licenses/>.

  The GNU General Public License does not permit incorporating your program
into proprietary programs.  If your program is a subroutine library, you
may consider it more useful to permit linking proprietary applications with
the library.  If this is what you want to do, use the GNU Lesser General
Public License instead of this License.  But first, please read
<https://www.gnu.org/licenses/why-not-lgpl.html>.
```

### `README.md`

- 10,347 bytes; 439 lines; SHA-256 `1a1873e5a3c206aa284bd939866d2face815400e3e3d17bc8f7d7dd076ffd23c`.

````md
# Ihit Compiler

A modern compiler for the `.ihit` programming language with a custom intermediate representation (IR), optimization passes, and x86-64 code generation.

## Overview

This compiler implements a complete compilation pipeline from source code to machine code:

1. **Lexical Analysis** - Tokenizes the source code
2. **Parsing** - Builds an Abstract Syntax Tree (AST)
3. **Semantic Analysis** - Type checking and semantic validation
4. **IR Generation** - Converts AST to custom Intermediate Representation
5. **Optimization** - Applies various optimization passes based on flags
6. **Code Generation** - Emits x86-64 assembly
7. **Assembly & Linking** - Creates executable binaries

## Why Custom IR?

The compiler uses a custom IR implementation instead of LLVM/Inkwell for several reasons:

- **Version Independence**: No dependency on specific LLVM versions
- **Learning & Control**: Full understanding and control over the IR design
- **Simplicity**: Tailored to the specific needs of the .ihit language
- **Educational Value**: Demonstrates compiler design principles

## Features

- **Custom IR Design**: SSA-like intermediate representation with basic blocks
- **Optimization Passes**: Constant folding, dead code elimination, constant propagation, instruction combining, loop simplification
- **x86-64 Code Generation**: Direct assembly output for Linux x86-64
- **Optimization Levels**: 4 levels (0-3) with increasing optimization
- **Debug Mode**: Token stream, AST, and IR inspection
- **Pretty Printing**: Formatted output for debugging

## Installation

### Prerequisites

- Rust 1.70 or later
- GNU assembler (as)
- GNU linker (ld)

### Build

```bash
cargo build --release
```

## Usage

### Basic Compilation

```bash
./target/release/compiler <file.ihit>
```

### With Optimization

```bash
./target/release/compiler -O2 <file.ihit>
```

### Debug Mode

```bash
./target/release/compiler -d <file.ihit>
```

### Pretty Debug Mode

```bash
./target/release/compiler -df <file.ihit>
```

### Command Line Options

- `-d`: Enable debug mode (shows tokens, AST, IR)
- `-f`: Enable pretty printing (requires debug mode)
- `-df` or `-fd`: Enable both debug and pretty mode
- `-O[0/1/2/3]`: Set optimization level (higher = more optimized)
- `-E=(ENV_VAR=VAL,...)`: Set environment variables
- `<FILES>`: Input files (.ihit or .rs extension)

### Optimization Levels

- **O0**: No optimizations (default)
- **O1**: Basic optimizations (constant folding, dead code elimination)
- **O2**: Default optimizations (adds constant propagation, instruction combining)
- **O3**: Aggressive optimizations (adds loop simplification, memory-to-register promotion)

## Language Syntax

### Variables

```ihit
let x = 42;
let mut y = 10;
let z: int = 100;
```

### Functions

```ihit
fn add(a: int, b: int) -> int {
    return a + b;
}

fn main() {
    let result = add(5, 3);
}
```

### Control Flow

```ihit
if (x > 0) {
    print("positive");
} else {
    print("non-positive");
}

while (x > 0) {
    x = x - 1;
}

for i in 0..10 {
    print(i);
}

loop {
    break;
}
```

### Operators

- Arithmetic: `+`, `-`, `*`, `/`, `%`, `^` (pow)
- Comparison: `==`, `!=`, `<`, `>`, `<=`, `>=`
- Logical: `&&`, `||`, `!`
- Bitwise: `&`, `|`, `~`, `<<`, `>>`

## API Documentation

### Main Compiler API

#### `Compiler`

The main compiler structure that orchestrates the compilation pipeline.

```rust
use crate::Compile::compiler::Compiler;

let mut compiler = Compiler::new();
compiler.Run()?;
```

#### Methods

- `new()` - Creates a new compiler instance
- `Run(&mut self) -> CompilerReturn<bool>` - Executes the compilation pipeline

### Custom IR API

#### `Module`

Represents a compilation unit containing functions and global data.

```rust
use crate::CustomIR::ir::Module;

let mut module = Module::new("my_module".to_string());
module.add_function(function);
```

#### Methods

- `new(name: String) -> Self` - Creates a new module
- `add_function(&mut self, func: Function)` - Adds a function to the module
- `get_function(&self, name: &str) -> Option<&Function>` - Retrieves a function
- `declare_external_function(&mut self, name: String, return_type: IrType, params: Vec<IrType>)` - Declares an external function

#### `Function`

Represents a function with basic blocks.

```rust
use crate::CustomIR::ir::{Function, IrType};

let mut func = Function::new("main".to_string(), IrType::Void);
func.add_param("x".to_string(), IrType::I64);
```

#### Methods

- `new(name: String, return_type: IrType) -> Self` - Creates a new function
- `add_param(&mut self, name: String, ty: IrType)` - Adds a parameter
- `get_block(&mut self, name: &str) -> &mut BasicBlock` - Gets or creates a basic block
- `add_block(&mut self, name: String)` - Adds a new basic block

#### `BasicBlock`

A sequence of instructions with single entry/exit.

```rust
use crate::CustomIR::ir::{BasicBlock, Instruction};

let mut block = BasicBlock::new("entry".to_string());
block.add_instruction(Instruction::Const { ... });
```

#### Methods

- `new(name: String) -> Self` - Creates a new basic block
- `add_instruction(&mut self, instr: Instruction)` - Adds an instruction
- `is_terminated(&self) -> bool` - Checks if block ends with terminator

#### `Instruction`

IR instruction types.

Variants:
- `Alloca { dest, ty }` - Stack allocation
- `Store { src, dest }` - Store to memory
- `Load { dest, src, ty }` - Load from memory
- `Binary { dest, op, left, right, ty }` - Binary operation
- `Unary { dest, op, operand, ty }` - Unary operation
- `Const { dest, value }` - Constant value
- `Call { dest, func, args }` - Function call
- `Return { value }` - Return from function
- `BranchCond { cond, true_block, false_block }` - Conditional branch
- `Branch { block }` - Unconditional branch
- `Phi { dest, incoming, ty }` - Phi node (SSA)
- `Cast { dest, src, from, to }` - Type cast
- `GetElementPtr { dest, base, index }` - Pointer arithmetic
- `Cmp { dest, op, left, right }` - Comparison

### IR Generator API

#### `IRGenerator`

Converts AST to custom IR.

```rust
use crate::IRGen::irgen::IRGenerator;

let mut ir_gen = IRGenerator::new("input.ihit");
ir_gen.set_optimization_level(2);
ir_gen.generate(&ast)?;
```

#### Methods

- `new(fname: &str) -> Self` - Creates a new IR generator
- `set_optimization_level(&mut self, level: usize)` - Sets optimization level (0-3)
- `generate(&mut self, code: &Code) -> CodegenReturn<()>` - Generates IR from AST
- `print_ir(&self)` - Prints IR to stdout
- `get_ir_string(&self) -> String` - Returns IR as string
- `get_module(&self) -> &Module` - Gets the IR module
- `get_module_mut(&mut self) -> &mut Module` - Gets mutable IR module

### Optimizer API

#### `Optimizer`

Applies optimization passes to IR.

```rust
use crate::Optimizer::optimizer::Optimizer;

let optimizer = Optimizer::new(2);
optimizer.optimize(&mut module);
```

#### Methods

- `new(level: usize) -> Self` - Creates optimizer with given level
- `optimize(&self, module: &mut Module)` - Runs optimization passes

#### Optimization Passes

- **Constant Folding**: Evaluates constant expressions at compile time
- **Dead Code Elimination**: Removes unused instructions
- **Constant Propagation**: Replaces variables with constant values
- **Instruction Combining**: Combines instruction sequences
- **Loop Simplification**: Simplifies loop structures
- **Memory to Register Promotion**: Promotes stack variables to registers

### Code Generator API

#### `CodeGenerator`

Converts custom IR to x86-64 assembly.

```rust
use crate::Codegen::codegen::CodeGenerator;

let mut codegen = CodeGenerator::new(module, 2);
let assembly = codegen.generate()?;
codegen.write_to_file("output.s")?;
```

#### Methods

- `new(module: Module, optimization_level: usize) -> Self` - Creates code generator
- `generate(&mut self) -> CodegenReturn<String>` - Generates assembly code
- `write_to_file(&self, filename: &str) -> CodegenReturn<()>` - Writes assembly to file

## Examples

### Example 1: Simple Arithmetic

```ihit
fn main() {
    let a = 10;
    let b = 20;
    let c = a + b;
    let d = a * b;
}
```

Compile:
```bash
./target/release/compiler example1.ihit -O2
```

### Example 2: Function with Parameters

```ihit
fn factorial(n: int) -> int {
    if (n <= 1) {
        return 1;
    } else {
        return n * factorial(n - 1);
    }
}

fn main() {
    let result = factorial(5);
}
```

### Example 3: Loops

```ihit
fn main() {
    let sum = 0;
    for i in 1..10 {
        sum = sum + i;
    }
}
```

### Example 4: String Handling

```ihit
fn main() {
    let message = "Hello, World!";
}
```

## Architecture

### Compilation Pipeline

```
Source Code (.ihit)
    ↓
Lexer (Tokeniser)
    ↓
Parser (AST)
    ↓
Semantic Analyzer
    ↓
IR Generator (CustomIR)
    ↓
Optimizer (Optimizer)
    ↓
Code Generator (x86-64)
    ↓
Assembler (as)
    ↓
Linker (ld)
    ↓
Executable
```

### Module Structure

- `src/Ast.rs` - Abstract Syntax Tree definitions
- `src/Lexer_Tok.rs` - Token definitions
- `src/Tokeniser.rs` - Lexical analyzer
- `src/Parser.rs` - Parser
- `src/Semantic_Analysis.rs` - Semantic analyzer
- `src/CustomIR.rs` - Custom IR representation
- `src/IRGen.rs` - IR generator
- `src/Optimizer.rs` - Optimization passes
- `src/Codegen.rs` - Code generator
- `src/Compile.rs` - Main compiler API
- `src/Frontend.rs` - Frontend orchestration
- `src/Helper.rs` - Helper utilities
- `src/Errors.rs` - Error types
- `src/main.rs` - Entry point

## Error Handling

The compiler uses comprehensive error types:

- `ParserError` - Syntax errors during parsing
- `Semantic_err` - Type checking and semantic errors
- `CodegenError` - IR generation and code generation errors
- `CompilerError` - High-level compiler errors

## Contributing

Contributions are welcome! Please ensure:

- Code follows Rust style guidelines
- All tests pass
- New features include documentation
- Changes don't break existing functionality

## License

GPL-3.0-only - See LICENSE file for details

## Author

Ihit Acharya - Copyright (C) 2025

## Future Work

- [ ] Add support for structs and enums in IR
- [ ] Implement more optimization passes
- [ ] Add register allocation
- [ ] Support for more architectures (ARM, etc.)
- [ ] Standard library
- [ ] Better error messages
- [ ] Incremental compilation
- [ ] LTO (Link Time Optimization)
````

### `src/Ast.rs`

- 6,341 bytes; 297 lines; SHA-256 `0c0cf4b3dc2488e5579ce06da2c6518043489c9681ab24fc34d6ed1ce08dcd52`.

````rust
// SPDX-License-Identifier: GPL-3.0-only
//
// Copyright (C) 2025 Ihit Acharya
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, version 3.
//   Ast.rs    //
// Contains the enums,structs used by the Parser to build the AST


#![allow(non_camel_case_types,non_snake_case,non_upper_case_globals,dead_code)]
pub mod AST {
    use std::{cell::{RefCell}, rc::Rc};
    pub type link<T> = Rc<RefCell<T>>;

/// Enum to hold Data with types
/// 
/// # Traits
/// - Derived<br/>
///     - Clone
///     - PartialEq
///     - Debug
/// # Example
/// ```
/// Val::Int(123);
/// Val::String("Hello");
/// ```
    #[derive(Clone,PartialEq,Debug)]
    pub enum Val{
        Int(i64),
        Float(f64),
        String(String),
        Bool(bool),
        Null
    }


/// Enum to hold Data Types
/// 
/// # Traits
/// - Derived<br/>
///     - Clone
///     - PartialEq
///     - Debug
/// # Example
/// ```
/// Type::INT
/// Type::NULL
/// ```

    #[derive(Clone,PartialEq,Debug)]
    pub enum Type{
        INT,
        FLOAT,
        STRING,
        BOOL,
        NULL,
        CUSTOM(String),
    } 

/// Enum to hold Binary Operators
/// 
/// # Traits
/// - Derived<br/>
///     - Clone
///     - PartialEq
///     - Debug
/// # Example
/// ```
/// BIN_OP::Add
/// BIN_OP::Div
/// ```   
    #[derive(Clone,PartialEq,Debug)]
    pub enum BIN_OP{
        Add,Sub,Mul,Div,Mod,Eq,Lt_eq,Gt_eq,Lt,Gt,N_eq,Amp,Pipe,Xor,Lshift,Rshift,And,Or,Pow
    }

/// Enum to hold Unary Operators
/// 
/// # Traits
/// - Derived<br/>
///     - Clone
///     - PartialEq
///     - Debug
/// # Example
/// ```
/// UN_OP::Tilda
/// UN_OP::Bang
/// ``` 
    #[derive(Clone,PartialEq,Debug)]
    pub enum UN_OP{
        Tilda,Bang,Neg,
    }

/// Enum to hold evaluatable expressions used by Parser
/// 
/// # Traits
/// - Derived<br/>
///     - Clone
///     - PartialEq
///     - Debug
/// # Example
/// ```
/// Expr::Binary_op{
///     op: BIN_OP,
///     left: Box::new(Expr),
///     right: Box::new(Expr),
/// }
/// Expr::Fxn_call{
///     name: String,
///     args: Vec::new(Expr),
/// }
/// ``` 
    #[derive(Clone,Debug,PartialEq)]
    pub enum Expr{
        Int(i64),
        Float(f64),
        String(String),
        Bool(bool),
        Null,
        Ident(String),

        Binary_op {
            op: BIN_OP, // Represents the Node for an operator
            left: Box<Expr>,  // Unary ops such as shorthands can be represented by considering the left pointer as the variable on which the unary op being done
            right: Box<Expr>
        },

        Unary_op{
            op:UN_OP,
            operand: Box<Expr>,
        },

        Fxn_call{
            name: String,
            args: Vec<Expr>,
        },
        Struct_enum_init {
        name: String,
        fields: Vec<(String,Expr)>,
        },

        Field_access {
            obj : Box<Expr>,
            field: String,
        },
        Postincr(String), // x++
        Postdecr(String), // x--
        Preincr(String),  // ++x
        Predecr(String),  // --x
    }
    /// Enum special type field -to be used in enum decl
    /// 
    /// # Traits
    /// - Derived<br/>
    ///     - Clone
    ///     - PartialEq
    ///     - Debug
    /// # Example
    /// ```
    /// Single(String),             // res::error;
    /// Tuple(String,Vec<Type>),    // Res::ok(i32,f64);
    /// ``` 
    /// 

    #[derive(Debug,Clone,PartialEq)]
    pub enum EnumVars{
        Single(String),                     // res::error;
        Tuple(String,Vec<Type>),            // Res::ok(i32,f64);
        Struct(String,Vec<(String,Type)>),  // Res::Ok { val : i32 };

    }


    #[derive(Debug,Clone)] 
    pub enum ControlFlow{
        Continue,
        Break,
        Return
    }



/// Enum to hold declarations expressions used by Parser
/// 
/// # Traits
/// - Derived<br/>
///     - Clone
///     - PartialEq
///     - Debug
/// # Example
/// ```
/// Declare::Function { 
///        name : String,
///        rtype: Option<Type>,
///        args : Vec::new((String,Type)),
///        body : Vec::new(Statmnt),
/// }
///
/// ```    
    #[derive(Clone,PartialEq,Debug)]
    pub enum Declare{
        Function { 
            name : String,
            rtype: Option<Type>,
            args : Vec<(String,Type,bool)>,
            body : Vec<Statmnt>,
        },
        Struct {
            name:String,
            fields: Vec<(String,Type)>,
        },
        Enum {
            name: String,
            variations: Vec<EnumVars>
        }
    }

/// Enum to hold statements used by Parser
/// 
/// # Traits
/// - Derived<br/>
///     - Clone
///     - PartialEq
///     - Debug
/// # Example
/// ```
/// Statmnt::Let {
///     name       : String, 
///     mutable    : bool,
///     type_annot : Option<Type>,
///     value      : Expr,
/// }
/// 
/// Statmnt::While {
///     cond: Expr,
///     body: Vec::new(Statmnt),
/// }
///
/// ```    
    #[derive(Clone,PartialEq,Debug)]
    pub enum Statmnt {
        Let {
            name: String, // Deals with let,mut and const
            mutable: bool,
            type_annot: Option<Type>,
            value: Expr,
        },
        If {
            cond: Expr,
            then_branch: Vec<Statmnt>, // Deals with if and else
            else_branch: Option<Vec<Statmnt>>,
        },
        Assignment{
            target : Expr,            // Deals with assignment/reassignment
            op : Option<BIN_OP>,
            val: Expr,
        },
        While {
            cond: Expr,         // While loop
            body: Vec<Statmnt>,
        },
        For{
            var_name: String,   // For loop SYNTAX : Rust
            lb: Expr,
            rb: Expr,
            body:Vec<Statmnt>,
        },
        Loop{
            body:Vec<Statmnt>,  // Generic Infinite Non conditional Rust Loop
        },
        Expr(Expr),
        Break,
        Continue,
        Return(Option<Expr>),
        Block(Vec<Statmnt>),

    }

/// Struct to hold the AST
/// 
/// # Traits
/// - Derived<br/>
///     - Debug
/// # Example
/// ```
/// Code{
///     Program : Vec::new(Declare),
/// }
/// ```    
    #[derive(Debug,Clone,PartialEq)]
    pub struct Code{
        pub Program: Vec<Declare>,
    }

}
````

### `src/Codegen.rs`

- 0 bytes; 0 lines; SHA-256 `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.

```rust

```

### `src/Compile.rs`

- 2,136 bytes; 77 lines; SHA-256 `608f45539ac3be6ff77d9f2eebdb1ee474577057e9f1c86cf0f83bb2bc979220`.

````rust
// SPDX-License-Identifier: GPL-3.0-only
//
// Copyright (C) 2025 Ihit Acharya
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, version 3.

//   Compiler.rs   //
// Contains the main Compiler API

pub mod compiler{
use crate::{Frontend::Frontend::Frontend, Helper::Main::CLI};
use crate::Errors::Err::{CompilerError, CompilerReturn, ERROR};
    /// Compiler structure[MAIN API]
    /// 
    /// # Traits
    /// - Derived<br/>
    ///     - Debug
    ///     - Clone
    /// # Example
    /// ```
    /// Compiler{
    ///     frontend: Frontend,
    /// }
    /// ```    
    #[derive(Debug,Clone)]
    pub struct Compiler{
        fname: Option<String>,
        rules_engine: CLI,
        frontend:Frontend,
    }


    impl Compiler{
        /// Create and Initialise a new Compiler struct
        /// 
        /// # Arguments
        /// file_path : &str  -> Path to the file being compiled
        /// 
        /// # Example
        /// ```
        /// Compiler::new("myfile.c");
        /// ```    
        

        pub fn new() -> Self{
            Self{fname:None,rules_engine:CLI::new(),frontend:Frontend::new()}
        }

        pub fn Compile(&mut self) -> CompilerReturn<bool>{
            self.rules_engine.parse_clargs().map_err(|x| {CompilerError::RULES_ERROR(format!("{x:?}"))})?;
            let k = self.frontend.Exec(self.rules_engine.clone()).map_err(|z|{
                match z{
                    ERROR::Semerr(x) => {CompilerError::FRONTEND_ERROR(format!("{x:?}"))},
                    ERROR::Parseerr(x) => {CompilerError::FRONTEND_ERROR(format!("{x:?}"))},
                    ERROR::Irgenerr(x) => {CompilerError::FRONTEND_ERROR(format!("{x:?}"))},
                    _ => panic!("Not possible")
                }
            })?;

            Ok(true)
        }

        pub fn Link(&mut self) -> CompilerReturn<bool>{
       
            Ok(true)
        }

        pub fn Run(&mut self) -> CompilerReturn<bool>{
       
            Ok(true)
        }         

    }

}
````

### `src/Errors.rs`

- 4,238 bytes; 167 lines; SHA-256 `0bb107745a712ce0a1b40c3723bb2de35b20322f8fda75cbe23f1a4cd7cd3d3a`.

````rust
// SPDX-License-Identifier: GPL-3.0-only
//
// Copyright (C) 2025 Ihit Acharya
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, version 3.

//   Errors.rs   //
// Contains the error structures for the compiler

#![allow(non_camel_case_types,non_snake_case,non_upper_case_globals,dead_code)]
pub mod Err{
    use crate::Ast::AST::{ControlFlow, Type};
    /// Type defination of the Parser Return Type
    /// This is will be the majority return type used in the parser
    /// 
    /// # Example
    /// ```
    /// fn test() -> Parser_Ret<()> 
    /// ```
    ///     
    pub type Parser_ret<T> = Result<T,ParserError>;

    /// Type defination of the Sematic Analyser Return Type
    /// 
    /// # Example
    /// ```
    /// fn test() -> Semantic_Ret<()> 
    /// ```
    ///     
    pub type Semantic_Ret<T> = Result<T,Semantic_err>;

    /// Type defination of the Codegen Return Type
    /// 
    /// # Example
    /// ```
    /// fn test() -> CodegenReturn<()> 
    /// ```
    ///     
    pub type IRGenReturn<T> = Result<T,IRGenError>;

    /// Enum that stores the IRGen Errors Possible
    /// 
    /// # Traits
    /// - Derived<br/>
    ///     - Debug
    ///     - Clone
    /// # Example
    /// ```
    /// IRGenError::UndefinedVariable("Undefined varib".to_string());
    /// IRGenError::DivideByZero;
    /// ```
    ///    
    #[derive(Debug,Clone)] 
    pub enum IRGenError{
        UndefinedVariable(String),
        RedefinedVariable(String),
        ImmutableVariable(String),
        TypeError(String),
        DivideByZero,
        InvalidAssignment,
        NoFieldOnType(String, String),
        ControlFault(ControlFlow), 
        FunctionNotFound(String),
        IncompatibleTypes(String,String),
        Custom(String),
    }

    
    /// Enum that stores the Semantic Errors Possible
    /// 
    /// # Traits
    /// - Derived<br/>
    ///     - Debug
    ///     - Clone
    /// # Example
    /// ```
    /// Semantic_err::UndefinedVariable("Undefined varib".to_string());
    /// Semantic_err::Break_Continue_location;
    /// ```
    ///    
    #[derive(Debug,Clone)] 
    pub enum Semantic_err{
        UndefinedVariable(String),
        RedefinedVariable(String),
        TypeMismatch{expected: Type,got: Type},
        Break_Continue_location,
        UndefinedFunction(String),
        RedefinedFunction(String),
        Immutable_Variable(String),
        Argument_err{expected:String,got:String},
        Reassignment(String),
        Custom(String),
    }

    /// Enum that stores the IR Gen Errors Possible
    /// 
    /// # Traits
    /// - Derived<br/>
    ///     - Debug
    ///     - Clone
    /// # Example
    /// ```
    /// ```
    ///    

    #[derive(Debug,Clone)] 
    pub enum CompilerError{
        RULES_ERROR(String),
        FRONTEND_ERROR(String),
        IRGEN_ERROR(String),
    }

    pub type CompilerReturn<T> = Result<T,CompilerError>;


    /// Enum that stores the Parser Errors Possible
    /// 
    /// # Traits
    /// - Derived<br/>
    ///     - Debug
    ///     - Clone
    /// # Example
    /// ```
    /// ParserError::UnexpectedToken("expected".to_string(),"got".to_string());
    /// ParserError::Invalid_Code;
    /// ```
    ///    
    #[derive(Debug,Clone)]
        pub enum ParserError{
            UnexpectedToken{expected:String,got:String},
            Invalid_Code,
            Custom(String),
        }
    
    #[derive(Debug,Clone)]
    pub enum ERROR{
        Semerr(Semantic_err),
        Parseerr(ParserError),
        Irgenerr(IRGenError),
        Complilerr(CompilerError),
    }

    impl ParserError{

    /// Function to show formatted Parser Errir 
    ///  
    /// # Example
    /// ```
    /// parser_err.show();
    /// ```
    ///        
        fn show(&mut self) {
            println!("{:?}",match self {
                ParserError::UnexpectedToken{expected,got} => format!("Expected: {} but Got: {}",expected,got),
                ParserError::Custom(x) => x.to_owned(),
                ParserError::Invalid_Code => "Invalid syntax".to_string(),
            });
        }


    }



}
````

### `src/Frontend.rs`

- 3,034 bytes; 102 lines; SHA-256 `9b265e9b5ab4cf0a0716161b9d8fea8a454744be1e8add6499879d83d896ee39`.

````rust
// SPDX-License-Identifier: GPL-3.0-only
//
// Copyright (C) 2025 Ihit Acharya
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, version 3.

//   Frontend.rs   //
// Contains the Frontend Sub-API for Compiler


#![allow(non_camel_case_types,non_snake_case,non_upper_case_globals,dead_code,unused_imports)]

pub mod Frontend {
    use crate::Ast::AST::Code;
    use crate::Helper::Main::CLI;
    use crate::Parser::PARSER::{Parser};
    use crate::Semantic_Analysis::Analyser::Semantilizer;
    use crate::Tokeniser::Tokeniser::Lexer;
    use crate::Errors::Err::*;
    use crate::printer::printer::Components;

    /// Frontend struct
    /// 
    /// # Traits
    /// - Derived<br/>
    ///     - Debug
    ///     - Clone
    /// # Example
    /// ```
    /// Frontend{
    /// lexer:  Lexer::new("Path.rs"),
    /// parser: None
    /// }
    /// ```
    ///    
    #[derive(Debug,Clone)]
    pub struct Frontend {
        pub lexer: Option<Lexer>,
        pub parser: Option<Parser>,
        pub semantic_analyser: Semantilizer,
    }

    impl Frontend{

        /// Frontend constructor function
        ///
        /// # Arguments
        /// v : String -> Path to file.rs
        /// 
        /// # Example
        /// ```
        /// Frontend::new("hello.rs");
        /// ```
        ///    
        pub fn new() -> Self{
            Self{lexer:None,parser:None,semantic_analyser:Semantilizer::new()}
        }

        /// Frontend executor function
        /// 
        /// # Example
        /// ```
        /// frontend.exec();
        /// ```
        ///    
        pub fn Exec(&mut self,clargs: CLI) -> Result<Code,ERROR>{
            if let Some(mut lexer) = self.lexer.clone(){
                if !lexer.Tokenise(){
                panic!("FATAL INTERNAL ERROR IN COMPILER");
                }
            println!("\nLexer Sucess!!");
            if clargs.debug{
                println!("\nTOKENSTREAM: {{");
                if clargs.pretty {lexer.print();} else {lexer.print_tok();}
                println!("}}");
            }                
            self.parser = Some(Parser::new(lexer.Lexer_Output.clone()));
            let ast = self.parser.as_mut().unwrap().Parse().map_err(|e| {println!("Parser Error: {e:?}");ERROR::Parseerr(e)})?;
            println!("{}Parser Sucess!!",if clargs.debug {"\n"} else {""});
            if clargs.debug{
                if let Some(x) = self.parser.clone(){
                    println!("\nAST: ");
                    if clargs.pretty {x.print();} else {println!("{:?}\n",ast);}
                }
            }
            self.semantic_analyser.analyse(&ast).map_err(|e| {println!("Semantic Error: {e:?}");ERROR::Semerr(e)})?;
            println!("{}Semantalizer Sucess!!",if clargs.debug {"\n"} else {""});
            Ok(ast)
            }else{
                panic!("No file provided");
            } 


        }


    }


}
````

### `src/Helper.rs`

- 5,508 bytes; 202 lines; SHA-256 `eac5f1cd91f975b66ebe4314e0b265d512220d4321dc66bef090d7921be045e9`.

````rust
// SPDX-License-Identifier: GPL-3.0-only
//
// Copyright (C) 2025 Ihit Acharya
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, version 3.

//   Helper.rs   //
// Provides some required basic helper functions.

#![allow(non_camel_case_types,non_snake_case,non_upper_case_globals,dead_code)]

pub mod collections {
    use std::{
        collections::{HashMap, HashSet},
        hash::Hash,
    };
    
    ///  Created a Counter from a Vector
    ///  # Arguments
    /// - vect : &Vec<T> -> A refernce to a vector of any type </br>
    /// # Returns
    /// - HashMap -> The counter map
    /// # Example 
    /// ```
    /// Counter(&[1,2,34,2,4,8]);
    /// ```

    pub fn Counter<T: Hash + Eq + Clone>(vect: &Vec<T>) -> HashMap<T, usize> {
        let mut ret: HashMap<T, usize> = HashMap::new();
        for i in vect {
            *ret.entry(i.clone()).or_insert(0) += 1;
        }
        ret
    }
    ///  # **Deprecated**
    ///  Created a Set from a Vector
    ///  # Arguments
    /// - vect : &Vec<T> -> A refernce to a vector of any type </br>
    /// # Returns
    /// - HashMap -> The counter map
    /// # Example 
    /// ```
    /// Counter(&[1,2,34,2,4,8]);
    /// ```
    #[deprecated(note="Use HashSet::from()")]
    pub fn Set<T: Hash + Eq + Clone>(vect: &Vec<T>) -> HashSet<T> {
        let mut ret: HashSet<T> = HashSet::new();
        for i in vect {
            ret.insert(i.clone());
        }
        ret
    }
}

pub mod Main{
use std::env;

#[derive(Debug,Clone)]
pub struct CLI{
    pub files: Vec<String>,
    pub debug: bool,
    pub env_var: Vec<(String,String)>,
    pub pretty: bool
}

impl CLI{
    pub fn new() -> Self{
        Self{
            files: Vec::new(),
            debug: false,
            env_var: Vec::new(),
            pretty: false,
        }       
    }

    pub fn parse_envs(&mut self,args: &str){
    let mut args = args.to_string();
        if !args.ends_with(")") {
            return;
        }else{
        args.pop();
        }
        //   a=b,c=d ,d=k , ...
        let args =String::from_utf8( args.bytes().filter(|c| *c != b' ' || *c != b'\n' ).collect()).unwrap();
        args.split(",").for_each(|x| {
           let x = x.split("=").collect::<Vec<&str>>(); 
           self.env_var.push((x[0].to_string(),x[1].to_string()));
        });
    }
    
    pub fn DEBUG_STR(){
        println!("./Interpretor [-d|-E|-f] <FILES> ...\n
   -d: To enable the Debug mode
   -f: To enable pretty Debug mode[Debug mode has to be enabled to work]
   -E=(ENV_VAR=VAL,...): A tuple of comma seperated env vars
   <FILES>: A file taken as argument with extentions .rs and .ihit");
    }

    pub fn parse_clargs(&mut self) -> CLI_ret<bool>{
    let arguments: Vec<String> = env::args().collect();
    if arguments.len() < 2  {
        Self::DEBUG_STR();    
    }
    let l = arguments.len();
    for i in 1..l {
        if arguments[i].starts_with("-E=("){
           self.parse_envs(&arguments[i][4..]); 
        }
        else{
        match &arguments[i][..]{
            "-d" => {
                self.debug = true;
            },
            "-f" => {
                self.pretty = true;
            },
            "-df" | "-fd" => {
                self.pretty = true;
                self.debug = true;
            }
            t => {
            if !t.ends_with(".rs") && !t.ends_with(".ihit"){
                let x:Vec<&str> = t.split("/").collect();
                if x.last().iter().any(|c| {**c == "."}){
                    if let Some(y) = x.last(){
                        Self::DEBUG_STR();    
                        return Err(CLI_ERR::UnsupportedFileformat(y.to_string()));
                    } else{
                    Self::DEBUG_STR();    
                    return Err(CLI_ERR::UnsupportedFileformat(x.last().unwrap().to_string().split_off(x.last().unwrap().to_string().rfind(".").unwrap())))
                    }
                }
                else{
                    Self::DEBUG_STR();    
                    return Err(CLI_ERR::Unsupported(t.to_string()));
                }
            }else{
                self.files.push(t.to_string());
            }

            }
        }
    }
    }


    Ok(true)
    }
}

#[derive(Debug,Clone)]
pub enum CLI_ERR {
    UnknownParam(String),
    UnsupportedFileformat(String),
    Unsupported(String),
    Custom(String),
}

static SUPPORTED_ARGS:&'static [&str;6] = &["<FILES>","-d","-E=(<ENV_VAR_NAME>=<VAL>,...)","-f","-df","-fd"];

pub type CLI_ret<T> = Result<T,CLI_ERR>;






}

pub mod Checkers {
    ///  Checks if a char is numeric 
    ///  # Arguments
    /// - c : char -> the char to be checked
    /// # Returns
    /// - bool -> True/False result of whether it is char or not
    /// # Example 
    /// ```
    /// is_numeric('a');
    /// ```
    pub fn is_numeric(c: char) -> bool {
        let c = c as u8;
        c >= 48 && c <= 57
    }
}

pub mod utilities {
    use std::fs;
    ///  Reads a file and returns an Result<String>
    ///  # Arguments
    /// - x: &str -> A refernce to a string of filename
    /// # Returns
    /// - Result<String> -> A result with string containing file contents on success
    /// # Example 
    /// ```
    /// let file_content: String = read_file("hello.txt")?;
    /// ```
    pub fn read_file(x: &str) -> std::io::Result<String> {
        fs::read_to_string(x)
    }
}
````

### `src/Lexer_Tok.rs`

- 4,254 bytes; 107 lines; SHA-256 `a78ad7f282d4431d1c4e0970a1eaa6d63e3b15407f67167a52c86006ed8ec64b`.

````rust
// SPDX-License-Identifier: GPL-3.0-only
//
// Copyright (C) 2025 Ihit Acharya
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, version 3.

//   Lexer_Tok.rs   // 
// Contains the enum used by Lexer/Tokeniser for the Tokens.

#![allow(non_camel_case_types,non_snake_case,non_upper_case_globals,dead_code)]
pub mod Lex_Tok {
        /// Enum definition of LTOK used by both Lexer and Parser
        ///
        /// # Derived
        /// - Debug </br> 
        /// - Clone </br> 
        /// - PartialEq </br> 
        /// 
        /// # Example
        /// ```
        /// LTOK::LET;
        /// LTOK::IDENT("my_variable");
        /// ```    
    #[derive(Debug, Clone, PartialEq)]
    pub enum LTOK {
        LET,            // -> let (Varib Declaring)
        MUT,            // -> mut (mutability declaring)
        MUT_ref,        // -> &mut (mutability reference)
        CONST,          // -> const (For constants)
        IF,             // -> (If conditional for Statement && Expr)
        ELSE,           // -> (Else conditional for Statement && Expr)
        WHILE,          // -> (Conditional Loop over Iterable)
        LOOP,           // -> (Unconditional Infinite Loop over Iterable)
        FOR,            // ->  (Iterative Loop over Iterable)
        IN,             // -> Used in for loop syntax
        RANGE,          // -> Used for 0..n sytntax Ident ,range, ident for easy parsing
        FN,             // -> (Function Declaration Keyword supporting both C and Rust based loops)
        BREAK,          // -> Standard break 
        CONTINUE,       // -> Standard continue
        RETURN,         // -> Standard return 
        IDENT(String),  // -> Identifier
        STRING(String), // -> Can be any string
        INT(i64),       // -> To identify whole numbers
        FLOAT(f64),     // -> To identify floats(Done so that the enum can have trait Hash and Eq to be used by the parser in precedmap)
        BOOL(bool),     // -> To identify booleans
        PLUS,           // -> (+)
        MINUS,          // -> (-)
        DIV,            // -> (/)
        MODULO,         // -> (%)
        STAR,           // -> (*)
        POW,            // -> (**)
        ASSGN,          // -> (=)
        EQ,             // -> (==)
        LT_EQ,          // -> (<=)
        GT_EQ,          // -> (>=)
        N_EQ,           // -> (!=)
        LT,             // -> (<)
        GT,             // -> (>)
        S_PLUS,         // -> (+=)
        S_MINUS,        // -> (+=)
        S_MULT,         // -> (+=)
        S_DIV,          // -> (+=)
        S_MOD,          // -> (+=)
        S_AMP,          // -> (+=)
        S_PIPE,         // -> (+=)
        S_CARET,        // -> (+=)
        S_LSHIFT,       // -> (<<=)
        S_RSHIFT,       // -> (>>=)
        INCR,           // -> (++)   /*  NOTE: 
        DECR,           // -> (--)      Both of the operators simply evaluate to postfix */
        RSHIFT,         // -> (>>)
        LSHIFT,         // -> (<<)
        AMP,            // -> (&)
        CARET,          // -> (^)
        PIPE,           // -> (|)
        TILDA,          // -> (~)
        ANDAND,         // -> (&&)
        OROR,           // -> (||)
        BANG,           // -> (!)
        LBRACE,         // -> {
        RBRACE,         // -> }
        LBRACK,         // -> [
        RBRACK,         // -> ]
        LPAREN,         // -> (
        RPAREN,         // -> )
        SEMICOLON,      // -> (;)
        DOT,            // -> (.)
        COLON,          // -> (:)
        WALRUS,          // -> (:=)
        COMMA,          // -> (,)
        NULL,           // -> (None/Null)   
        TRUE,           // -> Boolean True
        FALSE,          // -> Boolean False
        EOF,            // -> ('')        
        QUOTE,          // -> (')
        DQUOTE,         // -> (")
        ARROW,          // -> (->)
        INT_TYPE,       // -> i64_type
        FLOAT_TYPE,     // -> f64_type
        STRING_TYPE,    // -> string_type
        BOOL_TYPE,      // -> Boolean type
        STRUCT,         // -> Structure 
        ENUM,           // -> enumerations
    }
}
````

### `src/main.rs`

- 713 bytes; 34 lines; SHA-256 `73f021482cf3bbd82b2560ceb36507a65e59c09c66edb6769b88dc77c284dc39`.

```rust
// SPDX-License-Identifier: GPL-3.0-only
//
// Copyright (C) 2025 Ihit Acharya
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, version 3.

//   main.rs   //
// The main entry point

#![allow(non_camel_case_types, non_snake_case, non_upper_case_globals)]
mod Ast;
mod Errors;
mod Frontend;
mod Helper;
mod Compile;
mod Lexer_Tok;
mod Parser;
mod Semantic_Analysis;
mod Tokeniser;
mod printer;
mod Codegen;

use crate::{Compile::compiler::Compiler}; 

fn main() {

    let mut comp = Compiler::new();
    if let Ok(result) = comp.Run(){
        println!("Result={result}");
    }

}
```

### `src/Parser.rs`

- 43,446 bytes; 1,312 lines; SHA-256 `65114466f9143070068ac154196182d27aa6bffc4304a37b225a9ae57efd5589`.

````rust
// SPDX-License-Identifier: GPL-3.0-only
//
// Copyright (C) 2025 Ihit Acharya
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, version 3.

//    Parser.rs    //
// Contains the Parser and it's definition

#![allow(non_camel_case_types,non_snake_case,non_upper_case_globals,dead_code)]
pub mod PARSER {


    use crate::{Ast::AST::{BIN_OP, Code, Declare, EnumVars, Expr, Statmnt, Type, UN_OP}, Lexer_Tok::Lex_Tok::LTOK};
    use crate::Errors::Err::{ParserError,Parser_ret};

    ///  Parser Struct 
    /// 
    /// # Derived
    /// - Debug </br> 
    /// - Clone </br> 
    /// # Example 
    /// ```
    /// Parser{input: Vec<LTOK>,
    /// idx: usize,
    /// ast: Option<Code>
    /// }
    /// ```   
    #[derive(Debug,Clone)]
    pub struct Parser {
        pub input: Vec<LTOK>,
        pub idx:usize,
        pub ast:Option<Code>,
    }

    impl Parser{
        /* ******************************** CONSTRUCTOR ********************************  */

        ///  Parser constructor
        ///
        /// # Arguments
        /// v : Vec<LTOK> ->  A token stream of Lexer tokens
        /// 
        /// # Returns
        /// Parser object
        /// 
        /// # Example 
        /// ```
        /// Parser::new(vec![LTOK::ADD,LTOK::SUB]);
        /// ```   

        pub fn new(v:Vec<LTOK>) -> Self{
            Self{input:v,idx:0,ast:None}
        }
        /* ******************************** CONSTRUCTOR ********************************  */


        /* ******************************** MAIN API ********************************  */

        ///  Main Parser API
        ///
        /// # Returns
        /// Code -> Parser output
        /// 
        /// # Example 
        /// ```
        /// parser.Parse();
        /// ```   
        
        pub fn Parse(&mut self) -> Parser_ret<Code> {         
            let mut ret =  Vec::new();
            while !self.check(&LTOK::EOF){
                ret.push(self.eval_declare()?);
            }
            self.ast = Some(Code{Program:ret.clone()});
            Ok(Code { Program: ret})
        }

        /* ******************************** MAIN ********************************  */


        /* ******************************** HELPER ********************************  */

        ///  Parser Helper function
        /// Returns the next token in the token stream and progresses forward while consuming the next token
        ///
        /// # Returns
        /// LTOK -> Moves forward in token stream and returns the next token   
        /// 
        /// # Example 
        /// ```
        /// parser.next();
        /// ```   
        
        pub fn next(&mut self) -> LTOK{
            if self.input.is_empty() || self.idx == self.input.len() {
                return LTOK::EOF;
            }
            let tok = self.input[self.idx].clone();
            self.idx += 1;
            tok
        }

        ///  Parser Helper function
        /// 
        /// Returns the previous token
        ///
        /// # Returns
        /// LTOK -> Returns the previous token without progressing onwards 
        /// 
        /// # Example 
        /// ```
        /// parser.prev();
        /// ```       

        pub fn prev(&mut self) -> LTOK {
            if self.idx > 0 {
            self.input[self.idx - 1].clone()
            } else{
                LTOK::EOF
            }

        }

        ///  Parser Helper function
        /// 
        /// Returns the ith before token
        ///
        /// # Returns
        /// LTOK -> Returns the prev ith token without progressing onwards 
        /// 
        /// # Example 
        /// ```
        /// parser.prev_n(3);
        /// ```   
        

        pub fn prev_n(&mut self,i: usize) -> LTOK {
             if self.idx - i > 0 {
            self.input[self.idx - i].clone()
            } else{
                LTOK::EOF
            }
        }


        ///  Parser Helper function
        /// Returns the next token in the token stream without progressing forward
        ///
        /// # Returns
        /// LTOK -> Returns the next token without progressing onwards 
        /// 
        /// # Example 
        /// ```
        /// parser.peek();
        /// ```   
        
        pub fn peek(&self) -> &LTOK{
            if self.input.is_empty() || self.idx == self.input.len() {
                return &LTOK::EOF;
            }
            self.input.get(self.idx).unwrap_or(&LTOK::EOF)}

        ///  Parser Helper function
        /// Checks if the provided token matches with the next token int he token stream
        /// 
        /// # Arguments
        /// e : &LTOK -> The refernce to the token whom we have to compare next token in token stream with
        /// 
        /// # Returns
        /// bool ->  The restult of checking next token is similar to the argument token sent to the function
        /// # Example 
        /// ```
        /// parser.check(&LTOK::LSHIFT);
        /// ```   

        pub fn check(&mut self,e: &LTOK) -> bool{std::mem::discriminant(self.peek()) == std::mem::discriminant(e)}

        /// Parser Helper function
        /// Checks if  the next argument in the token stream matches any of the tokens in the provided token set
        ///
        /// # Arguments
        /// token : &[LTOK] -> An array of tokens to check the next elem in token stream with used for checking if a next token belongs in the provided set of tokens
        /// 
        /// # Warning
        ///  Moves to the next token in token stream o mtch with any of the arguments
        /// 
        /// # Returns
        /// bool -> True/False based on the match
        /// 
        /// # Example 
        /// ```
        /// parser.match_token(&[LTOK::ADD,LTOK::SUB,LTOK::MUL,LTOK::DIV]);
        /// ```   

        pub fn match_token(&mut self,token:&[LTOK]) -> bool{
            for i in token{
                if self.check(i){
                    self.next();
                    return true;
                }
            }
            false
        }

        /// Parser Helper function
        /// Consumes the next token if it matches the token provided
        /// 
        /// # Arguments
        /// token : &LTOK -> the token to be matched
        /// 
        /// # Warning
        ///  Moves to the next token in token stream if match argument essentially consuming the prev token in token stream
        /// 
        /// # Returns
        /// Parser_ret<LTOK> -> Returns a Parser result object containing the next token
        /// 
        /// # Example 
        /// ```
        /// let result = parser.consume(&LTOK::AMP)?;
        /// ```   

        pub fn consume(&mut self,e: &LTOK) -> Parser_ret<LTOK>{
            if self.check(e) {
                return Ok(self.next());
            }
            Err(ParserError::UnexpectedToken { expected:format!("{:?}",e.clone()), got:format!("{:?}",self.peek().clone()) })
        }

        /* ******************************** HELPER ********************************  */

        
        /* ******************************** FUNCTIONS ********************************  */

        /// Parser Helper function
        /// Parses any function declarations
        ///  
        /// # Returns
        /// Parser_ret<Declare> -> Returns a Parser result object containing Declaration;
        /// 
     
        fn eval_declare(&mut self) -> Parser_ret<Declare>{
            match self.peek(){
            LTOK::FN => self.eval_fxn(),
            LTOK::STRUCT => self.eval_struct(), 
            LTOK::ENUM => self.eval_enum(), 
            t => {println!("{:?}",t);return Err(ParserError::Custom("Expected Declaration".to_string()));}
            }
        }         

        /// Parser Helper function
        /// Evaluates an enum definition and returns the declaration
        ///  
        /// # Returns
        /// Parser_ret<Declare> -> Returns a Parser result object containing Declaration enum
        /// 

        fn eval_enum(&mut self) -> Parser_ret<Declare> {
            self.consume(&LTOK::ENUM)?;
            let name = match self.next() {
            LTOK::IDENT(n) => n,
            tok => {return Err(ParserError::UnexpectedToken{expected:"Enum name".to_string(),got:format!("{:?}",tok)});},
            };
            
            self.consume(&LTOK::LBRACE)?;
            let fields = self.eval_enum_fields()?;
            self.consume(&LTOK::RBRACE)?;
            Ok(Declare::Enum { name, variations: fields })
        }

        /// Parser Helper function
        /// Evaluates a struct definition and retunrs the declaration
        ///  
        /// # Returns
        /// Parser_ret<Declare> -> Returns a Parser result object containing Declaration struct
        /// 

        fn eval_struct(&mut self) -> Parser_ret<Declare> {
            self.consume(&LTOK::STRUCT)?;
            let name = match self.next() {
            LTOK::IDENT(n) => n,
            tok => {return Err(ParserError::UnexpectedToken{expected:"Struct name".to_string(),got:format!("{:?}",tok)});},
            };
            
            self.consume(&LTOK::LBRACE)?;
            let fields = self.eval_struct_fields()?;
            self.consume(&LTOK::RBRACE)?;
            if let LTOK::SEMICOLON = self.peek(){
                self.consume(&LTOK::SEMICOLON)?;
            }
            Ok(Declare::Struct { name, fields })

        }

        /// Parser Helper function
        /// Evaluates a function definition and returns the declaration
        ///  
        /// # Returns
        /// Parser_ret<Declare> -> Returns a Parser result object containing Declaration function
        /// 

        fn eval_fxn(&mut self) -> Parser_ret<Declare>{
        self.consume(&LTOK::FN)?;

        let name = match self.next(){
            LTOK::IDENT(x) => x,
            tok => {return Err(ParserError::UnexpectedToken{expected:"Function name".to_string(),got:format!("{:?}",tok)});}};

        self.consume(&LTOK::LPAREN)?;
        let param = self.eval_params()?;
        self.consume(&LTOK::RPAREN)?;

        let rtype = if self.match_token(&[LTOK::ARROW]) {
                Some(self.eval_types()?)
            }
            else{
                None
            };

        self.consume(&LTOK::LBRACE)?;
        let body = self.eval_block()?;
        self.consume(&LTOK::RBRACE)?;
        return Ok(Declare::Function { name:name, rtype: rtype, args: param, body: body });
        }

        fn eval_enum_fields(&mut self) -> Parser_ret<Vec<EnumVars>>{
            let mut ret = Vec::new();
            while !self.check(&LTOK::RBRACE) {
            let name = match self.next(){
            LTOK::IDENT(x) => x,
            tok => {return Err(ParserError::UnexpectedToken{expected:"Field name".to_string(),got:format!("{:?}",tok)});},
            };
            let variant = if self.match_token(&[LTOK::LPAREN]){
                let types = self.eval_tuple_types()?;
                self.consume(&LTOK::RPAREN)?;
                EnumVars::Tuple(name, types)
            } else if self.match_token(&[LTOK::LBRACE]){
                let fields = self.eval_struct_fields()?;
                self.consume(&LTOK::RBRACE)?;
                EnumVars::Struct(name,fields)
            }else{
                EnumVars::Single(name)
            };
                ret.push(variant);
                if !self.match_token(&[LTOK::COMMA]) {
                    break;
                }
            }

            Ok(ret)
        }

        /// Parser Helper function
        /// Evaluates a enum and struct field declaration
        ///  
        /// # Returns
        /// Parser_ret<Vec<(String,Type)>> -> Returns a Parser result object containing a vector of (name,dtype) tuples
        /// 

        fn eval_struct_fields(&mut self) -> Parser_ret<Vec<(String,Type)>>{
            let mut fields = Vec::new();
            while !self.check(&LTOK::RBRACE) {
            let name = match self.next(){
            LTOK::IDENT(x) => x,
            tok => {return Err(ParserError::UnexpectedToken{expected:"Field name".to_string(),got:format!("{:?}",tok)});},
            };
            self.consume(&LTOK::COLON)?;
            let type_ = self.eval_types()?;
            fields.push((name,type_));              
            if !self.match_token(&[LTOK::COMMA]){
                break;
            }
            }   

            Ok(fields)
        }

        /// Parser Helper function
        /// Evaluates the type of next token
        ///  
        /// # Returns
        /// Parser_ret<> -> Returns a Parser result object containing the type of the next token in token stream
        /// 

        fn eval_types(&mut self)->Parser_ret<Type>{
            match self.next(){
            LTOK::STRING_TYPE => Ok(Type::STRING),
            LTOK::INT_TYPE => Ok(Type::INT),
            LTOK::FLOAT_TYPE => Ok(Type::FLOAT),
            LTOK::BOOL_TYPE => Ok(Type::BOOL),
            LTOK::IDENT(name) => Ok(Type::CUSTOM(name)),
            tok => {return Err(ParserError::UnexpectedToken{expected:"type".to_string(),got:format!("{:?}",tok)});},
            }

        }


        /// Parser Helper function
        /// Evaluates the paramaters and their argument types for a function 
        ///  
        /// # Returns
        /// Parser_ret<Vec<(String,Type)>> -> Returns a Parser result object containing a vector of String,Type tuples to be used in the semantic anlayser to analyse the declaration type
        /// 

        fn eval_params(&mut self) -> Parser_ret<Vec<(String,Type,bool)>>{
        let mut ret:Vec<(String,Type,bool)> = Vec::new();
        if !self.check(&LTOK::RPAREN) {
            loop{
                let mut mutable = false;
                if let LTOK::MUT = self.peek() {
                    mutable = true;
                    self.next();
                }
                if let LTOK::MUT_ref = self.peek() {
                    mutable = true;
                    self.next();
                }
                let name = match self.next() {
                    LTOK::IDENT(x) => x,
                    t => {return Err(ParserError::UnexpectedToken { expected: "Identifier".to_string(), got: format!("{:?}", t) })}
                };
                self.consume(&LTOK::COLON)?;
                let type_varib = self.eval_types()?;
                ret.push((name,type_varib,mutable));
                if !self.match_token(&[LTOK::COMMA]){break;}
            }
        }
        Ok(ret)
        }
        
        /* ******************************** FUNCTIONS ********************************  */


        /* ******************************** LET & CONST ********************************  */

        fn eval_walrus(&mut self,name: String) -> Parser_ret<Statmnt>{
        self.consume(&LTOK::WALRUS)?;
        let val = if let LTOK::IDENT(type_name) = self.peek().clone() {
        let saved_idx = self.idx;
        self.next();
        if self.check(&LTOK::LBRACE) {
            self.next();
            let fields = self.parse_struct_fields()?;
            self.consume(&LTOK::RBRACE)?;
            Expr::Struct_enum_init { name: type_name, fields }
        } else {
            self.idx = saved_idx;
            self.eval_expr()?
        }
        } else {
            self.eval_expr()?
        };
        self.consume(&LTOK::SEMICOLON)?;
        Ok(Statmnt::Let { name, mutable:false, type_annot:None, value: val })
        }

        /// Parser Helper function
        /// Evaluates a let token 
        ///  
        /// # Returns
        /// Parser_ret<Statmnt> ->  Returns a Parser result object that contains the Statmnt::Let on success
        /// 

        fn eval_let(&mut self) -> Parser_ret<Statmnt> {
        self.consume(&LTOK::LET)?;
        let mutable = self.match_token(&[LTOK::MUT]);
        let name: String = match self.next() {
            LTOK::IDENT(x) => x,
            t => return Err(ParserError::UnexpectedToken { expected: "Identifier".to_string(), got:  format!("{:?}",t)})
        };
        let annot = if self.match_token(&[LTOK::COLON]) {
            Some(self.eval_types()?)
        }
        else{
            None
        };

        self.consume(&LTOK::ASSGN)?;
        let val = if let LTOK::IDENT(type_name) = self.peek().clone() {
        let saved_idx = self.idx;
        self.next();
        if self.check(&LTOK::LBRACE) {
            self.next();
            let fields = self.parse_struct_fields()?;
            self.consume(&LTOK::RBRACE)?;
            Expr::Struct_enum_init { name: type_name, fields }
        } else {
            self.idx = saved_idx;
            self.eval_expr()?
        }

    } else {
        self.eval_expr()?
    };
        self.consume(&LTOK::SEMICOLON)?;
        Ok(Statmnt::Let { name, mutable, type_annot:annot, value: val })
    }

        /// Parser Helper function
        /// Evaluates a consr token 
        ///  
        /// # Returns
        /// Parser_ret<Statmnt> ->  Returns a Parser result object that contains the Statmnt::Let with the mutabke flag set to false as default on success
        /// 

        fn eval_const(&mut self) -> Parser_ret<Statmnt> {
            self.consume(&LTOK::CONST)?;
            let name: String = match self.next() {
            LTOK::IDENT(x) => x,
            t => return Err(ParserError::UnexpectedToken { expected: "Identifier".to_string(), got:  format!("{:?}",t)})
            };
            let annot = if self.match_token(&[LTOK::COLON]) {
                Some(self.eval_types()?)
            }
            else{
                None
            };
            self.consume(&LTOK::ASSGN)?;
            let val = if let LTOK::IDENT(type_name) = self.peek().clone() {
            let saved_idx = self.idx;
            self.next();
            if self.check(&LTOK::LBRACE) {
                self.next();
                let fields = self.parse_struct_fields()?;
                self.consume(&LTOK::RBRACE)?;
                Expr::Struct_enum_init { name: type_name, fields }
            } else {
                self.idx = saved_idx;
                self.eval_expr()?
            }
        } else {
            self.eval_expr()?
        };
            self.consume(&LTOK::SEMICOLON)?;
            Ok(Statmnt::Let { name, mutable:false, type_annot:annot, value: val })
        }
   
        /* ******************************** LET & CONST ********************************  */

        /* ******************************** IF-ELSE ********************************  */

        /// Parser Helper function
        /// Evaluates a if-else tree/branch
        ///  
        /// # Returns
        /// Parser_ret<Statmnt> ->  Returns a Parser result object that contains the Statmnt::If on success containing the populated condidtion if blocka nd thde rest of the code as the else block on success
        /// 

        fn eval_if_else(&mut self) -> Parser_ret<Statmnt>{
            self.consume(&LTOK::IF)?;
            let has_paren = self.match_token(&[LTOK::LPAREN]);
            if has_paren{
                self.consume(&LTOK::RPAREN)?;
            }
            let cond = self.eval_expr()?;

            self.consume(&LTOK::LBRACE)?;
            let then_branch = self.eval_block()?;
            self.consume(&LTOK::RBRACE)?;


            let else_branch = if self.match_token(&[LTOK::ELSE]) {
                if self.check(&LTOK::IF){
                    Some(vec![self.eval_if_else()?])
                }else{
                   self.consume(&LTOK::LBRACE)?;
                   let bl = self.eval_block()?;
                   self.consume(&LTOK::RBRACE)?;
                   Some(bl)
                }
                }else{
                    None
                };
                       
            Ok(Statmnt::If { cond , then_branch, else_branch })
        }

        /* ******************************** IF-ELSE ********************************  */



        /* ******************************** FOR-WHILE-LOOP ********************************  */

        /// Parser Helper function
        /// Evaluates the for loop
        ///  
        /// # Returns
        /// Parser_ret<Statmnt> ->  Returns a Parser result object that contains the Statmnt::For on success containing the populated variable, loop body,Upper bound and lower bund for the range on which the variable is supposed ot iterate over on success
        /// 

        fn eval_for(&mut self) -> Parser_ret<Statmnt>{
            self.consume(&LTOK::FOR)?;
            let var_name = match self.next() {
                LTOK::IDENT(x) => x,
                _ => return Err(ParserError::Custom("Provide an identifier to store iterator results".to_string())),
            };
            self.consume(&LTOK::IN)?;
            if let &LTOK::LPAREN = self.peek(){
                self.consume(&LTOK::LPAREN)?;
            }
            let lb = self.eval_expr()?;
            self.consume(&LTOK::RANGE)?;
            let rb = self.eval_expr()?;
            if let &LTOK::RPAREN = self.peek(){
                self.consume(&LTOK::RPAREN)?;
            }
            self.consume(&LTOK::LBRACE)?;
            let body = self.eval_block()?;
            self.consume(&LTOK::RBRACE)?;   
            Ok(Statmnt::For { var_name, lb, rb, body })
        }

        /// Parser Helper function
        /// Evaluates the while loop
        ///  
        /// # Returns
        /// Parser_ret<Statmnt> ->  Returns a Parser result object that contains the Statmnt::While success containing the populated body and condition on success 
        /// 

        fn eval_while(&mut self) -> Parser_ret<Statmnt> {
            self.consume(&LTOK::WHILE)?;
            let has_paren = self.match_token(&[LTOK::LPAREN]);
            let cond = self.eval_expr()?;
            if has_paren {
                self.consume(&LTOK::RPAREN)?;
            }
            self.consume(&LTOK::LBRACE)?;
            let body = self.eval_block()?;
            self.consume(&LTOK::RBRACE)?;
            Ok(Statmnt::While { cond, body })
        }

        /// Parser Helper function
        /// Evaluates loop
        ///  
        /// # Returns
        /// Parser_ret<Statmnt> ->  Returns a Parser result object that contains the Statmnt::Loop success containing the populated body on success 
        /// 

        fn eval_loop(&mut self) -> Parser_ret<Statmnt>{
        self.consume(&LTOK::LOOP)?;
        self.consume(&LTOK::LBRACE)?;
        let body = self.eval_block()?;
        self.consume(&LTOK::RBRACE)?;    
        Ok(Statmnt::Loop { body })
        }

        
        /* ******************************** FOR-WHILE-LOOP ********************************  */



        /* ******************************** HELPER ********************************  */

        /// Parser Helper function
        /// Evaluates the Type token in the token stream
        ///  
        /// # Returns
        /// Parser_ret<Type> -> Returns the parser result which hold the Type for LTOK::XXX_TYPE on success
        /// 

       
        /// Parser Helper function
        /// Evaluates the return token in the token stream
        ///  
        /// # Returns
        /// Parser_ret<Statmnt> -> Returns the parser result hold the Statmnt::return on success
        /// 
    
        fn eval_return(&mut self) -> Parser_ret<Statmnt> {
            self.consume(&LTOK::RETURN)?;
            let val = if self.check(&LTOK::SEMICOLON) {
                None
            }else {
                Some(self.eval_expr()?)
            };
            self.consume(&LTOK::SEMICOLON)?;
            Ok(Statmnt::Return(val))
        }

        /// Parser Helper function
        /// Evaluates the type list
        ///  
        /// # Returns
        /// Parser_ret<Vec<Type>> -> Returns the parser result hold the Vec<Type> list
        /// 
        
        fn eval_tuple_types(&mut self) -> Parser_ret<Vec<Type>>{
            let mut ret = Vec::new();
            while !self.check(&LTOK::RPAREN){
                ret.push(self.eval_types()?);
                if !self.match_token(&[LTOK::COMMA]){
                    break;
                }
            }
            Ok(ret)
        }

        /* ******************************** HELPER ********************************  */


    
    /* ******************************** BLOCKS & STATEMENTS ********************************  */

    /// Parser Helper function
    /// Evaluates any token matching statmnt type  
    ///  
    /// # Returns
    /// Parser_ret<Statmnt> -> Returns the parser result hold the Statmnt::xxx on success
    /// 

    fn eval_statmnt(&mut self) -> Parser_ret<Statmnt>{
        match self.peek() {
            LTOK::LET => {self.eval_let()},
            LTOK::CONST => {self.eval_const()},
            LTOK::IF  => {self.eval_if_else()},
            LTOK::WHILE => {self.eval_while()},
            LTOK::FOR => {self.eval_for()},
            LTOK::LOOP => {self.eval_loop()},
            LTOK::BREAK => {
            self.next();
            self.consume(&LTOK::SEMICOLON)?;
            Ok(Statmnt::Break)
            },
            LTOK::CONTINUE =>{
            self.next();
            self.consume(&LTOK::SEMICOLON)?;
            Ok(Statmnt::Continue)
            },
            LTOK::RETURN => self.eval_return(),
            LTOK::LBRACE => {
                self.next();
                let blk = self.eval_block()?;
                self.consume(&LTOK::RBRACE)?;
                Ok(Statmnt::Block(blk))
            },
            LTOK::IDENT(z) => {if self.peek() == &LTOK::WALRUS{ self.eval_walrus(z.clone()) }else {self.eval_assign()}},
            _ => {self.eval_assign()}

        }  
    }

    /// Parser Helper function
    /// Evaluates a block of code
    ///  
    /// # Returns
    /// Parser_ret<Vec<Statmnt>> -> Returns the parser result hold a vector of sttamnts
    /// 

    fn eval_block(&mut self) -> Parser_ret<Vec<Statmnt>>{
        let mut statmnts:Vec<Statmnt> = Vec::new();
        while !self.check(&LTOK::RBRACE) && !self.check(&LTOK::EOF){
            statmnts.push(self.eval_statmnt()?);
        }
        Ok(statmnts)
    }

    /* ******************************** BLOCKS & STATEMENTS ********************************  */

    /* ******************************** EXPRESSIONS ********************************  */


    /// Parser Helper function
    /// # Priority 0: =, +=, -=, /=, *=, &=, %=, |=, ^=, **
    /// Evaluates assignment/reassignment operations
    /// 
    ///  
    /// # Returns
    /// Parser_ret<Statmnt> -> If no error occurs returns the Statmnt::Expr or Statmnt::Assignment
    ///  

    fn eval_assign(&mut self) -> Parser_ret<Statmnt> {
        let expr = self.eval_expr()?;
        if let Some(op) = self.match_assignment(){
           match &expr {
            Expr::Ident(_) | Expr::Field_access { .. } => {},
            _ => return Err(ParserError::Custom("Can't assign to the assignment target".to_string())),
           } 
           let val = self.eval_expr()?;
           self.consume(&LTOK::SEMICOLON)?;
           return Ok(Statmnt::Assignment { target: expr, op, val })
        }
        self.consume(&LTOK::SEMICOLON)?;
        Ok(Statmnt::Expr(expr))
   }

   /// Parser Helper function
   /// Match function to determine which assignment
   /// 
   /// # Important 
   /// This function is allows for equal precedeance of both operators 
   /// 
   /// # Returns
   /// Option<BIN_OP> -> Returns the Some(assignment/shorthand operator) if match else None
   /// 

   fn match_assignment(&mut self) -> Option<Option<BIN_OP>>{
   match self.peek(){
       LTOK::ASSGN => {
           self.next();
           Some(None)
       },
       LTOK::S_PLUS => {
           self.next();
           Some(Some(BIN_OP::Add))
       },
       LTOK::S_MINUS => {
           self.next();
           Some(Some(BIN_OP::Sub))
       },    
       LTOK::S_MULT => {
           self.next();
           Some(Some(BIN_OP::Mul))
       },    
       LTOK::S_DIV => {
           self.next();
           Some(Some(BIN_OP::Div))
       },
       LTOK::S_MOD => {
           self.next();
           Some(Some(BIN_OP::Mod))
       },
       LTOK::S_AMP => {
           self.next();
           Some(Some(BIN_OP::Amp))
       },    
       LTOK::S_PIPE => {
           self.next();
           Some(Some(BIN_OP::Pipe))
       },    
       LTOK::S_CARET => {
           self.next();
           Some(Some(BIN_OP::Xor))
       },
       LTOK::S_LSHIFT => {
        self.next();
        Some(Some(BIN_OP::Lshift))
       },
       LTOK::S_RSHIFT => {
        self.next();
        Some(Some(BIN_OP::Rshift))
       } 
      _ => None,
   }
   }


   /// Parser Helper function
   /// Used for pratt parsing the expressions
   ///  
   /// # Returns
   /// Parser_ret<Expr> -> If no error occurs returns the enum Expr
   ///  

    fn eval_expr(&mut self) -> Parser_ret<Expr>{
        return self.eval_logical_or();
    }

    /// Parser Helper function
    /// # Priority 1: ||
    /// Evaluates the priority of logical OR
    ///  
    /// # Returns
    /// Parser_ret<Expr> -> If no error occurs returns the enum Expr
    ///  

    fn eval_logical_or(&mut self) -> Parser_ret<Expr>{
        let mut left = self.eval_logical_and()?;

        while self.match_token(&[LTOK::OROR]){
            let right = self.eval_logical_and()?;
            left = Expr::Binary_op{op:BIN_OP::Or, left:Box::new(left), right:Box::new(right) };
        }

        Ok(left)
    }

    /// Parser Helper function
    /// # Priority 2: &&
    /// Evaluates the priority of logical AND
    ///  
    /// # Returns
    /// Parser_ret<Expr> -> If no error occurs returns the enum Expr
    ///  

    fn eval_logical_and(&mut self) -> Parser_ret<Expr>{
        let mut left = self.eval_bit_or()?;

        while self.match_token(&[LTOK::ANDAND]){
            let right = self.eval_bit_or()?;
            left = Expr::Binary_op{op:BIN_OP::And, left:Box::new(left), right:Box::new(right) };
        }
        Ok(left)
    }

    /// Parser Helper function
    /// # Priority 3: |
    /// Evaluates the priority of bitwise OR
    ///  
    /// # Returns
    /// Parser_ret<Expr> -> If no error occurs returns the enum Expr
    ///  

    fn eval_bit_or(&mut self) -> Parser_ret<Expr>{
        let mut left = self.eval_bit_caret()?;

        while self.match_token(&[LTOK::PIPE]){
            let right = self.eval_bit_caret()?;
            left = Expr::Binary_op{op:BIN_OP::Pipe, left:Box::new(left), right:Box::new(right) };
        }
        Ok(left)
    }

    /// Parser Helper function
    /// # Priority 4: ^ 
    /// Evaluates the priority of bitwise XOR
    ///  
    /// # Returns
    /// Parser_ret<Expr> -> If no error occurs returns the enum Expr
    ///  
    
    fn eval_bit_caret(&mut self) -> Parser_ret<Expr>{
        let mut left = self.eval_bit_and()?;

        while self.match_token(&[LTOK::CARET]){
            let right = self.eval_bit_and()?;
            left = Expr::Binary_op{op:BIN_OP::Xor, left:Box::new(left), right:Box::new(right) };
        }
        Ok(left)
    }

    /// Parser Helper function
    /// # Priority 5: & 
    /// Evaluates the priority of bitwise AND
    ///  
    /// # Returns
    /// Parser_ret<Expr> -> If no error occurs returns the enum Expr
    ///  
    
    fn eval_bit_and(&mut self) -> Parser_ret<Expr>{
        let mut left = self.eval_equality()?;

        while self.match_token(&[LTOK::AMP]){
            let right = self.eval_equality()?;
            left = Expr::Binary_op{op:BIN_OP::Amp, left:Box::new(left), right:Box::new(right) };
        }
        Ok(left)
    } 

    /// Parser Helper function
    /// # Priority 6: ==, !==
    /// Evaluates the priority of equality operators
    ///  
    /// # Returns
    /// Parser_ret<Expr> -> If no error occurs returns the enum Expr
    ///  

    fn eval_equality(&mut self) -> Parser_ret<Expr>{
        let mut left = self.eval_comparator()?;
        while let Some(op) = self.match_eq_neq(){
            let right = self.eval_comparator()?;
            left = Expr::Binary_op { op, left: Box::new(left), right:Box::new(right)};
        }
        Ok(left)
    }

    /// Parser Helper function
    /// Match function to determine which operator == or !== 
    /// 
    /// # Important 
    /// This function is allows for equal precedeance of both operators 
    /// 
    /// # Returns
    /// Option<BIN_OP> -> Returns the Some(equality operator) if match else None
    ///  

    fn match_eq_neq(&mut self) -> Option<BIN_OP>{
        match self.peek() {
            LTOK::EQ => {
                self.next();
                return Some(BIN_OP::Eq)},
            LTOK::N_EQ => {
                self.next();
                return Some(BIN_OP::N_eq)},
            _ => {return None},
        }
    }

    /// Parser Helper function
    /// # Priority 7: >, <, >=, <= 
    /// Evaluates the priority of comparison operators
    ///  
    /// # Returns
    /// Parser_ret<Expr> -> If no error occurs returns the enum Expr
    ///  

    fn eval_comparator(&mut self) -> Parser_ret<Expr>{
        let mut left = self.eval_shift()?;
        while let Some(x) =self.match_comparison(){
            let right = self.eval_shift()?;
            left = Expr::Binary_op { op:x, left: Box::new(left), right:Box::new(right)}
        };
        Ok(left)
    }

    /// Parser Helper function
    /// Match function to determine which comparison <=, >=, <, > 
    /// 
    /// # Important 
    /// This function is allows for equal precedeance of both operators 
    /// 
    /// # Returns
    /// Option<BIN_OP> -> Returns the Some(comparison operator) if match else None
    /// 

    fn match_comparison(&mut self) -> Option<BIN_OP>{
        match self.peek() {
            LTOK::LT => {self.next();Some(BIN_OP::Lt)},
            LTOK::LT_EQ => {self.next();Some(BIN_OP::Lt_eq)},
            LTOK::GT => {self.next();Some(BIN_OP::Gt)},
            LTOK::GT_EQ => {self.next();Some(BIN_OP::Gt_eq)},
            _ => None,
        }
    }

    /// Parser Helper function
    /// # Priority 8: <<, >>
    /// Evaluates the priority of shift operators
    ///  
    /// # Returns
    /// Parser_ret<Expr> -> If no error occurs returns the enum Expr
    ///  
    
    fn eval_shift(&mut self) -> Parser_ret<Expr>{
        let mut left = self.parse_term()?;
        while let Some(x) = self.match_shift(){
            let right = self.parse_term()?;
            left = Expr::Binary_op { op: x, left: Box::new(left), right: Box::new(right)};
        }
        Ok(left)
    }

    /// Parser Helper function
    /// Match function to determine which shift << or >>
    /// 
    /// # Important 
    /// This function is allows for equal precedeance of both operators 
    /// 
    /// # Returns
    /// Option<BIN_OP> -> Returns the Some(Shift operator) if match else None
    /// 

    fn match_shift(&mut self) -> Option<BIN_OP>{
        match self.peek(){
            LTOK::LSHIFT => {self.next();Some(BIN_OP::Lshift)},
            LTOK::RSHIFT => {self.next();Some(BIN_OP::Rshift)},
            _ => {None}
        }

    }

    
    /// Parser Helper function
    /// # Priority 9: +, -
    /// Evaluates the priority of signed/addition/subtraction operators
    ///  
    /// # Returns
    /// Parser_ret<Expr> -> If no error occurs returns the enum Expr
    ///   

    fn parse_term(&mut self) ->Parser_ret<Expr>{
        let mut left = self.parse_factor()?;
        while let Some(op) = self.match_signedness(){
            let right = self.parse_factor()?;
            left = Expr::Binary_op { op, left: Box::new(left), right: Box::new(right) };
        }
        Ok(left)
    }

    /// Parser Helper function
    /// Match function to determine which sign + or -
    /// 
    /// # Important 
    /// This function is allows for equal precedeance of both operators 
    /// 
    /// # Returns
    /// Option<BIN_OP> -> Returns the Some(term operator) if match else None
    /// 

    fn match_signedness(&mut self) -> Option<BIN_OP>{
        match self.peek()  {
            LTOK::PLUS => {self.next();Some(BIN_OP::Add)},
            LTOK::MINUS => {self.next();Some(BIN_OP::Sub)},
            _ => None,
        }
    }

    /// Parser Helper function
    /// # Priority 9: *, /, %, **
    ///
    /// Evaluates the priority of factor type operators and incr/decr
    ///  
    /// # Returns
    /// Parser_ret<Expr> -> If no error occurs returns the enum Expr
    ///  

    fn parse_factor(&mut self) -> Parser_ret<Expr>{
        let mut left = self.eval_unary()?;
        while let Some(op) = self.match_factor_op(){
            let right = self.eval_unary()?;
            left = Expr::Binary_op { op, left: Box::new(left), right: Box::new(right)};
        }
        Ok(left)
    }

    /// Parser Helper function
    /// Match function to determine which factor op * or / or % or **
    /// 
    /// 
    /// # Important 
    /// This function is allows for equal precedeance of all operators 
    /// 
    /// # Returns
    /// Option<BIN_OP> -> Returns the Some(factor operator) if match else None
    /// 

    fn match_factor_op(&mut self) -> Option<BIN_OP>{
        match self.peek(){
        LTOK::STAR => {self.next();Some(BIN_OP::Mul)},
        LTOK::DIV => {self.next();Some(BIN_OP::Div)},
        LTOK::MODULO => {self.next();Some(BIN_OP::Mod)},
        LTOK::POW => {self.next();Some(BIN_OP::Pow)},
        _ => None,
        }
    }
    
    /// Parser Helper function
    /// # Priority 10: !, ~, negate, --(pre), ++(pre), function_calls
    /// Evaluates the priority of unary operators
    ///  
    /// # Returns
    /// Parser_ret<Expr> -> If no error occurs returns the enum Expr
    ///      

    fn eval_unary(&mut self) -> Parser_ret<Expr>{
        match self.peek(){
        LTOK::MINUS => {
            self.next();
            let operand = self.eval_unary()?;
            Ok(Expr::Unary_op { op:UN_OP::Neg, operand: Box::new(operand) })
        },
        LTOK::BANG => {
            self.next();
            let operand= self.eval_unary()?;
            Ok(Expr::Unary_op { op:UN_OP::Bang, operand: Box::new(operand) })
        },
        LTOK::TILDA => {
            self.next();
            let operand= self.eval_unary()?;
            Ok(Expr::Unary_op { op:UN_OP::Tilda, operand: Box::new(operand) })
        },
        LTOK::INCR => {
            self.next();
            match self.next(){
                LTOK::IDENT(x) => Ok(Expr::Preincr(x)),
                t => Err(ParserError::UnexpectedToken { expected: "identifier".to_string(), got: format!("{:?}",t)}),
            }
        },
        LTOK::DECR => {
            self.next();
            match self.next(){
                LTOK::IDENT(x) => Ok(Expr::Predecr(x)),
                t => Err(ParserError::UnexpectedToken { expected: "identifier".to_string(), got: format!("{:?}",t)}),
            }
        },
        _ => {self.eval_fxn_call()},
        }    
    }

    /// Parser Helper function
    /// # Priority 10: fxn_calls(), ++(post), --(post)
    /// Evaluates the priority of function calls[NOTE: Same priority as the unary operators]
    ///  
    /// # Returns
    /// Parser_ret<Expr> -> If no error occurs returns the enum Expr
    ///  

    fn eval_fxn_call(&mut self) -> Parser_ret<Expr>{
        let mut expr = self.eval_primary()?;
        loop {
            match self.peek() {
                LTOK::LPAREN => {
                    self.next();
                    let args = self.eval_args()?;
                    self.consume(&LTOK::RPAREN)?;

                    if let Expr::Ident(x) = expr{
                        expr = Expr::Fxn_call { name:x, args:args };
                    }else{
                        return Err(ParserError::Invalid_Code);
                    }
                },
                LTOK::DOT => {
                    self.next();
                    let field = match self.next() {
                        LTOK::IDENT(x) => x,
                        t => return Err(ParserError::UnexpectedToken { expected: "Field name".to_string(), got: format!("{:?}",t)})
                    };
                    expr = Expr::Field_access { obj: Box::new(expr), field };
                },
                LTOK::INCR => {
                    if let Expr::Ident(x) = expr{
                        self.next();
                        expr = Expr::Postincr(x);
                    } else{
                        return Err(ParserError::Custom("Incr only identifiers".to_string()));
                    }
                },
                LTOK::DECR => {
                    if let Expr::Ident(x) = expr{
                        self.next();
                        expr = Expr::Postdecr(x);
                    } else{
                        return Err(ParserError::Custom("Decr only identifiers".to_string()));
                    }
                },
                _ => break,
            }
        }
        Ok(expr)
    }

    /// Parser Helper function
    /// Function to evaluate the params passed to a function call
    ///  
    /// # Returns
    /// Parser_ret<Vec<Expr>> -> If no error occurs returns a vector of expressions symbolising the AST of each of the arghuments provided to the function
    ///  

    fn eval_args(&mut self) -> Parser_ret<Vec<Expr>> {
        let mut ret = Vec::new();
        if !self.check(&LTOK::RPAREN){
            loop{
                ret.push(self.eval_expr()?);
                if !self.match_token(&[LTOK::COMMA]){
                    break;
                }
            }
        }
        Ok(ret)
    }

    /// Parser Helper function
    /// Priority 11: variables, ()
    /// Evaluates the priority of variables and () 
    ///  
    /// # Returns
    /// Parser_ret<Vec<Expr>> -> If no error occurs returns a vector of expressions symbolising the AST of each of the arghuments provided to the function
    ///  


    fn eval_primary(&mut self) -> Parser_ret<Expr> {
    let token = self.next();
        match token {
            LTOK::INT(x) => Ok(Expr::Int(x)),
            LTOK::FLOAT(x) => Ok(Expr::Float(x)),
            LTOK::STRING(x) => Ok(Expr::String(x)),
            LTOK::BOOL(x) => Ok(Expr::Bool(x)),
            LTOK::NULL => Ok(Expr::Null),
            LTOK::TRUE => Ok(Expr::Bool(true)),
            LTOK::FALSE => Ok(Expr::Bool(false)),
            LTOK::IDENT(x) => {
                Ok(Expr::Ident(x))
            },
            LTOK::LPAREN => {
                let expr = self.eval_expr()?;
                self.consume(&LTOK::RPAREN)?;
                Ok(expr)
            }
            t => Err(ParserError::UnexpectedToken{expected: "Expression".to_string(),got:format!("{:?}",t)}),
        }
    }


    fn parse_struct_fields(&mut self) -> Parser_ret<Vec<(String,Expr)>> {
        let mut fields = Vec::new();
        if !self.check(&LTOK::RBRACE) {
            loop {
            let name = match self.next() {
            LTOK::IDENT(n) => n,
            tok => {return Err(ParserError::UnexpectedToken{expected:"Enum name".to_string(),got:format!("{:?}",tok)});},
            };
        self.consume(&LTOK::COLON)?;
        let value = self.eval_expr()?;
        fields.push((name,value));
        if !self.match_token(&[LTOK::COMMA]) {
            break ;
        }
        }
        }
        
        Ok(fields)
    }

   
    /* ******************************** EXPRESSIONS ********************************  */

    }

}
````

### `src/printer.rs`

- 15,151 bytes; 386 lines; SHA-256 `38d44de36890f018c6117db52b0d79d06c2aca5b98e62298ae3c6b0f402eb4d3`.

```rust
// SPDX-License-Identifier: GPL-3.0-only
//
// Copyright (C) 2025 Ihit Acharya
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, version 3.

//    printer.rs    //
// Contains the pretty print functions for the Compiler


pub mod printer{
use crate::{Ast::AST::*,Tokeniser::Tokeniser::Lexer,Lexer_Tok::Lex_Tok::LTOK,Parser::PARSER::Parser};

// Trait with the print abstract method
#[allow(dead_code)]
pub trait Components{
fn print(&self);
}


// Component Trait being satisfied for the Lexer
impl Components for Lexer{
fn print(&self){
for i in &self.Lexer_Output{
print!("{}",match i{
LTOK::LET =>  {"let ".to_string()}  
LTOK::MUT => {"mut ".to_string()}, 
LTOK::CONST => {"const ".to_string()},        
LTOK::IF => {"if ".to_string()},            
LTOK::ELSE => {"else ".to_string()},          
LTOK::WHILE => {"while ".to_string()},         
LTOK::LOOP => {"loop ".to_string()},          
LTOK::FOR => {"for ".to_string()},           
LTOK::FN => {"fn ".to_string()},      
LTOK::IN => {" in ".to_string()},
LTOK::BREAK => {"break".to_string()},         
LTOK::CONTINUE => {"continue".to_string()},      
LTOK::RETURN => {"return ".to_string()},        
LTOK::IDENT(x) => {x.clone()},
LTOK::STRING(x)  => {"\"".to_string() + x + "\""},
LTOK::INT(y) => format!("{:?}",y),
LTOK::FLOAT(z) => format!("{:?}",z),
LTOK::BOOL(k) => format!("{:?}",if *k {"True"} else {"False"}),
LTOK::PLUS => {" + ".to_string()},          
LTOK::MINUS => {" - ".to_string()},         
LTOK::DIV => {" / ".to_string()},           
LTOK::MODULO => {" % ".to_string()},        
LTOK::STAR => {" * ".to_string()},          
LTOK::ASSGN => {" = ".to_string()},         
LTOK::EQ => {" == ".to_string()},            
LTOK::WALRUS => {" := ".to_string()},            
LTOK::LT_EQ => {" <= ".to_string()},         
LTOK::GT_EQ => {" >= ".to_string()},         
LTOK::N_EQ => {" != ".to_string()},          
LTOK::LT => {" < ".to_string()},            
LTOK::GT => {" > ".to_string()},            
LTOK::S_PLUS => {" += ".to_string()},        
LTOK::S_MINUS => {" -= ".to_string()},       
LTOK::S_MULT => {" *= ".to_string()},        
LTOK::S_DIV => {" /= ".to_string()},         
LTOK::S_MOD => {" %= ".to_string()},         
LTOK::S_AMP => {" &= ".to_string()},         
LTOK::S_PIPE => {" |= ".to_string()},        
LTOK::S_CARET => {" ^= ".to_string()},       
LTOK::RSHIFT => {" >>= ".to_string()},        
LTOK::LSHIFT => {" <<= ".to_string()},        
LTOK::AMP => {" & ".to_string()},           
LTOK::CARET => {" ^ ".to_string()},         
LTOK::PIPE => {" | ".to_string()},          
LTOK::TILDA => {"~".to_string()},         
LTOK::ANDAND => {" && ".to_string()},        
LTOK::OROR => {" || ".to_string()},          
LTOK::BANG => {"!".to_string()},          
LTOK::LBRACE => {"{\n".to_string()},        
LTOK::RBRACE => {"}\n".to_string()},        
LTOK::LBRACK => {"[ ".to_string()},        
LTOK::RBRACK => {" ]".to_string()},        
LTOK::LPAREN => {"( ".to_string()},        
LTOK::RPAREN => {" )".to_string()},        
LTOK::SEMICOLON => {";\n".to_string()},     
LTOK::COLON => {": ".to_string()},         
LTOK::COMMA => {", ".to_string()},         
LTOK::NULL => {"None".to_string()},          
LTOK::EOF => {"\n".to_string()},           
LTOK::QUOTE => {"'".to_string()},         
LTOK::DQUOTE => {"\"".to_string()},        
LTOK::ARROW => {" -> ".to_string()},         
LTOK::INT_TYPE => {"int ".to_string()},      
LTOK::FLOAT_TYPE => {"float ".to_string()},    
LTOK::STRING_TYPE => {"string ".to_string()},   
LTOK::BOOL_TYPE => {"bool ".to_string()},   
LTOK::MUT_ref => {"&mut ".to_string()},
LTOK::RANGE => {"..".to_string()},
LTOK::STRUCT=> {"struct ".to_string()},
LTOK::ENUM => {"enum ".to_string()},
LTOK::S_RSHIFT => {" >>= ".to_string()},
LTOK::S_LSHIFT => {" <<= ".to_string()},
LTOK::POW => {" ** ".to_string()},
LTOK::INCR => {" ++ ".to_string()},
LTOK::DECR => {" -- ".to_string()},
LTOK::DOT => {".".to_string()},
LTOK::TRUE => {"True".to_string()},
LTOK::FALSE => {"False".to_string()},
}
);
}
}
}


// Component Trait being satisfied for the Lexer
impl Components for Parser{
fn print(&self) {
if let Some(ast) = &self.ast {
for x in &ast.Program{
print_decl(x,0);
}

fn print_decl(decl: &Declare, indent: usize) {
    let prefix = "│   ".repeat(indent);
    let branch = if indent > 0 { "├── " } else { "" };
    
    match decl {
        Declare::Function { name, rtype, args, body } => {
            println!("{}{} Function: '{}'", prefix, branch, name);
            if !args.is_empty() {
                println!("{}│   ├── Parameters:", prefix);
                for (i, (pname, ptype,mutable)) in args.iter().enumerate() {
                    let last = i == args.len() - 1;
                    let connector = if last { "└──" } else { "├──" };
                    println!("{}│   │   {} {} : {:?} {}", prefix, connector, pname, ptype,if *mutable {"MUTABLE"} else {"IMMUTABLE"});
                }
            } else {
                println!("{}│   ├── Parameters: (none)", prefix);
            }
            
            if let Some(rt) = rtype {
                println!("{}│   ├── Return Type: {:?}", prefix, rt);
            } else {
                println!("{}│   ├── Return Type: void", prefix);
            }

            println!("{}│   └── Body: ({} statements)", prefix, body.len());
            for (i, stmt) in body.iter().enumerate() {
                let last = i == body.len() - 1;
                print_statement(stmt, indent + 2, last);
            }
        },
        Declare::Struct { name, fields } => {
            println!("{}{} Struct: '{}'", prefix, branch, name);
            if !fields.is_empty() {
                println!("{}│   ├── Fields:", prefix);
                for (i, (pname, ptype)) in fields.iter().enumerate() {
                    let last = i == fields.len() - 1;
                    let connector = if last { "└──" } else { "├──" };
                    println!("{}│   │   {} {} : {:?}", prefix, connector, pname, ptype);
                }
            } else {
                println!("{}│   ├── Fields: (none)", prefix);
            }
            
        }, 
        Declare::Enum { name, variations } => {
            println!("{}{} Enum: '{}'", prefix, branch, name);
            if !variations.is_empty() {
                println!("{}│   ├── Parameters:", prefix);
                for (i,v) in variations.iter().enumerate() {
                    let last = i == variations.len() - 1;
                    let connector = if last { "└──" } else { "├──" };
                    println!("{}│   │   {} {:?}", prefix, connector,v);
                }
            } else {
                println!("{}│   ├── Fields: (none)", prefix);
            }
            
        },
        
    }
}

fn print_statement(stmt: &Statmnt, indent: usize, is_last: bool) {
    let prefix = "│   ".repeat(indent);
    let connector = if is_last { "└──" } else { "├──" };
    
    match stmt {
        Statmnt::Let { name, mutable, type_annot, value } => {
            let mut_str = if *mutable { "mut " } else { "" };
            print!("{}{} Let {}'{}'", prefix, connector, mut_str, name);
            
            if let Some(t) = type_annot {
                print!(" : {:?}", t);
            }
            println!(" =");
            
            let expr_prefix = if is_last { "    " } else { "│   " };
            print_expression(value, indent, expr_prefix);
        }
        
        Statmnt::Assignment { target, op, val } => {
            if let Some(shorthand) = op {
                println!("{}{}️  Assignment: '{:?}' {:?}=", prefix, connector, target, shorthand);
            } else {
                println!("{}{}️  Assignment: '{:?}' =", prefix, connector, target);
            }
            
            let expr_prefix = if is_last { "    " } else { "│   " };
            print_expression(val, indent, expr_prefix);
        }
        
        Statmnt::If { cond, then_branch, else_branch } => {
            println!("{}{} If Statement", prefix, connector);
            
            println!("{}{}  ├── Condition:", prefix, if is_last { " " } else { "│" });
            let cond_prefix = if is_last { "    " } else { "│   " };
            print_expression(cond, indent, cond_prefix);
            
            println!("{}{}  ├── Then: ({} statements)", prefix, if is_last { " " } else { "│" }, then_branch.len());
            for (i, s) in then_branch.iter().enumerate() {
                let last = i == then_branch.len() - 1 && else_branch.is_none();
                print_statement(s, indent + 1, last);
            }
            
            if let Some(else_b) = else_branch {
                println!("{}{}   └── Else: ({} statements)", prefix, if is_last { " " } else { "│" }, else_b.len());
                for (i, s) in else_b.iter().enumerate() {
                    let last = i == else_b.len() - 1;
                    print_statement(s, indent + 1, last);
                }
            }
        }
        
        Statmnt::While { cond, body } => {
            println!("{}{} While Loop", prefix, connector);
            println!("{}{}  ├── Condition:", prefix, if is_last { " " } else { "│" });
            
            let cond_prefix = if is_last { "    " } else { "│   " };
            print_expression(cond, indent, cond_prefix);
            
            println!("{}{}  └── Body: ({} statements)", prefix, if is_last { " " } else { "│" }, body.len());
            for (i, s) in body.iter().enumerate() {
                let last = i == body.len() - 1;
                print_statement(s, indent + 1, last);
            }
        }
        
        Statmnt::For { var_name, lb, rb, body } => {
            println!("{}{} For Loop: '{}'", prefix, connector, var_name);
            
            println!("{}{}  ├── From:", prefix, if is_last { " " } else { "│" });
            let from_prefix = if is_last { "    " } else { "│   " };
            print_expression(lb, indent, from_prefix);
            
            println!("{}{}  ├── To:", prefix, if is_last { " " } else { "│" });
            let to_prefix = if is_last { "    " } else { "│   " };
            print_expression(rb, indent, to_prefix);
            
            println!("{}{}  └── Body: ({} statements)", prefix, if is_last { " " } else { "│" }, body.len());
            for (i, s) in body.iter().enumerate() {
                let last = i == body.len() - 1;
                print_statement(s, indent + 1, last);
            }
        }
        
        Statmnt::Loop { body } => {
            println!("{}{}️  Infinite Loop", prefix, connector);
            println!("{}{}  └── Body: ({} statements)", prefix, if is_last { " " } else { "│" }, body.len());
            for (i, s) in body.iter().enumerate() {
                let last = i == body.len() - 1;
                print_statement(s, indent + 1, last);
            }
        }
        
        Statmnt::Break => {
            println!("{}{} Break", prefix, connector);
        }
        
        Statmnt::Continue => {
            println!("{}{}️  Continue", prefix, connector);
        }
        
        Statmnt::Return(val) => {
            println!("{}{}️  Return", prefix, connector);
            if let Some(v) = val {
                let expr_prefix = if is_last { "    " } else { "│   " };
                print_expression(v, indent, expr_prefix);
            }
        }
        
        Statmnt::Expr(e) => {
            println!("{}{} Expression Statement", prefix, connector);
            let expr_prefix = if is_last { "    " } else { "│   " };
            print_expression(e, indent, expr_prefix);
        }
        
        Statmnt::Block(stmts) => {
            println!("{}{} Block: ({} statements)", prefix, connector, stmts.len());
            for (i, s) in stmts.iter().enumerate() {
                let last = i == stmts.len() - 1;
                print_statement(s, indent + 1, last);
            }
        }
    }
}

fn print_expression(expr: &Expr, indent: usize, extra_prefix: &str) {
    let base_prefix = "│   ".repeat(indent);
    let prefix = format!("{}{}", base_prefix, extra_prefix);
    
    match expr {
        Expr::Int(n) => {
            println!("{}└──  Int: {}", prefix, n);
        }
        
        Expr::Float(f) => {
            println!("{}└──  Float: {}", prefix, f);
        }
        
        Expr::String(s) => {
            println!("{}└──  String: \"{}\"", prefix, s);
        }
        Expr::Bool(b) => {
            println!("{}└──  String: \"{}\"",prefix,b);
        }
        
        Expr::Ident(name) => {
            println!("{}└──  Identifier: '{}'", prefix, name);
        }
        
        Expr::Binary_op { op, left, right } => {
            println!("{}└── BinaryOp: {:?}", prefix, op);
            println!("{}    ├── Left:", prefix);
            print_expression(left, indent + 1, "    ");
            println!("{}    └── Right:", prefix);
            print_expression(right, indent + 1, "    ");
        }
        
        Expr::Unary_op { op, operand } => {
            println!("{}└── UnaryOp: {:?}", prefix, op);
            print_expression(operand, indent + 1, "    ");
        },
        Expr::Postdecr(x) => {
            println!("{}└── Postdecr: {:?}", prefix, "--");
            print_expression(&Expr::Postdecr(x.clone()), indent + 1, "    ");
        },
        Expr::Predecr(x) => {
            println!("{}└── Predecr: {:?}", prefix, "--");
            print_expression(&Expr::Predecr(x.clone()), indent + 1, "    ");
        },
        Expr::Postincr(x) => {
            println!("{}└── Postincr: {:?}", prefix, "++");
            print_expression(&Expr::Postincr(x.clone()), indent + 1, "    ");
        },
        Expr::Preincr(x) => {
            println!("{}└── Preincr: {:?}", prefix, "--");
            print_expression(&Expr::Preincr(x.clone()), indent + 1, "    ");
        },
        
        Expr::Fxn_call { name, args } => {
            println!("{}└── FunctionCall: '{}'", prefix, name);
            if args.is_empty() {
                println!("{}    └── Arguments: (none)", prefix);
            } else {
                println!("{}    └── Arguments: ({} args)", prefix, args.len());
                for (i, arg) in args.iter().enumerate() {
                    let last = i == args.len() - 1;
                    let arg_connector = if last { "└──" } else { "├──" };
                    println!("{}        {} Arg #{}:", prefix, arg_connector, i + 1);
                    print_expression(arg, indent + 2, "    ");
                }
            }
        },
        Expr::Null => {
            println!("Null ");
        },
        _ => {}

    }

}
}

}
}
}
```

### `src/Semantic_Analysis.rs`

- 31,940 bytes; 808 lines; SHA-256 `0ebc679707f7b3036e39f5d1f29303ec183293d8b4b307708f2b9db5133bd4e3`.

````rust
// SPDX-License-Identifier: GPL-3.0-only
//
// Copyright (C) 2025 Ihit Acharya
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, version 3.

//    Semantic_Analysis.rs    //
// Contains the code for the Semantic Analyser

#![allow(
    non_camel_case_types,
    non_snake_case,
    non_upper_case_globals,
    unused_imports,
    dead_code
)]
pub mod Analyser {
    use crate::{
        Ast::{self, AST::*},
        Errors::Err::{self, Parser_ret, Semantic_Ret, Semantic_err},
    };
    use std::collections::HashMap;
    use std::collections::HashSet;
    use std::sync::LazyLock;

    /// Semanilizer structure[MAIN API]
    ///
    /// # Traits
    /// - Derived<br/>
    ///     - Debug
    ///     - Clone
    /// # Example
    /// ```
    /// Semantilizer{
    ///     symbol_table: HashMap<String,Type>,
    ///     function_map: HashMap<String,(Vec<Type>,Option<Type>)>,
    ///     in_loop : usize,                                       
    /// }
    /// ```    

    #[derive(Debug, Clone)]
    pub struct Semantilizer {
        variables: HashMap<String, (Type, bool)>, // Variable name -> (type, is_mutable)
        functions: HashMap<String, (Vec<Type>, Option<Type>)>,
        structs: HashMap<String, Vec<(String, Type)>>,
        enums: HashMap<String, Vec<EnumVars>>,
        current_function_return: Option<Type>,
        loop_depth: usize,
        scope_stack: Vec<HashMap<String, (Type, bool)>>,
    }

static STDIO_FXNS: LazyLock<HashSet<&str>> = LazyLock::new(|| {
    HashSet::from(["print","println","log","Print","Log","Println","Scan","Scanf","Scanln","scan","scanf"])
});

    impl Semantilizer {
        /// Semanilizer Constructor
        ///
        /// # Example
        /// ```
        /// Semantilizer::new();
        /// ```    

        pub fn new() -> Self {
            Self {
                variables: HashMap::new(),
                functions: HashMap::new(),
                structs: HashMap::new(),
                enums: HashMap::new(),
                current_function_return: None,
                loop_depth: 0,
                scope_stack: vec![HashMap::new()],
            }
        }


        fn gen_vec() -> Vec<(String,Type,bool)>{
            let mut ret = Vec::new();
            for i in 0..256{
                ret.push((i.to_string(),Type::STRING,false));
            }
            ret
        }

        /// Semanilizer main call
        ///
        /// # Return
        ///  Returns a Semnatic ret with useless return
        /// # Example
        /// ```
        /// semantic_analyse.analyse()?;
        /// ```    

        pub fn analyse(&mut self, code: &Code) -> Semantic_Ret<()> {
            let vec = Self::gen_vec();
            self.save_declares(&Declare::Function { name: "println".to_string(), rtype: None, args: vec.clone(), body: vec![] })?;  
            self.save_declares(&Declare::Function { name: "log".to_string(), rtype: None, args: vec.clone(), body: vec![] })?;  
            self.save_declares(&Declare::Function { name: "Log".to_string(), rtype: None, args: vec.clone(), body: vec![] })?;  
            self.save_declares(&Declare::Function { name: "print".to_string(), rtype: None, args: vec.clone(), body: vec![] })?;  
            self.save_declares(&Declare::Function { name: "Println".to_string(), rtype: None, args: vec.clone(), body: vec![] })?;  
            self.save_declares(&Declare::Function { name: "Print".to_string(), rtype: None, args: vec.clone(), body: vec![] })?;  
            self.save_declares(&Declare::Function { name: "Scan".to_string(), rtype: None, args: vec.clone(), body: vec![] })?;  
            self.save_declares(&Declare::Function { name: "scan".to_string(), rtype: None, args: vec.clone(), body: vec![] })?;  
            self.save_declares(&Declare::Function { name: "Scanln".to_string(), rtype: None, args: vec.clone(), body: vec![] })?;  
            self.save_declares(&Declare::Function { name: "scanf".to_string(), rtype: None, args: vec.clone(), body: vec![] })?;  
            self.save_declares(&Declare::Function { name: "Scanf".to_string(), rtype: None, args: vec.clone(), body: vec![] })?;  
            for decl in &code.Program {
                self.save_declares(decl)?;
            }

            for decl in &code.Program {
                self.analyze_decl(decl)?;
            }

            if !self.functions.contains_key("main") {
                return Err(Semantic_err::UndefinedFunction("main".to_string()));
            }

            Ok(())
        }

        /// Semantilizer helper fxn
        ///
        /// Enters a scope
        ///
        /// # Example
        /// ```
        /// self.enter_scope();
        /// ```
        ///

        fn enter_scope(&mut self) {
            self.scope_stack.push(HashMap::new());
        }

        /// Semantilizer helper fxn
        ///
        /// Exits a scope
        ///
        /// # Example
        /// ```
        /// self.exit_scope();
        /// ```
        ///

        fn exit_scope(&mut self) {
            self.scope_stack.pop();
        }

        /// Semantilizer helper fxn
        ///
        /// Declares a variable in the current scope
        /// # Arguments
        /// - name : String -> Name of the variable being declared
        /// - type_ : Type -> The datatype of the variable we are declaring
        /// - mutable : bool -> Whether the variable is mutable or not  
        ///
        /// # Returns
        /// On success emoty tuple else throws semantic_err
        ///
        ///
        /// # Example
        /// ```
        /// self.declare_varib("a".to_string(),Type::Int,false)?;
        /// ```
        ///

        fn declare_varib(&mut self, name: String, type_: Type, mutable: bool) -> Semantic_Ret<()> {
            let cur_scope = self.scope_stack.last_mut().unwrap();
            if cur_scope.contains_key(&name) {
                return Err(Semantic_err::RedefinedVariable(name));
            }
            cur_scope.insert(name, (type_, mutable));
            Ok(())
        }

        /// Semantilizer helper fxn
        ///
        /// Declares a variable in the current scope
        /// # Arguments
        /// - name : String -> Name of the variable being serached for
        ///
        /// # Returns
        /// On success returns (Type,bool) where they are (type of varib,mutablility) of the
        /// variable onm error thorws semantic_err
        ///
        ///
        /// # Example
        /// ```
        /// self.get_varib("a".to_string())?;
        /// ```
        ///

        fn get_varib(&self, name: &str) -> Semantic_Ret<(Type, bool)> {
            for sc in self.scope_stack.iter().rev() {
                if let Some(var) = sc.get(name) {
                    return Ok(var.clone());
                }
            }
            Err(Semantic_err::UndefinedVariable(name.to_string()))
        }

        fn update_varib(&mut self, name: &str) -> Semantic_Ret<()> {
            let (_, is_mutable) = self.get_varib(name)?;
            if !is_mutable {
                return Err(Semantic_err::Immutable_Variable(name.to_string()));
            }

            Ok(())
        }

        /// Semanilizer function to save any function declarations
        ///
        /// # Return
        ///  Returns a Semnatic ret with useless return
        /// # Example
        /// ```
        /// semantic_analyse.save_declares()?;
        /// ```    

        pub fn save_declares(&mut self, decl: &Declare) -> Semantic_Ret<()> {
            match decl {
                Declare::Function {
                    name, rtype, args, ..
                } => {
                    let param_types: Vec<Type> = args.iter().map(|(_, t,_)| t.clone()).collect();
                    if self.functions.contains_key(name) {
                        return Err(Semantic_err::RedefinedFunction(name.to_string()));
                    }
                    self.functions
                        .insert(name.clone(), (param_types, rtype.clone()));
                }
                Declare::Enum { name, variations } => {
                    if self.enums.contains_key(name) {
                        return Err(Semantic_err::Custom(format!(
                            "Enum {} already defined",
                            name
                        )));
                    }
                    self.enums.insert(name.clone(), variations.clone());
                }
                Declare::Struct { name, fields } => {
                    if self.structs.contains_key(name) {
                        return Err(Semantic_err::Custom(format!(
                            "Struct {} already defined",
                            name
                        )));
                    }
                    self.structs.insert(name.clone(), fields.clone());
                }
            }
            Ok(())
        }

        pub fn root_ident(&self,expr:&Expr) -> Option<String>{
            match expr{
                Expr::Ident(name) => Some(name.to_string()),
                Expr::Field_access { obj, .. } => {self.root_ident(obj)},
                _ => None,       
            }
        }

        /// Semanilizer function to check validity of scope declarations
        ///
        /// # Return
        ///  Returns a Semnatic ret with useless return
        /// # Example
        /// ```
        /// semantic_analyse.analyze_decl()?;
        /// ```    

        pub fn analyze_decl(&mut self, decl: &Declare) -> Semantic_Ret<()> {
            match decl {
                Declare::Function {
                    rtype, args, body, ..
                } => {
                    self.enter_scope();
                    self.current_function_return = rtype.clone();

                    for (p_name, var_type,mutable) in args {
                        self.declare_varib(p_name.clone(), var_type.clone(), *mutable)?;
                    }

                    for stmt in body {
                        self.analyze_stmt(stmt)?;
                    }
                    self.exit_scope();
                    self.current_function_return = None;
                }
                _ => {}
            }

            Ok(())
        }

        /// Semanilizer function to validate proper statments
        ///
        /// # Return
        ///  Returns a Semnatic ret with useless return
        /// # Example
        /// ```
        /// semantic_analyse.analyze_stmt()?;
        /// ```    

        pub fn analyze_stmt(&mut self, stmt: &Statmnt) -> Semantic_Ret<()> {
            match stmt {
                Statmnt::Let {
                    name,
                    mutable,
                    type_annot,
                    value,
                } => {
                    let rhs_type = self.eval_type(value)?;
                    if let Some(t) = type_annot {
                        if !self.is_compatible(t, &rhs_type) {
                        println!("1");
                            return Err(Semantic_err::TypeMismatch {
                                expected: t.clone(),
                                got: rhs_type,
                            });
                        }
                    }
                    let final_type = type_annot.clone().unwrap_or(rhs_type);
                    self.declare_varib(name.clone(), final_type, *mutable)?;
                }
                Statmnt::Assignment { target, op, val } => {
                    let val_type = self.eval_type(val)?;
                    match target {
                        Expr::Ident(x) => {
                            self.update_varib(x)?;
                            let (var_type,_) = self.get_varib(x)?;
                            if let Some(operator) = op{
                                self.check_bin_op_types(operator, &var_type,&val_type)?;
                            } else {
                                if !self.is_compatible(&var_type, &val_type){

                                    println!("2");
                                    return Err(Semantic_err::TypeMismatch { expected: var_type, got:val_type });
                                }
                            }
                        },
                        Expr::Field_access { obj, field } => {
                            let obj_type = self.eval_type(obj)?;
                            let field_type = match &obj_type{
                                Type::CUSTOM(sname) => {
                                    let fields = self.structs.get(sname).ok_or_else(|| Semantic_err::Custom(format!("Obj {:?} has no fields",sname)))?;
                                    fields.iter().find(|(fname,_)| fname == field).map(|(_,t)| t.clone()).ok_or_else(|| Semantic_err::Custom(format!("Obj {:?} has no field named {:?}",sname,field)))?
                                },
                                _ => {return Err(Semantic_err::Custom(format!("Can't assign to field {:?} on obj type {:?}",field,obj_type)));}
                            };

                            let root = self.root_ident(obj);
                            if let Some(name) = root {
                                let (_,is_mut) = self.get_varib(&name)?;
                                if !is_mut {
                                    return Err(Semantic_err::Immutable_Variable(name.to_string()));
                                }
                            }

                            if let Some(operator) = op {
                                self.check_bin_op_types(operator,&field_type,&val_type)?;
                            }else if !self.is_compatible(&field_type, &val_type) {
                                println!("3");
                                return Err(Semantic_err::TypeMismatch { expected: field_type, got: val_type });
                            }

                        },
                        _ => {return Err(Semantic_err::Custom("Invalid assignment to the assignment target".to_string()));}

                    } 
                }
                Statmnt::If {
                    cond,
                    then_branch,
                    else_branch,
                } => {
                    let cond_type = self.eval_type(cond)?;
                    if !self.is_compatible(&Type::BOOL, &cond_type) {
                        return Err(Semantic_err::TypeMismatch {
                            expected: Type::BOOL,
                            got: cond_type,
                        });
                    }
                    self.enter_scope();

                    for i in then_branch {
                        self.analyze_stmt(i)?;
                    }
                    self.exit_scope();
                    if let Some(other) = else_branch {
                        self.enter_scope();
                        for i in other {
                            self.analyze_stmt(i)?;
                        }
                        self.exit_scope();
                    }
                }

                Statmnt::While { cond, body } => {
                    let cond_type = self.eval_type(cond)?;
                    if !self.is_compatible(&Type::BOOL, &cond_type) {
                        return Err(Semantic_err::TypeMismatch {
                            expected: Type::BOOL,
                            got: cond_type,
                        });
                    }
                    self.loop_depth += 1;
                    self.enter_scope();
                    for i in body {
                        self.analyze_stmt(i)?;
                    }
                    self.exit_scope();
                    self.loop_depth -= 1;
                }

                Statmnt::For {
                    var_name,
                    lb,
                    rb,
                    body,
                } => {
                    let lb_t = self.eval_type(lb)?;
                    let rb_t = self.eval_type(rb)?;
                    if !self.is_compatible(&Type::INT, &lb_t) {
                        return Err(Semantic_err::TypeMismatch {
                            expected: Type::INT,
                            got: lb_t,
                        });
                    }
                    if !self.is_compatible(&Type::INT, &rb_t) {
                        return Err(Semantic_err::TypeMismatch {
                            expected: Type::INT,
                            got: rb_t,
                        });
                    }
                    self.loop_depth += 1;
                    self.enter_scope();
                    self.declare_varib(var_name.clone(), Type::INT, false)?;
                    for i in body {
                        self.analyze_stmt(i)?;
                    }
                    self.exit_scope();
                    self.loop_depth -= 1;
                }
                Statmnt::Loop { body } => {
                    self.loop_depth += 1;
                    self.enter_scope();
                    for i in body {
                        self.analyze_stmt(i)?;
                    }
                    self.exit_scope();
                    self.loop_depth -= 1;
                }
                Statmnt::Break => {
                    if self.loop_depth == 0 {
                        return Err(Semantic_err::Break_Continue_location);
                    }
                }
                Statmnt::Continue => {
                    if self.loop_depth == 0 {
                        return Err(Semantic_err::Break_Continue_location);
                    }
                }
                Statmnt::Return(val) => {
                    let rtype = if let Some(x) = val {
                        Some(self.eval_type(x)?)
                    } else {
                        None
                    };

                    match (&self.current_function_return, &rtype) {
                        (Some(expected), Some(got)) => {
                            if !self.is_compatible(expected, got) {
                                return Err(Semantic_err::TypeMismatch {
                                    expected: expected.clone(),
                                    got: got.clone(),
                                });
                            }
                        }
                        (Some(expected), None) => {
                            return Err(Semantic_err::TypeMismatch {
                                expected: expected.clone(),
                                got: Type::NULL,
                            });
                        }
                        (None, Some(got)) => {
                            return Err(Semantic_err::TypeMismatch {
                                expected: Type::NULL,
                                got: got.clone(),
                            });
                        }
                        (None, None) => {}
                    }
                }
                Statmnt::Expr(x) => {
                    self.eval_type(x)?;
                }
                Statmnt::Block(blk) => {
                    self.enter_scope();
                    for i in blk {
                        self.analyze_stmt(i)?;
                    }
                    self.exit_scope();
                }
            }

            Ok(())
        }

        /// Semanilizer function to get the expression type
        ///
        /// # Arguments
        /// expr : &Expr -> Takes the refernce to the expression whose type to be evaluated
        ///
        /// # Return
        ///  Returns a Semnatic ret containing the Type on success
        ///
        /// # Example
        /// ```
        /// semantic_analyse.eval_type(&Expr::Bool(true))?;
        /// ```    

        pub fn eval_type(&self, expr: &Expr) -> Semantic_Ret<Type> {
            match expr {
                Expr::Bool(_) => Ok(Type::BOOL),
                Expr::Float(_) => Ok(Type::FLOAT),
                Expr::Int(_) => Ok(Type::INT),
                Expr::String(_) => Ok(Type::STRING),
                Expr::Ident(name) => {
                    let (typ, _) = self.get_varib(name)?;
                    Ok(typ)
                }
                Expr::Binary_op { op, left, right } => {
                    let (l_type, r_type) = (self.eval_type(left)?, self.eval_type(right)?);
                    self.check_bin_op_types(op, &l_type, &r_type)
                }
                Expr::Unary_op { op, operand } => {
                    let operant_type = self.eval_type(operand)?;
                    match op {
                        UN_OP::Bang => {
                            if matches!(operant_type, Type::BOOL) {
                                Ok(Type::BOOL)
                            } else {
                                Err(Semantic_err::TypeMismatch {
                                    expected: Type::BOOL,
                                    got: operant_type,
                                })
                            }
                        }
                        UN_OP::Neg => {
                            if matches!(operant_type, Type::INT | Type::FLOAT) {
                                Ok(operant_type)
                            } else {
                                Err(Semantic_err::TypeMismatch {
                                    expected: Type::INT,
                                    got: operant_type,
                                })
                            }
                        }
                        UN_OP::Tilda => {
                            if matches!(operant_type, Type::INT) {
                                Ok(Type::INT)
                            } else {
                                Err(Semantic_err::TypeMismatch {
                                    expected: Type::INT,
                                    got: operant_type,
                                })
                            }
                        }
                    }
                }

                Expr::Fxn_call { name, args } => {
                    let (param, ret_type) = self
                        .functions
                        .get(name)
                        .ok_or_else(|| Semantic_err::UndefinedFunction(name.clone()))?;
                if !STDIO_FXNS.contains(name.as_str()) {

                    if args.len() != param.len() {
                        return Err(Semantic_err::Custom(format!(
                            "Invalid number of arguments provided for Function {:?} expected:{:?} got {:?}",
                            name,
                            param.len(),
                            args.len()
                        )));
                    }
                 }
                    for (arg, param_t) in args.iter().zip(param.iter()) {
                    if !STDIO_FXNS.contains(name.as_str()) {
                        let arg_t = self.eval_type(arg)?;
                        if !self.is_compatible(param_t, &arg_t) {
                            return Err(Semantic_err::TypeMismatch {
                                expected: param_t.clone(),
                                got: arg_t,
                            });
                        }
                        }
                    }

                    Ok(ret_type.clone().unwrap_or(Type::NULL))
                }
                Expr::Struct_enum_init { name, fields } => {
                    if let Some(s_fields) = self.structs.get(name) {
                        if s_fields.len() != fields.len() {
                            return Err(Semantic_err::Custom(format!(
                                "Invalid number of arguments provided for Struct {:?} expected:{:?} got {:?}",
                                name,
                                s_fields.len(),
                                fields.len()
                            )));
                        }
                        for (fname, fexpr) in fields {
                            let ftype = self.eval_type(fexpr)?;
                            let exp_t = s_fields
                                .iter()
                                .find(|(n, _)| n == fname)
                                .map(|(_, t)| t)
                                .ok_or_else(|| {
                                Semantic_err::Custom(format!(
                                    "Struct '{}' has no field '{}'",
                                    name, fname
                                ))
                            })?;
                            if !self.is_compatible(exp_t, &ftype) {
                                return Err(Semantic_err::TypeMismatch {
                                    expected: exp_t.clone(),
                                    got: ftype,
                                });
                            }
                        }
                        return Ok(Type::CUSTOM(name.clone()));
                    }

                    if self.enums.contains_key(name) {
                        return Ok(Type::CUSTOM(name.clone()));
                    }

                    Err(Semantic_err::Custom(format!("Undefined type: {}", name)))
                }
                Expr::Field_access { obj, field } => {
                    let typ = self.eval_type(obj)?;
                    match typ {
                        Type::CUSTOM(sname) => {
                            if let Some(fields) = self.structs.get(&sname) {
                                for (fname, ftype) in fields {
                                    if fname == field {
                                        return Ok(ftype.clone());
                                    }
                                }
                                Err(Semantic_err::Custom(format!(
                                    "Struct {} has no field named {}",
                                    sname, field
                                )))
                            } else {
                                Err(Semantic_err::Custom(format!(
                                    "Type {} has no fields",
                                    sname
                                )))
                            }
                        }
                        _ => Err(Semantic_err::Custom(format!(
                            "Cannot access field '{}' on type {:?}",
                            field, typ
                        ))),
                    }
                }
                Expr::Postdecr(name)
                | Expr::Predecr(name)
                | Expr::Preincr(name)
                | Expr::Postincr(name) => {
                    let (typ, is_mut) = self.get_varib(name)?;
                    if !is_mut {
                        return Err(Semantic_err::Immutable_Variable(name.clone()));
                    }

                    if !matches!(typ, Type::INT | Type::FLOAT) {
                        return Err(Semantic_err::TypeMismatch {
                            expected: Type::INT,
                            got: typ,
                        });
                    }
                    Ok(typ)
                }
                Expr::Null => Ok(Type::NULL),
            }
        }

        /// Semanilizer function to check equality of the two Types
        ///
        /// # Arguments
        /// t1 : &Expr -> Takes the refernce to the expression 1
        /// t2 : &Expr -> Takes the refernce to the expression 2
        ///
        /// # Return
        ///  Returns a True/False based on equality of the two types
        ///
        /// # Example
        /// ```
        /// semantic_analyse.is_compatible(&Expr::Bool(true),&Expr::Bool(false))?;S
        /// ```    

        pub fn is_compatible(&self, t1: &Type, t2: &Type) -> bool {
            match (t1, t2) {
                (Type::INT, Type::INT) => true,
                (Type::FLOAT, Type::FLOAT) => true,
                (Type::STRING, Type::STRING) => true,
                (Type::BOOL, Type::BOOL) => true,
                (Type::NULL,Type::NULL) => true,
                (Type::CUSTOM(a), Type::CUSTOM(b)) => a == b,
                _ => false,
            }
        }

        pub fn check_bin_op_types(
            &self,
            op: &BIN_OP,
            l_type: &Type,
            r_type: &Type,
        ) -> Semantic_Ret<Type> {
            match op {
                BIN_OP::Add => {
                 if self.is_compatible(l_type, r_type) {
                    if matches!(l_type,Type::INT | Type::FLOAT |Type::STRING){
                        Ok(l_type.clone())
                    } else{Err(Semantic_err::Custom(format!("Cannot add values of type {:?}",l_type)))}
                 } else{
                    Err(Semantic_err::TypeMismatch { expected: l_type.clone(), got: r_type.clone() })
                 }
                }
                ,BIN_OP::Sub
                | BIN_OP::Mul
                | BIN_OP::Div
                | BIN_OP::Mod
                | BIN_OP::Pow => {
                    if self.is_compatible(&l_type, &r_type) {
                        if matches!(l_type, Type::INT | Type::FLOAT) {
                            Ok(l_type.clone())
                        } else {
                            Err(Semantic_err::Custom(format!(
                                "[ARITHMETIC] Required numeric types, found {:?}",
                                l_type
                            )))
                        }
                    } else {
                        Err(Semantic_err::TypeMismatch {
                            expected: l_type.clone(),
                            got: r_type.clone(),
                        })
                    }
                }
                BIN_OP::Eq | BIN_OP::N_eq => {
                    if self.is_compatible(l_type, r_type) {
                        Ok(Type::BOOL)
                    }else{
                        Err(Semantic_err::TypeMismatch { expected: l_type.clone(), got: r_type.clone() })
                    }
                },
                BIN_OP::Lt
                | BIN_OP::Lt_eq
                | BIN_OP::Gt
                | BIN_OP::Gt_eq => {
                    if self.is_compatible(l_type, r_type) {
                        Ok(Type::BOOL)
                    } else {
                        Err(Semantic_err::TypeMismatch {
                            expected: l_type.clone(),
                            got: r_type.clone(),
                        })
                    }
                }
                BIN_OP::And | BIN_OP::Or => {
                    if !self.is_compatible(&Type::BOOL, &l_type) {
                        return Err(Semantic_err::TypeMismatch {
                            expected: Type::BOOL,
                            got: l_type.clone(),
                        });
                    }
                    if !self.is_compatible(&Type::BOOL, &r_type) {
                        return Err(Semantic_err::TypeMismatch {
                            expected: Type::BOOL,
                            got: r_type.clone(),
                        });
                    }

                    Ok(Type::BOOL)
                }
                BIN_OP::Amp | BIN_OP::Pipe | BIN_OP::Xor | BIN_OP::Lshift | BIN_OP::Rshift => {
                    if !matches!(l_type, Type::INT) {
                        return Err(Semantic_err::TypeMismatch {
                            expected: Type::INT,
                            got: l_type.clone(),
                        });
                    }
                    if !matches!(r_type, Type::INT) {
                        return Err(Semantic_err::TypeMismatch {
                            expected: Type::INT,
                            got: r_type.clone(),
                        });
                    }
                    Ok(Type::INT)
                }
            }
        }
    }
}
````

### `src/Tokeniser.rs`

- 20,706 bytes; 583 lines; SHA-256 `4d403a52cece6a2eda675f5cb2f5024f35e2559d0bb9d4c2aaf3b10fb698039b`.

````rust
// SPDX-License-Identifier: GPL-3.0-only
//
// Copyright (C) 2025 Ihit Acharya
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, version 3.

//    Tokeniser.rs    //
// Contains the code for the Tokeniser/Lexer


#![allow(non_camel_case_types,non_snake_case,non_upper_case_globals,dead_code)]
pub mod Tokeniser {
    use crate::Lexer_Tok::Lex_Tok::LTOK;
    use once_cell::sync::Lazy;
    use std::{collections::HashMap, fs, process::exit};
        
    /// The list of available keywords
    /// 
    /// 

    pub static ALLOWED_KEYWORDS: Lazy<HashMap<&'static str, LTOK>> = Lazy::new(|| {
        HashMap::from([
            ("let", LTOK::LET),
            ("mut", LTOK::MUT),
            ("&mut", LTOK::MUT_ref),
            ("const", LTOK::CONST),
            ("var", LTOK::LET),
            ("if", LTOK::IF),
            ("else", LTOK::ELSE),
            ("while", LTOK::WHILE),
            ("Loop", LTOK::LOOP),
            ("loop", LTOK::LOOP),
            ("for", LTOK::FOR),
            ("fn", LTOK::FN),
            ("function", LTOK::FN),
            ("func", LTOK::FN),
            ("break", LTOK::BREAK),
            ("continue", LTOK::CONTINUE),
            ("return", LTOK::RETURN),
            ("bool",LTOK::BOOL_TYPE),
            ("boolean",LTOK::BOOL_TYPE),
            ("Bool",LTOK::BOOL_TYPE),
            ("Boolean",LTOK::BOOL_TYPE),
            ("s8", LTOK::INT_TYPE),
            ("s16", LTOK::INT_TYPE),
            ("s32", LTOK::INT_TYPE),
            ("s64", LTOK::INT_TYPE),
            ("u8", LTOK::INT_TYPE),
            ("u16", LTOK::INT_TYPE),
            ("u32", LTOK::INT_TYPE),
            ("u64", LTOK::INT_TYPE),
            ("i8", LTOK::INT_TYPE),
            ("i16", LTOK::INT_TYPE),
            ("i32", LTOK::INT_TYPE),
            ("i64", LTOK::INT_TYPE),
            ("uint8", LTOK::INT_TYPE),
            ("uint16", LTOK::INT_TYPE),
            ("uint32", LTOK::INT_TYPE),
            ("uint64", LTOK::INT_TYPE),
            ("int8", LTOK::INT_TYPE),
            ("int16", LTOK::INT_TYPE),
            ("int32", LTOK::INT_TYPE),
            ("int64", LTOK::INT_TYPE),
            ("int", LTOK::INT_TYPE),
            ("short", LTOK::INT_TYPE),
            ("char", LTOK::INT_TYPE),
            ("long", LTOK::INT_TYPE),
            ("f32", LTOK::FLOAT_TYPE),
            ("f64", LTOK::FLOAT_TYPE),
            ("float", LTOK::FLOAT_TYPE),
            ("double", LTOK::FLOAT_TYPE),
            ("float32", LTOK::FLOAT_TYPE),
            ("float64", LTOK::FLOAT_TYPE),
            ("struct", LTOK::STRUCT),
            ("enum", LTOK::ENUM),
            ("Int", LTOK::INT_TYPE),
            ("Short", LTOK::INT_TYPE),
            ("Char", LTOK::INT_TYPE),
            ("Long", LTOK::INT_TYPE),
            ("F32", LTOK::FLOAT_TYPE),
            ("F64", LTOK::FLOAT_TYPE),
            ("Float", LTOK::FLOAT_TYPE),
            ("Double", LTOK::FLOAT_TYPE),
            ("string",LTOK::STRING_TYPE),
            ("str",LTOK::STRING_TYPE),
            ("String",LTOK::STRING_TYPE),
            ("in",LTOK::IN)
        ])
    });

    /// Lexer Struct
    /// 
    /// # Traits
    /// - Derived<br/>
    ///     - Debug
    ///     - Clone
    /// # Example
    /// ```
    /// Lexer{
    /// text: String,
    /// Lexer_Output: Vec<LTOK>,
    /// }
    /// ```
    /// 
    #[derive(Debug,Clone)]
    pub struct Lexer {
        pub text: String,
        pub Lexer_Output: Vec<LTOK>,
    }

    impl Lexer {
    /// Lexer constructor 
    /// 
    /// Reads the code from the provided input file and initialises the struct
    /// 
    /// # Example
    /// ```
    /// Lexer::new("file.rs".to_string());
    /// ```
    /// 
    
        pub fn new(v: String) -> Self {
            let file = fs::read_to_string(v).unwrap();
            let t = file.replace("..", " ` ");
            Self {
                text:t,
                Lexer_Output: Vec::new(),
            }
        }

        /// Lexer debuf print 
        /// 
        /// Prints the lexer output as a simple vector 
        /// 
        /// # Example
        /// ```
        /// lexer.print_tok();
        /// ```
        /// 

        pub fn print_tok(&self){
            if !self.is_lexed() {
             println!("Use Tokeniser before printing!");      
            }
            println!("{:?}",self.Lexer_Output);
        }

        
        /// Is Lexed boolean
        /// 
        /// Returns the True/False based on whether the lexer has lexed input or not
        /// 
        /// # Example
        /// ```
        /// lexer.is_lexed();
        /// ```
        /// 

        pub fn is_lexed(&self) -> bool {
            self.Lexer_Output.len() > 0
        }

        
        /// Lexer token resolver
        /// 
        /// Returns the Option<LTOK> for a  string token passed to it used as a helper function by the main API Tokenise
        /// 
        /// # Example
        /// ```
        /// let my_token:LTOK = lexer.resolve_ltok("let")?;
        /// ```
        /// 

        pub fn resolve_ltok(v: &str) -> Option<LTOK> {
            if v.is_empty() {
                return None;
            }
            if let Some(y) = ALLOWED_KEYWORDS.get(v) {
                return Some(y.clone());
            } else {
                if v.contains("..") {
                    return Some(LTOK::RANGE);
                }
                if v.chars().all(|c| c.is_ascii_digit() || c == '.') {
                    let count = v.chars().filter(|&c| c == '.').count();
                    if count < 1 {
                        return Some(LTOK::INT((v.to_string()).parse().unwrap_or(0)));
                    } else if count == 1 {
                        return Some(LTOK::FLOAT(v.to_string().trim().parse().unwrap_or_else(|_e| {exit(-1);})));
                    } else {
                        return Some(LTOK::STRING(v.to_string()));
                    }
                }
               Some(match v {
                    "+" => LTOK::PLUS,
                    "-" => LTOK::MINUS,
                    "/" => LTOK::DIV,
                    "%" => LTOK::MODULO,
                    "*" => LTOK::STAR,
                    "=" => LTOK::ASSGN,
                    "==" => LTOK::EQ,
                    "<=" => LTOK::LT_EQ,
                    ">=" => LTOK::GT_EQ,
                    "!=" => LTOK::N_EQ,
                    "+=" => LTOK::S_PLUS,
                    "-=" => LTOK::S_MINUS,
                    "*=" => LTOK::S_MULT,
                    "/=" => LTOK::S_DIV,
                    "%=" => LTOK::S_MOD,
                    "<<" => LTOK::LSHIFT,
                    ">>" => LTOK::RSHIFT,
                    "&" => LTOK::AMP,
                    "^" => LTOK::CARET,
                    "|" => LTOK::PIPE,
                    "~" => LTOK::TILDA,
                    "&&" => LTOK::ANDAND,
                    "||" => LTOK::OROR,
                    "!" => LTOK::BANG,
                    "{" => LTOK::LBRACE,
                    "}" => LTOK::RBRACE,
                    "[" => LTOK::LBRACK,
                    "]" => LTOK::RBRACK,
                    "(" => LTOK::LPAREN,
                    ")" => LTOK::RPAREN,
                    ";" => LTOK::SEMICOLON,
                    ":" => LTOK::COLON,
                    "," => LTOK::COMMA,
                    "None" => LTOK::NULL,
                    "Null" => LTOK::NULL,
                    "NULL" => LTOK::NULL,
                    "\"" => LTOK::DQUOTE,
                    "\'" => LTOK::QUOTE,
                    _ => LTOK::IDENT(v.to_string()),
                })
            }
        }

        /// Lexer MAIN API
        /// 
        /// Responsible for tokenising the input in Lexer struct
        /// 
        /// # Return
        /// bool -> True/False based on the result of tokenising the string
        /// 
        /// # Example
        /// ```
        /// lexer.Tokenise();
        /// ```
        /// 

        pub fn Tokenise(&mut self) -> bool {
            let x = self.text.clone();
            let mut ret: Vec<LTOK> = Vec::new();
            let mut iter = x.chars().peekable();
            let mut temp = String::new();
            let mut c = 0;
            while let Some(i) = iter.next() {
                if i == 'T' && c == 0{
                    let mut bool_buff = "T".to_string();
                    match iter.next() {
                        Some('r') => {
                            bool_buff += "r";
                            match iter.next() {
                                Some('u') => {
                                    bool_buff += "u";
                                    match iter.next() {
                                        Some('e') => {
                                            ret.push(LTOK::TRUE);
                                        }
                                        _ => {
                                            temp.push_str(&bool_buff[..]);
                                        }
                                    }
                                },
                                _ => {
                                    temp.push_str(&bool_buff[..]);
                                }

                            }

                        },
                        _ => {
                            temp.push_str(&bool_buff[..]);
                        }
                    }
                }

                if i == 'F' && c == 0{
                    let mut bool_buff = "T".to_string();
                    match iter.next() {
                        Some('a') => {
                            bool_buff += "r";
                            match iter.next() {
                                Some('l') => {
                                    bool_buff += "u";
                                    match iter.next() {
                                        Some('s') => {
                                            bool_buff += "s";
                                            match iter.next() {
                                                Some('e') => {
                                                    ret.push(LTOK::FALSE);
                                                },
                                                _ => {
                                                    temp.push_str(&bool_buff[..]);
                                                }

                                            }
                                        }
                                        _ => {
                                            temp.push_str(&bool_buff[..]);
                                        }
                                    }
                                },
                                _ => {
                                    temp.push_str(&bool_buff[..]);
                                }

                            }

                        },
                        _ => {
                            temp.push_str(&bool_buff[..]);
                        }
                    }
                } 

                if c >= 1 {
                    if i == '\'' && c == 1 {
                        c = 0;
                        ret.push(LTOK::STRING((&temp[..]).to_string()));
                        temp.clear();
                    } else if i == '\"' && c == 2 {
                        c = 0;
                        ret.push(LTOK::STRING((&temp[..]).to_string()));
                        temp.clear();
                    } else {
                        temp.push(i);
                    }
                } else if (i == '\'') && (c == 0) {
                    c = 1;
                    temp.clear();
                } else if (i == '\"') && (c == 0) {
                    c = 2;
                    temp.clear();
                } else if i == ' ' || i == '\n' {
                    if let Some(v) = Self::resolve_ltok(&temp[..]) {
                        ret.push(v);
                    } else {
                    }
                    temp.clear();
                    continue;
                }else if i == ':'{
                    if let Some(ch) = iter.next(){
                        if ch == '='{
                            ret.push(LTOK::WALRUS);
                            temp.clear();
                            iter.next();
                        }
                    }
                }
                 else if i == '('
                    || i == '['
                    || i == '{'
                    || i == ')'
                    || i == '}'
                    || i == ']'
                    || i == ':'
                    || i == ';'
                    || i == ','
                    || i == '~'
                {
                    if let Some(k) = Self::resolve_ltok(&temp[..]) {
                        ret.push(k);
                    }
                    if let Some(k) = Self::resolve_ltok(&i.to_string()[..]) {
                        ret.push(k);
                    }
                    temp.clear();
                } else if i == '+' {
                    if let Some(v) = iter.next() {
                        match v {
                        '=' => {
                        ret.push(LTOK::S_PLUS);
                        temp.clear();
                        iter.next();
                        },
                        '+' => {
                        ret.push(LTOK::INCR);
                        temp.clear();
                        iter.next();
                        },
                        _ => {
                        ret.push(LTOK::PLUS);
                        temp.clear();
                        }
                        }
                    } else {
                        ret.push(LTOK::PLUS);
                        temp.clear();
                    }
                } else if i == '-' {
                    if let Some(v) = iter.next() {
                        let r = match v{
                            '=' => LTOK::S_MINUS,
                            '>' => LTOK::ARROW,
                            '-' => LTOK::DECR,
                            _ => {exit(-1);}
                        };
                        ret.push(r);
                        temp.clear();
                        iter.next();
                    } else {
                        ret.push(LTOK::MINUS);
                        temp.clear();
                    }
                } else if i == '*' {
                    if let Some(v) = iter.next() {
                        match v {
                        '=' => {
                            ret.push(LTOK::S_MULT);
                            temp.clear();
                            iter.next();
                        },
                        '*' => {
                            ret.push(LTOK::POW);
                            temp.clear();
                            iter.next();
                        },
                        _ => {
                            ret.push(LTOK::STAR);
                            temp.clear();
                        }
                        }
                    } else {
                        ret.push(LTOK::STAR);
                        temp.clear();
                    }
                } else if i == '/' {
                    if let Some('=') = iter.next() {
                        ret.push(LTOK::S_DIV);
                        temp.clear();
                        iter.next();
                    } else {
                        ret.push(LTOK::DIV);
                        temp.clear();
                    }
                } else if i == '%' {
                    if let Some('=') = iter.next() {
                        ret.push(LTOK::S_MOD);
                        temp.clear();
                        iter.next();
                    } else {
                        ret.push(LTOK::MODULO);
                        temp.clear();
                    }
                } else if i == '=' {
                    if let Some('=') = iter.next() {
                        ret.push(LTOK::EQ);
                        temp.clear();
                        iter.next();
                    } else {
                        ret.push(LTOK::ASSGN);
                        temp.clear();
                    }
                } else if i == '`'{
                    ret.push(LTOK::RANGE);
                    temp.clear();
                    iter.next();
                }
                else if i == '.'{
                    if let Some('.') = iter.next(){
                        ret.push(LTOK::RANGE);
                        temp.clear();
                        iter.next();
                    }else{
                        ret.push(LTOK::DOT);
                        temp.clear();
                    }
                                  }
                 else if i == '!' {
                    if let Some('=') = iter.next() {
                        ret.push(LTOK::N_EQ);
                        temp.clear();
                        iter.next();
                    } else {
                        ret.push(LTOK::BANG);
                        temp.clear();
                    }
                } else if i == '>' {
                    if let Some(v) = iter.next() {
                        match v {
                            '=' => ret.push(LTOK::GT_EQ),
                            '>' => {
                                if let Some(chr) = iter.next(){
                                match chr{
                                '=' => ret.push(LTOK::S_RSHIFT),
                                _ => ret.push(LTOK::RSHIFT),
                                }
                            }
                            },
                            _ => continue,
                        };
                        temp.clear();
                        iter.next();
                    } else {
                        ret.push(LTOK::GT);
                        temp.clear();
                    }
                } else if i == '<' {
                    if let Some(v) = iter.next() {
                        match v {
                            '=' => ret.push(LTOK::LT_EQ),
                            '<' => {
                                if let Some(chr) = iter.next(){
                                match chr{
                                '=' => ret.push(LTOK::S_LSHIFT),
                                _ => ret.push(LTOK::LSHIFT),
                                }
                            }
                            },
                            _ => continue,
                        };
                        temp.clear();
                        iter.next();
                    } else {
                        ret.push(LTOK::LT);
                        temp.clear();
                    }
                } else if i == '&' {
                    if let Some(v) = iter.next() {
                        match v {
                            '=' => ret.push(LTOK::S_AMP),
                            '&' => ret.push(LTOK::ANDAND),
                            _ => continue,
                        };
                        temp.clear();
                        iter.next();
                    } else {
                        ret.push(LTOK::AMP);
                        temp.clear();
                    }
                } else if i == '|' {
                    if let Some(v) = iter.next() {
                        match v {
                            '=' => ret.push(LTOK::S_PIPE),
                            '|' => ret.push(LTOK::OROR),
                            _ => continue,
                        };
                        temp.clear();
                        iter.next();
                    } else {
                        ret.push(LTOK::PIPE);
                        temp.clear();
                    }
                } else if i == '^' {
                    if let Some('=') = iter.next() {
                        ret.push(LTOK::S_CARET);
                        temp.clear();
                        iter.next();
                    } else {
                        ret.push(LTOK::CARET);
                        temp.clear();
                    }
                } else {
                    temp.push(i);
                }
            }

            if !temp.is_empty() {
                if let Some(d) = Self::resolve_ltok(&temp[..]) {
                    ret.push(d);
                    temp.clear();
                } else {
                }
            }
            ret.push(LTOK::EOF);
            self.Lexer_Output = ret;
            true
        }
    }
}
````

### `test.ihit`

- 211 bytes; 17 lines; SHA-256 `1ed1f5f55354511bd2d8e9b17002c4d851710e4483f9e6e257d71b1a03abe7e5`.

```ihit

fn main (x: int,z:float) {
let mut a = 34;
let mut b = 54;
let mut x: String;
if ( a >= b ) {
    x = " hello dcwinidw si_() \' .. }  \n " ;
}
else{
    a ^= (b + 23) 
}

for i in b..a{
    x = "pls";    
}

}
```

### Dependency lockfiles

Exact dependency resolution files are included in full below.

#### `Cargo.lock`

- 15,069 bytes; 564 lines; SHA-256 `8db91c619fca62d970e50f5c0eba4b1d5cc99804ef2eef39659324bcd1cdafcb`.

```text
# This file is automatically @generated by Cargo.
# It is not intended for manual editing.
version = 4

[[package]]
name = "Compiler"
version = "0.1.0"
dependencies = [
 "cranelift-codegen",
 "cranelift-frontend",
 "cranelift-module",
 "cranelift-native",
 "cranelift-object",
 "once_cell",
 "uuid",
]

[[package]]
name = "allocator-api2"
version = "0.2.21"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "683d7910e743518b0e34f1186f92494becacb047c7b6bf616c96772180fef923"

[[package]]
name = "anyhow"
version = "1.0.104"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "330a5ed07fa54e4702c9d6c4174f74427fc0ef6e214bbd677ae50a5099946470"

[[package]]
name = "arbitrary"
version = "1.5.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3bc62ac97cc33321f50863d514c3bc38a453947a8f9e781137e47c7401020aed"

[[package]]
name = "bumpalo"
version = "3.20.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "72f5acc6cb2ba439de613abc23857ec3d78374d8ed5ac84e9d11336e87da8649"
dependencies = [
 "allocator-api2",
]

[[package]]
name = "cfg-if"
version = "1.0.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9330f8b2ff13f34540b44e946ef35111825727b38d33286ef986142615121801"

[[package]]
name = "cranelift-assembler-x64"
version = "0.125.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c088d3406f0c0252efa7445adfd2d05736bfb5218838f64eaf79d567077aed14"
dependencies = [
 "cranelift-assembler-x64-meta",
]

[[package]]
name = "cranelift-assembler-x64-meta"
version = "0.125.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "5c03f887a763abb9c1dc08f722aa82b69067fda623b6f0273050f45f8b1a6776"
dependencies = [
 "cranelift-srcgen",
]

[[package]]
name = "cranelift-bforest"
version = "0.125.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0206887a11a43f507fee320a218dc365980bfc42ec2696792079a9f8c9369e90"
dependencies = [
 "cranelift-entity",
]

[[package]]
name = "cranelift-bitset"
version = "0.125.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ac0790c83cfdab95709c5d0105fd888221e3af9049a7d7ec376ec901ab4e4dba"

[[package]]
name = "cranelift-codegen"
version = "0.125.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9a98aed2d262eda69310e84bae8e053ee4f17dbdd3347b8d9156aa618ba2de0a"
dependencies = [
 "bumpalo",
 "cranelift-assembler-x64",
 "cranelift-bforest",
 "cranelift-bitset",
 "cranelift-codegen-meta",
 "cranelift-codegen-shared",
 "cranelift-control",
 "cranelift-entity",
 "cranelift-isle",
 "gimli",
 "hashbrown 0.15.5",
 "log",
 "regalloc2",
 "rustc-hash",
 "serde",
 "smallvec",
 "target-lexicon",
 "wasmtime-internal-math",
]

[[package]]
name = "cranelift-codegen-meta"
version = "0.125.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6906852826988563e9b0a9232ad951f53a47aa41ffd02f8ac852d3f41aae836a"
dependencies = [
 "cranelift-assembler-x64-meta",
 "cranelift-codegen-shared",
 "cranelift-srcgen",
 "heck",
]

[[package]]
name = "cranelift-codegen-shared"
version = "0.125.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3a50105aab667b5cc845f2be37c78475d7cc127cd8ec0a31f7b2b71d526099a7"

[[package]]
name = "cranelift-control"
version = "0.125.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6adcc7aa7c0bc1727176a6f2d99c28a9e79a541ccd5ca911a0cb352da8befa36"
dependencies = [
 "arbitrary",
]

[[package]]
name = "cranelift-entity"
version = "0.125.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "981b56af777f9a34ea6dcce93255125776d391410c2a68b75bed5941b714fa15"
dependencies = [
 "cranelift-bitset",
]

[[package]]
name = "cranelift-frontend"
version = "0.125.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "dea982589684dfb71afecb9fc09555c3a266300a1162a60d7fa39d41a5705b1c"
dependencies = [
 "cranelift-codegen",
 "log",
 "smallvec",
 "target-lexicon",
]

[[package]]
name = "cranelift-isle"
version = "0.125.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a0422686b22ed6a1f33cc40e3c43eb84b67155788568d1a5cac8439d3dca1783"

[[package]]
name = "cranelift-module"
version = "0.125.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "36ffd7454a844814b2a49632a5d74a006ad1b01d9983a9697ae070dea4b878a5"
dependencies = [
 "anyhow",
 "cranelift-codegen",
 "cranelift-control",
]

[[package]]
name = "cranelift-native"
version = "0.125.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "56f697bbbe135c655ea1deb7af0bae4a5c4fae2c88fdfc0fa57b34ae58c91040"
dependencies = [
 "cranelift-codegen",
 "libc",
 "target-lexicon",
]

[[package]]
name = "cranelift-object"
version = "0.125.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7ff64fc3d3bb0f7fddc4b6f3c6febceed73f69232cc526b6796b6b7b52b13993"
dependencies = [
 "anyhow",
 "cranelift-codegen",
 "cranelift-control",
 "cranelift-module",
 "log",
 "object",
 "target-lexicon",
]

[[package]]
name = "cranelift-srcgen"
version = "0.125.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "718efe674f3df645462677e22a3128e890d88ba55821bb091083d257707be76c"

[[package]]
name = "crc32fast"
version = "1.5.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0ba106e844045ddc02c20768ac4b0b7cb45f2cc2ecbd833ac9f5dacb183c2055"
dependencies = [
 "cfg-if",
]

[[package]]
name = "equivalent"
version = "1.0.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "00d174d5400e5e8fd687ad1049e2f578285fa914201b1af7e8b112a4546bd826"

[[package]]
name = "fallible-iterator"
version = "0.3.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "2acce4a10f12dc2fb14a218589d4f1f62ef011b2d0cc4b3cb1bba8e94da14649"

[[package]]
name = "foldhash"
version = "0.1.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d9c4f5dac5e15c24eb999c26181a6ca40b39fe946cbe4c263c7209467bc83af2"

[[package]]
name = "futures-core"
version = "0.3.33"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "2cd50c473c80f6d7c3670a752354b8e569b1a7cbfdc0419ec88e5edad85e0dc7"

[[package]]
name = "futures-task"
version = "0.3.33"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b231ed28831efb4a61a08580c4bc233ec56bc009f4cd8f52da2c3cb97df0c109"

[[package]]
name = "futures-util"
version = "0.3.33"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a77a90a256fce34da66415271e30f94ee91c57b04b8a2c042d9cf3220179deaa"
dependencies = [
 "futures-core",
 "futures-task",
 "pin-project-lite",
 "slab",
]

[[package]]
name = "getrandom"
version = "0.4.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "300e883d756b2e4ec94e02791f39b04b522276138852cfc41d9fb7e904106099"
dependencies = [
 "cfg-if",
 "libc",
 "r-efi",
]

[[package]]
name = "gimli"
version = "0.32.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e629b9b98ef3dd8afe6ca2bd0f89306cec16d43d907889945bc5d6687f2f13c7"
dependencies = [
 "fallible-iterator",
 "indexmap",
 "stable_deref_trait",
]

[[package]]
name = "hashbrown"
version = "0.15.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9229cfe53dfd69f0609a49f65461bd93001ea1ef889cd5529dd176593f5338a1"
dependencies = [
 "foldhash",
]

[[package]]
name = "hashbrown"
version = "0.17.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ed5909b6e89a2db4456e54cd5f673791d7eca6732202bbf2a9cc504fe2f9b84a"

[[package]]
name = "heck"
version = "0.5.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "2304e00983f87ffb38b55b444b5e3b60a884b5d30c0fca7d82fe33449bbe55ea"

[[package]]
name = "indexmap"
version = "2.14.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "cc4e190f5d26ca7051642629da2c52fc03bde85a03197c99408dcd291734c855"
dependencies = [
 "equivalent",
 "hashbrown 0.17.1",
]

[[package]]
name = "js-sys"
version = "0.3.103"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "53b44bfcdb3f8d5837a46dae1ca9660a837176eee74a28b229bc626816589102"
dependencies = [
 "cfg-if",
 "futures-util",
 "wasm-bindgen",
]

[[package]]
name = "libc"
version = "0.2.184"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "48f5d2a454e16a5ea0f4ced81bd44e4cfc7bd3a507b61887c99fd3538b28e4af"

[[package]]
name = "libm"
version = "0.2.16"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b6d2cec3eae94f9f509c767b45932f1ada8350c4bdb85af2fcab4a3c14807981"

[[package]]
name = "log"
version = "0.4.34"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f9f8bd3e56ce4dfc153cf470fffbfa98c7620958b312ca5c3a4b8d5181fd13c6"

[[package]]
name = "memchr"
version = "2.8.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "cf8baf1c55e62ffcace7a9f06f4bd9cd3f0c4beb022d3b367256b91b87513d98"

[[package]]
name = "object"
version = "0.37.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ff76201f031d8863c38aa7f905eca4f53abbfa15f609db4277d44cd8938f33fe"
dependencies = [
 "crc32fast",
 "hashbrown 0.15.5",
 "indexmap",
 "memchr",
]

[[package]]
name = "once_cell"
version = "1.21.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "42f5e15c9953c5e4ccceeb2e7382a716482c34515315f7b03532b8b4e8393d2d"

[[package]]
name = "pin-project-lite"
version = "0.2.17"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a89322df9ebe1c1578d689c92318e070967d1042b512afbe49518723f4e6d5cd"

[[package]]
name = "proc-macro2"
version = "1.0.106"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8fd00f0bb2e90d81d1044c2b32617f68fcb9fa3bb7640c23e9c748e53fb30934"
dependencies = [
 "unicode-ident",
]

[[package]]
name = "quote"
version = "1.0.45"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "41f2619966050689382d2b44f664f4bc593e129785a36d6ee376ddf37259b924"
dependencies = [
 "proc-macro2",
]

[[package]]
name = "r-efi"
version = "6.0.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f8dcc9c7d52a811697d2151c701e0d08956f92b0e24136cf4cf27b57a6a0d9bf"

[[package]]
name = "regalloc2"
version = "0.13.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "08effbc1fa53aaebff69521a5c05640523fab037b34a4a2c109506bc938246fa"
dependencies = [
 "allocator-api2",
 "bumpalo",
 "hashbrown 0.15.5",
 "log",
 "rustc-hash",
 "smallvec",
]

[[package]]
name = "rustc-hash"
version = "2.1.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6b1e7f9a428571be2dc5bc0505c13fb6bf936822b894ec87abf8a08a4e51742d"

[[package]]
name = "rustversion"
version = "1.0.23"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "cf54715a573b99ac80df0bc206da022bcd442c974952c7b9720069370852e21f"

[[package]]
name = "serde"
version = "1.0.229"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "4148590afebada386688f18773da617792bf2ef03ffc1e4cbd2b1d45b023e0ba"
dependencies = [
 "serde_core",
]

[[package]]
name = "serde_core"
version = "1.0.229"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "67dca2c9c51e58a4791a4b1ed58308b39c64224d349a935ab5039aa360942a48"
dependencies = [
 "serde_derive",
]

[[package]]
name = "serde_derive"
version = "1.0.229"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e7a5d71263a5a7d47b41f6b3f06ba276f10cc18b0931f1799f710578e2309348"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 3.0.9",
]

[[package]]
name = "slab"
version = "0.4.12"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0c790de23124f9ab44544d7ac05d60440adc586479ce501c1d6d7da3cd8c9cf5"

[[package]]
name = "smallvec"
version = "1.16.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "5b3dc8af474f516a851ff4bd12db780f948b9250ad37211e4eec0bccea54e01b"

[[package]]
name = "stable_deref_trait"
version = "1.2.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6ce2be8dc25455e1f91df71bfa12ad37d7af1092ae736f3a6cd0e37bc7810596"

[[package]]
name = "syn"
version = "2.0.117"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e665b8803e7b1d2a727f4023456bbbbe74da67099c585258af0ad9c5013b9b99"
dependencies = [
 "proc-macro2",
 "quote",
 "unicode-ident",
]

[[package]]
name = "syn"
version = "3.0.9"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d78c8dee4c7bf0e14673097256fed6142ce9d3b85a408189d07482442145823b"
dependencies = [
 "proc-macro2",
 "quote",
 "unicode-ident",
]

[[package]]
name = "target-lexicon"
version = "0.13.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "adb6935a6f5c20170eeceb1a3835a49e12e19d792f6dd344ccc76a985ca5a6ca"

[[package]]
name = "unicode-ident"
version = "1.0.24"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e6e4313cd5fcd3dad5cafa179702e2b244f760991f45397d14d4ebf38247da75"

[[package]]
name = "uuid"
version = "1.24.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "bf3923a6f5c4c6382e0b653c4117f48d631ea17f38ed86e2a828e6f7412f5239"
dependencies = [
 "getrandom",
 "js-sys",
 "wasm-bindgen",
]

[[package]]
name = "wasm-bindgen"
version = "0.2.126"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "4b067c0c11094aef6b7a801c1e34a26affafdf3d051dba08456b868789aaf9a4"
dependencies = [
 "cfg-if",
 "once_cell",
 "rustversion",
 "wasm-bindgen-macro",
 "wasm-bindgen-shared",
]

[[package]]
name = "wasm-bindgen-macro"
version = "0.2.126"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "167ce5e579f6bcf889c4f7175a8a5a585de84e8ff93976ce393efa5f2837aab1"
dependencies = [
 "quote",
 "wasm-bindgen-macro-support",
]

[[package]]
name = "wasm-bindgen-macro-support"
version = "0.2.126"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f3997c7839262f4ef12cf90b818d6340c18e80f263f1a94bf157d0ec4420380e"
dependencies = [
 "bumpalo",
 "proc-macro2",
 "quote",
 "syn 2.0.117",
 "wasm-bindgen-shared",
]

[[package]]
name = "wasm-bindgen-shared"
version = "0.2.126"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "dc1b4cb0cc549fcf58d7dfc081778139b3d283a081644e833e84682ad71cea24"
dependencies = [
 "unicode-ident",
]

[[package]]
name = "wasmtime-internal-math"
version = "38.0.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3c1f0674f38cd7d014eb1a49ea1d1766cca1a64459e8856ee118a10005302e16"
dependencies = [
 "libm",
]
```
