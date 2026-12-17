# Interpretor — Project context archive

> Generated 2026-12-18 from `Projects/Interpretor`. Complete included text files are embedded below.

## Project metadata

- Name: `Interpretor`
- Greek sin: chi
- Era: IV — The Sins of the Finality
- Sin: Chi
- Subtitle: A Rust implementation of a small custom language, from token stream through semantic checks to direct AST execution.
- Description: Interpretor defines the .ihit language and implements a hand-written tokenizer, recursive-descent parser, AST, semantic analyzer, and runtime evaluator in Rust. The source includes declarations for functions, structs, and enums; scoped variables; expressions and operators; conditional and loop statements; and basic print and scan calls.
- GitHub repository: https://github.com/IhitplayzYT/Interpretor
- Technology stack: Rust, Recursive-descent parsing, AST interpreter, Static semantic analysis, Custom language design
- Source directory: `Projects/Interpretor/`
- Included readable files: 22 (235,437 bytes)
- Excluded paths/assets: 0 (0 bytes)

## Directory and file inventory

```text
Interpretor/
  .gitignore
  Cargo.lock
  Cargo.toml
  checklist.txt
  LICENSE
  Makefile
  README.md
  src/
  src/Ast.rs
  src/Codegen.rs
  src/Errors.rs
  src/Frontend.rs
  src/Helper.rs
  src/Ident_table.rs
  src/Interpret.rs
  src/Lexer_Tok.rs
  src/main.rs
  src/Parser.rs
  src/printer.rs
  src/Semantic_Analysis.rs
  src/Tokeniser.rs
  temp.rs
  test.ihit
```

## Pruned directories

Generated builds, dependency checkouts/caches, and runtime output directories are not embedded. Their paths and total on-disk sizes at archive time are listed here.
- `.git/` — pruned directory; 131,403 bytes across files.
- `target/` — pruned directory; 70,784,537 bytes across files.

## Dependency and build files

- `Cargo.toml`
- `Makefile`

## README documentation and usage

### `README.md`

# Interpretor

A custom programming language interpreter and compiler written in Rust. This project implements a complete compiler pipeline for the `.ihit` language, featuring lexical analysis, parsing, semantic analysis, and code generation.

## About

Interpretor is a compiler/interpreter for a custom programming language that supports:
- **Structs** - User-defined data structures
- **Functions** - First-class functions with parameters and return types
- **Control Flow** - If/else, while loops, for loops, break/continue
- **Basic Types** - int, float, string, bool
- **Operators** - Arithmetic, logical, bitwise, and comparison operators
- **Type System** - Static typing with type inference

The compiler pipeline consists of:
1. **Lexer** - Tokenizes source code
2. **Parser** - Builds Abstract Syntax Tree (AST)
3. **Semantic Analyzer** - Type checking and validation
4. **Code Generator** - Executes the compiled code

## Dependencies

- **Rust** (edition 2024)
- **once_cell** v1.21.3 - For lazy static initialization

## Installation

### From Source

1. Clone the repository:
```bash
git clone https://github.com/IhitplayzYT/Interpretor.git
cd Interpretor
```

2. Build the project:
```bash
cargo build --release
```

3. Install system-wide (optional):
```bash
sudo make install
```

### Using Cargo

```bash
cargo install --path .
```

## Usage

### Running a Program

```bash
# Run a .ihit file
./target/release/Interpretor path/to/file.ihit

# Or if installed system-wide
Interpretor path/to/file.ihit
```

### Using Makefile

```bash
# Build the project
make build

# Run the project
make run

# Install to system
make install

# Uninstall
make uninstall

# Clean build artifacts
make clean

# View all options
make help
```

## Language Syntax

### Variables

```ihit
let a = 10;
let mut b = 20;
let name = "hello";
let flag = true;
```

### Functions

```ihit
fn factorial(n: i64) -> i64 {
    let mut ret = n;
    let mut i = 1;
    while i <= n {
        ret *= i;
        if i == 5 {
            return ret;
        }
        i += 1;
    }
    return ret;
}
```

### Structs

```ihit
struct Person {
    name: String,
    age: int
};
```

### Control Flow

```ihit
// If-else
if condition {
    // code
} else {
    // code
}

// While loop
while condition {
    // code
}

// For loop
for i in 0..10 {
    println!("{}", i);
}
```

### Output

```ihit
println!("Hello, World!");
print!("No newline");
```

## Example Program

```ihit
struct x {
    name: String,
    age: int
};

fn factorial(n: i64) -> i64 {
    let mut ret = n;
    let mut i = 1;
    while i <= n {
        ret *= i;
        if i == 5 {
            return ret;
        }
        i += 1;
    }
    return ret;
}

fn main(x: int, z: float) {
    let a = 0;
    let b = 10;
    let y = "pls";
    for i in a..b {
        println!("{}:{}", i, factorial(i));
    }
}
```

Save this as `example.ihit` and run:
```bash
Interpretor example.ihit
```

## Development

### Building

```bash
# Debug build
cargo build

# Release build
cargo build --release
```

### Running Tests

```bash
cargo test
```

### Linting

```bash
cargo clippy
```

Note: The project has 172 clippy warnings which are acceptable and do not affect functionality.

## Project Structure

```
src/
├── Ast.rs              # Abstract Syntax Tree definitions
├── Codegen.rs          # Code generation and execution
├── Errors.rs           # Error types and handling
├── Frontend.rs         # Frontend API (lexer + parser + semantic analysis)
├── Helper.rs           # Helper utilities
├── Ident_table.rs      # Identifier table for symbol management
├── Interpret.rs        # Main interpreter API
├── Lexer_Tok.rs        # Lexer token definitions
├── Parser.rs           # Parser implementation
├── Semantic_Analysis.rs # Semantic analyzer
├── Tokeniser.rs        # Tokenizer/lexer
├── printer.rs          # AST printer utilities
└── main.rs             # Entry point
```

## License

GPL-3.0-only - See LICENSE file for details.

## Author

Ihit Acharya (2025)

## Excluded files and assets

Credential files, generated/cache/dependency directories, bulk logs/results, non-standard lockfiles, binary/non-UTF-8 files, and symlinks are inventoried here but not copied into this archive.
- `Cargo.lock` — generated data or dependency lockfile; 382 bytes

## Declared code symbols

The index below is extracted from source declarations; full source follows.

### `temp.rs`
- 1: `pub struct Semantilizer {`
- 11: `impl Semantilizer {`
- 12: `pub fn new() -> Self {`
- 24: `pub fn analyse(&mut self, code: &Code) -> Semantic_Ret<()> {`
- 40: `fn enter_scope(&mut self) {`
- 44: `fn exit_scope(&mut self) {`
- 48: `fn declare_varib(&mut self, name: String, type_: Type, mutable: bool) -> Semantic_Ret<()> {`
- 57: `fn get_varib(&self, name: &str) -> Semantic_Ret<(Type, bool)> {`
- 66: `fn update_varib(&mut self, name: &str) -> Semantic_Ret<()> {`
- 75: `pub fn save_declares(&mut self, decl: &Declare) -> Semantic_Ret<()> {`
- 109: `pub fn analyze_decl(&mut self, decl: &Declare) -> Semantic_Ret<()> {`
- 132: `pub fn analyze_stmt(&mut self, stmt: &Statmnt) -> Semantic_Ret<()> {`
- 305: `pub fn eval_type(&self, expr: &Expr) -> Semantic_Ret<Type> {`
- 467: `pub fn is_compatible(&self, t1: &Type, t2: &Type) -> bool {`
- 478: `pub fn check_bin_op_types(`

### `src/Ast.rs`
- 13: `pub mod AST {`
- 15: `pub type link<T> = Rc<RefCell<T>>;`
- 30: `pub enum Val{`
- 53: `pub enum Type{`
- 75: `pub enum BIN_OP{`
- 92: `pub enum UN_OP{`
- 116: `pub enum Expr{`
- 168: `pub enum EnumVars{`
- 195: `pub enum Declare{`
- 235: `pub enum Statmnt {`
- 285: `pub struct Code{`

