# DfPr — Project context archive

> Generated 2026-12-18 from `Projects/DfPr`. Complete included text files are embedded below.

## Project metadata

- Name: `DfPr`
- Greek sin: mu
- Era: II — The Sins of Eternity and Decay
- Sin: Mu
- Subtitle: A Rust dataframe library that brings Polars loading, typed columns, preprocessing, and tensor conversion into one API.
- Description: DfPr wraps Polars with an owned DataValue and DataColumn interface, CSV and first-worksheet Excel loading, dataframe transforms, joins, grouping, category encoding, scaling, train/test splitting, and conversion to the sibling TZoR tensor crate.
- GitHub repository: https://github.com/IhitplayzYT/DfPr
- Technology stack: Rust, Polars, Calamine, TZoR, DataFrames, Tensor Conversion
- Source directory: `Projects/DfPr/`
- Included readable files: 17 (116,657 bytes)
- Excluded paths/assets: 0 (0 bytes)

## Directory and file inventory

```text
DfPr/
  .gitignore
  Cargo.toml
  docs/
  docs/conversion.md
  docs/dataframe.md
  docs/errors.md
  docs/io.md
  docs/preprocessing.md
  docs/types.md
  LICENSE
  README.md
  src/
  src/conversion.rs
  src/dataframe.rs
  src/error.rs
  src/io.rs
  src/lib.rs
  src/preprocessing.rs
  src/types.rs
```

## Pruned directories

Generated builds, dependency checkouts/caches, and runtime output directories are not embedded. Their paths and total on-disk sizes at archive time are listed here.
- `.git/` — pruned directory; 81,067 bytes across files.
- `target/` — pruned directory; 2,092 bytes across files.

## Dependency and build files

- `Cargo.toml`

## README documentation and usage

### `README.md`

# DfPr

`DfPr` is a Rust library for loading CSV and Excel files into a Polars-backed dataframe, working with values through a small typed API, preparing columns, and converting numeric data to tensors from the sibling `Tensors` crate.

## Add the dependency

This repository is a local crate and currently depends on `../TZoR`:

```toml
[dependencies]
DfPr = { path = "../DfPr" }
```

Change the path to the location where you keep this checkout. The crate targets Rust 2024 edition.

## Quick start

```rust
use DfPr::dataframe::DataFrame;
use DfPr::types::{DataColumn, DataValue};

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let frame = DataFrame::from_columns(vec![
        DataColumn::new("name", vec![
            DataValue::String("Ada".into()),
            DataValue::String("Linus".into()),
        ]),
        DataColumn::new("score", vec![
            DataValue::Float64(98.0),
            DataValue::Float64(91.0),
        ]),
    ])?;

    println!("shape: {:?}", frame.shape());
    println!("columns: {:?}", frame.cols());
    Ok(())
}
```

Most fallible operations return `DfPr::error::Result<T>`. `DataFrame` wraps Polars, and you can access the underlying Polars dataframe when you need an API not wrapped here.

## Guides

- [DataFrame API](docs/dataframe.md): constructing, selecting, transforming, joining, splitting, grouping, and tensor export.
- [File I/O](docs/io.md): supported formats, loading/saving, `LoadOptions`, and current option behavior.
- [Types](docs/types.md): `DataValue`, `DataColumn`, and `LoadOptions` syntax and semantics.
- [Preprocessing](docs/preprocessing.md): label encoding, category counts, one-hot encoding, and scaling.
- [Conversions and tensors](docs/conversion.md): Polars conversions, tensor shapes, supported types, and null handling.
- [Errors](docs/errors.md): result alias and error variants.

## Project layout

| Path | Purpose |
| --- | --- |
| `src/dataframe.rs` | Polars-backed `DataFrame` API and `GroupBy` wrapper |
| `src/io.rs` | CSV/Excel loading, CSV saving, and extension detection |
| `src/types.rs` | In-memory value, column, and load-option types |
| `src/conversion.rs` | Polars, `DataColumn`, and tensor conversions |
| `src/preprocessing.rs` | Label encoding and category frequency counting |
| `src/error.rs` | Library error type and result alias |

The implementation uses Polars 0.42, Calamine for XLSX reading, Chrono for date/time values, and the local `Tensors` crate. See `Cargo.toml` for the full dependency and feature list.

## Current scope

File detection supports `.csv`, `.xlsx`, and `.xls` extensions, but the Excel reader is implemented with Calamine's `Xlsx` reader. CSV loading currently delegates to Polars defaults; several `LoadOptions` fields are therefore not applied by CSV loading. The I/O guide calls out which options are active for each operation.

The API is an early-stage library (`0.1.0`). Consult the module guides for exact supported input types and limitations before relying on a conversion or loader option.

## Declared code symbols

The index below is extracted from source declarations; full source follows.

### `src/conversion.rs`
- 12: `pub fn series_to_data_column(series: &Series) -> Result<DataColumn> {`
- 113: `pub fn data_column_to_series(column: &DataColumn) -> Result<Series> {`
- 238: `pub fn data_column_to_tensor<T: Element>(column: &DataColumn) -> Result<Tensor<T>> {`
- 245: `pub fn series_to_tensor<T: Element>(series: &Series) -> Result<Tensor<T>> {`
- 264: `pub fn data_columns_to_tensor_2d<T: Element>(columns: &[DataColumn]) -> Result<Tensor<T>> {`
- 289: `pub fn series_to_tensor_2d<T: Element>(series_vec: &[Series]) -> Result<Tensor<T>> {`
- 314: `pub fn Onehot(c:&DataColumn) -> DataColumn{`
- 334: `pub fn Ordinal(c:&DataColumn) -> DataColumn{`
- 354: `pub fn col_to_tensor<T:Float>(c: &DataColumn) -> Result<Tensor<f64>>{`

### `src/dataframe.rs`
- 14: `pub struct DataFrame {`
- 18: `impl std::fmt::Debug for DataFrame {`
- 19: `fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {`
- 24: `impl DataFrame {`
- 27: `pub fn from_polars(df: polars::frame::DataFrame) -> Self { Self { inner: df } }`
- 30: `pub fn as_polars(&self) -> &polars::frame::DataFrame { &self.inner }`
- 33: `pub fn as_mut_polars(&mut self) -> &mut polars::frame::DataFrame { &mut self.inner }`
- 36: `pub fn from_csv<P: AsRef<Path>>(path: P, options: &LoadOptions) -> Result<Self> { Ok(Self::from_polars(load_csv(path, options)?)) }`
- 39: `pub fn from_excel<P: AsRef<Path>>(path: P, options: &LoadOptions) -> Result<Self> { Ok(Self::from_polars(load_excel(path, options)?)) }`
- 42: `pub fn from_file<P: AsRef<Path>>(path: P, options: &LoadOptions) -> Result<Self> { Ok(Self::from_polars(load_file(path, options)?)) }`
- 45: `pub fn from_columns(columns: Vec<DataColumn>) -> Result<Self> {`
- 51: `pub fn height(&self) -> usize { self.inner.height() }`
- 54: `pub fn width(&self) -> usize { self.inner.width() }`
- 57: `pub fn shape(&self) -> (usize, usize) { (self.height(), self.width()) }`
- 60: `pub fn train_test_split(&self, test_size: f64, shuffle: bool, seed: Option<u64>) -> Result<(Self, Self)> {`
- 73: `pub fn stratified_train_test_split(&self, test_size: f64, stratify_by: &str, seed: Option<u64>) -> Result<(Self, Self)> {`
- 91: `pub fn split_by_mask(&self, test_mask: &[bool]) -> Result<(Self, Self)> {`
- 103: `pub fn categorical_columns(&self) -> Vec<String> { self.cols().into_iter().filter(|name| { self.column(name).map(|column| column.values.iter().any(|value| matches!(value, DataValue::String(_) | DataValue::Bool(_) | DataValue::Date(_) |DataV`
- 106: `pub fn unique_values(&self, column: &str) -> Result<Vec<DataValue>> {`
- 114: `pub fn value_counts(&self, column: &str) -> Result<Vec<(DataValue, usize)>> {`
- 119: `pub fn label_encode(&self, column: &str, output_name: Option<&str>) -> Result<(Self, LabelEncoder)> {`
- 129: `pub fn one_hot_encode(&self, column: &str) -> Result<Self> {`
- 143: `pub fn Standardize(&self, column: &str) -> Result<Self> {`
- 159: `pub fn MinMaxScale(&self, column: &str) -> Result<Self> {`
- 176: `pub fn cols(&self) -> Vec<String> { self.inner.get_column_names().iter().map(|x| x.to_string()).collect() }`
- 179: `pub fn select(&self, names: &[&str]) -> Result<Self> { Ok(Self::from_polars(self.inner.select(names)?)) }`
- 182: `pub fn column(&self, name: &str) -> Result<DataColumn> {`
- 188: `pub fn columns(&self, names: &[&str]) -> Result<Vec<DataColumn>> { names.iter().map(|&name| self.column(name)).collect() }`
- 191: `pub fn filter<F>(&self, predicate: F) -> Result<Self> where F: Fn(&[DataValue]) -> bool{`
- 206: `pub fn filter_expr(&self, expr: Expr) -> Result<Self> { Ok(Self::from_polars( self.inner.clone().lazy().filter(expr).collect()?)) }`
- 209: `pub fn map_column<F>(&self, column: &str, f: F) -> Result<Self> where F: Fn(&DataValue) -> DataValue{`
- 217: `pub fn with_column(&self, _name: &str, column: DataColumn) -> Result<Self> {`
- 222: `pub fn add_column(&self,_name:&str,column:DataColumn) -> Result<Self>{ self.with_column(_name, column)  }`
- 223: `pub fn add_col(&self,_name:&str,column:DataColumn) -> Result<Self>{ self.with_column(_name, column)  }`
- 226: `pub fn drop(&self, names: &[&str]) -> Result<Self> {`
- 233: `pub fn rename(&self, o: &str, n: &str) -> Result<Self> {`
- 240: `pub fn sort(&self, column: &str, descending: bool) -> Result<Self> { Ok(Self::from_polars( self.inner.sort([column], SortMultipleOptions::default().with_order_descending_multi(vec![descending]))?)) }`
- 243: `pub fn group_by(&self, by: &[&str]) -> Result<GroupBy<'_>> { Ok(GroupBy { inner:  self.inner.group_by(by).map_err(|e| DataloaderError::Polars(e))? }) }`
- 246: `pub fn head(&self, n: usize) -> Result<Self> { Ok(Self::from_polars( self.inner.head(Some(n)))) }`
- 249: `pub fn tail(&self, n: usize) -> Result<Self> { Ok(Self::from_polars( self.inner.tail(Some(n)))) }`
- 252: `pub fn slice(&self, offset: usize, length: usize) -> Result<Self> { Ok(Self::from_polars( self.inner.slice(offset as i64, length))) }`
- 255: `pub fn concat_vertical(&self, other: &DataFrame) -> Result<Self> {`
- 262: `pub fn concat_horizontal(&self, other: &DataFrame) -> Result<Self> {`
- 268: `pub fn apply_expr(&self, expr: Expr) -> Result<Self> { Ok(Self::from_polars( self.inner.clone().lazy().select([expr]).collect()?)) }`
- 271: `pub fn column_as_tensor<T: Element>(&self, name: &str) -> Result<Tensor<T>> {`
- 277: `pub fn columns_as_tensor_2d<T: Element>(&self, names: &[&str]) -> Result<Tensor<T>> {`
- 283: `pub fn numeric_as_tensor_2d<T: Element>(&self) -> Result<Tensor<T>> {`
- 297: `pub fn as_data_columns(&self) -> Result<Vec<DataColumn>> { self.cols().iter().map(|name| self.column(name)).collect() }`
- 301: `pub fn unique(&self, subset: Option<&[&str]>) -> Result<Self> {`
- 308: `pub fn null_count(&self) -> Self { Self::from_polars(self.inner.null_count()) }`
- 311: `pub fn fill_null(&self, strategy: FillNullStrategy) -> Result<Self> { Ok(Self::from_polars(self.inner.fill_null(strategy)?)) }`
- 314: `pub fn drop_nulls(&self) -> Result<Self> { Ok(Self::from_polars(self.inner.drop_nulls::<String>(None)?)) }`
- 317: `pub fn cross_join(&self, other: &DataFrame) -> Result<Self> { Ok(Self::from_polars(self.inner.cross_join(&other.inner,None,None)?)) }`
- 320: `pub fn inner_join(&self, other: &DataFrame, on: &str) -> Result<Self> { Ok(Self::from_polars(self.inner.join(&other.inner, [on], [on], JoinArgs::new(JoinType::Inner))?)) }`
- 323: `pub fn left_join(&self, other: &DataFrame, on: &str) -> Result<Self> { Ok(Self::from_polars(self.inner.join(&other.inner, [on], [on], JoinArgs::new(JoinType::Left))?)) }`
- 326: `pub fn right_join(&self, other: &DataFrame, on: &str) -> Result<Self> { Ok(Self::from_polars(self.inner.join(&other.inner, [on], [on], JoinArgs::new(JoinType::Right))?)) }`
- 329: `pub fn full_join(&self, other: &DataFrame, on: &str) -> Result<Self> { Ok(Self::from_polars(self.inner.join(&other.inner, [on], [on], JoinArgs::new(JoinType::Full))?)) }`
- 331: `pub fn join(&self,other: &DataFrame,on: Option<&str>,join_t: JoinType) -> Result<Self>{`
- 342: `pub fn aggregate(&self, aggs: &[Expr]) -> Result<Self> { Ok(Self::from_polars(self.inner.clone().lazy().group_by([col("*")]).agg(aggs).collect()?)) }`
- 346: `pub struct GroupBy<'a> {`
- 350: `impl<'a> GroupBy<'a> {`
- 353: `pub fn first(&self) -> Result<DataFrame> { Ok(DataFrame::from_polars(self.inner.first()?)) }`
- 356: `pub fn last(&self) -> Result<DataFrame> { Ok(DataFrame::from_polars(self.inner.last()?)) }`
- 359: `pub fn sum(&self) -> Result<DataFrame> { Ok(DataFrame::from_polars(self.inner.sum()?)) }`
- 362: `pub fn count(&self) -> Result<DataFrame> { Ok(DataFrame::from_polars(self.inner.count()?)) }`
- 365: `pub fn mean(&self) -> Result<DataFrame> { Ok(DataFrame::from_polars(self.inner.mean()?)) }`
- 368: `pub fn min(&self) -> Result<DataFrame> { Ok(DataFrame::from_polars(self.inner.min()?)) }`
- 371: `pub fn max(&self) -> Result<DataFrame> { Ok(DataFrame::from_polars(self.inner.max()?)) }`
- 374: `struct SplitMix64(u64);`
- 376: `impl SplitMix64 {`
- 377: `fn next(&mut self) -> u64 {`
- 385: `fn shuffle<T>(&mut self, values: &mut [T]) {`
- 393: `fn deterministic_shuffle<T>(values: &mut [T], seed: u64) {`

