# Preprocessor — Project context archive

> Generated 2026-12-18 from `Projects/Preprocessor`. Complete included text files are embedded below.

## Project metadata

- Name: `Preprocessor`
- Portfolio catalog name: `PreRustC` (local source directory uses `Preprocessor`).
- Era: I — The Primordial Sins
- Sin: Alpha
- GitHub repository: https://github.com/IhitplayzYT/PreRustC
- Technology stack: Rust, C, Source Transformation, Cargo
- Source directory: `Projects/Preprocessor/`
- Included readable files: 13 (22,655 bytes)
- Excluded paths/assets: 2 (12,655,240 bytes)

## Directory and file inventory

```text
Preprocessor/
  Cargo.lock
  Cargo.toml
  PreRustC.gif [excluded; 2,342,449 bytes]
  PreRustC.mp4 [excluded; 10,312,791 bytes]
  README.md
  sample.c
  sample.h
  src/
  src/c.rs
  src/convert.rs
  src/errors.rs
  src/h.rs
  src/main.rs
  src/Preprocessor_Struct.rs
  src/PrerustC.rs
  src/util.rs
```

## Pruned directories

Generated builds, dependency checkouts/caches, and runtime output directories are not embedded. Their paths and total on-disk sizes at archive time are listed here.
- `.git/` — pruned directory; 44,223,332 bytes across files.
- `target/` — pruned directory; 62,124,152 bytes across files.

## Dependency and build files

- `Cargo.toml`

## README documentation and usage

### `README.md`

# PreRustC

### A C preprocessor written in rustlang to extend the C language