### `src/Codegen.rs`
- 18: `pub mod Codegen {`
- 25: `static STDIO_FXNS: LazyLock<HashSet<&str>> = LazyLock::new(|| {`
- 30: `pub struct Codegen {`
- 37: `struct Env{`
- 45: `pub enum Val {`
- 56: `struct Scopes{`
- 60: `impl Display for Val{`
- 61: `fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {`
- 74: `impl Scopes{`
- 75: `fn new() -> Self{`
- 81: `fn push(&mut self) {`
- 85: `fn pop(&mut self) {`
- 89: `fn declare(&mut self,name: String,val: Val,mutable:bool) {`
- 93: `fn is_declared(&self,name:String) -> bool{`
- 97: `fn get(&self,name: String) -> CodegenReturn<Val>{`
- 106: `fn set(&mut self,name: String, new:Val) -> CodegenReturn<()>{`
- 127: `pub enum ControlFlow{`
- 134: `impl Env{`
- 135: `fn new() -> Self{`
- 145: `impl Codegen {`
- 147: `pub fn new() -> Self{`
- 154: `pub enum EnumVars{`
- 163: `pub fn register(&mut self,decl: &Declare) -> CodegenReturn<()> {`
- 200: `fn gen_vec() -> Vec<(String,Type,bool)>{`
- 208: `pub fn Exec(&mut self,code: &Code,clargs: CLI) -> CodegenReturn<bool>{`
- 243: `pub fn exec_block(&mut self,block: &Vec<Statmnt>) -> CodegenReturn<Val>{`
- 250: `pub fn exec_statmnt(&mut self,statmnt: &Statmnt) -> CodegenReturn<()>{`
- 351: `pub fn try_assign(&mut self,lhs:&Expr,bin_op:&Option<BIN_OP>,rhs:Val) -> CodegenReturn<()>{`
- 383: `pub fn get_field_val(val:&Val,name: &String) -> CodegenReturn<Val>{`
- 390: `pub fn set_field_val(val:&mut Val,expr:&Expr,name: &String,new: Val) -> CodegenReturn<()>{`
- 415: `pub fn traverse_root(root: &Expr) -> Option<String>{`
- 423: `pub fn is_truthy(v: &Val) -> bool {`
- 435: `pub fn try_bin_op(op: &BIN_OP,old: Val, new:Val) -> CodegenReturn<Val> {`
- 507: `pub fn bitwise_op(l:Val,r:Val,f: impl Fn(i64,i64) -> i64) -> CodegenReturn<Val>{`
- 516: `pub fn cmp_op(l:Val,r: Val,f: impl Fn(f64,f64) -> bool) -> CodegenReturn<Val>{`
- 526: `pub fn eval_expr(&mut self,expr:&Expr) -> CodegenReturn<Val>{`
- 745: `pub fn try_read(&mut self,arg: Expr,i:String) -> CodegenReturn<bool> {`
- 758: `pub fn parse_json_struct(bs: &Vec<u8>) -> CodegenReturn<(String,HashMap<String,Val>)>{`
- 799: `pub fn get_Val(x:&str) -> Val{`
- 844: `pub fn add(a: Val,b: f64) -> CodegenReturn<Val>{`

### `src/Errors.rs`
- 13: `pub mod Err{`
- 23: `pub type Parser_ret<T> = Result<T,ParserError>;`
- 32: `pub type Semantic_Ret<T> = Result<T,Semantic_err>;`
- 41: `pub type CodegenReturn<T> = Result<T,CodegenError>;`
- 56: `pub enum CodegenError{`
- 84: `pub enum Semantic_err{`
- 98: `pub enum InterpretorError{`
- 104: `pub type InterpretorReturn<T> = Result<T,InterpretorError>;`
- 120: `pub enum ParserError{`
- 127: `pub enum ERROR{`
- 134: `impl ParserError{`
- 143: `fn show(&mut self) {`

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

### `src/Ident_table.rs`
- 12: `pub mod Ident{`

### `src/Interpret.rs`
- 13: `pub mod interpretor{`
- 30: `pub struct Interpretor{`
- 37: `impl Interpretor{`
- 48: `pub fn new() -> Self{`
- 52: `pub fn Run(&mut self) -> InterpretorReturn<bool>{`

### `src/Lexer_Tok.rs`
- 13: `pub mod Lex_Tok {`
- 27: `pub enum LTOK {`

### `src/main.rs`
- 13: `mod Ast;`
- 14: `mod Errors;`
- 15: `mod Frontend;`
- 16: `mod Helper;`
- 17: `mod Ident_table;`
- 18: `mod Interpret;`
- 19: `mod Lexer_Tok;`
- 20: `mod Parser;`
- 21: `mod Semantic_Analysis;`
- 22: `mod Tokeniser;`
- 23: `mod Codegen;`
- 24: `mod printer;`
- 28: `fn main() {`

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
- 445: `fn eval_let(&mut self) -> Parser_ret<Statmnt> {`
- 487: `fn eval_const(&mut self) -> Parser_ret<Statmnt> {`
- 531: `fn eval_if_else(&mut self) -> Parser_ret<Statmnt>{`
- 573: `fn eval_for(&mut self) -> Parser_ret<Statmnt>{`
- 602: `fn eval_while(&mut self) -> Parser_ret<Statmnt> {`
- 622: `fn eval_loop(&mut self) -> Parser_ret<Statmnt>{`
- 652: `fn eval_return(&mut self) -> Parser_ret<Statmnt> {`
- 670: `fn eval_tuple_types(&mut self) -> Parser_ret<Vec<Type>>{`
- 694: `fn eval_statmnt(&mut self) -> Parser_ret<Statmnt>{`
- 731: `fn eval_block(&mut self) -> Parser_ret<Vec<Statmnt>>{`
- 753: `fn eval_assign(&mut self) -> Parser_ret<Statmnt> {`
- 778: `fn match_assignment(&mut self) -> Option<Option<BIN_OP>>{`
- 836: `fn eval_expr(&mut self) -> Parser_ret<Expr>{`
- 848: `fn eval_logical_or(&mut self) -> Parser_ret<Expr>{`
- 867: `fn eval_logical_and(&mut self) -> Parser_ret<Expr>{`
- 885: `fn eval_bit_or(&mut self) -> Parser_ret<Expr>{`
- 903: `fn eval_bit_caret(&mut self) -> Parser_ret<Expr>{`
- 921: `fn eval_bit_and(&mut self) -> Parser_ret<Expr>{`
- 939: `fn eval_equality(&mut self) -> Parser_ret<Expr>{`
- 958: `fn match_eq_neq(&mut self) -> Option<BIN_OP>{`
- 978: `fn eval_comparator(&mut self) -> Parser_ret<Expr>{`
- 997: `fn match_comparison(&mut self) -> Option<BIN_OP>{`
- 1015: `fn eval_shift(&mut self) -> Parser_ret<Expr>{`
- 1034: `fn match_shift(&mut self) -> Option<BIN_OP>{`
- 1052: `fn parse_term(&mut self) ->Parser_ret<Expr>{`
- 1071: `fn match_signedness(&mut self) -> Option<BIN_OP>{`
- 1088: `fn parse_factor(&mut self) -> Parser_ret<Expr>{`
- 1108: `fn match_factor_op(&mut self) -> Option<BIN_OP>{`
- 1126: `fn eval_unary(&mut self) -> Parser_ret<Expr>{`
- 1169: `fn eval_fxn_call(&mut self) -> Parser_ret<Expr>{`
- 1221: `fn eval_args(&mut self) -> Parser_ret<Vec<Expr>> {`
- 1245: `fn eval_primary(&mut self) -> Parser_ret<Expr> {`
- 1268: `fn parse_struct_fields(&mut self) -> Parser_ret<Vec<(String,Expr)>> {`

### `src/printer.rs`
- 13: `pub mod printer{`
- 18: `pub trait Components{`
- 19: `fn print(&self);`
- 24: `impl Components for Lexer{`
- 25: `fn print(&self){`
- 113: `impl Components for Parser{`
- 114: `fn print(&self) {`
- 120: `fn print_decl(decl: &Declare, indent: usize) {`
- 182: `fn print_statement(stmt: &Statmnt, indent: usize, is_last: bool) {`
- 306: `fn print_expression(expr: &Expr, indent: usize, extra_prefix: &str) {`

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

### `.gitignore`

- 8 bytes; 1 lines; SHA-256 `44c92e3a70ad3307b7056871c2bdb096d8bfa9373f5bf06a79bb6324a20ff2fb`.

```text
/target
```

### `Cargo.toml`

- 127 bytes; 7 lines; SHA-256 `c69b5f6d13afbc968de74c8e3958d30ac038c31f20e6fc50409097e3e025f157`.

```toml
[package]
name = "Interpretor"
version = "0.1.0"
edition = "2024"
license = "GPL-3.0-only"
[dependencies]
once_cell = "1.21.3"
```

### `checklist.txt`

- 1,408 bytes; 77 lines; SHA-256 `e9c841ec1e721db7ae14c82e46d60408c6bd6620acee0946c6ae3fd80c1299ba`.