### `src/error.rs`
- 2: `pub type Result<T> = std::result::Result<T, DataloaderError>;`
- 5: `pub enum DataloaderError {`

### `src/io.rs`
- 10: `pub fn load_csv<P: AsRef<Path>>(path: P, _options: &LoadOptions) -> Result<DataFrame> {`
- 18: `pub fn load_excel<P: AsRef<Path>>(path: P, options: &LoadOptions) -> Result<DataFrame> {`
- 30: `pub fn load_csv_sync<P: AsRef<Path>>(path: P, _options: &LoadOptions) -> Result<DataFrame> {`
- 40: `pub fn load_excel_sync<P: AsRef<Path>>(path: P, options: &LoadOptions) -> Result<DataFrame> {`
- 45: `pub fn save_csv<P: AsRef<Path>>(df: &DataFrame, path: P, options: &LoadOptions) -> Result<()> {`
- 54: `pub fn detect_ftype<P: AsRef<Path>>(path: P) -> Result<FileType> {`
- 65: `pub enum FileType {`
- 71: `pub fn load_file<P: AsRef<Path>>(path: P, options: &LoadOptions) -> Result<DataFrame> {`
- 79: `pub fn load_file_sync<P: AsRef<Path>>(path: P, options: &LoadOptions) -> Result<DataFrame> {`

### `src/lib.rs`
- 1: `pub mod conversion;`
- 2: `pub mod dataframe;`
- 3: `pub mod error;`
- 4: `pub mod io;`
- 5: `pub mod types;`
- 6: `pub mod preprocessing;`

### `src/preprocessing.rs`
- 6: `pub struct LabelEncoder {`
- 10: `impl LabelEncoder {`
- 12: `pub fn fit(column: &DataColumn) -> Self {`
- 21: `pub fn classes(&self) -> &[DataValue] { &self.classes }`
- 24: `pub fn transform(&self, column: &DataColumn, output_name: impl Into<String>) -> Result<DataColumn> {`
- 39: `pub fn inverse_transform(&self, column: &DataColumn, output_name: impl Into<String>) -> Result<DataColumn> {`
- 55: `pub fn value_counts(column: &DataColumn) -> Vec<(DataValue, usize)> {`

### `src/types.rs`
- 7: `pub enum DataValue {`
- 27: `impl DataValue {`
- 29: `pub fn is_numeric(&self) -> bool {`
- 33: `pub fn is_tensorizable(&self) -> bool{`
- 37: `pub fn id(&self,hsher:&mut DefaultHasher) -> u64{`
- 72: `pub fn as_f64(&self) -> Option<f64> {`
- 89: `pub fn type_name(&self) -> &'static str {`
- 112: `impl Display for DataValue {`
- 113: `fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {`
- 139: `pub struct DataColumn {`
- 144: `impl DataColumn {`
- 146: `pub fn new(name: impl Into<String>, values: Vec<DataValue>) -> Self { Self {name: name.into(),values} }`
- 149: `pub fn len(&self) -> usize { self.values.len() }`
- 152: `pub fn is_empty(&self) -> bool { self.values.is_empty() }`
- 155: `pub fn dtype(&self) -> &'static str {`
- 163: `pub fn is_numeric(&self) -> bool { self.values.iter().all(|v| v.is_numeric() || matches!(v, DataValue::Null))}`
- 166: `pub fn is_tensorizable(&self) -> bool { self.values.iter().all(|v| v.is_tensorizable() || matches!(v, DataValue::Null))}`
- 169: `pub fn as_numeric_f64(&self) -> Result<Vec<Option<f64>>, crate::error::DataloaderError> {`
- 178: `pub struct LoadOptions {`
- 186: `impl LoadOptions {`
- 187: `pub fn new() -> Self { Self::default() }`
- 190: `pub fn with_header(mut self, has_header: bool) -> Self {`
- 196: `pub fn with_separator(mut self, sep: char) -> Self {`
- 202: `pub fn with_skip_rows(mut self, skip: usize) -> Self {`
- 208: `pub fn with_null_values(mut self, nulls: Vec<String>) -> Self {`
- 213: `pub fn with_dtype_overrides(mut self, overrides: Vec<(String, String)>) -> Self {`

## Complete included file contents

Each file below is included in full as UTF-8 text. SHA-256 refers to the original file before any secret-like values are redacted.

### `.gitignore`

- 13 bytes; 2 lines; SHA-256 `2c3ba092a9930754abd61d191fc0aef1c9d9cf8c3b03a4551e5bcd65950781c3`.

```text
target/
.env
```

### `Cargo.toml`

- 374 bytes; 14 lines; SHA-256 `523f066fc806b53e0aaf865e31ccb6a327ce6c9e8269b8fde0183cce565d1abd`.

```toml
[package]
name = "DfPr"
version = "0.1.0"
edition = "2024"

[dependencies]
polars = { version = "0.42", features = ["lazy", "dtype-datetime", "dtype-date", "dtype-time", "strings"] }
polars-io = { version = "0.42", features = ["csv"] }
polars-time = { version = "0.42" }
calamine = "0.24"
chrono = "0.4"
Tensors = { path = "../TZoR" }
thiserror = "1.0"
polars-core = "0.42"
```

### `docs/conversion.md`

- 4,073 bytes; 61 lines; SHA-256 `552c87c7587d3a09da331922a9681199498d6da1835b40fb3dcf9d41e55e9f40`.

````md
# Conversions and tensors

The `conversion` module translates between Polars `Series`, `DataColumn`, and the local `Tensors` crate. Most functions return `DfPr::error::Result`.

## Polars Series and `DataColumn`

```rust
use DfPr::conversion::{data_column_to_series, series_to_data_column};
use DfPr::types::{DataColumn, DataValue};
use polars::prelude::Series;

let input = Series::new("count", &[Some(2_i32), None, Some(5)]);
let column = series_to_data_column(&input)?;
let output = data_column_to_series(&DataColumn::new(
    "label",
    vec![DataValue::String("yes".into()), DataValue::Null],
))?;
```

`series_to_data_column(&Series)` supports Polars null, bool, signed/unsigned integer, float, string, date, datetime, and time dtypes. Unsupported Series dtypes return `UnsupportedOperation`. Null entries become `DataValue::Null`.

`data_column_to_series(&DataColumn)` selects the Polars type from the first non-null `DataValue` and supports all scalar variants above plus `Vec`. Values with mismatching variants become null. `Vec` is represented as a nested Series. Empty columns currently convert to a one-null `i32` Series; all-null columns become all-null `i32` Series.

## 1D numeric tensors

The tensor functions are generic over `Tensors::dtype::Element`; values are converted through `T::from_f64`.

- `data_column_to_tensor::<T>(&DataColumn)` accepts numeric DataValues only and errors on nulls.
- `series_to_tensor::<T>(&Series)` supports Polars integer and float types listed in the implementation and errors on null or non-numeric values.
- `DataFrame::column_as_tensor::<T>(name)` is the wrapper method.

```rust
use DfPr::conversion::data_column_to_tensor;
use DfPr::types::{DataColumn, DataValue};
use Tensors::dtype::F32;

let values = DataColumn::new("x", vec![DataValue::Float64(1.5), DataValue::Float64(2.0)]);
let tensor = data_column_to_tensor::<F32>(&values)?;
```

Use an `Element` type available from the sibling `Tensors` crate. The generic type describes output storage; conversion is via `f64`, so very large integers may lose precision.

## 2D tensors

- `data_columns_to_tensor_2d::<T>(&[DataColumn])` requires at least one column, equal column lengths, numeric data, and no nulls.
- `series_to_tensor_2d::<T>(&[Series])` also requires nonempty, equal-length columns and no nulls. Its current Polars support is specifically `Int64`, `Float64`, `Float32`, and `Int32`; other numeric dtypes return a conversion error.
- `DataFrame::columns_as_tensor_2d::<T>(&["x", "y"])` uses the Series converter.
- `DataFrame::numeric_as_tensor_2d::<T>()` finds numeric columns and then uses that same Series converter. It can therefore fail if selected columns have unsupported dtypes or null entries.

The 2D layout is row-major with shape `(row_count, selected_column_count)`. The code appends values row by row and builds a tensor from those rows. Empty input columns are rejected by the free conversion functions. With a dataframe containing zero rows but at least one selected column, tensor construction behavior depends on the `Tensors` crate and may fail.

```rust
let features = frame.columns_as_tensor_2d::<F32>(&["height", "weight"])?;
let all_numeric = frame.numeric_as_tensor_2d::<F32>()?;
```

## Legacy categorical helpers

`Onehot(&DataColumn)` and `Ordinal(&DataColumn)` are public but currently unsafe to call successfully: both allocate a vector with capacity and then index it without pushing/resizing, which panics for nonempty input. Their category ordering also comes from a `HashSet`, so it is not a stable mapping. They are documented here so they are discoverable, but should not be used; use `DataFrame::one_hot_encode` or `LabelEncoder` instead.

`col_to_tensor<T: Float>(&DataColumn)` returns `Tensor<f64>` despite its generic parameter. It supports numeric columns (dropping nulls) and columns of `Vec` values. Because numeric nulls are filtered out, output length can be shorter than input length; mixed or non-tensorizable values return an error. Prefer the explicit 1D/2D APIs when null preservation and shape matter.
````

### `docs/dataframe.md`

- 7,110 bytes; 119 lines; SHA-256 `cc397a6ac5ff5af4b76c6ee0c3c3fe309bbdf2b7574b5021edef121a25de764a`.

````md
# DataFrame API

`dataframe::DataFrame` is a cloneable wrapper around `polars::frame::DataFrame`. Operations generally return a new wrapper, leaving the original frame unchanged. Mutable access is available through `as_mut_polars`.

```rust
use DfPr::dataframe::DataFrame;
use DfPr::error::Result;
use DfPr::types::{DataColumn, DataValue};

fn make_frame() -> Result<DataFrame> {
    DataFrame::from_columns(vec![
        DataColumn::new("city", vec![
            DataValue::String("Delhi".into()),
            DataValue::String("Pune".into()),
        ]),
        DataColumn::new("temperature", vec![
            DataValue::Float64(32.0),
            DataValue::Float64(27.0),
        ]),
    ])
}
```

## Construction and Polars access

- `DataFrame::from_columns(Vec<DataColumn>) -> Result<DataFrame>` converts each column to a Polars Series. All columns must satisfy Polars' dataframe shape and naming rules.
- `DataFrame::from_polars(polars_df)` wraps an existing Polars dataframe.
- `as_polars(&self)` and `as_mut_polars(&mut self)` expose shared or mutable access to the inner frame.
- `from_csv(path, &LoadOptions)`, `from_excel(path, &LoadOptions)`, and `from_file(path, &LoadOptions)` are convenience constructors. See [File I/O](io.md) for the behavior of options.

## Shape and columns

- `height()`, `width()`, and `shape()` return row count, column count, and `(rows, columns)`.
- `cols()` returns column names in dataframe order.
- `column(name)` returns a converted `DataColumn`; `columns(names)` returns several in requested order; `as_data_columns()` converts every column.
- `select(&["a", "b"])` returns a frame with named columns.
- `with_column(name, column)` adds or replaces a column using the name carried by `DataColumn`. Its `_name` parameter is currently ignored. `add_column` and `add_col` are aliases with the same behavior.
- `drop(&["a", "b"])` removes columns; `rename(old, new)` renames one; `head(n)`, `tail(n)`, and `slice(offset, length)` select rows.

```rust
let first_two = frame.select(&["city", "temperature"])?;
let city = first_two.column("city")?;
let preview = first_two.head(5)?;
let without_city = first_two.drop(&["city"])?;
```

Unknown column names return `DataloaderError::ColumnNotFound` or a wrapped Polars error depending on the method.

## Filtering and mapping