## Features Supported
- defer -> defer <name> used to free <name> at end of scope
- deferc -> defer <cmnd> Execute the <cmnd> before going end of scope
- ??= -> <lhs> ??= <rhs> Null coalesce
- ?. -> <lhs> = a?.b?.c?.d Null safe option chaining
- @Autowired -> To allocate memory and also check for successful memory allocation.
@Autowired
<typedefed struct/normal struct> <*/**> <name>
- Generics
<typedefed struct/normal struct><type> <name>

![Video](./PreRustC.gif)

# Dependencies
1. Cargo

## Excluded files and assets

Credential files, generated/cache/dependency directories, bulk logs/results, non-standard lockfiles, binary/non-UTF-8 files, and symlinks are inventoried here but not copied into this archive.
- `Cargo.lock` — generated data or dependency lockfile; 382 bytes
- `PreRustC.gif` — binary or non-UTF-8 asset; 2,342,449 bytes
- `PreRustC.mp4` — binary or non-UTF-8 asset; 10,312,791 bytes

## Declared code symbols

The index below is extracted from source declarations; full source follows.

### `sample.c`
- 7: `int main() {`
- 8: `deferc printf("Thank you for executing");`
- 21: `struct Employee * emp;`
- 23: `struct Student<int> *stud;`

### `sample.h`
- 1: `typedef struct Details {`
- 2: `struct inner * inner;`
- 5: `struct inner{`
- 10: `struct Student<U> {`
- 16: `struct Employee{`

### `src/c.rs`
- 8: `impl Prerustc{`
- 10: `pub fn eval_cppinit(&mut self,idx: usize) -> ParserReturn<usize>{`
- 26: `pub fn eval_nullaccess(&mut self,idx:usize) -> ParserReturn<usize>{`
- 58: `pub fn eval_nullcoalese(&mut self,idx:usize) -> ParserReturn<usize>{`
- 87: `pub fn eval_Defer(&mut self,scope: i32,i:usize) -> ParserReturn<usize>{`
- 121: `pub fn eval_Deferc(&mut self,scope: i32,i:usize) -> ParserReturn<usize>{`
- 153: `pub fn eval_Autowired(&mut self,start:usize) -> ParserReturn<usize> {`
- 180: `pub fn eval_foreach(&mut self,i:usize) -> ParserReturn<usize>{`
- 194: `pub fn eval_multi_assign(&mut self,i:usize)-> ParserReturn<usize>{`

### `src/convert.rs`
- 5: `impl Prerustc {`
- 6: `pub fn build(&mut self) -> bool {`
- 13: `pub fn fmt_Tok(&self) -> (String, String) {`
- 57: `fn create(&self,text_c: String,text_h: String) -> std::io::Result<bool> {`

### `src/errors.rs`
- 2: `pub mod preprocessor {`
- 5: `pub enum ParserError{`
- 12: `impl std::fmt::Display for ParserError{`
- 13: `fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {`
- 18: `impl std::error::Error for ParserError{`
- 22: `pub type ParserReturn<T> = Result<T,ParserError>;`

### `src/h.rs`
- 12: `pub static ref MAP: RwLock<HashMap<String, String>> =`
- 15: `pub static ref SET:RwLock<HashSet<String>> = RwLock::new(HashSet::new());`
- 19: `fn add_s(s: &str) {`
- 24: `fn contains_s(s: &str) -> bool{`
- 30: `fn set_kv(k: &str, v: &str) {`
- 35: `fn get_value(k: &str) -> Option<String> {`
- 41: `impl Prerustc{`
- 46: `pub fn def_generic(&mut self,idx: usize) -> ParserReturn<usize> {`
- 108: `struct s_teacher<float> teach1;`
- 112: `pub fn populate_generics(&mut self,i:usize) -> ParserReturn<usize>{`

### `src/main.rs`
- 2: `mod Preprocessor_Struct;`
- 3: `mod PrerustC;`
- 4: `mod c;`
- 5: `mod convert;`
- 6: `mod errors;`
- 7: `mod h;`
- 15: `mod util;`
- 17: `fn main() {`

### `src/Preprocessor_Struct.rs`
- 8: `pub struct Prerustc{`
- 17: `impl Prerustc {`
- 19: `pub fn swap(&self) -> io::Result<()>{`
- 34: `pub fn swap_pair(&self,A: &Path,B:&Path) -> io::Result<()> {`

### `src/PrerustC.rs`
- 2: `pub mod Preprocess{`
- 7: `impl Prerustc{`
- 8: `pub fn new(fname :  &str) -> ParserReturn<Self>{`
- 16: `pub fn process(&mut self) ->  ParserReturn<()>{`
- 92: `fn get_name(&self, z: &str) -> String {`
- 97: `pub fn print(&self) {`

### `src/util.rs`
- 2: `pub mod util {`
- 16: `pub fn open_file(path: &str) -> Result<Vec<String>,io::Error> {`
- 25: `pub fn get_h(name : &str) -> String {`
- 32: `pub fn freq(s: &str,ch:u8) -> usize{`

## Complete included file contents

Each file below is included in full as UTF-8 text. SHA-256 refers to the original file before any secret-like values are redacted.

### `Cargo.toml`

- 98 bytes; 7 lines; SHA-256 `6257afd7013d16f37d4df7f3c38fc88878d61b88b79d02167d9f2b848430c766`.

```toml
[package]
name = "PrerustC"
version = "0.1.0"
edition = "2024"

[dependencies]
lazy_static = "1.4"
```

### `README.md`

- 574 bytes; 20 lines; SHA-256 `a4d2ee7aca06deddfc5f29e9944403995ccd3efc7a191eddd814e1da873866b7`.

```md
# PreRustC

### A C preprocessor written in rustlang to extend the C language

## Features Supported
- defer -> defer <name> used to free <name> at end of scope
- deferc -> defer <cmnd> Execute the <cmnd> before going end of scope
- ??= -> <lhs> ??= <rhs> Null coalesce
- ?. -> <lhs> = a?.b?.c?.d Null safe option chaining
- @Autowired -> To allocate memory and also check for successful memory allocation.
@Autowired
<typedefed struct/normal struct> <*/**> <name>
- Generics
<typedefed struct/normal struct><type> <name>

![Video](./PreRustC.gif)

# Dependencies
1. Cargo

```

### `sample.c`

- 367 bytes; 25 lines; SHA-256 `b3a84265589d6576e9aeed60b25b7c7353309745364b101bc0142094540e28ad`.

```c
#include "sample.h"
#include <stdio.h>
#include <unistd.h>
#include <stdlib.h>
#include <stdlib.h>

int main() {
deferc printf("Thank you for executing");
int b = 5;
int a ??= b;

float x,y,z = 0.1,234.5,99.8;
char *m,*y, *k;

for i in "hello" {


}

@Autowired
struct Employee * emp;
defer emp;
struct Student<int> *stud;
int *secret = stud?.ds?.inner?.secret_key;
}
```

### `sample.h`

- 200 bytes; 20 lines; SHA-256 `af663ed0e7627acd05e646956ec5a6e883d4d60d001f6e0e6035ae2bd08617f5`.

```c
typedef struct Details {
struct inner * inner;
} Details;

struct inner{
int* secret_key;
};


struct Student<U> {
U uniqid;
char ** name;
Details *ds;
};