```text
LET               ...           
MUT               ...   
MUT_ref           ...     
CONST             ...     
IF                ...     
ELSE              ...     
WHILE             ...     
LOOP              ...     
FOR               ...    
IN                ...     
RANGE             ...     
FN                ...     
BREAK             ...     
CONTINUE          ...     
RETURN            ...     
IDENT(String)     ...  
STRING(String) 
INT(i64)       
FLOAT(f64)     
BOOL(bool)     
PLUS           
MINUS          
DIV            
MODULO         
STAR           
POW            
ASSGN          
EQ             
LT_EQ          
GT_EQ          
N_EQ           
LT             
GT             
S_PLUS         
S_MINUS        
S_MULT         
S_DIV          
S_MOD          
S_AMP          
S_PIPE         
S_CARET        
S_LSHIFT       
S_RSHIFT       
INCR           
DECR           
RSHIFT         
LSHIFT         
AMP            
CARET          
PIPE           
TILDA          
ANDAND         
OROR           
BANG           
LBRACE         
RBRACE         
LBRACK         
RBRACK         
LPAREN         
RPAREN         
SEMICOLON      
DOT            
COLON          
COMMA          
NULL           
TRUE           
FALSE          
EOF            
QUOTE          
DQUOTE         
ARROW          
INT_TYPE       
FLOAT_TYPE     
STRING_TYPE    
BOOL_TYPE      
STRUCT         
ENUM           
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

### `Makefile`

- 1,454 bytes; 63 lines; SHA-256 `56b10d6852206cf78658f9bdaf7ed0d0d4faa42323fbd8519a93692b5b0b5a7d`.

```text
BIN_NAME := Interpretor 
PROFILE ?= release
TARGET_DIR := target/$(PROFILE)
BIN := $(TARGET_DIR)/$(BIN_NAME)

PREFIX ?= /usr/local
BINDIR := $(PREFIX)/bin
DEST := $(BINDIR)/$(BIN_NAME)

CARGO := cargo
.DEFAULT_GOAL := help


build:
	@echo "[*] Building ($(PROFILE))..."
	$(CARGO) build $(if $(filter $(PROFILE),release),--release,)

run:
	@echo "[*] Running..."
	$(CARGO) run

install: build
	@echo "[*] Installing to $(DEST)"
	install -Dm755 $(BIN) $(DEST)

reinstall: uninstall install

uninstall:
	@echo "[*] Removing $(DEST)"
	rm -f $(DEST)

clean:
	@echo "[*] Cleaning..."
	$(CARGO) clean

strip: build
	@echo "[*] Stripping binary..."
	strip $(BIN)

info:
	@echo "BIN_NAME = $(BIN_NAME)"
	@echo "PROFILE  = $(PROFILE)"
	@echo "BIN      = $(BIN)"
	@echo "DEST     = $(DEST)"

help:
	@echo ""
	@echo "Targets:"
	@echo "  make build        - build binary (PROFILE=debug/release)"
	@echo "  make run          - run project"
	@echo "  make install      - install to $(DEST)"
	@echo "  make uninstall    - remove installed binary"
	@echo "  make reinstall    - uninstall + install"
	@echo "  make clean        - clean build artifacts"
	@echo "  make strip        - strip binary (reduce size)"
	@echo "  make info         - show resolved variables"
	@echo ""
	@echo "Overrides:"
	@echo "  PROFILE=debug     - debug build"
	@echo "  PREFIX=/usr       - change install location"
	@echo ""

.PHONY: build run install uninstall reinstall clean strip help info
```

### `README.md`

- 4,095 bytes; 238 lines; SHA-256 `5b371e7439fc456a48f474011c865041322379b2005e144ff3402dfeda8e28dc`.

````md
# Interpretor

A custom programming language interpreter and compiler written in Rust. This project implements a complete compiler pipeline for the `.ihit` language, featuring lexical analysis, parsing, semantic analysis, and code generation.

## About

Interpretor is a compiler/interpreter for a custom programming language that supports:
- **Structs** - User-defined data structures
- **Functions** - First-class functions with parameters and return types
- **Control Flow** - If/else, while loops, for loops, break/continue
- **Basic Types** - int, float, string, bool
- **Operators** - Arithmetic, logical, bitwise, and comparison operators
- **Type System** - Static typing with type inference

The compiler pipeline consists of:
1. **Lexer** - Tokenizes source code
2. **Parser** - Builds Abstract Syntax Tree (AST)
3. **Semantic Analyzer** - Type checking and validation
4. **Code Generator** - Executes the compiled code

## Dependencies

- **Rust** (edition 2024)
- **once_cell** v1.21.3 - For lazy static initialization

## Installation

### From Source

1. Clone the repository:
```bash
git clone https://github.com/IhitplayzYT/Interpretor.git
cd Interpretor
```

2. Build the project:
```bash
cargo build --release
```

3. Install system-wide (optional):
```bash
sudo make install
```

### Using Cargo

```bash
cargo install --path .
```

## Usage

### Running a Program

```bash
# Run a .ihit file
./target/release/Interpretor path/to/file.ihit

# Or if installed system-wide
Interpretor path/to/file.ihit
```

### Using Makefile

```bash
# Build the project
make build

# Run the project
make run

# Install to system
make install

# Uninstall
make uninstall

# Clean build artifacts
make clean

# View all options
make help
```

## Language Syntax

### Variables

```ihit
let a = 10;
let mut b = 20;
let name = "hello";
let flag = true;
```

### Functions

```ihit
fn factorial(n: i64) -> i64 {
    let mut ret = n;
    let mut i = 1;
    while i <= n {
        ret *= i;
        if i == 5 {
            return ret;
        }
        i += 1;
    }
    return ret;
}
```

### Structs

```ihit
struct Person {
    name: String,
    age: int
};
```

### Control Flow

```ihit
// If-else
if condition {
    // code
} else {
    // code
}

// While loop
while condition {
    // code
}

// For loop
for i in 0..10 {
    println!("{}", i);
}
```

### Output

```ihit
println!("Hello, World!");
print!("No newline");
```

## Example Program

```ihit
struct x {
    name: String,
    age: int
};

fn factorial(n: i64) -> i64 {
    let mut ret = n;
    let mut i = 1;
    while i <= n {
        ret *= i;
        if i == 5 {
            return ret;
        }
        i += 1;
    }
    return ret;
}

fn main(x: int, z: float) {
    let a = 0;
    let b = 10;
    let y = "pls";
    for i in a..b {
        println!("{}:{}", i, factorial(i));
    }
}
```

Save this as `example.ihit` and run:
```bash
Interpretor example.ihit
```

## Development

### Building

```bash
# Debug build
cargo build

# Release build
cargo build --release
```

### Running Tests

```bash
cargo test
```

### Linting

```bash
cargo clippy
```

Note: The project has 172 clippy warnings which are acceptable and do not affect functionality.

## Project Structure

```
src/
├── Ast.rs              # Abstract Syntax Tree definitions
├── Codegen.rs          # Code generation and execution
├── Errors.rs           # Error types and handling
├── Frontend.rs         # Frontend API (lexer + parser + semantic analysis)
├── Helper.rs           # Helper utilities
├── Ident_table.rs      # Identifier table for symbol management
├── Interpret.rs        # Main interpreter API
├── Lexer_Tok.rs        # Lexer token definitions
├── Parser.rs           # Parser implementation
├── Semantic_Analysis.rs # Semantic analyzer
├── Tokeniser.rs        # Tokenizer/lexer
├── printer.rs          # AST printer utilities
└── main.rs             # Entry point
```

## License

GPL-3.0-only - See LICENSE file for details.

## Author

Ihit Acharya (2025)
````

### `src/Ast.rs`

- 6,231 bytes; 289 lines; SHA-256 `babf0a7e43eda787e478a9cea144eacf14e168f5aeb5dfc19fbdfec78948f109`.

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

- 35,020 bytes; 863 lines; SHA-256 `bf357bf03e2bfc2b4aa3786481c6262998a02eaae8285793533ef229df949944`.

```rust
// SPDX-License-Identifier: GPL-3.0-only
//
// Copyright (C) 2025 Ihit Acharya
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, version 3.

//    Tokeniser.rs    //
// Contains the code for the Codegenerator

#![allow(
    non_camel_case_types,
    non_snake_case,
    non_upper_case_globals,
    dead_code
)]
pub mod Codegen {
    use crate::{Ast::AST::{BIN_OP, Code, Declare, EnumVars, Expr, Statmnt, Type, UN_OP}, Errors::Err::CodegenReturn, Helper::Main::CLI};
    use core::panic;
    use std::{collections::HashMap, fmt::Display, io};
    use crate::Errors::Err::*;
    use std::collections::HashSet;
    use std::sync::LazyLock;
    static STDIO_FXNS: LazyLock<HashSet<&str>> = LazyLock::new(|| {
    HashSet::from(["print","println","log","Print","Log","Println","Scan","Scanf","Scanln","scan","scanf"])
});

    #[derive(Debug,Clone)]
    pub struct Codegen {
        env: Env
        // TODO: Add maybe return value that the Exec fn may return to signal a fn main() -> int{}
        // FIXME:
    }