`filter` evaluates a closure once per row. Its argument is a row slice containing `DataValue`s ordered by `cols()`:

```rust
let warm = frame.filter(|row| {
    matches!(row.get(1), Some(DataValue::Float64(t)) if *t >= 30.0)
})?;
```

This convenience path materializes every row and converts every column, so it is best for modest data. `filter_expr(expr)` delegates filtering to a Polars lazy expression:

```rust
use polars::prelude::{col, lit};

let warm = frame.filter_expr(col("temperature").gt(lit(30.0)))?;
```

`map_column(name, f)` maps `Fn(&DataValue) -> DataValue` over one existing column and replaces it. Use a consistent output `DataValue` variant (with `Null` as needed), because the first non-null value determines the Polars series dtype.

## Sorting, grouping, aggregation, and joins

- `sort(column, descending)` sorts ascending when `false` and descending when `true`.
- `group_by(&[column, ...])` returns `GroupBy`. Available aggregations are `first`, `last`, `sum`, `count`, `mean`, `min`, and `max`.
- `aggregate(&[Expr])` applies a Polars lazy aggregation expression.
- `inner_join`, `left_join`, `right_join`, and `full_join` join on one same-named key. `cross_join` produces a Cartesian product.
- `join(other, on, JoinType)` dispatches to those methods. `on` is required except for `JoinType::Cross`.
- `concat_vertical` appends rows and expects compatible schemas; `concat_horizontal` combines columns side by side.

```rust
let by_city = frame.group_by(&["city"])?.mean()?;
let ordered = frame.sort("temperature", true)?;
let deduplicated = frame.unique(Some(&["city"]))?;
```

## Nulls and category inspection

- `null_count()` returns a dataframe containing null counts by column.
- `drop_nulls()` removes rows containing nulls.
- `fill_null(FillNullStrategy)` delegates to Polars.
- `unique(subset)` keeps the first row for each unique key (or the full row if `None`).
- `unique_values(column)` returns distinct values in first-seen order, including `DataValue::Null` if present.
- `value_counts(column)` returns `(value, count)` pairs in first-seen order, including null.
- `categorical_columns()` returns columns containing at least one string, bool, date, datetime, or time. It does not classify every non-numeric Polars type as categorical.

## Splitting data

`train_test_split(test_size, shuffle, seed)` returns `(train, test)`. `test_size` must be finite and strictly between 0 and 1. Test rows are `ceil(row_count * test_size)`, clamped so both outputs have at least one row. Shuffling uses a deterministic internal generator; omitted seed means seed `0`. With `shuffle == false`, the first rows are assigned to the test partition and the remaining rows to train.

`stratified_train_test_split(test_size, stratify_by, seed)` shuffles row indexes within each label category and rounds each category's test count, clamped to keep at least one row per category in each partition. It errors if any category appears fewer than twice. `split_by_mask(test_mask)` returns `(train, test)` and expects exactly one bool per row; a wrong mask length propagates a Polars error.

## Preprocessing helpers

- `label_encode(column, output_name)` returns `(new_frame, encoder)`. Default output name is `<column>_encoded`.
- `one_hot_encode(column)` drops the source column and creates bool columns named `<column>_<display value>`. Nulls produce false in all dummy columns. Existing output-name collisions are errors.
- `Standardize(column)` replaces the column with population z-scores. Nulls remain null; a constant column becomes zero. The method uses a capitalized name in the current API.
- `MinMaxScale(column)` replaces numeric values with values in `[0, 1]`. Nulls remain null; a constant column becomes zero.

Scaling errors if a column has no non-null values or contains non-numeric values. These methods fit their statistics on the entire column passed to them; for machine-learning evaluation, split first and derive training statistics separately if data leakage matters.

## Tensor export

- `column_as_tensor::<T>(name)` converts a numeric column to a 1D `Tensors::tensor::Tensor<T>`.
- `columns_as_tensor_2d::<T>(&[...])` converts named numeric columns to a 2D tensor, rows by columns.
- `numeric_as_tensor_2d::<T>()` selects columns that `DataColumn::is_numeric` considers numeric and converts them in dataframe order.

Conversions require supported numeric Polars dtypes and do not accept null cells. See [Conversions and tensors](conversion.md).

## Return values and errors

Most transforms return `crate::error::Result<DataFrame>`. Polars failures are wrapped in `DataloaderError::Polars`; absent columns can produce `ColumnNotFound`; validation and unsupported cases commonly use `Conversion` or `UnsupportedOperation`. See [Errors](errors.md).
````

### `docs/errors.md`

- 1,714 bytes; 38 lines; SHA-256 `ed212ca333974471e721933dc17b757ab96e5da647ee73dcc40e6823f2b91ceb`.

````md
# Errors

Fallible APIs use the crate alias:

```rust
pub type Result<T> = std::result::Result<T, DataloaderError>;
```

The error enum is `DfPr::error::DataloaderError`:

| Variant | Meaning |
| --- | --- |
| `Io(std::io::Error)` | File open/read/write or I/O-backed parsing failure |
| `Polars(polars::error::PolarsError)` | Polars operation or parsing/writing failure |
| `Tensor(String)` | Tensor construction or tensor-library failure |
| `Conversion(String)` | Invalid input, unsupported conversion, or value validation failure |
| `ColumnNotFound(String)` | A named column was not present |
| `InvalidDataType(String, String, String)` | A value/column had a type other than the requested type |
| `UnsupportedOperation(String)` | Operation or source dtype is not implemented |
| `EmptyData` | An operation requires nonempty input |
| `ShapeMismatch(String)` | Inputs do not have compatible dimensions |

Errors implement `std::error::Error` and are formatted with contextual prefixes such as `IO error:`, `Polars error:`, and `Conversion error:`. Use `?` to propagate them into a compatible error type, or pattern-match when callers need to distinguish cases:

```rust
use DfPr::error::{DataloaderError, Result};

fn read_score(frame: &DfPr::dataframe::DataFrame) -> Result<()> {
    match frame.column("score") {
        Ok(scores) => println!("{} values", scores.len()),
        Err(DataloaderError::ColumnNotFound(name)) => eprintln!("missing column: {name}"),
        Err(error) => return Err(error),
    }
    Ok(())
}
```

The exact variant depends on the API path: some methods explicitly map missing names to `ColumnNotFound`, while methods delegated directly to Polars can return `Polars` instead.
````

### `docs/io.md`

- 3,858 bytes; 69 lines; SHA-256 `e177246eaeb2b8927946fd0ea60e184ade09e5943f3814baf1c2ab88eda6bbf0`.

````md
# File I/O

The `io` module provides free functions for loading CSV/XLSX data, saving CSV, and detecting a file type from its extension. The dataframe wrapper exposes `from_csv`, `from_excel`, and `from_file` convenience constructors.

## Loading

```rust
use DfPr::dataframe::DataFrame;
use DfPr::types::LoadOptions;

let options = LoadOptions::new();
let csv = DataFrame::from_csv("data/measurements.csv", &options)?;
let excel = DataFrame::from_excel("data/measurements.xlsx", &options)?;
let detected = DataFrame::from_file("data/measurements.csv", &options)?;
```

Free function signatures:

```rust
pub fn load_csv<P: AsRef<Path>>(path: P, options: &LoadOptions) -> Result<polars::frame::DataFrame>
pub fn load_excel<P: AsRef<Path>>(path: P, options: &LoadOptions) -> Result<polars::frame::DataFrame>
pub fn load_file<P: AsRef<Path>>(path: P, options: &LoadOptions) -> Result<polars::frame::DataFrame>
```

CSV uses `File::open` and `polars::prelude::CsvReader::finish`. Excel loading reads the first worksheet with Calamine's `Xlsx` reader, converts cells to strings, joins them into CSV text, and parses that text using Polars. The Excel path uses `skip_rows` and `separator`; all cells are stringified before Polars infers the resulting CSV columns.

`detect_ftype(path)` is based on the lower-cased extension. It recognizes `csv`, `xlsx`, and `xls` and returns `FileType::{Csv, Excel}`. Although `xls` is recognized, the current reader type is `Xlsx`; legacy `.xls` support is not guaranteed and may fail during workbook opening. Files without extensions and other extensions return a conversion error.

## Loading options and current behavior

`LoadOptions` fields and builder methods are described in [Types](types.md). The current implementation applies options inconsistently:

| Option | `load_csv` / `load_csv_sync` | `load_excel` |
| --- | --- | --- |
| `has_header` | Ignored; Polars reader defaults are used | Ignored by the intermediary CSV reader |
| `separator` | Ignored; Polars reader defaults are used | Used to join cells into intermediary CSV text |
| `skip_rows` | Ignored | Skips rows in the first worksheet before parsing |
| `null_values` | Ignored | Ignored |
| `dtype_overrides` | Ignored | Ignored |

In particular, do not assume setting `with_header(false)` changes CSV loading; this option currently only affects CSV output. The Excel separator influences how the temporary CSV string is built and is not equivalent to a full Excel import setting.

## Synchronous/buffered aliases

`load_csv_sync` reads the entire file into a UTF-8 `String` before parsing. Despite its name, it is still a synchronous function. `load_excel_sync` delegates to `load_excel`, and `load_file_sync` dispatches to these functions. The CSV sync function currently ignores `LoadOptions` just like `load_csv`.

```rust
use DfPr::io::{load_file_sync, FileType, detect_ftype};
use DfPr::types::LoadOptions;

let kind = detect_ftype("data/records.csv")?;
assert_eq!(kind, FileType::Csv);
let raw_polars_df = load_file_sync("data/records.csv", &LoadOptions::new())?;
```

## Saving CSV

```rust
use DfPr::io::save_csv;
use DfPr::types::LoadOptions;

save_csv(frame.as_polars(), "out.csv", &LoadOptions::new().with_header(true))?;
```

`save_csv(&polars_df, path, &options)` creates or truncates the destination and writes with the configured separator (comma by default) and `include_header(options.has_header)`. It accepts a Polars dataframe, so use `frame.as_polars()` with the wrapper. File and Polars failures are returned through the library `Result`.

## Errors

I/O errors (including file open/create failures) become `DataloaderError::Io`; Polars parsing/writing failures become `Polars`; unsupported/missing extensions and missing worksheets use `Conversion`; an empty worksheet after skipping rows uses `EmptyData`. See [Errors](errors.md).
````

### `docs/preprocessing.md`

- 3,310 bytes; 51 lines; SHA-256 `10bf177fbe8cb4fe51b07070a00b75a6d2c5311f9466b907d5bc4bad8985195f`.

````md
# Preprocessing

Preprocessing APIs are split between the `preprocessing` module and convenience methods on `dataframe::DataFrame`.

## Label encoding

`LabelEncoder::fit(&DataColumn)` records distinct non-null values in first-seen order. Nulls are excluded from the classes. This ordering defines the code assignment:

```rust
use DfPr::preprocessing::LabelEncoder;
use DfPr::types::{DataColumn, DataValue};

let labels = DataColumn::new("animal", vec![
    DataValue::String("cat".into()),
    DataValue::String("dog".into()),
    DataValue::String("cat".into()),
    DataValue::Null,
]);
let encoder = LabelEncoder::fit(&labels);
assert_eq!(encoder.classes().len(), 2);
let codes = encoder.transform(&labels, "animal_id")?;
let restored = encoder.inverse_transform(&codes, "animal")?;
```

`transform(column, output_name)` emits zero-based `DataValue::Int32` codes. Null inputs remain null. Any non-null value absent from the fitted classes returns a conversion error. Fit the encoder on training data and reuse it for validation/test data to preserve a consistent mapping.

`inverse_transform(column, output_name)` accepts non-negative integer-valued numeric codes and restores their classes. Nulls remain null. Negative, fractional, non-numeric, or out-of-range codes return a conversion error. `classes()` provides a borrowed slice in encoding order.

For a dataframe, `frame.label_encode("animal", None)` returns a new frame and encoder, writing to `animal_encoded` by default. Pass `Some("animal_code")` to choose another output column. The original label column is retained.

## One-hot encoding

`DataFrame::one_hot_encode(column)` creates one boolean column for each distinct non-null category and removes the original column. Each generated name is `<source_column>_<category Display>`. A row has `true` in its matching category column; nulls are false in every generated column. If a generated name collides with an existing column, the method errors. Distinct categories that stringify to the same name can also cause a collision.

```rust
let expanded = frame.one_hot_encode("animal")?;
```

The lower-level `conversion::Onehot` helper is a legacy experimental function with implementation issues; prefer `DataFrame::one_hot_encode` for dataframe work. See [Conversions](conversion.md) before using it.

## Value counts

`preprocessing::value_counts(&DataColumn)` returns each distinct `DataValue` with its frequency in first-seen order. Null is counted as a category. `DataFrame::value_counts(column)` is the convenient fallible wrapper because it first validates and retrieves the named column.

## Numeric scaling

`DataFrame::Standardize(column)` computes population mean and standard deviation from the non-null values, then replaces values with `(x - mean) / std_dev`. Nulls remain null; if the standard deviation is zero, present values become `0.0`.

`DataFrame::MinMaxScale(column)` computes `(x - min) / (max - min)`. Nulls remain null; if min equals max, present values become `0.0`. Both methods error on all-null/empty data or non-numeric columns. Each returns a new frame and leaves the source frame alone.

These scaling methods calculate statistics from the supplied frame. For model evaluation, calculate transforms from training data only to avoid leaking test-set statistics.
````