struct Employee{
int eid;
char ** name;
};

```

### `src/c.rs`

- 7,856 bytes; 269 lines; SHA-256 `c6730c11229930012581e0d06368486deb881b6a0fd6de1289561694d36a1ddf`.

```rust
use std::usize;

#[allow(unused_imports,non_snake_case,non_camel_case_types,dead_code)]
use crate::Preprocessor_Struct::Prerustc;
use crate::errors::preprocessor::*;
use crate::util::util;

impl Prerustc{

pub fn eval_cppinit(&mut self,idx: usize) -> ParserReturn<usize>{
let mut f = false;
if !self.tok_c[idx].contains(";") {
f = true;
}
let (lb,rb) = (self.tok_c[idx].rfind("(").unwrap(),self.tok_c[idx].rfind(")").unwrap());
let val = self.tok_c[idx][(lb+1)..rb].to_string();
self.tok_c[idx].drain(lb..(rb+1));
let mut buff = self.tok_c[idx].to_string();
if !f {
    buff.pop();
}
self.ret_tok_c.insert(idx, buff + &format!("={val}")[..] + ";"+"/* PreRustC: CppInit */");
Ok(1 + (f as usize))    
}

pub fn eval_nullaccess(&mut self,idx:usize) -> ParserReturn<usize>{
let mut buff = "(( ".to_string();
let i = idx;
let tidx = self.tok_c[idx].find('=').unwrap_or(self.tok_c[idx].find(' ').unwrap_or(0));
buff += &self.ret_tok_c[idx][..tidx];
let mut f = false;
if self.tok_c[idx].ends_with(';'){
f = true;
}

let mut curr = "".to_string();
let inter:Vec<&str> = self.tok_c[idx][tidx..].split("?.").collect();

for z in inter{
    curr += z;
    buff.push_str(&curr[..]);
    buff.push_str(" && ");
    curr += "->"
}
curr.pop();
curr.pop();
if f {curr.pop();buff.pop();buff.pop();}
buff.pop();
buff.pop();
buff.pop();

buff += &format!(") ? {} : NULL){} /* PreRustC: Nullaccess */",curr,if f {";"} else {""})[..];
self.ret_tok_c.insert(i, buff);
Ok(1)
}


pub fn eval_nullcoalese(&mut self,idx:usize) -> ParserReturn<usize>{

let mut buff = "".to_string();
let mut i = idx;
while !self.tok_c[i].contains(";"){
    buff += &self.tok_c[i][..];
    i += 1;
}
let var;
buff += &self.tok_c[i][..];
let L = buff.find("??=").unwrap();
if L == 0{
var = self.tok_c[idx - 1].clone();
}else{
    var = buff[0..L].to_string();
}

let R = buff.find(";").unwrap();
let expr = buff[L..R].to_string(); 
// L+3+1 -> 3 is for moving over the ??= and 1 is for starting at the next char
let expr = &expr[4..][..];
buff = buff.replace("??=", &format!("= ( {var} ) ? {var} : {expr}")[..]);
self.ret_tok_c.insert(idx, buff+" /* PreRustC: Null Coalese */");
Ok(2)  
}


// KILLER IDEA we find every return and also the scope end and instead of adding to the array we simply
// modify the token in tok_c to have the defer command run before them
pub fn eval_Defer(&mut self,scope: i32,i:usize) -> ParserReturn<usize>{
    let mut scope = scope;
    let z = scope;
    let l = self.tok_c.len();
    let k;
    let mut name ;
    if self.tok_c[i+1].ends_with(';'){
        name = self.tok_c[i+1].clone();
        name.pop();        
        k = i + 2;
    }else{
        k = i + 3;
        name = self.tok_c[i+2].clone();
        
    }
    for j in k..l{ 
                   
        if let Some(_) = self.tok_c[j].find("return"){
            self.tok_c[j] = format!("free( {} ); /* PreRustC: Defr */\n",name) + &self.tok_c[j];
        }
        if self.tok_c[j] == "{" {
            scope += 1;
        }
        if self.tok_c[j] == "}"{
            scope -= 1;
        }
        if scope < z{   
            self.tok_c[j] = format!("free( {} ); /* PreRustC: Defr */\n",name) + &self.tok_c[j];
            break;
        } 
    }
Ok(2)
}

pub fn eval_Deferc(&mut self,scope: i32,i:usize) -> ParserReturn<usize>{
    let mut scope = scope;
    let z = scope;
    let l = self.tok_c.len();
   let mut idx = i+1; 
   let mut buff = "".to_string();
    while !self.tok_c[idx].contains(";"){
        buff += &self.tok_c[idx][..];
        buff += " ";
        idx += 1;
    }
    buff += &self.tok_c[idx][..];
    for j in i..l{ 
        if let Some(_) = self.tok_c[j].find("return"){
            self.tok_c[j] = format!("{} /* PreRustC: DefrC */\n",buff) + &self.tok_c[j];
        }
        if self.tok_c[j] == "{" {
            scope += 1;
        }           
        if self.tok_c[j] == "}"{
            scope -= 1;
        }
        if scope < z{
            self.tok_c[j] = format!("{} /* PreRustC: DefrC */\n",buff) + &self.tok_c[j];
            break;
        } 
    }
Ok(idx-i+1)
}



pub fn eval_Autowired(&mut self,start:usize) -> ParserReturn<usize> {

let mut i = start+1;
let mut buff = "".to_string();
while !self.tok_c[i].contains(";"){
buff += &self.tok_c[i][..];
if self.tok_c[i].contains("struct"){buff += " ";}
i += 1;
}
buff += &self.tok_c[i][..];
if !buff.ends_with(";"){
buff.push(';');
}

let ridx = buff.rfind("*").unwrap();
let col_idx = buff.rfind(";").unwrap();
let var_name = buff[(ridx+1)..col_idx].to_string();
let malloc_sz = buff[..ridx].to_string();
let var_type = buff[..(ridx+1)].to_string();
buff.pop();
self.ret_tok_c.insert(i, buff + 
    &format!(" = ({var_type} )malloc(sizeof({malloc_sz})); /* PreRustC: AutoWired */ \nif (!{var_name}){{ \n  free({var_name});\n  exit(-1); \n}}\n")[..]
);
Ok(i-start+1)
}


pub fn eval_foreach(&mut self,i:usize) -> ParserReturn<usize>{
    if i+2 >= self.tok_c.len() || self.tok_c[i+2] != "in" {
        return Err(ParserError::Foreach_err);
    }

let var = self.tok_c[i+1].clone();
let mut iterator = self.tok_c[i+3].clone();
if iterator.ends_with("{"){iterator.pop().unwrap();}

let buff = format!("for (char* iter_var = {iterator};*iter_var;iter_var++){{\nchar {var} = *iter_var;\n");
self.ret_tok_c.insert(i,buff);
Ok(4+ if !self.tok_c[i+3].ends_with("{") { 1 } else { 0 })
} 

pub fn eval_multi_assign(&mut self,i:usize)-> ParserReturn<usize>{
    let mut idx = i;
    let count = util::freq(&self.tok_c[i],b',');
    if count > 1 && (i > 1 && !self.tok_c[i-1].contains("(")) && !self.tok_c[i].contains("("){ 
        let mut buff = "".to_string();
        let mut varibles : Vec<String> = self.tok_c[i].split(",").map(|x| {x.to_string()}).collect();
        
        while !self.tok_c[idx].contains("=") && !self.tok_c[idx].contains(";"){
            let (L,R) = (self.tok_c[idx].find(",").unwrap_or(usize::MAX),self.tok_c[idx].rfind(",").unwrap_or(usize::MAX));
            if L == R && L != usize::MAX {
                if L == 0 {
                    varibles.push(self.tok_c[idx][(L+1)..].to_string());
                }else{
                    varibles.push(self.tok_c[idx][..R].to_string());
                }                
            }
            idx += 1;
        }
        let l = varibles.len();

        if varibles[l-1].ends_with(";") {
            let csv = varibles.into_iter().reduce(|acc, s| acc + "," + &s).unwrap_or_default();
            println!("{}",csv);
            self.ret_tok_c[i-1].push_str(&csv[..]);
            return Ok(idx - i+ 1);
        }
        if varibles[l-1].ends_with("=") {
            varibles[l-1].pop().unwrap();
        }
            idx += 1;

        let mut vals:Vec<String> = self.tok_c[idx].split(",").map(|s| {s.to_string()}).collect();
        
        while !self.tok_c[idx].contains(";") {
            let (L,R) = (self.tok_c[idx].find(",").unwrap_or(usize::MAX),self.tok_c[idx].rfind(",").unwrap_or(usize::MAX));
            if L == R && L != usize::MAX {
                if L == 0 {
                    vals.push(self.tok_c[idx][(L+1)..].to_string());
                }else{
                    vals.push(self.tok_c[idx][..R].to_string());
                }                
            }
            idx += 1;
        }
        let l = vals.len();
        if vals[l-1].ends_with(";") {
            vals[l-1].pop().unwrap();
        }
            idx += 1;

        if vals.len() != varibles.len() {
            return Err(ParserError::Customer_err("Invalid number of LHS & RHS".to_string()));
        }

        for (var,asgn) in varibles.iter().zip(vals){
            buff += &format!(" {var}={asgn},");
        }

        buff.pop();
        buff += ";";
        self.ret_tok_c[i-1].push_str(&buff[..]);

    }else{
        self.ret_tok_c.insert(i, self.tok_c[i].clone());
        return Ok(1);
    }
        

    Ok(idx-i)
    }

}