    #[derive(Debug,Clone)]
    struct Env{
       scopes: Scopes,
       func : HashMap<String,Declare> ,
       dtypes: HashMap<String,Vec<(String,Type)>>
    }


    #[derive(Debug,Clone,PartialEq)]
    pub enum Val {
    Int(i64),
    Float(f64),
    String(String),
    Bool(bool),
    Null,
    Custom(String,HashMap<String,Val>),
    }


    #[derive(Debug,Clone)]
    struct Scopes{
        scope: Vec<HashMap<String,(Val,bool)>>    
    }

    impl Display for Val{
     fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        match self{
        Val::Int(x) => {write!(f,"{x}")},
        Val::Float(x) => {write!(f,"{x}")},
        Val::String(x) =>  {write!(f,"{x}")},
        Val::Bool(x) =>  {write!(f,"{x}")},
        Val::Custom(x,_) =>  {write!(f,"<Object {x}>")},
        Val::Null =>  {write!(f,"Null")},
        }
     }

    }

    impl Scopes{ 
        fn new() -> Self{
           Self{
               scope:vec![HashMap::new()]
           }
        }

        fn push(&mut self) {
            self.scope.push(HashMap::new());
        }

        fn pop(&mut self) {
            self.scope.pop();
        }

        fn declare(&mut self,name: String,val: Val,mutable:bool) {
            self.scope.last_mut().unwrap().insert(name, (val,mutable));
        }

        fn is_declared(&self,name:String) -> bool{
           self.scope.iter().rev().any(|x| { x.contains_key(&name)}) 
        }

        fn get(&self,name: String) -> CodegenReturn<Val>{
          for i in self.scope.iter().rev(){
            if let Some((ret,_)) = i.get(&name){
                return Ok(ret.clone());
            }
          } 
          Err(CodegenError::UndefinedVariable(name))
        }

        fn set(&mut self,name: String, new:Val) -> CodegenReturn<()>{
            for i in self.scope.iter_mut().rev(){
                if let Some((old,mutable)) = i.get_mut(&name) {
                    if !*mutable {
                        return Err(CodegenError::ImmutableVariable(name));
                    }
                    *old = new;
                    return Ok(());
                }

            }
            Err(CodegenError::UndefinedVariable(name))
        }



    } 



    #[derive(Debug,Clone)]
        pub enum ControlFlow{
        Return(Val),
        Break,
        Continue    
        }


        impl Env{
            fn new() -> Self{
                Self{
                    scopes: Scopes::new(),
                    func: HashMap::new(),
                    dtypes: HashMap::new(),
                }
            }
        }


    impl Codegen {

    pub fn new() -> Self{
        Self{
            env: Env::new()
        }
    }

/*
    pub enum EnumVars{
        Single(String),                     // res::error;
        Tuple(String,Vec<Type>),            // Res::ok(i32,f64);
        Struct(String,Vec<(String,Type)>),  // Res::Ok { val : i32 };

    }
*/


    pub fn register(&mut self,decl: &Declare) -> CodegenReturn<()> {
        match decl{
            Declare::Function {name,..} => {
                self.env.func.insert(name.clone(),decl.clone());
            },
            Declare::Struct { name,fields} => {
                self.env.dtypes.insert(name.clone(), fields.clone());
            },
            Declare::Enum { name, variations } => {
                let mut v = Vec::new();                
                variations.iter().for_each(| x| {
                    match x{
                        EnumVars::Single(a) => {
                            v.push((a.to_string(),Type::NULL));
                            self.env.dtypes.insert(a.to_string(),vec![]);
                        },
                        EnumVars::Struct(a, b) =>  {
                            v.push((a.to_string(),Type::NULL));
                            self.env.dtypes.insert(a.to_string(), b.to_vec());

                        },
                        EnumVars::Tuple(a, b) =>  {
                            v.push((a.to_string(),Type::NULL));
                            let f = b.iter().enumerate().map(|(i,t)| (i.to_string(),t.clone())).collect();
                            self.env.dtypes.insert(a.to_string(), f);
                        },
                    }
                });

                self.env.dtypes.insert(name.clone(), v);

            },

        }
        Ok(())
    }

    fn gen_vec() -> Vec<(String,Type,bool)>{
        let mut ret = Vec::new();
        for i in 0..256{
            ret.push((i.to_string(),Type::STRING,false));
        }
        ret
    }

    pub fn Exec(&mut self,code: &Code,clargs: CLI) -> CodegenReturn<bool>{
            let vec = Self::gen_vec();
            clargs.env_var.iter().for_each(|(a,b)| {
                self.env.scopes.declare(a.to_string(), Self::get_Val(b), false);
            });
            self.register(&Declare::Function { name: "println".to_string(), rtype: None,args: vec.clone() , body: vec![] })?;  
            self.register(&Declare::Function { name: "Println".to_string(), rtype: None,args: vec.clone() , body: vec![] })?;  
            self.register(&Declare::Function { name: "Print".to_string(), rtype: None,args: vec.clone() , body: vec![] })?;  
            self.register(&Declare::Function { name: "print".to_string(), rtype: None,args: vec.clone() , body: vec![] })?;  
            self.register(&Declare::Function { name: "log".to_string(), rtype: None,args: vec.clone() , body: vec![] })?;  
            self.register(&Declare::Function { name: "Log".to_string(), rtype: None,args: vec.clone() , body: vec![] })?;  
            self.register(&Declare::Function { name: "Scan".to_string(), rtype: None,args: vec.clone() , body: vec![] })?;  
            self.register(&Declare::Function { name: "scan".to_string(), rtype: None,args :vec.clone() , body: vec![] })?;  
            self.register(&Declare::Function { name: "Scanf".to_string(), rtype: None,args :vec.clone() , body: vec![] })?;  
            self.register(&Declare::Function { name: "scanf".to_string(), rtype: None,args: vec.clone() , body: vec![] })?;  
            self.register(&Declare::Function { name: "Scanln".to_string(), rtype: None,args: vec.clone() , body: vec![] })?;  
        for decl in &code.Program{
            self.register(decl)?;
        }        

        let _start = self.env.func.get("main").ok_or_else(|| CodegenError::FunctionNotFound("main".to_string()))?.clone();
        if let Declare::Function {body ,..} = _start{
        let fn_body = body.clone();
        self.env.scopes.push();
        match self.exec_block(&fn_body) {
            Ok(_) |  Err(CodegenError::ControlFault(ControlFlow::Return(_))) => {},
            Err(e) => return Err(e),
        }
        self.env.scopes.pop();
        }
        Ok(true)    
    }
    


    pub fn exec_block(&mut self,block: &Vec<Statmnt>) -> CodegenReturn<Val>{
        for x in block{
            self.exec_statmnt(x)?;
        }
        Ok(Val::Null)
    }

    pub fn exec_statmnt(&mut self,statmnt: &Statmnt) -> CodegenReturn<()>{
        match statmnt{
            Statmnt::Let { name, mutable, value,..} => {
                let val = self.eval_expr(value)?;
                self.env.scopes.declare(name.clone(), val, *mutable);
            },
            Statmnt::Assignment { target, op, val } => {
                let value = self.eval_expr(val)?;
                self.try_assign(target,op,value)?;
            },
            // TODO: FIXME:
            Statmnt::If { cond, then_branch, else_branch } => {
                let cbool = self.eval_expr(cond)?;
                self.env.scopes.push();
                if Self::is_truthy(&cbool){
                    for s in then_branch { self.exec_statmnt(s)?; }
                }else if let Some(branch) = else_branch{
                    for s in branch { self.exec_statmnt(s)?; }
                    }
                self.env.scopes.pop();



            },
            Statmnt::For { var_name, lb, rb, body } => {
                let (l,r) = (self.eval_expr(lb)?,self.eval_expr(rb)?);
                let (l,r) = match (l,r) {
                    (Val::Int(a),Val::Int(b)) => (a,b),
                    _ => return Err(CodegenError::TypeError("For loops only allow <INT> TYPE".to_string()))
                };
                for idx in l..r {
                    self.env.scopes.push();
                    self.env.scopes.declare(var_name.clone(), Val::Int(idx), false);
                    match self.exec_block(body){
                        Ok(_) => {},
                        Err(CodegenError::ControlFault(ControlFlow::Continue)) => {self.env.scopes.pop();continue;},
                        Err(CodegenError::ControlFault(ControlFlow::Break)) => {self.env.scopes.pop();break;},
                        Err(e) => {self.env.scopes.pop();return Err(e);}
                    }
                    self.env.scopes.pop();
                }


            },
            Statmnt::Loop { body } => {
            loop {
                self.env.scopes.push();
                match self.exec_block(body){
                    Ok(_) => {},
                    Err(CodegenError::ControlFault(ControlFlow::Continue)) => {self.env.scopes.pop();continue;},
                    Err(CodegenError::ControlFault(ControlFlow::Break)) => {self.env.scopes.pop();break;},
                    Err(e) => {self.env.scopes.pop();return Err(e);}

                }
                self.env.scopes.pop();
            }
            },
            Statmnt::While { cond, body } => {
                loop {
                let cbool = self.eval_expr(cond)?;
                if !Self::is_truthy(&cbool) {
                    break;
                }
                self.env.scopes.push();
                match self.exec_block(body){
                    Ok(_) => {},
                    Err(CodegenError::ControlFault(ControlFlow::Continue)) => {self.env.scopes.pop();continue;},
                    Err(CodegenError::ControlFault(ControlFlow::Break)) => {self.env.scopes.pop();break;},
                    Err(e) => {self.env.scopes.pop();return Err(e);}

                }
                self.env.scopes.pop();

                }

            },
            Statmnt::Return(v) => {
                let val = match v {
                    Some(e) => self.eval_expr(e)?,
                    None => Val::Null
                };
                return Err(CodegenError::ControlFault(ControlFlow::Return(val)));
            },
            Statmnt::Break => return Err(CodegenError::ControlFault(ControlFlow::Break)),
            Statmnt::Continue => return Err(CodegenError::ControlFault(ControlFlow::Continue)),
            Statmnt::Block(blk ) => {
            self.env.scopes.push();
            let r = self.exec_block(blk);
            self.env.scopes.pop();
            r?;
            },
            Statmnt::Expr(e) => {self.eval_expr(e)?;},
        }


        Ok(())
    }




    pub fn try_assign(&mut self,lhs:&Expr,bin_op:&Option<BIN_OP>,rhs:Val) -> CodegenReturn<()>{
        match lhs {
            Expr::Ident(x) => {
                let fin = if let Some(bop) = bin_op {
                    let cur = self.env.scopes.get(x.clone())?;
                    Self::try_bin_op(bop,cur,rhs)?
                }else{ 
                    rhs
                };
                self.env.scopes.set(x.clone(), fin)?;
            },
            Expr::Field_access { obj, field } => {
                let member = Self::traverse_root(obj).ok_or(CodegenError::InvalidAssignment)?;
                let mut cstm_val = self.env.scopes.get(member.clone())?;
                let fin_rhs = if let Some(bop) = bin_op{
                    let cur = Self::get_field_val(&cstm_val,field)?;
                    Self::try_bin_op(bop,cur,rhs)?
                } else{
                    rhs
                };

                Self::set_field_val(&mut cstm_val,obj,field,fin_rhs)?; // Updates the struct
                self.env.scopes.set(member.clone(), cstm_val)?;   // Updates our scopes[This scopes has members of structs also[..Flattened memory for faster serach in a scope]]

            }
            _ => {}
        };


        Ok(())
    }

    pub fn get_field_val(val:&Val,name: &String) -> CodegenReturn<Val>{
        match val{
            Val::Custom(_,f) => f.get(name).cloned().ok_or_else(|| CodegenError::NoFieldOnType(name.to_string(),"<Object>".to_string())),
            _ => Err(CodegenError::Custom("Can't access non-object's fields".to_string()))
        }
    }

    pub fn set_field_val(val:&mut Val,expr:&Expr,name: &String,new: Val) -> CodegenReturn<()>{
        match expr{
            Expr::Ident(_) => {
                if let Val::Custom(_, s_fields) = val{
                    s_fields.insert(name.to_string(), new);
                    Ok(())      
                }else{
                    Err(CodegenError::Custom(name.to_string()))
                }
            },
            Expr::Field_access { obj, field } => {
                if let Val::Custom(_,s_fields ) = val {
                    let inner = s_fields.get_mut(field).ok_or_else(|| {CodegenError::NoFieldOnType(field.to_string(), name.to_string())})?;
                    Self::set_field_val(inner, obj, name, new)
                }else{
                    Err(CodegenError::TypeError("Can't access non-object fields".to_string()))
                } 
            },
            _ => Err(CodegenError::TypeError("Can't assign to non-object fields".to_string()))


        }

    }

    pub fn traverse_root(root: &Expr) -> Option<String>{
        match root {
            Expr::Ident(x) => Some(x.clone()), 
            Expr::Field_access { obj, .. } => {Self::traverse_root(obj)},
            _ => None
        }
    }

    pub fn is_truthy(v: &Val) -> bool {
        match v {
           Val::Bool(true) => true,
           Val::Custom(_,f) => !f.is_empty(),
           Val::Int(x) => *x != 0,
           Val::Float(y) => *y != 0.0,
           Val::String(z) => z.len() > 0,
           _ => false
        }
    }


    pub fn try_bin_op(op: &BIN_OP,old: Val, new:Val) -> CodegenReturn<Val> {
       match op {
        BIN_OP::Add => match (old,new) {
            (Val::Int(a),Val::Int(b)) => Ok(Val::Int(a+b)),
            (Val::Float(a),Val::Float(b)) => Ok(Val::Float(a+b)),
            (Val::String(a),Val::String(b)) => Ok(Val::String(a+&b)),
            (l,r) => Err(CodegenError::IncompatibleTypes(format!("{l:?}"), format!("{r:?}"))),
        },
        BIN_OP::Sub => match (old,new) {
            (Val::Int(a),Val::Int(b)) => Ok(Val::Int(a-b)),
            (Val::Float(a),Val::Float(b)) => Ok(Val::Float(a-b)),
            (l,r) => Err(CodegenError::IncompatibleTypes(format!("{l:?}"), format!("{r:?}"))),

        },BIN_OP::Mul => match (old,new) {
            (Val::Int(a),Val::Int(b)) => Ok(Val::Int(a*b)),
            (Val::Float(a),Val::Float(b)) => Ok(Val::Float(a*b)),
            (Val::String(z),Val::Int(cnt)) => Ok(Val::String(z.repeat(cnt as usize))),
            (l,r) => Err(CodegenError::IncompatibleTypes(format!("{l:?}"), format!("{r:?}"))),
        },BIN_OP::Div => match (old,new) {
            (Val::Int(a),Val::Int(b)) => {
                if b != 0 { 
                   return Ok(Val::Int(a/b));
                }
                Err(CodegenError::DivideByZero)
            },
            (Val::Float(a),Val::Float(b)) => {
                if b != 0.0 { 
                    return Ok(Val::Float(a/b));
                }
                Err(CodegenError::DivideByZero)
                 
            },
            (l,r) => Err(CodegenError::IncompatibleTypes(format!("{l:?}"), format!("{r:?}"))),
        },BIN_OP::Mod => match (old,new) {
            (Val::Int(a),Val::Int(b)) => {
                if b == 0 {
                    return Err(CodegenError::DivideByZero);
                }
                return Ok(Val::Int(a%b));
            },
            (l,r) => Err(CodegenError::IncompatibleTypes(format!("{l:?}"), format!("{r:?}"))),
        },
        BIN_OP::Pow =>  match (old,new) {
            (Val::Int(a),Val::Int(b)) => Ok(Val::Int(a.pow(b as u32))),
            (l,r) => Err(CodegenError::IncompatibleTypes(format!("{l:?}"), format!("{r:?}"))),
        },
        BIN_OP::Eq => Ok(Val::Bool(old == new)),
        BIN_OP::N_eq => Ok(Val::Bool(old != new)),
        BIN_OP::Gt => Self::cmp_op(old,new,|a,b| a > b),
        BIN_OP::Lt => Self::cmp_op(old,new,|a,b| a < b),
        BIN_OP::Gt_eq => Self::cmp_op(old,new,|a,b| a >= b),
        BIN_OP::Lt_eq => Self::cmp_op(old,new,|a,b| a <= b),
        BIN_OP::Pipe => Self::bitwise_op(old,new,|a,b| {a | b}),
        BIN_OP::Xor => Self::bitwise_op(old,new,|a,b| {a ^ b}),
        BIN_OP::Amp => Self::bitwise_op(old,new,|a,b| {a & b}),
        BIN_OP::Lshift => Self::bitwise_op(old,new,|a,b| {a << b}),
        BIN_OP::Rshift => Self::bitwise_op(old,new,|a,b| {a >> b}),
        BIN_OP::Or => match (old,new) {
            (Val::Bool(x),Val::Bool(y)) => Ok(Val::Bool(x || y)),
            (x,y) => Err(CodegenError::IncompatibleTypes(x.to_string(), y.to_string()))
        },
        BIN_OP::And => match (old,new) {
            (Val::Bool(x),Val::Bool(y)) => Ok(Val::Bool(x && y)),
            (x,y) => Err(CodegenError::IncompatibleTypes(x.to_string(), y.to_string()))
        },

       } 
        


    }

    pub fn bitwise_op(l:Val,r:Val,f: impl Fn(i64,i64) -> i64) -> CodegenReturn<Val>{
        match (l,r) {
            (Val::Int(x),Val::Int(y)) => {Ok(Val::Int(f(x,y)))},
            (Val::Bool(x),Val::Bool(y)) => {Ok(Val::Bool((f(x as i64,y as i64) & 1) == 1))}
            (x,y) => Err(CodegenError::IncompatibleTypes(x.to_string(), y.to_string()))
        }

    }

    pub fn cmp_op(l:Val,r: Val,f: impl Fn(f64,f64) -> bool) -> CodegenReturn<Val>{
        let (a,b) = match (l,r) {
            (Val::Int(c),Val::Int(d)) => ( c as f64, d as f64),
            (Val::Float(c),Val::Float(d)) => (c, d),
            (x,y) => {return Err(CodegenError::IncompatibleTypes(format!("{x:?}"), format!("{y:?}")))},
        };
        Ok(Val::Bool(f(a,b)))

    }

    pub fn eval_expr(&mut self,expr:&Expr) -> CodegenReturn<Val>{
        match expr {
            Expr::Bool(x) => Ok(Val::Bool(*x)),
            Expr::Int(x) => Ok(Val::Int(*x)),
            Expr::Float(x) => Ok(Val::Float(*x)),
            Expr::String(x) => Ok(Val::String(x.to_string())),
            Expr::Null => Ok(Val::Null),
            Expr::Ident(name) => self.env.scopes.get(name.to_string()),
            Expr::Binary_op { op, left, right } => {
                let (l,r) = (self.eval_expr(left)?,self.eval_expr(right)?);
                Self::try_bin_op(op, l, r)
            },Expr::Postdecr(x) => {
                let old= self.env.scopes.get(x.to_string() )?;
                let new = Self::add(old.clone(), -1.0)?;
                self.env.scopes.set(x.to_string(), new)?;
                Ok(old)
            },Expr::Predecr(x) => {
                let old= self.env.scopes.get(x.to_string() )?;
                let new = Self::add(old.clone(), -1.0)?;
                self.env.scopes.set(x.to_string(), new.clone())?;
                Ok(new)
            },Expr::Postincr(x) => {
                let old= self.env.scopes.get(x.to_string() )?;
                let new = Self::add(old.clone(), 1.0)?;
                self.env.scopes.set(x.to_string(), new)?;
                Ok(old)
            },Expr::Preincr(x) => {
                let old= self.env.scopes.get(x.to_string() )?;
                let new = Self::add(old.clone(), 1.0)?;
                self.env.scopes.set(x.to_string(), new.clone())?;
                Ok(new)
            },
            Expr::Unary_op { op, operand } => {
                let x = self.eval_expr(operand)?;
                match op {
                    UN_OP::Bang => {
                        match x {
                            Val::Bool(y) => Ok(Val::Bool(!y)),
                            t => Err(CodegenError::IncompatibleTypes(t.to_string(), "Bool".to_string()))
                        }
                    },
                    UN_OP::Tilda => {
                        match x {
                            Val::Int(y) => Ok(Val::Int(!y)),
                            t => Err(CodegenError::IncompatibleTypes(t.to_string(), "Bool".to_string()))
                        }
                    
                    },
                    UN_OP::Neg => {
                        match x {
                            Val::Float(y) => Ok(Val::Float(-y)),
                            Val::Int(y) => Ok(Val::Int(-y)),
                            Val::Bool(y) => Ok(Val::Bool(!y)),
                            t => Err(CodegenError::IncompatibleTypes(t.to_string(), "Bool".to_string()))
                        }
                    },
                    

                }
            },
            Expr::Struct_enum_init { name, fields } => {
                let mut fmap = HashMap::new();
                for (f,expression) in fields{
                    fmap.insert(f.to_string(),self.eval_expr(expression)?);
                }

                Ok(Val::Custom(name.clone(),fmap))

            },

            Expr::Fxn_call { name, args } => {
                let mut args = args.clone();
                match name.as_str(){
                    "Println" | "println" | "log" | "Log" => {
                        if let Ok(Val::String(fmt)) = self.eval_expr(&args[0]){
                           let _ = args.iter_mut().map(|f| self.eval_expr(f).unwrap_or(Val::Null));
                           let mut segments = fmt.split("{}");
                            let xos:Vec<&str> = segments.by_ref().collect();
                           let mut ret = "".to_string();
                           for (i,part) in xos.iter().enumerate(){
                                ret.push_str(part);
                                if let Some(arg) = args.get(i+1){
                                    let val = self.eval_expr(arg)?;
                                    match val {
                                        Val::Bool(x) => ret.push_str(&x.to_string()),
                                        Val::Int(x) => ret.push_str(&x.to_string()),
                                        Val::String(x) => ret.push_str(&x),
                                        Val::Float(x) => ret.push_str(&x.to_string()),
                                        Val::Null => ret.push_str("None"),
                                        Val::Custom(x,y) => {
                                            ret.push_str("<Object ");
                                            ret.push_str(&x);
                                            ret.push_str("{");
                                               for (member,Val) in y {
                                                ret.push_str(&format!("{}: {}, ",member,match Val{
                                                    Val::Bool(x) => x.to_string(),
                                                    Val::Int(x) => x.to_string(),
                                                    Val::String(x) => x,
                                                    Val::Float(x) => x.to_string(),
                                                    Val::Null => "None".to_string(),
                                                    Val::Custom(m,_) => m,
                                                }));
                                               } 
                                            ret.pop();
                                            ret.pop();
                                            ret.push_str("}>");

                                        },

                                    }
                                }
                           }
                           println!("{ret}");
                        }
                    },
                    "Print" | "print"  => {
                        if let Ok(Val::String(fmt)) = self.eval_expr(&args[0]){
                           let _ = args.iter_mut().map(|f| self.eval_expr(f).unwrap_or(Val::Null));
                           let mut segments = fmt.split("{}");
                            let xos:Vec<&str> = segments.by_ref().collect();
                           let mut ret = "".to_string();
                           for (i,part) in xos.iter().enumerate(){
                                ret.push_str(part);
                                if let Some(arg) = args.get(i+1){
                                    let val = self.eval_expr(arg)?;
                                    match val {
                                        Val::Bool(x) => ret.push_str(&x.to_string()),
                                        Val::Int(x) => ret.push_str(&x.to_string()),
                                        Val::String(x) => ret.push_str(&x),
                                        Val::Float(x) => ret.push_str(&x.to_string()),
                                        Val::Null => ret.push_str("None"),
                                        Val::Custom(x,y) => {
                                            ret.push_str("<Object ");
                                            ret.push_str(&x);
                                            ret.push_str("{");
                                               for (member,Val) in y {
                                                ret.push_str(&format!("{}: {}, ",member,match Val{
                                                    Val::Bool(x) => x.to_string(),
                                                    Val::Int(x) => x.to_string(),
                                                    Val::String(x) => x,
                                                    Val::Float(x) => x.to_string(),
                                                    Val::Null => "None".to_string(),
                                                    Val::Custom(m,_) => m,
                                                }));
                                               } 
                                            ret.pop();
                                            ret.pop();
                                            ret.push_str("}>");

                                        }

                                    }
                                }
                           }
                           print!("{ret}");
                        }
                    },
                    "Scan" | "scan" | "Scanln" | "scanf" | "Scanf" => {
                        let la = args.len();
                        let mut cur = 0;
                        while cur < la {
                        let mut line = "".to_string();
                        io::stdin().read_line(&mut line).expect("STDIO failed FATAL!!");
                        let cli_args:Vec<String> = line.split_whitespace().map(|f| f.to_string()).collect();
                            for i in cli_args{
                                cur += self.try_read(args[cur].clone(),i)? as usize;
                            }                            
                        }

                    },
                    _ => {}

                };

                let decl = self.env.func.get(name).ok_or_else(|| CodegenError::UndefinedVariable(name.clone()))?.clone();
                if let Declare::Function { args:params, body,.. } = &decl{
                    if !STDIO_FXNS.contains(name.as_str()){
                    if args.len() != params.len(){
                        return Err(CodegenError::Custom("Fxn Arg count mismatched".to_string()));
                    }
                }

                    let mut eval: Vec<(String,Val,bool)> = Vec::new();
                    for (arg_expr,(param_name,_,mutable)) in args.iter().zip(params.iter()){
                        let val = self.eval_expr(arg_expr)?;
                        eval.push((param_name.clone(),val,*mutable));
                    }
                    let body = body.clone();
                    self.env.scopes.push();
                    for (pname,val,mutable) in eval{
                        self.env.scopes.declare(pname, val, mutable);
                    }
                    
                    let ret = match self.exec_block(&body){
                        Ok(_) => Val::Null,
                        Err(CodegenError::ControlFault(ControlFlow::Return(v))) => v,
                        Err(e) => {self.env.scopes.pop();return Err(e);}
                    };
                    self.env.scopes.pop();
                    Ok(ret)
                }else{
                    Err(CodegenError::UndefinedVariable(name.clone()))
                }
            },
            Expr::Field_access { obj, field } => {
                let val = self.eval_expr(obj)?;
                match val{
                    Val::Custom(_,fields) => {
                        fields.get(field).cloned().ok_or_else(|| CodegenError::Custom(format!("Can't find field: {:?} on the Object",field.to_string())))
                    },
                    _ => Err(CodegenError::Custom(format!("Can't find field: {:?} of type {:?} on Object",field.to_string(), val.to_string())))
                }
            },

        }
    }


                                
    pub fn try_read(&mut self,arg: Expr,i:String) -> CodegenReturn<bool> {
        if let Expr::Ident(name) = arg{
            if self.env.scopes.is_declared(name.clone()){
                let data = Self::get_Val(&i);
                self.env.scopes.set(name,data)?;
            }else{
                panic!("Variable {name} is not declared and hence can't be read into!")
            }
        }
        Ok(true)
    }


    pub fn parse_json_struct(bs: &Vec<u8>) -> CodegenReturn<(String,HashMap<String,Val>)>{
        let mut map = HashMap::new();
        let name = String::from_utf8(bs.iter().take_while(|b| **b != b'{').map(|x| {x.clone()}).collect::<Vec<u8>>()).or_else(|_f| {return Err(CodegenError::Custom("Failed to parse invalid object".to_string()));})?;
        let mut i = 0;

        for z in bs{
            if *z != b'{'{
                i += 1;
            }else{
                break;
            }
        }

        let bs:Vec<u8> = bs[(i+1)..].to_vec();
        // We have skipped to after the first bracket... also we have to convert bytes to words and values
        let mut fie = "".to_string();
        let mut field_val = "".to_string();
        let mut off = true;
        for i in bs {
            if off{
                fie.push(i as char);
            }else{
                field_val.push(i as char);
            }
            if i == b' ' || i == b':'{
                off = false;
                fie.pop();
            }
            if i == b','{
                off = true;
                field_val.pop();
                map.insert(fie.clone(), Self::get_Val(&field_val));
                fie.clear();
                field_val.clear();
            }

        }

        Ok((name,map))
    }

    pub fn get_Val(x:&str) -> Val{
        if x == "None" || x == "Null" || x == "none" || x == "NULL" {
            return Val::Null;   // Deals with None
        }
        if x == "true" || x == "True" || x == "TRUE" { return Val::Bool(true);}      // Deals with bool
        if x == "false" || x == "False" || x == "FALSE" { return Val::Bool(false);}  // Deals with bool
        let y:Vec<u8> = x.to_string().bytes().collect();    
        if y.iter().all(|f| (*f == b'.') || (*f <= b'9' && *f >= b'0') || (*f == b'+') || (*f == b'-') || (*f == b'e') || (*f == b'E')) {
            let sgn_cnt = y.iter().filter(|x| **x == b'+' || **x == b'-').count();
            let e_cnt = y.iter().filter(|x| **x == b'e' || **x == b'E').count();
            if (e_cnt > 1) || (e_cnt == 1 && sgn_cnt >=2 ){
                panic!("Invalid numeric");
            }            
            if e_cnt == 1{
                if x.contains("."){
                    let z = x.to_string();
                    let po = if x.contains('e'){ x.find('e')} else {x.find('E')};
                    let po = po.unwrap();
                    return Val::Float(z[..po].parse::<f64>().expect("Exponent can't be decimal") * (10_i64.pow(z[(po+1)..].parse::<u32>().expect("Only positive integers allowed for powers")) as f64));
                }else{
                    let z = x.to_string();
                    let po = if x.contains('e'){ x.find('e')} else {x.find('E')};
                    let po = po.unwrap();
                    return Val::Int(z[..po].parse::<i64>().expect("Exponent can't be decimal") * 10_i64.pow(z[(po+1)..].parse::<u32>().expect("Only positive integers allowed for powers")));
                }
            }

            if y.contains(&b'.'){
                if (x.contains('+') && x.starts_with('+')) || (x.contains('-') && x.starts_with('-')) 
                    { 
                        return Val::Float(x.parse::<f64>().expect("Invalid float[Float can consist of . ,[1-9]]"));
                    }
            }else{
                return Val::Int(x.parse::<i64>().expect("Invalid int[Int can consist of [1-9]]"));
            }
        }
        if (x.starts_with("\"") && x.ends_with("\"")) || (x.starts_with("`") && x.ends_with("`")) || (x.starts_with("\'") && x.ends_with("\'")){
            return Val::String(x.to_string());
        }  
        if x.is_empty() {return Val::Null;}
        let (a,b) = Self::parse_json_struct(&y).expect("Invalid input type can't be asserted");
        Val::Custom(a, b)   
    }


    pub fn add(a: Val,b: f64) -> CodegenReturn<Val>{
        match a {
            Val::Float(x) => {Ok(Val::Float(x+b))},
            Val::Int(x) => {Ok(Val::Int(x + (b as i64)))},
            Val::Bool(_) => {Ok(Val::Bool(if b < 0.0 {false} else {true}))}, 
            t => Err(CodegenError::IncompatibleTypes(format!("{t:?}"), format!("{b}")))
        }

    }



    }






}
```

### `src/Errors.rs`

- 4,098 bytes; 156 lines; SHA-256 `b390d150ea075ac52ba929b3ed9a541fe7d0cd95660339aa89ca6d2f7932edc2`.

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
    use crate::{Ast::AST::Type, Codegen::Codegen::{ControlFlow}};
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
    pub type CodegenReturn<T> = Result<T,CodegenError>;

    /// Enum that stores the Codegen Errors Possible
    /// 
    /// # Traits
    /// - Derived<br/>
    ///     - Debug
    ///     - Clone
    /// # Example
    /// ```
    /// InterpretorError::UndefinedVariable("Undefined varib".to_string());
    /// InterpretorError::DivideByZero;
    /// ```
    ///    
    #[derive(Debug,Clone)] 
    pub enum CodegenError{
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

    #[derive(Debug,Clone)] 
    pub enum InterpretorError{
        RULES_ERROR(String),
        FRONTEND_ERROR(String),
        CODEGEN_ERROR(String),
    }

    pub type InterpretorReturn<T> = Result<T,InterpretorError>;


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
        Codegenerr(CodegenError),
        Intererr(InterpretorError),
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

- 3,033 bytes; 101 lines; SHA-256 `2442abd7dbce4218b909d57f530efd4203242aec9652f443963ec6b59fbfb259`.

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

### `src/Ident_table.rs`

- 392 bytes; 14 lines; SHA-256 `fa1b5365b2c750cb36c61990d307a12d7693cf2480324da9d8df442a7a6fa43f`.

```rust
// SPDX-License-Identifier: GPL-3.0-only
//
// Copyright (C) 2025 Ihit Acharya
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, version 3.


//TODO:FIXME:  NOT YET UNDER USE
#![allow(non_camel_case_types,non_snake_case,non_upper_case_globals)]
pub mod Ident{

}
```

### `src/Interpret.rs`

- 3,108 bytes; 87 lines; SHA-256 `0350b489891ca182259f53f088bbc7b715242ad62214c214f1d2d30589ea27b2`.

````rust
// SPDX-License-Identifier: GPL-3.0-only
//
// Copyright (C) 2025 Ihit Acharya
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, version 3.
#![allow(non_snake_case,non_camel_case_types,unused_imports,dead_code)]

//   Interpretor.rs   //
// Contains the main Interpretor API

pub mod interpretor{
use crate::Tokeniser::Tokeniser::Lexer;
use crate::{Codegen::Codegen::Codegen, Frontend::Frontend::Frontend, Helper::Main::CLI};
use crate::Errors::Err::{self, InterpretorError, InterpretorReturn};
    /// Interpretor structure[MAIN API]
    /// 
    /// # Traits
    /// - Derived<br/>
    ///     - Debug
    ///     - Clone
    /// # Example
    /// ```
    /// Interpretor{
    ///     frontend: Frontend,
    /// }
    /// ```    
    #[derive(Debug,Clone)]
    pub struct Interpretor{
        rules_engine: CLI,
        frontend:Frontend,
        codegen:Codegen
    }


    impl Interpretor{
        /// Create and Initialise a new Interpretor struct
        /// 
        /// # Arguments
        /// file_path : &str  -> Path to the file being compiled
        /// 
        /// # Example
        /// ```
        /// Interpretor::new("myfile.c");
        /// ```    
    
        pub fn new() -> Self{
            Self{rules_engine:CLI::new(),frontend:Frontend::new(),codegen:Codegen::new()}
        }

        pub fn Run(&mut self) -> InterpretorReturn<bool>{
            /*  ***************************************** Rules Engine *****************************************  */
           let clargs = self.rules_engine.parse_clargs().map_err(|e| {
            InterpretorError::RULES_ERROR(format!("{e:?}"))
           })?; 
            /*  ***************************************** Rules Engine *****************************************  */

            if !clargs{
           return Err(InterpretorError::RULES_ERROR(format!("Rules engine failed! : {clargs:?}")));
            }

           if self.rules_engine.files.is_empty(){
            return Err(InterpretorError::RULES_ERROR("No target file provided!!".to_string()));
           }

            /*  ***************************************** Frontend *****************************************  */
           self.frontend.lexer = Some(Lexer::new(self.rules_engine.files[0].clone()));
            let code = self.frontend.Exec(self.rules_engine.clone()).map_err(|e| {
            InterpretorError::FRONTEND_ERROR(format!("{e:?}"))
           })?;
            /*  ***************************************** Frontend *****************************************  */


           
            /*  ***************************************** Codegen *****************************************  */
           let status = self.codegen.Exec(&code,self.rules_engine.clone()).map_err(|e| {
            InterpretorError::CODEGEN_ERROR(format!("{e:?}"))
           })?;
            /*  ***************************************** Codegen *****************************************  */

            Ok(status)
        }         

    }

}
````

### `src/Lexer_Tok.rs`

- 4,218 bytes; 106 lines; SHA-256 `6a5c91e55bc36bf79329e48e5cd5e7ba8a314f0c4bf4aab98b8d0df5fd4711fd`.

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

- 769 bytes; 35 lines; SHA-256 `9e46161feb4190ab30fa782ca71d5e46e5bcc1fb4c770a6ce8ccf51ad9abfdc0`.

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
mod Ident_table;
mod Interpret;
mod Lexer_Tok;
mod Parser;
mod Semantic_Analysis;
mod Tokeniser;
mod Codegen;
mod printer;

use crate::{Interpret::interpretor::Interpretor}; 

fn main() {

    let mut interpretor:Interpretor = Interpretor::new();
    if let Ok(result) = interpretor.Run(){
        println!("Result={result}");
    }

}
```

### `src/Parser.rs`

- 42,637 bytes; 1,293 lines; SHA-256 `34b975067651a8e007ae849bfd31c8b3a425fe8213966c805ce357fd98e39157`.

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
//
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
            _ => self.eval_assign(),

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


    // TODO:
    // FIXME: Finish this function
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

- 15,101 bytes; 385 lines; SHA-256 `746268b4ddbbd1cd30e0930fda089c93a31fd489c6b85ff15017dc9b52f21686`.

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

- 20,382 bytes; 574 lines; SHA-256 `9fae7a678adff91ec3fe0d6367bfff03ffcf65447192dba9ae3965776e245954`.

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
                } else if i == '('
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

### `temp.rs`

- 20,010 bytes; 545 lines; SHA-256 `27e36baa71eae70adc958e0ce9aff9c41151347cea486da384716e0db9580cc6`.

```rust
pub struct Semantilizer {
    variables: HashMap<String, (Type, bool)>, // Variable name -> (type, is_mutable)
    functions: HashMap<String, (Vec<Type>, Option<Type>)>,
    structs: HashMap<String, Vec<(String, Type)>>,
    enums: HashMap<String, Vec<EnumVars>>,
    current_function_return: Option<Type>,
    loop_depth: usize,
    scope_stack: Vec<HashMap<String, (Type, bool)>>,
}

impl Semantilizer {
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

    pub fn analyse(&mut self, code: &Code) -> Semantic_Ret<()> {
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

    fn enter_scope(&mut self) {
        self.scope_stack.push(HashMap::new());
    }

    fn exit_scope(&mut self) {
        self.scope_stack.pop();
    }

    fn declare_varib(&mut self, name: String, type_: Type, mutable: bool) -> Semantic_Ret<()> {
        let cur_scope = self.scope_stack.last_mut().unwrap();
        if cur_scope.contains_key(&name) {
            return Err(Semantic_err::RedefinedVariable(name));
        }
        cur_scope.insert(name, (type_, mutable));
        Ok(())
    }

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

    pub fn save_declares(&mut self, decl: &Declare) -> Semantic_Ret<()> {
        match decl {
            Declare::Function {
                name, rtype, args, ..
            } => {
                let param_types: Vec<Type> = args.iter().map(|(_, t, _)| t.clone()).collect();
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

    pub fn analyze_decl(&mut self, decl: &Declare) -> Semantic_Ret<()> {
        match decl {
            Declare::Function {
                rtype, args, body, ..
            } => {
                self.scope_stack = vec![HashMap::new()];
                self.current_function_return = rtype.clone();

                for (p_name, var_type, mutable) in args {
                    self.declare_varib(p_name.clone(), var_type.clone(), *mutable)?;
                }

                for stmt in body {
                    self.analyze_stmt(stmt)?;
                }
                self.current_function_return = None;
            }
            _ => {}
        }

        Ok(())
    }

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
                        return Err(Semantic_err::TypeMismatch {
                            expected: t.clone(),
                            got: rhs_type,
                        });
                    }
                }
                let final_type = type_annot.clone().unwrap_or(rhs_type);
                self.declare_varib(name.clone(), final_type, *mutable)?;
            }
            Statmnt::Assignment { name, op, val } => {
                self.update_varib(name)?;
                let (var_type, _) = self.get_varib(name)?;
                let val_type = self.eval_type(val)?;
                if let Some(operat) = op {
                    self.check_bin_op_types(operat, &var_type, &val_type)?;
                } else {
                    if !self.is_compatible(&var_type, &val_type) {
                        return Err(Semantic_err::TypeMismatch {
                            expected: var_type,
                            got: val_type,
                        });
                    }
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
                if let Some(other) = else_branch {
                    self.enter_scope();
                    for i in other {
                        self.analyze_stmt(i)?;
                    }
                    self.exit_scope();
                }
                self.exit_scope();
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

                if args.len() != param.len() {
                    return Err(Semantic_err::Custom(format!(
                        "Invalid number of arguments provided for Function {:?} expected:{:?} got {:?}",
                        name,
                        param.len(),
                        args.len()
                    )));
                }
                for (arg, param_t) in args.iter().zip(param.iter()) {
                    let arg_t = self.eval_type(arg)?;
                    if !self.is_compatible(param_t, &arg_t) {
                        return Err(Semantic_err::TypeMismatch {
                            expected: param_t.clone(),
                            got: arg_t,
                        });
                    }
                }

                Ok(ret_type.clone().unwrap_or(Type::INT))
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

    pub fn is_compatible(&self, t1: &Type, t2: &Type) -> bool {
        match (t1, t2) {
            (Type::INT, Type::INT) => true,
            (Type::FLOAT, Type::FLOAT) => true,
            (Type::STRING, Type::STRING) => true,
            (Type::BOOL, Type::BOOL) => true,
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
            BIN_OP::Add | BIN_OP::Sub | BIN_OP::Mul | BIN_OP::Div | BIN_OP::Mod | BIN_OP::Pow => {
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
            BIN_OP::Eq | BIN_OP::N_eq | BIN_OP::Lt | BIN_OP::Lt_eq | BIN_OP::Gt | BIN_OP::Gt_eq => {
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
```

### `test.ihit`

- 367 bytes; 28 lines; SHA-256 `fea159dd1554b1f4beb1c2341098b460d3e76bbbe08ce609dbfea368ec3cf93c`.

```ihit
struct x{
    name:String,
    age:int
};

fn factorial(n:i64) -> i64{
    let mut ret = n;
    let mut i = 1;
    while i <= n{
        ret *= i;
        if i == 5{
            return ret;
        }
        i += 1;
    }
    return ret;
}

fn main (x: int, z: float) {
let a = 0;
let b = 10;
let y = "pls"; 
for i in a..b{
    println("{}:{}",i,factorial(i));
}


}
```

### Dependency lockfiles

Exact dependency resolution files are included in full below.

#### `Cargo.lock`

- 382 bytes; 16 lines; SHA-256 `2e3f669a059cdefbb285cae919b8c95c9168584ce865659840611fcde57af769`.

```text
# This file is automatically @generated by Cargo.
# It is not intended for manual editing.
version = 4

[[package]]
name = "Interpretor"
version = "0.1.0"
dependencies = [
 "once_cell",
]

[[package]]
name = "once_cell"
version = "1.21.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "42f5e15c9953c5e4ccceeb2e7382a716482c34515315f7b03532b8b4e8393d2d"
```