### `docs/types.md`

- 3,932 bytes; 91 lines; SHA-256 `a9b80d8669894868fab33dc685c51d69457b870155998d3cab435222c0fb9ca7`.

````md
# Value and column types

The `types` module defines the library's owned, row-oriented interface for individual values and columns, plus the configuration type used by file I/O.

## `DataValue`

```rust
pub enum DataValue {
    Null,
    Bool(bool),
    Int8(i8), Int16(i16), Int32(i32), Int64(i64),
    UInt8(u8), UInt16(u16), UInt32(u32), UInt64(u64),
    Float32(f32), Float64(f64),
    String(String),
    Date(chrono::NaiveDate),
    DateTime(chrono::NaiveDateTime),
    Time(chrono::NaiveTime),
    Vec(Vec<f64>),
}
```

Construct values explicitly, for example `DataValue::Int32(4)`, `DataValue::String("ok".into())`, or `DataValue::Null`. The date/time variants use Chrono's naive (timezone-free) types. `Vec` stores a vector of `f64` and is used by some conversion helpers; it is not a scalar numeric value.

Methods:

- `is_numeric()` is true for the integer and float variants only.
- `is_tensorizable()` is true for `Vec` only.
- `as_f64()` converts numeric variants to `f64`; other variants return `None`.
- `type_name()` returns a short string such as `"i32"`, `"string"`, `"datetime"`, or `"vec"`.
- `id(&mut DefaultHasher)` hashes an internal byte representation and is used by legacy encoding helpers. It is not a stable external identifier format; do not persist it as a category ID.
- `Display` renders the value for formatting. `Null` renders as `null`; strings render without quotes.

The enum derives `PartialEq`, not `Eq` or `Hash`. Floating-point comparisons therefore follow Rust `f32`/`f64` semantics (for example, NaN is not equal to itself).

## `DataColumn`

```rust
pub struct DataColumn {
    pub name: String,
    pub values: Vec<DataValue>,
}
```

Create columns with `DataColumn::new(name, values)`. Both fields are public, so callers can inspect and modify them directly. A dataframe's columns must have matching lengths.

```rust
let ages = DataColumn::new("age", vec![
    DataValue::Int32(29),
    DataValue::Null,
    DataValue::Int32(34),
]);
assert_eq!(ages.len(), 3);
assert!(ages.is_numeric());
let as_f64: Vec<Option<f64>> = ages.as_numeric_f64()?;
```

Methods:

- `len()` and `is_empty()` inspect the number of entries.
- `dtype()` returns the first entry's type name, or `"unknown"` for an empty column. It does not validate all entries.
- `is_numeric()` returns true when every value is a number or null. Empty columns pass this check vacuously.
- `is_tensorizable()` returns true when every value is a `Vec` or null. Empty columns also pass vacuously.
- `as_numeric_f64()` returns one `Option<f64>` per row, retaining null positions. It errors if any non-null value is non-numeric.

When converting a `DataColumn` to Polars, the first non-null value chooses the series type; values of another variant are converted to null by the current converter. Keep non-null values homogeneous. An all-null column becomes a nullable integer series, and an empty column is represented as a one-null integer series by the current implementation; avoid relying on empty-column round trips.

## `LoadOptions`

```rust
#[derive(Clone, Debug, Default)]
pub struct LoadOptions {
    pub has_header: bool,
    pub separator: Option<char>,
    pub skip_rows: usize,
    pub null_values: Option<Vec<String>>,
    pub dtype_overrides: Option<Vec<(String, String)>>,
}
```

Builder syntax is chainable:

```rust
let options = LoadOptions::new()
    .with_header(true)
    .with_separator(';')
    .with_skip_rows(1)
    .with_null_values(vec!["NA".into(), "-".into()])
    .with_dtype_overrides(vec![("age".into(), "i64".into())]);
```

Fields are public and builders consume and return `Self`. See [File I/O](io.md) for which operations currently honor these values. At present, CSV loading does not apply the options; Excel loading only uses `skip_rows` and `separator`; CSV saving uses `has_header` and `separator`. `null_values` and `dtype_overrides` are currently not applied by these implementations.
````

### `LICENSE`

- 35,020 bytes; 674 lines; SHA-256 `dce9b01135968b715d3f078a03a68f1325a6f24061392c1fd6048e23087fea64`.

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

DfPr :
    Copyright (C) 2026 Ihit R Acharya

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

    email: ihitexe@gmail.com

  If the program does terminal interaction, make it output a short
notice like this when it starts in an interactive mode:

    DfPr Copyright (C) 2026 Ihit R Acharya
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

- 3,038 bytes; 68 lines; SHA-256 `8b3e396be8cc3dc44dafcb8fd7072d01f3ca5597e2f145bbbc6612cffefd51ba`.

````md
# DfPr

`DfPr` is a Rust library for loading CSV and Excel files into a Polars-backed dataframe, working with values through a small typed API, preparing columns, and converting numeric data to tensors from the sibling `Tensors` crate.

## Add the dependency

This repository is a local crate and currently depends on `../TZoR`:

```toml
[dependencies]
DfPr = { path = "../DfPr" }
```

Change the path to the location where you keep this checkout. The crate targets Rust 2024 edition.

## Quick start

```rust
use DfPr::dataframe::DataFrame;
use DfPr::types::{DataColumn, DataValue};

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let frame = DataFrame::from_columns(vec![
        DataColumn::new("name", vec![
            DataValue::String("Ada".into()),
            DataValue::String("Linus".into()),
        ]),
        DataColumn::new("score", vec![
            DataValue::Float64(98.0),
            DataValue::Float64(91.0),
        ]),
    ])?;

    println!("shape: {:?}", frame.shape());
    println!("columns: {:?}", frame.cols());
    Ok(())
}
```

Most fallible operations return `DfPr::error::Result<T>`. `DataFrame` wraps Polars, and you can access the underlying Polars dataframe when you need an API not wrapped here.

## Guides

- [DataFrame API](docs/dataframe.md): constructing, selecting, transforming, joining, splitting, grouping, and tensor export.
- [File I/O](docs/io.md): supported formats, loading/saving, `LoadOptions`, and current option behavior.
- [Types](docs/types.md): `DataValue`, `DataColumn`, and `LoadOptions` syntax and semantics.
- [Preprocessing](docs/preprocessing.md): label encoding, category counts, one-hot encoding, and scaling.
- [Conversions and tensors](docs/conversion.md): Polars conversions, tensor shapes, supported types, and null handling.
- [Errors](docs/errors.md): result alias and error variants.

## Project layout

| Path | Purpose |
| --- | --- |
| `src/dataframe.rs` | Polars-backed `DataFrame` API and `GroupBy` wrapper |
| `src/io.rs` | CSV/Excel loading, CSV saving, and extension detection |
| `src/types.rs` | In-memory value, column, and load-option types |
| `src/conversion.rs` | Polars, `DataColumn`, and tensor conversions |
| `src/preprocessing.rs` | Label encoding and category frequency counting |
| `src/error.rs` | Library error type and result alias |

The implementation uses Polars 0.42, Calamine for XLSX reading, Chrono for date/time values, and the local `Tensors` crate. See `Cargo.toml` for the full dependency and feature list.

## Current scope

File detection supports `.csv`, `.xlsx`, and `.xls` extensions, but the Excel reader is implemented with Calamine's `Xlsx` reader. CSV loading currently delegates to Polars defaults; several `LoadOptions` fields are therefore not applied by CSV loading. The I/O guide calls out which options are active for each operation.

The API is an early-stage library (`0.1.0`). Consult the module guides for exact supported input types and limitations before relying on a conversion or loader option.
````

### `src/conversion.rs`

- 18,885 bytes; 362 lines; SHA-256 `9364d08ee0da688d6fc63ec2f0e8d066472858b44569c448b29862d1ba1fe03f`.