```

### `src/convert.rs`

- 2,864 bytes; 105 lines; SHA-256 `c6ac9b6ef23a93534bd10605fe72a555fe5eb1e9fe5143d55954bc6703bf4eb2`.

```rust
use crate::Preprocessor_Struct::Prerustc;
use crate::util::util::get_h;
use std::{env, fs::{self},path::Path};
#[allow(unused_imports, non_snake_case, non_camel_case_types,dead_code)]
impl Prerustc {
    pub fn build(&mut self) -> bool {
        self.process().unwrap();
        let (c_txt, h_txt) = self.fmt_Tok();
        self.create(c_txt, h_txt).unwrap();
        true
    }

    pub fn fmt_Tok(&self) -> (String, String) {
        let mut c_buff = "".to_string();
        for i in &self.ret_tok_c {
            if i == "" {
                continue;
            }
            
            let ed = i.bytes().last().unwrap();
            c_buff += i;
            match ed {
                b';' | b'{' |  b'}' | b'/' | b'>' | b'\'' | b'\"'=> {
                    c_buff += "\n";
                }
                _ => {
                    c_buff += " ";
                }
            }
        }

        let mut h_buff = "".to_string();
        for i in &self.ret_tok_h {
            if i == "" {
                continue;
            }
            let ed = i.bytes().last().unwrap();
            h_buff += i;
            match ed {
                b';' | b'{' | b'\'' | b'\"' |  b'}' | b'>' | b'/' => {
                    h_buff += "\n";
                }
                _ => {
                    h_buff += " ";
                }
            }
        }
        (c_buff, h_buff)
    }