```rust
use std::collections::{HashMap, HashSet};
use std::hash::DefaultHasher;

use crate::error::{DataloaderError, Result};
use crate::types::{DataColumn, DataValue};
use chrono::{NaiveDate, NaiveDateTime, NaiveTime};
use polars::prelude::*;
use Tensors::tensor::Tensor;
use Tensors::dtype::{Element, Float};

/// Convert Polars Series to DataColumn
pub fn series_to_data_column(series: &Series) -> Result<DataColumn> {
    let name = series.name().to_string();
    let values = match series.dtype() {
        DataType::Null => vec![DataValue::Null; series.len()],
        DataType::Boolean => {
            series.bool().map_err(|e| DataloaderError::Conversion(e.to_string()))?.into_iter().map(|opt| match opt {
                Some(b) => DataValue::Bool(b),
                None => DataValue::Null,
            }).collect()
        }
        DataType::Int8 => {
            series.i8().map_err(|e| DataloaderError::Conversion(e.to_string()))?.into_iter().map(|opt| match opt {
                Some(v) => DataValue::Int8(v),
                None => DataValue::Null,
            }).collect()
        }
        DataType::Int16 => {
            series.i16().map_err(|e| DataloaderError::Conversion(e.to_string()))?.into_iter().map(|opt| match opt {
                Some(v) => DataValue::Int16(v),
                None => DataValue::Null,
            }).collect()
        }
        DataType::Int32 => {
            series.i32().map_err(|e| DataloaderError::Conversion(e.to_string()))?.into_iter().map(|opt| match opt {
                Some(v) => DataValue::Int32(v),
                None => DataValue::Null,
            }).collect()
        }
        DataType::Int64 => {
            series.i64().map_err(|e| DataloaderError::Conversion(e.to_string()))?.into_iter().map(|opt| match opt {
                Some(v) => DataValue::Int64(v),
                None => DataValue::Null,
            }).collect()
        }
        DataType::UInt8 => {
            series.u8().map_err(|e| DataloaderError::Conversion(e.to_string()))?.into_iter().map(|opt| match opt {
                Some(v) => DataValue::UInt8(v),
                None => DataValue::Null,
            }).collect()
        }
        DataType::UInt16 => {
            series.u16().map_err(|e| DataloaderError::Conversion(e.to_string()))?.into_iter().map(|opt| match opt {
                Some(v) => DataValue::UInt16(v),
                None => DataValue::Null,
            }).collect()
        }
        DataType::UInt32 => {
            series.u32().map_err(|e| DataloaderError::Conversion(e.to_string()))?.into_iter().map(|opt| match opt {
                Some(v) => DataValue::UInt32(v),
                None => DataValue::Null,
            }).collect()
        }
        DataType::UInt64 => {
            series.u64().map_err(|e| DataloaderError::Conversion(e.to_string()))?.into_iter().map(|opt| match opt {
                Some(v) => DataValue::UInt64(v),
                None => DataValue::Null,
            }).collect()
        }
        DataType::Float32 => {
            series.f32().map_err(|e| DataloaderError::Conversion(e.to_string()))?.into_iter().map(|opt| match opt {
                Some(v) => DataValue::Float32(v),
                None => DataValue::Null,
            }).collect()
        }
        DataType::Float64 => {
            series.f64().map_err(|e| DataloaderError::Conversion(e.to_string()))?.into_iter().map(|opt| match opt {
                Some(v) => DataValue::Float64(v),
                None => DataValue::Null,
            }).collect()
        }
        DataType::String => {
            series.str().map_err(|e| DataloaderError::Conversion(e.to_string()))?.into_iter().map(|opt| match opt {
                Some(s) => DataValue::String(s.to_string()),
                None => DataValue::Null,
            }).collect()
        }
        DataType::Date => {
            series.date().map_err(|e| DataloaderError::Conversion(e.to_string()))?.into_iter().map(|opt| match opt {
                Some(d) => DataValue::Date(NaiveDate::from_num_days_from_ce_opt(d).unwrap_or(NaiveDate::from_ymd_opt(1970, 1, 1).unwrap())),
                None => DataValue::Null,
            }).collect()
        }
        DataType::Datetime(_, _) => {
            series.datetime().map_err(|e| DataloaderError::Conversion(e.to_string()))?.into_iter().map(|opt| match opt {
                Some(dt) => DataValue::DateTime(NaiveDateTime::from_timestamp_opt(dt, 0).unwrap_or_else(|| NaiveDateTime::from_timestamp_opt(0, 0).unwrap())),
                None => DataValue::Null,
            }).collect()
        }
        DataType::Time => {
            series.time().map_err(|e| DataloaderError::Conversion(e.to_string()))?.into_iter().map(|opt| match opt {
                Some(t) => DataValue::Time(NaiveTime::from_num_seconds_from_midnight_opt(t as u32, 0).unwrap_or(NaiveTime::from_hms_opt(0, 0, 0).unwrap())),
                None => DataValue::Null,
            }).collect()
        }
        dt => { return Err(DataloaderError::UnsupportedOperation(format!("Unsupported dtype: {:?}",dt)))}
    };

    Ok(DataColumn::new(name, values))
}

/// Convert DataColumn to a Polars Series
pub fn data_column_to_series(column: &DataColumn) -> Result<Series> {
    if column.is_empty() { return Ok(Series::new(&column.name, &[None as Option<i32>])); }
    let non_null = column.values.iter().find(|value| !matches!(value, DataValue::Null));
    match non_null.unwrap_or(&DataValue::Null) {
        DataValue::Null => {
            let vals: Vec<Option<i32>> = vec![None; column.values.len()];
            Ok(Series::new(&column.name, vals))
        }
        DataValue::Bool(_) => {
            let vals: Vec<Option<bool>> = column.values.iter().map(|v| match v {
                    DataValue::Bool(b) => Some(*b),
                    _ => None,
                }).collect();
            Ok(Series::new(&column.name, vals))
        }
        DataValue::Int8(_) => {
            let vals: Vec<Option<i8>> = column.values.iter().map(|v| match v {
                    DataValue::Int8(i) => Some(*i),
                    _ => None,
                }).collect();
            Ok(Series::new(&column.name, vals))
        }
        DataValue::Int16(_) => {
            let vals: Vec<Option<i16>> = column.values.iter().map(|v| match v {
                    DataValue::Int16(i) => Some(*i),
                    _ => None,
                }).collect();
            Ok(Series::new(&column.name, vals))
        }
        DataValue::Int32(_) => {
            let vals: Vec<Option<i32>> = column.values.iter().map(|v| match v {
                    DataValue::Int32(i) => Some(*i),
                    _ => None,
                }).collect();
            Ok(Series::new(&column.name, vals))
        }
        DataValue::Int64(_) => {
            let vals: Vec<Option<i64>> = column.values.iter().map(|v| match v {
                    DataValue::Int64(i) => Some(*i),
                    _ => None,
                }).collect();
            Ok(Series::new(&column.name, vals))
        }
        DataValue::UInt8(_) => {
            let vals: Vec<Option<i32>> = column.values.iter().map(|v| match v {
                    DataValue::UInt8(i) => Some(*i as i32),
                    _ => None,
                }).collect();
            Ok(Series::new(&column.name, vals))
        }
        DataValue::UInt16(_) => {
            let vals: Vec<Option<i32>> = column.values.iter().map(|v| match v {
                    DataValue::UInt16(i) => Some(*i as i32),
                    _ => None,
                }).collect();
            Ok(Series::new(&column.name, vals))
        }
        DataValue::UInt32(_) => {
            let vals: Vec<Option<u32>> = column.values.iter().map(|v| match v {
                    DataValue::UInt32(i) => Some(*i),
                    _ => None,
                }).collect();
            Ok(Series::new(&column.name, vals))
        }
        DataValue::UInt64(_) => {
            let vals: Vec<Option<u64>> = column.values.iter().map(|v| match v {
                    DataValue::UInt64(i) => Some(*i),
                    _ => None,
                }).collect();
            Ok(Series::new(&column.name, vals))
        }
        DataValue::Float32(_) => {
            let vals: Vec<Option<f32>> = column.values.iter().map(|v| match v {
                    DataValue::Float32(f) => Some(*f),
                    _ => None,
                }).collect();
            Ok(Series::new(&column.name, vals))
        }
        DataValue::Float64(_) => {
            let vals: Vec<Option<f64>> = column.values.iter().map(|v| match v {
                    DataValue::Float64(f) => Some(*f),
                    _ => None,
                }).collect();
            Ok(Series::new(&column.name, vals))
        }
        DataValue::String(_) => {
            let vals: Vec<Option<String>> = column.values.iter().map(|v| match v {
                    DataValue::String(s) => Some(s.clone()),
                    _ => None,
                }).collect();
            Ok(Series::new(&column.name, vals))
        }
        DataValue::Date(_) => {
            let vals: Vec<Option<NaiveDate>> = column.values.iter().map(|v| match v {
                    DataValue::Date(d) => Some(*d),
                    _ => None,
                }).collect();
            Ok(Series::new(&column.name, vals))
        }
        DataValue::DateTime(_) => {
            let vals: Vec<Option<NaiveDateTime>> = column.values.iter().map(|v| match v {
                    DataValue::DateTime(dt) => Some(*dt),
                    _ => None,
                }).collect();
            Ok(Series::new(&column.name, vals))
        }
        DataValue::Time(_) => {
            let vals: Vec<Option<NaiveTime>> = column.values.iter().map(|v| match v {
                    DataValue::Time(t) => Some(*t),
                    _ => None,
                }).collect();
            Ok(Series::new(&column.name, vals))
        },
        DataValue::Vec(_) => {
        let vals: Vec<Option<Vec<f64>>> = column.values.iter().map(|v| match v {
                DataValue::Vec(t) => Some(t.clone()),
                _ => None,
            }).collect();
            Ok(Series::new(&column.name, vals.iter().map(|v| {v.as_ref().map(|values| {Series::new("".into(), values.as_slice())})
        }).collect::<Vec<Option<Series>>>()))
    }
    }
}

/// Convert a numeric DataColumn to a Tensor
pub fn data_column_to_tensor<T: Element>(column: &DataColumn) -> Result<Tensor<T>> {
    if !column.is_numeric() { return Err(DataloaderError::Conversion(format!("Column '{}' is non-numeric and can't be converted to Tensor",column.name))); }
    let data: Vec<T> = column.values.iter().map(|v| { v.as_f64().map(|f| T::from_f64(f)).ok_or_else(|| DataloaderError::Conversion("Null value in numeric column".to_string()))}).collect::<Result<Vec<_>>>()?;
    Tensor::from_1d(data).map_err(|x| DataloaderError::Tensor(format!("Tensor error: {x}")))
}

/// Convert a Polars Series to a Tensor (numeric only)
pub fn series_to_tensor<T: Element>(series: &Series) -> Result<Tensor<T>> {
    let data: Vec<T> = match series.dtype() {
        DataType::Int8 => series.i8().map_err(|e| DataloaderError::Conversion(e.to_string()))?.into_iter().map(|opt| opt.map(|v| T::from_f64(v as f64))).collect::<Option<Vec<_>>>().ok_or_else(|| DataloaderError::Conversion("Null val in series".to_string()))?,
        DataType::Int16 => series.i16().map_err(|e| DataloaderError::Conversion(e.to_string()))?.into_iter().map(|opt| opt.map(|v| T::from_f64(v as f64))).collect::<Option<Vec<_>>>().ok_or_else(|| DataloaderError::Conversion("Null val in series".to_string()))?,
        DataType::Int32 => series.i32().map_err(|e| DataloaderError::Conversion(e.to_string()))?.into_iter().map(|opt| opt.map(|v| T::from_f64(v as f64))).collect::<Option<Vec<_>>>().ok_or_else(|| DataloaderError::Conversion("Null val in series".to_string()))?,
        DataType::Int64 => series.i64().map_err(|e| DataloaderError::Conversion(e.to_string()))?.into_iter().map(|opt| opt.map(|v| T::from_f64(v as f64))).collect::<Option<Vec<_>>>().ok_or_else(|| DataloaderError::Conversion("Null val in series".to_string()))?,
        DataType::UInt8 => series.u8().map_err(|e| DataloaderError::Conversion(e.to_string()))?.into_iter().map(|opt| opt.map(|v| T::from_f64(v as f64))).collect::<Option<Vec<_>>>().ok_or_else(|| DataloaderError::Conversion("Null val in series".to_string()))?,
        DataType::UInt16 => series.u16().map_err(|e| DataloaderError::Conversion(e.to_string()))?.into_iter().map(|opt| opt.map(|v| T::from_f64(v as f64))).collect::<Option<Vec<_>>>().ok_or_else(|| DataloaderError::Conversion("Null val in series".to_string()))?,
        DataType::UInt32 => series.u32().map_err(|e| DataloaderError::Conversion(e.to_string()))?.into_iter().map(|opt| opt.map(|v| T::from_f64(v as f64))).collect::<Option<Vec<_>>>().ok_or_else(|| DataloaderError::Conversion("Null val in series".to_string()))?,
        DataType::UInt64 => series.u64().map_err(|e| DataloaderError::Conversion(e.to_string()))?.into_iter().map(|opt| opt.map(|v| T::from_f64(v as f64))).collect::<Option<Vec<_>>>().ok_or_else(|| DataloaderError::Conversion("Null val in series".to_string()))?,
        DataType::Float32 => series.f32().map_err(|e| DataloaderError::Conversion(e.to_string()))?.into_iter().map(|opt| opt.map(|v| T::from_f64(v as f64))).collect::<Option<Vec<_>>>().ok_or_else(|| DataloaderError::Conversion("Null val in series".to_string()))?,
        DataType::Float64 => series.f64().map_err(|e| DataloaderError::Conversion(e.to_string()))?.into_iter().map(|opt| opt.map(|v| T::from_f64(v))).collect::<Option<Vec<_>>>().ok_or_else(|| DataloaderError::Conversion("Null val in series".to_string()))?,
        dt => { return Err(DataloaderError::Conversion(format!("Cannot convert non-numeric type {:?} to Tensor",dt)))
        }
    };
    Tensor::from_1d(data).map_err(|x| DataloaderError::Tensor(format!("Tensor error: {x}")))
}

/// Convert multiple numeric DataColumns to a 2D Tensor
pub fn data_columns_to_tensor_2d<T: Element>(columns: &[DataColumn]) -> Result<Tensor<T>> {
    if columns.is_empty() { return Err(DataloaderError::EmptyData); }
    let (m,n) = (columns.len(),columns[0].len());
    if !columns.iter().all(|c| c.len() == n) { return Err(DataloaderError::ShapeMismatch("All col should be same len".to_string())); }
    if !columns.iter().all(|c| c.is_numeric()) {return Err(DataloaderError::Conversion("All cols should be numeric".to_string()));}

    let mut data = Vec::with_capacity(m * n );
    for row in 0..n {
        for col in columns {
            match &col.values[row] {
                DataValue::Null => { return Err(DataloaderError::Conversion("Null val in col".to_string())) }
                v => {
                    if let Some(f) = v.as_f64() {
                        data.push(T::from_f64(f));
                    } else {
                        return Err(DataloaderError::Conversion("Non-numeric val in col".to_string()));
                    }
                }
            }
        }
    }
    Tensor::from_2d(data.chunks(m).map(|chunk| chunk.to_vec()).collect()).map_err(|x| DataloaderError::Tensor(format!("Loader failed due to Tensor error: {x}")))
}

/// Convert multiple Polars Series to a 2D Tensor
pub fn series_to_tensor_2d<T: Element>(series_vec: &[Series]) -> Result<Tensor<T>> {
    if series_vec.is_empty() { return Err(DataloaderError::EmptyData); }
    let  (m,n)= (series_vec.len(),series_vec[0].len());
    if !series_vec.iter().all(|s| s.len() == n) { return Err(DataloaderError::ShapeMismatch("All series should be same len".to_string())); }
    let mut data = Vec::with_capacity(m * n);
    for row in 0..n {
        for series in series_vec {
            let val = match series.dtype() {
                DataType::Int64 => series.i64().map_err(|e| DataloaderError::Conversion(e.to_string()))?.get(row).map(|v| T::from_f64(v as f64)),
                DataType::Float64 => series.f64().map_err(|e| DataloaderError::Conversion(e.to_string()))?.get(row).map(|v| T::from_f64(v)),
                DataType::Float32 => series.f32().map_err(|e| DataloaderError::Conversion(e.to_string()))?.get(row).map(|v| T::from_f64(v as f64)),
                DataType::Int32 => series.i32().map_err(|e| DataloaderError::Conversion(e.to_string()))?.get(row).map(|v| T::from_f64(v as f64)),
                _ => { return Err(DataloaderError::Conversion(format!("Unsupported type {:?} for makign tensor",series.dtype()))) }
            };

            match val {
                Some(v) => data.push(v),
                None => { return Err(DataloaderError::Conversion("Null val in series".to_string())) }
            }
        }
    }
    Tensor::from_2d(data.chunks(m).map(|chunk| chunk.to_vec()).collect()).map_err(|x| DataloaderError::Tensor(format!("Tensor error: {x}")))
}


pub fn Onehot(c:&DataColumn) -> DataColumn{
    let mut hsher = DefaultHasher::new();
    let mut seen = HashSet::new();
    c.values.iter().for_each(|x| { 
        seen.insert(x.id(&mut hsher));
    });
    let l = seen.len();
    let mp = seen.into_iter().enumerate().map(|(i,x)| {
        let mut v = vec![0.0;l];
        v[i] = 1.0;
        (x,v)
    }).collect::<HashMap<u64,Vec<f64>>>();
    let mut k = Vec::with_capacity(c.len());
    c.values.iter().enumerate().for_each(|(i,x)| { 
        k[i] = DataValue::Vec(mp.get(&x.id(&mut hsher)).unwrap().clone());
    });
    
    DataColumn::new(c.name.clone(),k)
}

pub fn Ordinal(c:&DataColumn) -> DataColumn{
    let mut hsher = DefaultHasher::new();
    let mut seen = HashSet::new();
    c.values.iter().for_each(|x| { 
        seen.insert(x.id(&mut hsher));
    });
    let l = seen.len();
    let mp = seen.into_iter().enumerate().map(|(i,x)| {
        (x,vec![(i+1) as f64])
    }).collect::<HashMap<u64,Vec<f64>>>();

    let mut k = Vec::with_capacity(c.len());
    c.values.iter().enumerate().for_each(|(i,x)| { 
        k[i] = DataValue::Vec(mp.get(&x.id(&mut hsher)).unwrap().clone());
    });
    
    DataColumn::new(c.name.clone(),k)
}


pub fn col_to_tensor<T:Float>(c: &DataColumn) -> Result<Tensor<f64>>{
   if c.is_tensorizable(){       
        Ok(Tensor::from_2d( c.values.clone().into_iter().filter_map(|x| if matches!(x,DataValue::Vec(_)){Some(match x {DataValue::Vec(p) => p,_=>{panic!("Not possible")}})}else{None}).collect::<Vec<Vec<f64>>>()).map_err(|x|{ DataloaderError::Tensor(x.to_string())})?)
   }else if c.is_numeric(){
        Ok(Tensor::from_1d( c.values.clone().into_iter().filter_map(|x| if matches!(x,DataValue::Null){None}else{Some(x.as_f64().unwrap())}).collect::<Vec<f64>>()).map_err(|x|{ DataloaderError::Tensor(x.to_string())})?)
   }else{
    return Err(DataloaderError::InvalidDataType(c.name.clone(), "DataValue::Vec or DataValue::is_numeric() type".to_string(), "Non Tensorizable oir Non Numeirc".to_string()));
   }
}
```

### `src/dataframe.rs`

- 19,290 bytes; 396 lines; SHA-256 `f5fa144de56c3f4fac8616966f4ba48bec80be727a6bfe2698ae4f23fa4a5d44`.

```rust
use polars::prelude::*;
use crate::conversion::{series_to_data_column, series_to_tensor,series_to_tensor_2d};
use crate::error::{DataloaderError, Result};
use crate::io::{load_csv, load_excel, load_file};
use crate::types::LoadOptions;
use crate::types::{DataColumn, DataValue};
use std::path::Path;
use Tensors::dtype::Element;
use Tensors::tensor::Tensor;
use crate::preprocessing::{value_counts as count_values, LabelEncoder};

/// Main DataFrame wrapper over Polars 
#[derive(Clone)]
pub struct DataFrame {
    inner: polars::frame::DataFrame,
}

impl std::fmt::Debug for DataFrame {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        write!(f, "DataFrame(shape={:?}, columns={:?})", self.shape(), self.cols())
    }
}

impl DataFrame {

    /// Create a new DataFrame from Polars DataFrame
    pub fn from_polars(df: polars::frame::DataFrame) -> Self { Self { inner: df } }

    /// Get the underlying Polars DataFrame
    pub fn as_polars(&self) -> &polars::frame::DataFrame { &self.inner }

    /// Get mutable reference to underlying Polars DataFrame
    pub fn as_mut_polars(&mut self) -> &mut polars::frame::DataFrame { &mut self.inner }

    /// Load from CSV file
    pub fn from_csv<P: AsRef<Path>>(path: P, options: &LoadOptions) -> Result<Self> { Ok(Self::from_polars(load_csv(path, options)?)) }

    /// Load from Excel file
    pub fn from_excel<P: AsRef<Path>>(path: P, options: &LoadOptions) -> Result<Self> { Ok(Self::from_polars(load_excel(path, options)?)) }

    /// Load from file (auto-detect type)
    pub fn from_file<P: AsRef<Path>>(path: P, options: &LoadOptions) -> Result<Self> { Ok(Self::from_polars(load_file(path, options)?)) }

    /// Create DataFrame from a vector of DataColumns
    pub fn from_columns(columns: Vec<DataColumn>) -> Result<Self> {
        let series_vec: Vec<Series> = columns.iter().map(|col| crate::conversion::data_column_to_series(col)).collect::<Result<_>>()?;
        Ok(Self::from_polars(polars::frame::DataFrame::new(series_vec)?))
    }
    
    /// No of rows
    pub fn height(&self) -> usize { self.inner.height() }

    /// No of cols
    pub fn width(&self) -> usize { self.inner.width() }

    /// Get shape (rows, columns)
    pub fn shape(&self) -> (usize, usize) { (self.height(), self.width()) }

    /// Split into training and test Dataframes. test_size is a fraction in (0, 1).
    pub fn train_test_split(&self, test_size: f64, shuffle: bool, seed: Option<u64>) -> Result<(Self, Self)> {
        if !(0.0 < test_size && test_size < 1.0) || !test_size.is_finite() { return Err(DataloaderError::Conversion("test_size must be between 0 and 1".to_string())); }
        let rows = self.height();
        if rows < 2 { return Err(DataloaderError::EmptyData); }
        let test_count = ((rows as f64 * test_size).ceil() as usize).clamp(1, rows - 1);
        let mut indices: Vec<usize> = (0..rows).collect();
        if shuffle { deterministic_shuffle(&mut indices, seed.unwrap_or(0)); }
        let mut test_mask = vec![false; rows];
        for index in indices.into_iter().take(test_count) { test_mask[index] = true; }
        self.split_by_mask(&test_mask)
    }

    /// Split while preserving the label proportions
    pub fn stratified_train_test_split(&self, test_size: f64, stratify_by: &str, seed: Option<u64>) -> Result<(Self, Self)> {
        if !(0.0 < test_size && test_size < 1.0) || !test_size.is_finite() { return Err(DataloaderError::Conversion("test_size must be between 0 and 1".to_string())); }
        let labels = self.column(stratify_by)?;
        if self.height() < 2 { return Err(DataloaderError::EmptyData); }
        let groups = count_values(&labels);
        if groups.iter().any(|(_, count)| *count < 2) { return Err(DataloaderError::Conversion("Every stratification category must have at least two rows".to_string())); }
        let mut test_mask = vec![false; self.height()];
        let mut rng = SplitMix64(seed.unwrap_or(0));
        for (category, count) in groups {
            let mut indices: Vec<usize> = labels.values.iter().enumerate().filter_map(|(index, value)| if *value == category { Some(index) } else { None }).collect();
            rng.shuffle(&mut indices);
            let test_count = ((count as f64 * test_size).round() as usize).clamp(1, count - 1);
            for index in indices.into_iter().take(test_count) { test_mask[index] = true; }
        }
        self.split_by_mask(&test_mask)
    }

    // Split the dataset by a boolmask
    pub fn split_by_mask(&self, test_mask: &[bool]) -> Result<(Self, Self)> {
        let mask = Series::new("split_mask", test_mask.to_vec());
        let mask = mask.bool().map_err(|error| DataloaderError::Conversion(error.to_string()))?;
        let test = self.inner.filter(mask)?;
        let train_mask: Vec<bool> = test_mask.iter().map(|value| !value).collect();
        let mask = Series::new("split_mask", train_mask);
        let mask = mask.bool().map_err(|error| DataloaderError::Conversion(error.to_string()))?;
        let train = self.inner.filter(mask)?;
        Ok((Self::from_polars(train), Self::from_polars(test)))
    }

    /// Names of categorical col
    pub fn categorical_columns(&self) -> Vec<String> { self.cols().into_iter().filter(|name| { self.column(name).map(|column| column.values.iter().any(|value| matches!(value, DataValue::String(_) | DataValue::Bool(_) | DataValue::Date(_) |DataValue::DateTime(_) | DataValue::Time(_)))).unwrap_or(false) }).collect() }

    /// Unique values in first-seen order, including null if present.
    pub fn unique_values(&self, column: &str) -> Result<Vec<DataValue>> {
        let values = self.column(column)?.values;
        let mut unique = Vec::new();
        for value in values { if !unique.contains(&value) { unique.push(value); } }
        Ok(unique)
    }

    /// Count each value including null if present.
    pub fn value_counts(&self, column: &str) -> Result<Vec<(DataValue, usize)>> {
        Ok(count_values(&self.column(column)?))
    }

    /// Fit a label encoder on one column
    pub fn label_encode(&self, column: &str, output_name: Option<&str>) -> Result<(Self, LabelEncoder)> {
        let src = self.column(column)?;
        let encoder = LabelEncoder::fit(&src);
        let encoded = encoder.transform(&src, output_name.unwrap_or(&format!("{column}_encoded")))?;
        let name = encoded.clone().name;
        Ok((self.with_column(&name, encoded)?, encoder))
    }

    /// Replace a categorical column with boolean dummy columns, like pandas `get_dummies`.
    /// Null values produce false in every dummy column.
    pub fn one_hot_encode(&self, column: &str) -> Result<Self> {
        let source = self.column(column)?;
        let categories: Vec<DataValue> = self.unique_values(column)?.into_iter().filter(|value| !matches!(value, DataValue::Null)).collect();
        let mut result = self.drop(&[column])?;
        for category in categories {
            let name = format!("{column}_{}", category);
            if result.cols().iter().any(|existing| existing == &name) { return Err(DataloaderError::Conversion(format!("One-hot output column '{name}' already exists"))); }
            let values = source.values.iter().map(|value| DataValue::Bool(*value == category)).collect();
            result = result.with_column(&name.clone(), DataColumn::new(name, values))?;
        }
        Ok(result)
    }

    /// Standardize a numeric col
    pub fn Standardize(&self, column: &str) -> Result<Self> {
        let src = self.column(column)?;
        let x = src.as_numeric_f64()?;
        let non_null: Vec<f64> = x.iter().flatten().copied().collect();
        if non_null.is_empty() { return Err(DataloaderError::EmptyData); }
        let mean = non_null.iter().sum::<f64>() / non_null.len() as f64;
        let std_dev = (non_null.iter().map(|value| (value - mean).powi(2)).sum::<f64>() / non_null.len() as f64).sqrt();
        let scaled = x.into_iter().map(|value| match value {
            Some(value) if std_dev > 0.0 => DataValue::Float64((value - mean) / std_dev),
            Some(_) => DataValue::Float64(0.0),
            None => DataValue::Null,
        }).collect();
        self.with_column(column, DataColumn::new(column, scaled))
    }

    /// Scale a numeric column into [0, 1]
    pub fn MinMaxScale(&self, column: &str) -> Result<Self> {
        let source = self.column(column)?;
        let numbers = source.as_numeric_f64()?;
        let present: Vec<f64> = numbers.iter().flatten().copied().collect();
        if present.is_empty() { return Err(DataloaderError::EmptyData); }
        let min = present.iter().copied().fold(f64::INFINITY, f64::min);
        let max = present.iter().copied().fold(f64::NEG_INFINITY, f64::max);
        let range = max - min;
        let scaled = numbers.into_iter().map(|value| match value {
            Some(value) if range > 0.0 => DataValue::Float64((value - min) / range),
            Some(_) => DataValue::Float64(0.0),
            None => DataValue::Null,
        }).collect();
        self.with_column(column, DataColumn::new(column, scaled))
    }

    /// Get col names
    pub fn cols(&self) -> Vec<String> { self.inner.get_column_names().iter().map(|x| x.to_string()).collect() }

    /// Select cols by name
    pub fn select(&self, names: &[&str]) -> Result<Self> { Ok(Self::from_polars(self.inner.select(names)?)) }

    /// Select cols by name as Datacolumn
    pub fn column(&self, name: &str) -> Result<DataColumn> {
        let series = self.inner.column(name).map_err(|_| DataloaderError::ColumnNotFound(name.to_string()))?;
        series_to_data_column(series)
    }

    /// Select cols as DataColumns
    pub fn columns(&self, names: &[&str]) -> Result<Vec<DataColumn>> { names.iter().map(|&name| self.column(name)).collect() }

    /// Filter rows
    pub fn filter<F>(&self, predicate: F) -> Result<Self> where F: Fn(&[DataValue]) -> bool{
        let h = self.height();
        let col_names = self.cols();
        let mut mask = Vec::with_capacity(h);
        for row_idx in 0..h {
            let row_values: Vec<DataValue> = col_names.iter().map(|name| { self.column(name).unwrap().values[row_idx].clone()}).collect();
            mask.push(predicate(&row_values));
        }
        let s = Series::new("mask", mask);
        let mask_bool = s.bool().map_err(|_| DataloaderError::Conversion("Failed to convert Series into bool".to_string()))?;
        let ret = self.inner.filter(mask_bool)?;
        Ok(Self::from_polars(ret))
    }

    /// Filter using Polars expression
    pub fn filter_expr(&self, expr: Expr) -> Result<Self> { Ok(Self::from_polars( self.inner.clone().lazy().filter(expr).collect()?)) }
    
    /// Map fxn over col
    pub fn map_column<F>(&self, column: &str, f: F) -> Result<Self> where F: Fn(&DataValue) -> DataValue{
        let mapped = DataColumn::new(column,self.column(column)?.values.iter().map(f).collect());
        let mut ret = self.inner.clone();
        ret.replace(column,crate::conversion::data_column_to_series(&mapped)?)?;
        Ok(Self::from_polars(ret))
    }

    /// Add a new col
    pub fn with_column(&self, _name: &str, column: DataColumn) -> Result<Self> {
        let mut ret = self.inner.clone();
        ret.with_column(crate::conversion::data_column_to_series(&column)?)?;
        Ok(Self::from_polars(ret))
    }
    pub fn add_column(&self,_name:&str,column:DataColumn) -> Result<Self>{ self.with_column(_name, column)  }
    pub fn add_col(&self,_name:&str,column:DataColumn) -> Result<Self>{ self.with_column(_name, column)  }

    /// Drop cols
    pub fn drop(&self, names: &[&str]) -> Result<Self> {
        let mut ret = self.inner.clone();
        for name in names { ret = ret.drop(name)?; }
        Ok(Self::from_polars(ret))
    }

    /// Rename col
    pub fn rename(&self, o: &str, n: &str) -> Result<Self> {
        let mut ret = self.inner.clone();
        ret.rename(o, n)?;
        Ok(Self::from_polars(ret))
    }

    /// Sort col
    pub fn sort(&self, column: &str, descending: bool) -> Result<Self> { Ok(Self::from_polars( self.inner.sort([column], SortMultipleOptions::default().with_order_descending_multi(vec![descending]))?)) }

    /// Group by col
    pub fn group_by(&self, by: &[&str]) -> Result<GroupBy<'_>> { Ok(GroupBy { inner:  self.inner.group_by(by).map_err(|e| DataloaderError::Polars(e))? }) }

    /// Get first n rows
    pub fn head(&self, n: usize) -> Result<Self> { Ok(Self::from_polars( self.inner.head(Some(n)))) }

    /// Get last n rows
    pub fn tail(&self, n: usize) -> Result<Self> { Ok(Self::from_polars( self.inner.tail(Some(n)))) }

    /// Get rows by idx from offset upto offset+length 
    pub fn slice(&self, offset: usize, length: usize) -> Result<Self> { Ok(Self::from_polars( self.inner.slice(offset as i64, length))) }

    /// Vertically concat with other df 
    pub fn concat_vertical(&self, other: &DataFrame) -> Result<Self> {
        let mut df = self.inner.clone();
        df.vstack_mut(&other.inner).map_err(|e| DataloaderError::Polars(e))?;
        Ok(Self::from_polars(df))
    }

    // Horizontally concat with other df
    pub fn concat_horizontal(&self, other: &DataFrame) -> Result<Self> {
        let df = polars::functions::concat_df_horizontal(&[self.inner.clone(), other.inner.clone()],true)?;
        Ok(Self::from_polars(df))
    }

    /// Apply polars expr to the df
    pub fn apply_expr(&self, expr: Expr) -> Result<Self> { Ok(Self::from_polars( self.inner.clone().lazy().select([expr]).collect()?)) }

    /// Get col as tensor
    pub fn column_as_tensor<T: Element>(&self, name: &str) -> Result<Tensor<T>> {
        let ret = self.inner.column(name).map_err(|_| DataloaderError::ColumnNotFound(name.to_string()))?;
        series_to_tensor(ret)
    }

    /// Get mutliple cols as 2d tensor
    pub fn columns_as_tensor_2d<T: Element>(&self, names: &[&str]) -> Result<Tensor<T>> {
        let series_vec: Vec<Series> = names.iter().map(|&name| { self.inner.column(name).map_err(|_| DataloaderError::ColumnNotFound(name.to_string())).cloned()}).collect::<Result<_>>()?;
        series_to_tensor_2d(&series_vec)
    }

    /// Get numeric cols only as 2d tensor
    pub fn numeric_as_tensor_2d<T: Element>(&self) -> Result<Tensor<T>> {
        let col_names = self.cols();
        let numeric_names: Vec<&str> = col_names.iter().filter(|&name| {
                if let Ok(col) = self.column(name) {
                    col.is_numeric()
                } else {
                    false
                }
            }).map(|s| s.as_str()).collect();
        if numeric_names.is_empty() { return Err(DataloaderError::Conversion("No numeric columns found".to_string())); }
        self.columns_as_tensor_2d(&numeric_names)
    }

    /// Get all cols as DataColumns
    pub fn as_data_columns(&self) -> Result<Vec<DataColumn>> { self.cols().iter().map(|name| self.column(name)).collect() }

    /// Drop duplicate rows
    // Made using AI
    pub fn unique(&self, subset: Option<&[&str]>) -> Result<Self> {
        let subset_vec = subset.map(|s| s.iter().map(|&x| x.to_string()).collect::<Vec<_>>());
        let df = self.inner.unique(subset_vec.as_deref(), UniqueKeepStrategy::First, None)?;
        Ok(Self::from_polars(df))
    }

    /// Count nulls per col
    pub fn null_count(&self) -> Self { Self::from_polars(self.inner.null_count()) }

    /// Fill null with default
    pub fn fill_null(&self, strategy: FillNullStrategy) -> Result<Self> { Ok(Self::from_polars(self.inner.fill_null(strategy)?)) }

    /// Drop rows with null 
    pub fn drop_nulls(&self) -> Result<Self> { Ok(Self::from_polars(self.inner.drop_nulls::<String>(None)?)) }

    /// Cross join
    pub fn cross_join(&self, other: &DataFrame) -> Result<Self> { Ok(Self::from_polars(self.inner.cross_join(&other.inner,None,None)?)) }

    /// Inner join
    pub fn inner_join(&self, other: &DataFrame, on: &str) -> Result<Self> { Ok(Self::from_polars(self.inner.join(&other.inner, [on], [on], JoinArgs::new(JoinType::Inner))?)) }

    /// Left join
    pub fn left_join(&self, other: &DataFrame, on: &str) -> Result<Self> { Ok(Self::from_polars(self.inner.join(&other.inner, [on], [on], JoinArgs::new(JoinType::Left))?)) }

    /// Right join
    pub fn right_join(&self, other: &DataFrame, on: &str) -> Result<Self> { Ok(Self::from_polars(self.inner.join(&other.inner, [on], [on], JoinArgs::new(JoinType::Right))?)) }

    /// Full join
    pub fn full_join(&self, other: &DataFrame, on: &str) -> Result<Self> { Ok(Self::from_polars(self.inner.join(&other.inner, [on], [on], JoinArgs::new(JoinType::Full))?)) }

    pub fn join(&self,other: &DataFrame,on: Option<&str>,join_t: JoinType) -> Result<Self>{
        match join_t{
            JoinType::Cross => {self.cross_join(other)}
            JoinType::Left => {self.left_join(other,on.ok_or(DataloaderError::UnsupportedOperation("Require the on field for left join".to_string()))?)}
            JoinType::Right => {self.right_join(other,on.ok_or(DataloaderError::UnsupportedOperation("Require the on field for right join".to_string()))?)}
            JoinType::Inner => {self.inner_join(other,on.ok_or(DataloaderError::UnsupportedOperation("Require the on field for inner join".to_string()))?)}
            JoinType::Full => {self.full_join(other,on.ok_or(DataloaderError::UnsupportedOperation("Require the on field for full join".to_string()))?)}
        }
    }

    /// aggregate using polars expr 
    pub fn aggregate(&self, aggs: &[Expr]) -> Result<Self> { Ok(Self::from_polars(self.inner.clone().lazy().group_by([col("*")]).agg(aggs).collect()?)) }
}

/// group by wrapper
pub struct GroupBy<'a> {
    inner: polars::frame::group_by::GroupBy<'a>,
}

impl<'a> GroupBy<'a> {
    
    /// Get first row of each group
    pub fn first(&self) -> Result<DataFrame> { Ok(DataFrame::from_polars(self.inner.first()?)) }

    /// Get last row of each group
    pub fn last(&self) -> Result<DataFrame> { Ok(DataFrame::from_polars(self.inner.last()?)) }

    /// Sum of each group
    pub fn sum(&self) -> Result<DataFrame> { Ok(DataFrame::from_polars(self.inner.sum()?)) }

    /// Count of each group
    pub fn count(&self) -> Result<DataFrame> { Ok(DataFrame::from_polars(self.inner.count()?)) }

    /// Mean of each group
    pub fn mean(&self) -> Result<DataFrame> { Ok(DataFrame::from_polars(self.inner.mean()?)) }

    /// Min of each group
    pub fn min(&self) -> Result<DataFrame> { Ok(DataFrame::from_polars(self.inner.min()?)) }

    /// Max of each group
    pub fn max(&self) -> Result<DataFrame> { Ok(DataFrame::from_polars(self.inner.max()?)) }
}

struct SplitMix64(u64);

impl SplitMix64 {
    fn next(&mut self) -> u64 {
        self.0 = self.0.wrapping_add(0x9E3779B97F4A7C15);
        let mut value = self.0;
        value = (value ^ (value >> 30)).wrapping_mul(0xBF58476D1CE4E5B9);
        value = (value ^ (value >> 27)).wrapping_mul(0x94D049BB133111EB);
        value ^ (value >> 31)
    }

    fn shuffle<T>(&mut self, values: &mut [T]) {
        for index in (1..values.len()).rev() {
            let other = (self.next() as usize) % (index + 1);
            values.swap(index, other);
        }
    }
}

fn deterministic_shuffle<T>(values: &mut [T], seed: u64) {
    SplitMix64(seed).shuffle(values);
}

```