    // TODO: Decide if we neede . temp files for storring old processed code ??
    // Args -> sample.c

    //Output -> sample.c sample.h .sample.c .sample.h

    fn create(&self,text_c: String,text_h: String) -> std::io::Result<bool> {
        let cfname = self.c_fname.clone();
        let tempcfname = ".".to_string() + &cfname[..];
        let temphfname = get_h(&tempcfname[..]);
        let hfname = get_h(&cfname[..]);

        let cwd = env::current_dir()?;        

        let (c_path,h_path,ct_path,ht_path) = (
        cwd.join(Path::new(&cfname)),
        cwd.join(Path::new(&hfname)),
        cwd.join(Path::new(&tempcfname)),
        cwd.join(Path::new(&temphfname))
        );

        if let Ok(x) = fs::exists(&c_path){
        if !x{
        fs::File::create_new(&c_path)?;
        }
        }
        if let Ok(x) = fs::exists(&h_path){
        if !x{
        fs::File::create_new(&h_path)?;
        }
        }
        if let Ok(x) = fs::exists(&ct_path){
        if !x{
        fs::File::create_new(&ct_path)?;
        }
        }
        if let Ok(x) = fs::exists(&ht_path){
        if !x{
        fs::File::create_new(&ht_path)?;
        }
        }

        let buff: String = fs::read_to_string(&c_path)?;
        fs::write(ct_path, buff)?;
        let buff: String = fs::read_to_string(&h_path)?;
        fs::write(ht_path, buff)?;       
        fs::write(c_path,text_c)?;
        fs::write(h_path,text_h)?;

        Ok(true)

    }


}
```

### `src/errors.rs`

- 489 bytes; 26 lines; SHA-256 `738c9405ec4a5d80cf33b2140be36085474f1c3881056eede3000583d02e9faa`.

```rust
#[allow(non_camel_case_types,non_snake_case,non_upper_case_globals,dead_code)]
pub mod preprocessor {

#[derive(Debug,Clone)]
pub enum ParserError{
Defer_err,
Nullaccess_err,
Foreach_err,
Customer_err(String),
}

impl std::fmt::Display for ParserError{
fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
 write!(f,"{:?}:{:?} => {:?}\n",line!(),column!(),self)
}
}