### `src/error.rs`

- 767 bytes; 24 lines; SHA-256 `781537738e24a6942b6d53b22ad2798a89d43f44e6a22c8cdc3c515d20308a28`.

```rust
use thiserror::Error;
pub type Result<T> = std::result::Result<T, DataloaderError>;

#[derive(Error, Debug)]
pub enum DataloaderError {
    #[error("IO error: {0}")]
    Io(#[from] std::io::Error),
    #[error("Polars error: {0}")]
    Polars(#[from] polars::error::PolarsError),
    #[error("Tensor error: {0}")]
    Tensor(String),
    #[error("Conversion error: {0}")]
    Conversion(String),
    #[error("Column not found: {0}")]
    ColumnNotFound(String),
    #[error("Invalid data type for column '{0}': expected {1}, found {2}")]
    InvalidDataType(String, String, String),
    #[error("Unsupported operation: {0}")]
    UnsupportedOperation(String),
    #[error("Empty data")]
    EmptyData,
    #[error("Shape mismatch: {0}")]
    ShapeMismatch(String),
}
```

### `src/io.rs`

- 3,708 bytes; 84 lines; SHA-256 `88ef127ac0956fd3206009f53575b17cabdc3a10bcb61ceee9f2ed44d8ef86e3`.

```rust
use crate::error::{DataloaderError, Result};
use crate::types::LoadOptions;
use calamine::{Reader, Xlsx, open_workbook};
use polars::prelude::*;
use std::fs::File;
use std::io::{BufReader, Read};
use std::path::Path;

/// Load data from csv file
pub fn load_csv<P: AsRef<Path>>(path: P, _options: &LoadOptions) -> Result<DataFrame> {
    let file = File::open(path.as_ref())?;
    let df = CsvReader::new(file).finish().map_err(|e| DataloaderError::Polars(e))?;
    Ok(df)
}

/// Load data from execl file
/// Fxn internally converts excel sheet to csv then parse it using polars 
pub fn load_excel<P: AsRef<Path>>(path: P, options: &LoadOptions) -> Result<DataFrame> {
    let mut sheets: Xlsx<_> = open_workbook(path.as_ref()).map_err(|e| DataloaderError::Io(std::io::Error::new(std::io::ErrorKind::Other, e)))?;
    let range = sheets.worksheet_range_at(0).ok_or_else(|| DataloaderError::Conversion("Worksheet not found".to_string()))?.map_err(|e| DataloaderError::Io(std::io::Error::new(std::io::ErrorKind::Other, e)))?;
    let rows: Vec<Vec<String>> = range.rows().skip(options.skip_rows).map(|row| {row.iter().map(|x| x.to_string()).collect()}).collect();
    if rows.is_empty() { return Err(DataloaderError::EmptyData); }
    let sep = options.separator.unwrap_or(',');
    let csv_content: String = rows.iter().map(|row| row.join(&sep.to_string())).collect::<Vec<_>>().join("\n");
    let df = CsvReader::new(std::io::Cursor::new(csv_content)).finish().map_err(|e| DataloaderError::Polars(e))?;
    Ok(df)
}

/// Load buffered data from a CSV file
pub fn load_csv_sync<P: AsRef<Path>>(path: P, _options: &LoadOptions) -> Result<DataFrame> {
    let file = File::open(path.as_ref())?;
    let mut buf_reader = BufReader::new(file);
    let mut content = String::new();
    buf_reader.read_to_string(&mut content)?;
    let df = CsvReader::new(std::io::Cursor::new(content)).finish().map_err(|e| DataloaderError::Polars(e))?;
    Ok(df)
}

/// Load buffered data from an Excel file
pub fn load_excel_sync<P: AsRef<Path>>(path: P, options: &LoadOptions) -> Result<DataFrame> {
    load_excel(path, options)
}

/// Save polars Dataframe to csv
pub fn save_csv<P: AsRef<Path>>(df: &DataFrame, path: P, options: &LoadOptions) -> Result<()> {
    let file = File::create(path.as_ref())?;
    let mut csv_writer = CsvWriter::new(file).include_header(options.has_header).with_separator(options.separator.unwrap_or(',') as u8);
    let mut df_clone = df.clone();
    csv_writer.finish(&mut df_clone).map_err(|e| DataloaderError::Polars(e))?;
    Ok(())
}

/// File type from ext
pub fn detect_ftype<P: AsRef<Path>>(path: P) -> Result<FileType> {
    let path = path.as_ref();
    let ext = path.extension().and_then(|ext| ext.to_str()).ok_or_else(|| DataloaderError::Conversion("File has no extension".to_string()))?;
    match ext.to_lowercase().as_str() {
        "csv" => Ok(FileType::Csv),
        "xlsx" | "xls" => Ok(FileType::Excel),
        _ => Err(DataloaderError::Conversion(format!("Unsupported file ext: {}\nOnly csv and excel are supported as of now",ext))),
    }
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum FileType {
    Csv,
    Excel,
}

/// Load data from file
pub fn load_file<P: AsRef<Path>>(path: P, options: &LoadOptions) -> Result<DataFrame> {
    match detect_ftype(&path)? {
        FileType::Csv => load_csv(path, options),
        FileType::Excel => load_excel(path, options),
    }
}

/// Load buffered data from file
pub fn load_file_sync<P: AsRef<Path>>(path: P, options: &LoadOptions) -> Result<DataFrame> {
    match detect_ftype(&path)? {
        FileType::Csv => load_csv_sync(path, options),
        FileType::Excel => load_excel_sync(path, options),
    }
}
```

### `src/lib.rs`

- 142 bytes; 8 lines; SHA-256 `c99114497edb143182b34dd1112afa0748f82cc9f91077e07b209ae7eb5b7c79`.

```rust
pub mod conversion;
pub mod dataframe;
pub mod error;
pub mod io;
pub mod types;
pub mod preprocessing;

pub use preprocessing::LabelEncoder;
```

### `src/preprocessing.rs`

- 2,647 bytes; 66 lines; SHA-256 `30de09059507bb670933d8a49ff730c6fdb6e52e4fd6be1625ec44359860c2bd`.

```rust
use crate::error::{DataloaderError, Result};
use crate::types::{DataColumn, DataValue};

/// Null values stay null when transformed. Values not observed during fitting return an error
#[derive(Clone, Debug)]
pub struct LabelEncoder {
    classes: Vec<DataValue>,
}

impl LabelEncoder {

    pub fn fit(column: &DataColumn) -> Self {
        let mut classes = Vec::new();
        for value in &column.values {
            if matches!(value, DataValue::Null) { continue; }
            if !classes.contains(value) { classes.push(value.clone()); }
        }
        Self { classes }
    }

    pub fn classes(&self) -> &[DataValue] { &self.classes }

    /// Convert categories to zero-based integer codes
    pub fn transform(&self, column: &DataColumn, output_name: impl Into<String>) -> Result<DataColumn> {
        let mut encoded = Vec::with_capacity(column.len());
        for value in &column.values {
            if matches!(value, DataValue::Null) {
                encoded.push(DataValue::Null);
            } else if let Some(index) = self.classes.iter().position(|class| class == value) {
                encoded.push(DataValue::Int32(index as i32));
            } else {
                return Err(DataloaderError::Conversion(format!("Unknown category '{value}' for label encoder")));
            }
        }
        Ok(DataColumn::new(output_name, encoded))
    }

    /// Restore values from integer codes
    pub fn inverse_transform(&self, column: &DataColumn, output_name: impl Into<String>) -> Result<DataColumn> {
        let mut decoded = Vec::with_capacity(column.len());
        for value in &column.values {
            if matches!(value, DataValue::Null) {
                decoded.push(DataValue::Null);
                continue;
            }
            let index = value.as_f64().filter(|number| { number.is_finite() && *number >= 0.0 && number.fract() == 0.0 }).map(|number| number as usize).ok_or_else(|| DataloaderError::Conversion("Label codes must be non-negative integers".to_string()))?;
            let class = self.classes.get(index).ok_or_else(|| {DataloaderError::Conversion(format!("Label code {index} is outside the fitted classes"))})?;
            decoded.push(class.clone());
        }
        Ok(DataColumn::new(output_name, decoded))
    }
}


pub fn value_counts(column: &DataColumn) -> Vec<(DataValue, usize)> {
    let mut counts: Vec<(DataValue, usize)> = Vec::new();
    for v in &column.values {
        if let Some((_, count)) = counts.iter_mut().find(|(category, _)| category == v) {
            *count += 1;
        } else {
            counts.push((v.clone(), 1));
        }
    }
    counts
}

```

### `src/types.rs`

- 8,776 bytes; 217 lines; SHA-256 `084e6909614cfa926d6016370197b14164bfa1e8712e553ad74179de41ac2b8b`.

```rust
use Tensors::{dtype::Float, tensor::Tensor};
use chrono::{NaiveDate, NaiveDateTime, NaiveTime};
use std::{fmt::{self, Display}, hash::{DefaultHasher, Hasher}};

// Enum for dataframe types
#[derive(Clone, Debug, PartialEq)]
pub enum DataValue {
    Null,
    Bool(bool),
    Int8(i8),
    Int16(i16),
    Int32(i32),
    Int64(i64),
    UInt8(u8),
    UInt16(u16),
    UInt32(u32),
    UInt64(u64),
    Float32(f32),
    Float64(f64),
    String(String),
    Date(NaiveDate),
    DateTime(NaiveDateTime),
    Time(NaiveTime),
    Vec(Vec<f64>)
}

impl DataValue {
    /// Check if numeric for tensor conversion
    pub fn is_numeric(&self) -> bool {
        matches!(self, DataValue::Int8(_) | DataValue::Int16(_) | DataValue::Int32(_) | DataValue::Int64(_) | DataValue::UInt8(_) | DataValue::UInt16(_) | DataValue::UInt32(_) | DataValue::UInt64(_) | DataValue::Float32(_) | DataValue::Float64(_))
    }

    pub fn is_tensorizable(&self) -> bool{
        matches!(self,DataValue::Vec(_))
    }

    pub fn id(&self,hsher:&mut DefaultHasher) -> u64{
        let date_buf;
        let datetime_buf;
        let time_buf;
        let mut bt = vec![];
        let k = match self{
            DataValue::Null => {"5863e54a8654d191ee7d2d8c5f6d946d173e066b6ebc5763244ca255eef2a0af1a0d3ccdb2772a9dc13f27b11783eb30c68175fbf1d51c017ceead5906ea47555l".as_bytes()}, // Random hash so strings id dont collide with Null
            DataValue::Bool(v) => { if *v { &[b'1']} else{&[b'0']}},
            DataValue::String(v) => {v.as_bytes()},
            DataValue::Date(v) => {date_buf = v.to_string();date_buf.as_bytes()},
            DataValue::DateTime(v) => {datetime_buf = v.to_string();datetime_buf.as_bytes()},
            DataValue::Time(v) => {time_buf = v.to_string();time_buf.as_bytes()},
            DataValue::Int8(v) => {&[*v as u8]},
            DataValue::Int16(v) => {&[(*v & 0x0F) as u8,(*v & 0xFF) as u8]},
            DataValue::Int32(v) => {&[(*v & 0x000F) as u8,(*v & 0x00F0) as u8,(*v & 0x0F00) as u8,(*v & 0xF000) as u8]},
            DataValue::Int64(v) => {&[(*v & 0x0000000f) as u8,(*v & 0x000000f0) as u8,(*v & 0x00000f00) as u8,(*v & 0x0000f000) as u8,(*v & 0x000f0000) as u8,(*v & 0x00f00000) as u8,(*v & 0x0f000000) as u8,(*v & 0xf0000000) as u8]},
            DataValue::UInt8(v) => { &[*v] },
            DataValue::UInt16(v) => {&[(*v & 0x0F) as u8,(*v & 0xFF) as u8]},
            DataValue::UInt32(v) =>{&[(*v & 0x000F) as u8,(*v & 0x00F0) as u8,(*v & 0x0F00) as u8,(*v & 0xF000) as u8]},
            DataValue::UInt64(v) =>{&[(*v & 0x0000000f) as u8,(*v & 0x000000f0) as u8,(*v & 0x00000f00) as u8,(*v & 0x0000f000) as u8,(*v & 0x000f0000) as u8,(*v & 0x00f00000) as u8,(*v & 0x0f000000) as u8,(*v & 0xf0000000) as u8]},
            DataValue::Float32(v) =>{let v = v.to_bits();&[(v & 0x000F) as u8,(v & 0x00F0) as u8,(v & 0x0F00) as u8,(v & 0xF000) as u8]},
            DataValue::Float64(v) =>{let v = v.to_bits();&[(v & 0x0000000f) as u8,(v & 0x000000f0) as u8,(v & 0x00000f00) as u8,(v & 0x0000f000) as u8,(v & 0x000f0000) as u8,(v & 0x00f00000) as u8,(v & 0x0f000000) as u8,(v & 0xf0000000) as u8]},
            DataValue::Vec(v) => {
                for c in v{
                    let c = c.to_bits();
                    bt.append(&mut vec![(c & 0x0000000f) as u8,(c & 0x000000f0) as u8,(c & 0x00000f00) as u8,(c & 0x0000f000) as u8,(c & 0x000f0000) as u8,(c & 0x00f00000) as u8,(c & 0x0f000000) as u8,(c & 0xf0000000) as u8]);
                }
                &bt   
            }
            };
        hsher.write(k);
        hsher.finish()
    }

    /// Convert to f64 if numeric
    pub fn as_f64(&self) -> Option<f64> {
        match self {
            DataValue::Int8(v) => Some(*v as f64),
            DataValue::Int16(v) => Some(*v as f64),
            DataValue::Int32(v) => Some(*v as f64),
            DataValue::Int64(v) => Some(*v as f64),
            DataValue::UInt8(v) => Some(*v as f64),
            DataValue::UInt16(v) => Some(*v as f64),
            DataValue::UInt32(v) => Some(*v as f64),
            DataValue::UInt64(v) => Some(*v as f64),
            DataValue::Float32(v) => Some(*v as f64),
            DataValue::Float64(v) => Some(*v),
            _ => None,
        }
    }

    /// Get the type as str 
    pub fn type_name(&self) -> &'static str {
        match self {
            DataValue::Null => "null",
            DataValue::Bool(_) => "bool",
            DataValue::Int8(_) => "i8",
            DataValue::Int16(_) => "i16",
            DataValue::Int32(_) => "i32",
            DataValue::Int64(_) => "i64",
            DataValue::UInt8(_) => "u8",
            DataValue::UInt16(_) => "u16",
            DataValue::UInt32(_) => "u32",
            DataValue::UInt64(_) => "u64",
            DataValue::Float32(_) => "f32",
            DataValue::Float64(_) => "f64",
            DataValue::String(_) => "string",
            DataValue::Date(_) => "date",
            DataValue::DateTime(_) => "datetime",
            DataValue::Time(_) => "time",
            DataValue::Vec(_) => "vec"
        }
    }
}

impl Display for DataValue {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            DataValue::Null => write!(f, "null"),
            DataValue::Bool(v) => write!(f, "{}", v),
            DataValue::Int8(v) => write!(f, "{}", v),
            DataValue::Int16(v) => write!(f, "{}", v),
            DataValue::Int32(v) => write!(f, "{}", v),
            DataValue::Int64(v) => write!(f, "{}", v),
            DataValue::UInt8(v) => write!(f, "{}", v),
            DataValue::UInt16(v) => write!(f, "{}", v),
            DataValue::UInt32(v) => write!(f, "{}", v),
            DataValue::UInt64(v) => write!(f, "{}", v),
            DataValue::Float32(v) => write!(f, "{}", v),
            DataValue::Float64(v) => write!(f, "{}", v),
            DataValue::String(v) => write!(f, "{}", v),
            DataValue::Date(v) => write!(f, "{}", v),
            DataValue::DateTime(v) => write!(f, "{}", v),
            DataValue::Time(v) => write!(f, "{}", v),
            DataValue::Vec(v) => write!(f, "{:?}", v),
        }
    }
}


/// Column with mlti type data
#[derive(Clone, Debug)]
pub struct DataColumn {
    pub name: String,
    pub values: Vec<DataValue>,
}

impl DataColumn {
    /// Create a new DataColumn
    pub fn new(name: impl Into<String>, values: Vec<DataValue>) -> Self { Self {name: name.into(),values} }

    /// Get len of DataColumn
    pub fn len(&self) -> usize { self.values.len() }
    
    /// Check if DataColumn is empty
    pub fn is_empty(&self) -> bool { self.values.is_empty() }

    /// Get the col's dtype
    pub fn dtype(&self) -> &'static str {
        if self.values.is_empty() { return "unknown";}
        // for simplicity we determine col type by 1st elem in col
        // since currently no support for ambigious objects 
        self.values[0].type_name()
    }

    /// Check if all vals in column are numeric
    pub fn is_numeric(&self) -> bool { self.values.iter().all(|v| v.is_numeric() || matches!(v, DataValue::Null))}

    /// Check if all vals in column are numeric
    pub fn is_tensorizable(&self) -> bool { self.values.iter().all(|v| v.is_tensorizable() || matches!(v, DataValue::Null))}

    /// Get numeric values as f64, skipping nulls
    pub fn as_numeric_f64(&self) -> Result<Vec<Option<f64>>, crate::error::DataloaderError> {
        if !self.is_numeric() { return Err(crate::error::DataloaderError::Conversion(format!("Column '{}' is not numeric",self.name))); }
        Ok(self.values.iter().map(|v| v.as_f64()).collect())
    }

}

/// Options for loading data from csv and excels
#[derive(Clone, Debug, Default)]
pub struct LoadOptions {
    pub has_header: bool,
    pub separator: Option<char>,
    pub skip_rows: usize,
    pub null_values: Option<Vec<String>>,
    pub dtype_overrides: Option<Vec<(String, String)>>,
}

impl LoadOptions {
    pub fn new() -> Self { Self::default() }

    /// Set flag of header and return Self
    pub fn with_header(mut self, has_header: bool) -> Self {
        self.has_header = has_header;
        self
    }

    /// Set seperator and return Self
    pub fn with_separator(mut self, sep: char) -> Self {
        self.separator = Some(sep);
        self
    }

    /// Set no of starting rows to skip and return Self
    pub fn with_skip_rows(mut self, skip: usize) -> Self {
        self.skip_rows = skip;
        self
    }

    /// Set following  and return Self
    pub fn with_null_values(mut self, nulls: Vec<String>) -> Self {
        self.null_values = Some(nulls);
        self
    }

    pub fn with_dtype_overrides(mut self, overrides: Vec<(String, String)>) -> Self {
        self.dtype_overrides = Some(overrides);
        self
    }
}
```