impl std::error::Error for ParserError{    
}


pub type ParserReturn<T> = Result<T,ParserError>;
    


}
```

### `src/h.rs`

- 4,237 bytes; 151 lines; SHA-256 `34541a9f88dd9cc1351ac7bcfd9d69fa087327cbb8c8a312790396964b64abcd`.

```rust
#[allow(non_camel_case_types,non_snake_case,dead_code)]

use std::collections::HashMap;
use std::collections::HashSet;
use crate::Preprocessor_Struct::Prerustc;
use crate::errors::preprocessor::*;
use std::sync::RwLock;
use lazy_static::lazy_static;

lazy_static! {
    #[derive(Debug)]
    pub static ref MAP: RwLock<HashMap<String, String>> =
        RwLock::new(HashMap::new());
    #[derive(Debug)]
    pub static ref SET:RwLock<HashSet<String>> = RwLock::new(HashSet::new());
}


fn add_s(s: &str) {
let mut set = SET.write().unwrap();
set.insert(s.to_string());
}

fn contains_s(s: &str) -> bool{
let set = SET.read().unwrap();
set.contains(s)
}


fn set_kv(k: &str, v: &str) {
    let mut map = MAP.write().unwrap();
    map.insert(k.to_string(), v.to_string());
}

fn get_value(k: &str) -> Option<String> {
    let map = MAP.read().unwrap();
    map.get(k).cloned()
}


impl Prerustc{




    pub fn def_generic(&mut self,idx: usize) -> ParserReturn<usize> { 
        let mut i = idx;
        let mut typdef_flg = false;
        let mut template = "".to_string();
        let upper = self.tok_h[i].find("<").unwrap();
        let mut name = self.tok_h[i][..upper].to_string();
        if i > 2 {
            i -= 2;
            if self.tok_h[i].contains("typedef"){
                template += "typedef struct";
                typdef_flg = true;
                self.ret_tok_h.remove(i);
                self.ret_tok_h.remove(i);
            }else{
                i += 1;
                template += "struct";
                self.ret_tok_h.remove(i);
            }
        }
        i = idx;

        // correct till; here

        let mut scope = 0;//if self.tok_h[idx].ends_with("{") { 0 }  else { 0 }; 

        while i < self.tok_h.len() && (scope != 0 || !self.tok_h[i].contains(";")){
            if self.tok_h[i].contains("{") {
                scope += 1;
            }
            if self.tok_h[i].contains("}") {
                scope -= 1;
            }
            if scope == 0 && self.tok_h[i].contains(";"){
                break;
            }

            template += " ";
            template += &self.tok_h[i][..];
            i += 1;
        }


        template += &self.tok_h[i][..];

        if typdef_flg {
            if self.tok_h[i].len() == 1 {
                name = self.tok_h[i-1].to_string();
            }else{
                name = self.tok_h[i][..self.tok_h[i].find(";").unwrap()].to_string();
            }
        }

        set_kv(&name[..], &template[..]);
        Ok(i - idx + 1)
    }
    /*

        typedef struct Teacher<T> {
        T pid;
        char * name;
        } Teacher;

    struct s_teacher<float> teach1;
    Teacher<int> teach2;

     */
    pub fn populate_generics(&mut self,i:usize) -> ParserReturn<usize>{
        let mut name = self.tok_c[i][..self.tok_c[i].find("<").unwrap()].to_string();
        let type_var = &self.tok_c[i][(self.tok_c[i].find("<").unwrap()+1)..self.tok_c[i].find(">").unwrap()];
        let t = name.clone() + "_" + type_var;
        if contains_s(&t[..]) {
            let mut elem = self.tok_c[i][..].to_string();
            elem = elem.replace("<", "_");
            elem = elem.replace(">","");
            self.ret_tok_c.insert(i, elem.clone());
            return Ok(1 + if elem.contains(";") {0} else {1});
        }else{
            add_s(&t[..]);
        }
        let mut template = get_value(&name[..]).unwrap();

        if template.is_empty() {
            name = "struct ".to_string() + &name[..];
            template = get_value(&name[..]).unwrap();
            if template.is_empty() {
                return Ok(1);
            }
        }
        let (l_idx,r_idx) = (template.find("<").unwrap(),template.find(">").unwrap());
        let s = template[l_idx..(r_idx+1)].to_string();
        let r = template[(l_idx+1)..r_idx].to_string();
        template = template.replace(&s,&("_".to_string()+type_var)[..]);
        template = template.replace(&r,type_var);

        self.ret_tok_h.push(template);        

            let mut elem = self.tok_c[i][..].to_string();
            elem = elem.replace("<", "_");
            elem = elem.replace(">","");
            self.ret_tok_c.insert(i, elem);

        Ok(1)
    }


}
```

### `src/main.rs`

- 634 bytes; 28 lines; SHA-256 `5db31f781bb3185e6a97f09db3bbda6542579004be492220aa356e4eb27c695d`.

```rust
#![allow(non_camel_case_types,non_snake_case,non_upper_case_globals,unused_features,unused_imports,dead_code)]
mod Preprocessor_Struct;
mod PrerustC;
mod c;
mod convert;
mod errors;
mod h;
#[warn(
    non_camel_case_types,
    non_snake_case,
    non_upper_case_globals,
    unused_imports,
    dead_code
)]
mod util;
use std::env;
fn main() {
    let arg: Vec<String> = env::args().collect();
    if arg.len() != 2 {
        return;
    }
    let fname = &arg[1][..];
    let mut PREPROC = Preprocessor_Struct::Prerustc::new(fname).unwrap();
    PREPROC.build();
    if let Ok(x) = PREPROC.swap() {
        println!("Ok!!");
    }
}
```

### `src/Preprocessor_Struct.rs`

- 1,550 bytes; 52 lines; SHA-256 `5566dc5bb344bd84975c76fa75a88d0582e69be3ab23824fe1f7d5ffdc5acf40`.

```rust
use std::fmt::format;
#[allow(non_camel_case_types,non_snake_case,non_upper_case_globals,unused_features,unused_imports,dead_code)]
use std::fs;
use std::{io, path::Path};
use std::path::PathBuf;
use crate::util::util::get_h;

pub struct Prerustc{
pub tok_c: Vec<String>,
pub tok_h: Vec<String>,
pub ret_tok_c: Vec<String>,
pub ret_tok_h: Vec<String>,
pub c_fname:String,
}


impl Prerustc {

    pub fn swap(&self) -> io::Result<()>{
        let (c,h,t_c,t_h) = (self.c_fname.clone(),get_h(&self.c_fname),".".to_string()+ &self.c_fname[..],".".to_string()+ &get_h(&self.c_fname)[..]);
        let c_path = PathBuf::from(&self.c_fname);
        let h_path = PathBuf::from(get_h(&self.c_fname));

        let c_hidden = c_path.with_file_name(format!(".{}", c_path.file_name().unwrap().to_string_lossy()));
        let h_hidden = h_path.with_file_name(format!(".{}", h_path.file_name().unwrap().to_string_lossy()));

        self.swap_pair(&c_path, &c_hidden)?;
        self.swap_pair(&h_path, &h_hidden)?;

        Ok(())    
        
    }

    pub fn swap_pair(&self,A: &Path,B:&Path) -> io::Result<()> {
        if !A.exists() || !B.exists() {
            return Err(io::Error::new(
                io::ErrorKind::NotFound,
                format!("Swap files missing: {} <-> {}", A.display(), B.display())
            ));
        }

        let tmp = A.with_file_name(format!(".swap_tmp_{}",A.file_name().unwrap().to_string_lossy()));
        fs::rename(A, &tmp)?;
        fs::rename(B, A)?;
        fs::rename(tmp, B)?;
     Ok(())   
    }




}
```

### `src/PrerustC.rs`

- 2,561 bytes; 117 lines; SHA-256 `44cc468fa66113b5e5c0f85c6300c22bb53c424b02f0ec7bbe6da9a96ee61383`.

```rust
#[allow(non_camel_case_types,non_snake_case,non_upper_case_globals,unused_features,unused_imports,dead_code)]
pub mod Preprocess{
use crate::{errors::preprocessor::{ParserError, ParserReturn}, h::MAP, util::util::{freq, get_h, open_file}};
use crate::{c::*,h,Preprocessor_Struct::Prerustc};


impl Prerustc{
pub fn new(fname :  &str) -> ParserReturn<Self>{
let tok_c = open_file(fname).unwrap();
let tok_h = open_file(&get_h(fname)).unwrap();
let (l_c,l_h) = (tok_c.len(),tok_h.len());
    Ok(Self{tok_c,tok_h,ret_tok_c:vec!["".to_string();l_c],ret_tok_h:vec!["".to_string();l_h],c_fname:fname.to_string()})
}


pub fn process(&mut self) ->  ParserReturn<()>{
let l = self.tok_h.len();
let mut i = 0;

while i < l {
if self.tok_h[i].contains("<") && self.tok_h[i].contains(">") && !self.tok_h[i].starts_with("<"){
    i += self.def_generic(i)?;
}else{
self.ret_tok_h.insert(i, self.tok_h[i].clone());
i += 1;
}
}

let mut scope = 0;
let mut i = 0;



while i < self.tok_c.len() {
match &self.tok_c[i][..]{
"deferc" => {i += self.eval_Deferc(scope,i)?;},
"defer" => {i += self.eval_Defer(scope,i)?;},
"@Autowired" => {i += self.eval_Autowired(i)?;},
"{" => {
    self.ret_tok_c.insert(i,self.tok_c[i].clone());
    scope += 1;
    i += 1;
},
"}" => {
    self.ret_tok_c.insert(i,self.tok_c[i].clone());
    scope -=1;
    i +=1;
},
"for" => {
if self.tok_c[i+2] == "in" {
i += self.eval_foreach(i)?;
}
},
"?." => {i += self.eval_nullaccess(i)?;},
"??=" => {i += self.eval_nullcoalese(i)?;},
_ => {
    if self.tok_c[i].contains("deferc"){
        i += self.eval_Deferc(scope, i)?;
    }
    else if freq(&self.tok_c[i], b',') > 1 {
        i += self.eval_multi_assign(i)?;
    }
    else if self.tok_c[i].contains("defer"){
        i += self.eval_Defer(scope, i)?;
    }else if !self.tok_c[i].starts_with("<") && (self.tok_c[i].contains("<") && self.tok_c[i].contains(">")){
        i += self.populate_generics(i)?;
    }
    else if self.tok_c[i].contains("@Autowired"){
        i += self.eval_Autowired(i)?;
    }else if self.tok_c[i].contains("?."){
        i += self.eval_nullaccess(i)?;
    }else if self.tok_c[i].contains("??="){
        i += self.eval_nullcoalese(i)?;
    }else{
        self.ret_tok_c.insert(i,self.tok_c[i].clone());
        i += 1;
    }
},
}

}

Ok(())
}







fn get_name(&self, z: &str) -> String {
z.rsplit(|c| c == ' ' || c == '*')
.next().unwrap_or("").to_string()
}

pub fn print(&self) {

for i in &self.ret_tok_c {
if i.is_empty(){continue;}
if i.contains(";"){
    println!(" {i} ");
}
    print!(" {i} ");
}
}






}



}
```

### `src/util.rs`

- 843 bytes; 44 lines; SHA-256 `068f457ce7f1d9a6a8c3b56671a89776fa53b74fe552b91c60c14eba8b19c357`.

```rust
#[allow(non_camel_case_types,non_snake_case,non_upper_case_globals,unused_imports,dead_code)]
pub mod util {
use std::cmp::{min,max};
use std::{fs, io};
    #[macro_export]
    macro_rules! min{
        ($x:expr) => {$x};
        ($x:expr,$($y:expr),+) => {min($x,min!($($y),+))};
    }
    #[macro_export]
    macro_rules! max{
        ($x:expr) => {$x};
        ($x:expr,$($y:expr),+) => {max($x,max!($($y),+))};
    }

pub fn open_file(path: &str) -> Result<Vec<String>,io::Error> {
let text = fs::read_to_string(path)?;
let words = text
.split_ascii_whitespace() 
.map(|s| s.to_owned())
.collect();
return Ok(words);
}

pub fn get_h(name : &str) -> String {
let mut ret = name.to_string();
ret.pop();
ret.push('h');
ret
}

pub fn freq(s: &str,ch:u8) -> usize{
let mut ret = 0;
for i in s.bytes() {
if i == ch {
    ret += 1;
}
}
ret
}



}
```

### Dependency lockfiles

Exact dependency resolution files are included in full below.

#### `Cargo.lock`

- 382 bytes; 16 lines; SHA-256 `7c7d9b6c45a1c1f8f6be305079d101fcfa8982b5866c418f8df4665c258ffd2f`.

```text
# This file is automatically @generated by Cargo.
# It is not intended for manual editing.
version = 4

[[package]]
name = "PrerustC"
version = "0.1.0"
dependencies = [
 "lazy_static",
]

[[package]]
name = "lazy_static"
version = "1.5.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "bbd2bcb4c963f2ddae06a2efc7e9f3591312473c50c6685e1f298068316e66fe"
```
