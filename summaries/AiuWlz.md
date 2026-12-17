# AiuWlz — Project context archive

> Generated 2026-12-18 from `Projects/AiuWlz`. Complete included text files are embedded below.

## Project metadata

- Name: `AiuWlz`
- Greek sin: theta
- Era: II — The Sins of Eternity and Decay
- Sin: Theta
- Subtitle: A Rust workspace for tensors, neural networks, machine learning, data handling, and the utilities around them.
- Description: AiuWlz brings focused Rust crates together for tensors, autograd, neural networks, classical machine learning, data loading, metrics, transforms, serving, and supporting utilities. Recent work adds a GPT-style decoder forward-pass project alongside a new reverse-KL loss API.
- GitHub repository: https://github.com/IhitplayzYT/AiuWlz
- Technology stack: Rust, Tensors, Autograd, Neural Networks, Machine Learning, CUDA
- Source directory: `Projects/AiuWlz/`
- Included readable files: 93 (759,088 bytes)
- Excluded paths/assets: 1 (0 bytes)

## Directory and file inventory

```text
AiuWlz/
  .env [excluded; 0 bytes]
  .gitignore
  Cargo.lock
  Cargo.toml
  docker-compose.yml
  LICENSE
  Makefile
  README.md
  src/
  src/crates/
  src/crates/Dataloader/
  src/crates/Dataloader/Cargo.toml
  src/crates/Dataloader/src/
  src/crates/Dataloader/src/conversion.rs
  src/crates/Dataloader/src/dataframe.rs
  src/crates/Dataloader/src/error.rs
  src/crates/Dataloader/src/images.rs
  src/crates/Dataloader/src/io.rs
  src/crates/Dataloader/src/lib.rs
  src/crates/Dataloader/src/preprocessing.rs
  src/crates/Dataloader/src/types.rs
  src/crates/lib.rs
  src/crates/MachineLearnModels/
  src/crates/MachineLearnModels/Cargo.toml
  src/crates/MachineLearnModels/src/
  src/crates/MachineLearnModels/src/classifier.rs
  src/crates/MachineLearnModels/src/clustering.rs
  src/crates/MachineLearnModels/src/common.rs
  src/crates/MachineLearnModels/src/Ensembles/
  src/crates/MachineLearnModels/src/Ensembles/classifier.rs
  src/crates/MachineLearnModels/src/Ensembles/common.rs
  src/crates/MachineLearnModels/src/Ensembles/mod.rs
  src/crates/MachineLearnModels/src/Ensembles/regressor.rs
  src/crates/MachineLearnModels/src/Ensembles/Voting.rs
  src/crates/MachineLearnModels/src/errors.rs
  src/crates/MachineLearnModels/src/lib.rs
  src/crates/MachineLearnModels/src/regressor.rs
  src/crates/MachineLearnModels/src/SVM/
  src/crates/MachineLearnModels/src/SVM/common.rs
  src/crates/MachineLearnModels/src/SVM/kernel.rs
  src/crates/MachineLearnModels/src/SVM/mod.rs
  src/crates/MachineLearnModels/src/SVM/OvO.rs
  src/crates/MachineLearnModels/src/SVM/OvR.rs
  src/crates/MachineLearnModels/src/SVM/SvmClassifier.rs
  src/crates/MachineLearnModels/src/SVM/SvmRegressor.rs
  src/crates/MachineLearnModels/src/Trees/
  src/crates/MachineLearnModels/src/Trees/classifier.rs
  src/crates/MachineLearnModels/src/Trees/common.rs
  src/crates/MachineLearnModels/src/Trees/mod.rs
  src/crates/MachineLearnModels/src/Trees/regressor.rs
  src/crates/Macro/
  src/crates/Macro/Cargo.toml
  src/crates/Macro/src/
  src/crates/Macro/src/lib.rs
  src/crates/Metrics/
  src/crates/Metrics/Cargo.toml
  src/crates/Metrics/src/
  src/crates/Metrics/src/lib.rs
  src/crates/Metrics/src/metrics.rs
  src/crates/ModelSaveLoad/
  src/crates/ModelSaveLoad/Cargo.toml
  src/crates/ModelSaveLoad/src/
  src/crates/ModelSaveLoad/src/lib.rs
  src/crates/NeuralNets/
  src/crates/NeuralNets/Cargo.toml
  src/crates/NeuralNets/src/
  src/crates/NeuralNets/src/common.rs
  src/crates/NeuralNets/src/layer.rs
  src/crates/NeuralNets/src/layers/
  src/crates/NeuralNets/src/layers/attention.rs
  src/crates/NeuralNets/src/layers/basic.rs
  src/crates/NeuralNets/src/layers/cnn.rs
  src/crates/NeuralNets/src/layers/mod.rs
  src/crates/NeuralNets/src/layers/positional.rs
  src/crates/NeuralNets/src/layers/rnn.rs
  src/crates/NeuralNets/src/layers/spec.rs
  src/crates/NeuralNets/src/lib.rs
  src/crates/NeuralNets/src/loss.rs
  src/crates/NeuralNets/src/nn.rs
  src/crates/NeuralNets/src/optim.rs
  src/crates/Optimisers/
  src/crates/Optimisers/Cargo.toml
  src/crates/Optimisers/src/
  src/crates/Optimisers/src/lib.rs
  src/crates/Serving/
  src/crates/Serving/Cargo.toml
  src/crates/Serving/src/
  src/crates/Serving/src/lib.rs
  src/crates/Tensors/
  src/crates/Tensors/Cargo.toml
  src/crates/Tensors/src/
  src/crates/Tensors/src/autograd.rs
  src/crates/Tensors/src/cuda/
  src/crates/Tensors/src/cuda/kernels.rs
  src/crates/Tensors/src/cuda/mod.rs
  src/crates/Tensors/src/display.rs
  src/crates/Tensors/src/dtype.rs
  src/crates/Tensors/src/error.rs
  src/crates/Tensors/src/layout.rs
  src/crates/Tensors/src/lib.rs
  src/crates/Tensors/src/ops_elementwise.rs
  src/crates/Tensors/src/ops_linalg.rs
  src/crates/Tensors/src/ops_stats.rs
  src/crates/Tensors/src/par.rs
  src/crates/Tensors/src/storage.rs
  src/crates/Tensors/src/tensor.rs
  src/crates/Transforms/
  src/crates/Transforms/Cargo.toml
  src/crates/Transforms/src/
  src/crates/Transforms/src/image.rs
  src/crates/Transforms/src/lib.rs
  src/crates/Utilities/
  src/crates/Utilities/Cargo.toml
  src/crates/Utilities/src/
  src/crates/Utilities/src/device.rs
  src/crates/Utilities/src/lib.rs
  src/crates/Utilities/src/logger.rs
  src/crates/Utilities/src/misc.rs
  src/crates/Utilities/src/pipelines.rs
  src/crates/Utilities/src/random.rs
  src/crates/VectorDB/
  src/crates/VectorDB/Cargo.toml
  src/crates/VectorDB/src/
  src/crates/VectorDB/src/lib.rs
  src/main.rs
```

## Pruned directories

Generated builds, dependency checkouts/caches, and runtime output directories are not embedded. Their paths and total on-disk sizes at archive time are listed here.
- `.git/` — pruned directory; 1,842,583 bytes across files.
- `target/` — pruned directory; 3,475,370,609 bytes across files.

## Dependency and build files

- `Cargo.toml`
- `Makefile`
- `src/crates/Dataloader/Cargo.toml`
- `src/crates/MachineLearnModels/Cargo.toml`
- `src/crates/Macro/Cargo.toml`
- `src/crates/Metrics/Cargo.toml`
- `src/crates/ModelSaveLoad/Cargo.toml`
- `src/crates/NeuralNets/Cargo.toml`
- `src/crates/Optimisers/Cargo.toml`
- `src/crates/Serving/Cargo.toml`
- `src/crates/Tensors/Cargo.toml`
- `src/crates/Transforms/Cargo.toml`
- `src/crates/Utilities/Cargo.toml`
- `src/crates/VectorDB/Cargo.toml`

## README documentation and usage

### `README.md`



## Excluded files and assets

Credential files, generated/cache/dependency directories, bulk logs/results, non-standard lockfiles, binary/non-UTF-8 files, and symlinks are inventoried here but not copied into this archive.
- `.env` — sensitive configuration; 0 bytes
- `Cargo.lock` — generated data or dependency lockfile; 58,421 bytes

## Declared code symbols

The index below is extracted from source declarations; full source follows.

### `src/main.rs`
- 8: `struct Gpt3Config {`
- 16: `impl Gpt3Config {`
- 17: `fn std_gpt() -> Self {Self { vocab_size: 50_257, max_seq_len: 2_048, layers: 12, heads: 12, width: 768 }}`
- 19: `fn validate(&self) -> Result<(), Box<dyn Error>> {`
- 26: `struct Gpt3<T: Float> {`
- 35: `impl<T: Float> Gpt3<T> {`
- 36: `fn new(config: Gpt3Config, device: Device, rng: &mut Rng) -> Result<Self, Box<dyn Error>> {`
- 51: `fn forward(&self, token_ids: &Tensor<i32>) -> Result<Tensor<T>, Box<dyn Error>> {`
- 64: `fn param_count(&self) -> usize { self.token_embedding.weights.numel() + self.blocks.iter().map(TransformerEncoderLayer::param_count).sum::<usize>() + self.final_norm.param_count() }`
- 67: `fn main() -> Result<(), Box<dyn Error>> {`

### `src/crates/Dataloader/src/conversion.rs`
- 13: `pub fn series_to_data_column(series: &Series) -> Result<DataColumn> {`
- 120: `pub fn data_column_to_series(column: &DataColumn) -> Result<Series> {`
- 252: `pub fn data_column_to_tensor<T: Element>(column: &DataColumn) -> Result<Tensor<T>> {`
- 259: `pub fn series_to_tensor<T: Element>(series: &Series) -> Result<Tensor<T>> {`
- 278: `pub fn data_columns_to_tensor_2d<T: Element>(columns: &[DataColumn]) -> Result<Tensor<T>> {`
- 303: `pub fn series_to_tensor_2d<T: Element>(series_vec: &[Series]) -> Result<Tensor<T>> {`
- 328: `pub fn Onehot(c:&DataColumn) -> DataColumn{`
- 348: `pub fn Ordinal(c:&DataColumn) -> DataColumn{`
- 368: `pub fn col_to_tensor<T:Float>(c: &DataColumn) -> Result<Tensor<f64>>{`

### `src/crates/Dataloader/src/dataframe.rs`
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

### `src/crates/Dataloader/src/error.rs`
- 2: `pub type Result<T> = std::result::Result<T, DataloaderError>;`
- 5: `pub enum DataloaderError {`

### `src/crates/Dataloader/src/images.rs`
- 13: `pub enum ImageTensorLayout {`
- 19: `pub struct Image {`
- 24: `impl Image {`
- 25: `pub fn open(path: impl AsRef<Path>) -> Result<Self> {`
- 31: `pub fn from_bytes(bytes: &[u8]) -> Result<Self> { Ok(Self {image:image::load_from_memory(bytes).map_err(image_error)?,src: None})  }`
- 33: `pub fn from_dyn_img(image: DynamicImage) -> Self { Self {image,src: None} }`
- 35: `pub fn from_pixels(bytes: &[u8]) -> Result<Self> {`
- 45: `pub fn width(&self) -> u32 { self.image.width() }`
- 46: `pub fn height(&self) -> u32 { self.image.height() }`
- 47: `pub fn dimensions(&self) -> (u32, u32) { self.image.dimensions() }`
- 48: `pub fn channels(&self) -> u8 { self.image.color().channel_count() }`
- 49: `pub fn get_pixel(&self, x: u32, y: u32) -> Option<[u8; 4]> {`
- 53: `pub fn source(&self) -> Option<&Path> { self.src.as_deref() }`
- 54: `pub fn src(&self) -> Option<&Path> { self.src.as_deref() }`
- 55: `pub fn as_dyn_img(&self) -> &DynamicImage { &self.image }`
- 57: `pub fn raw_pixels(&self) -> Vec<u8> { self.image.to_rgba8().into_raw() }`
- 59: `pub fn as_vec(&self) -> Vec<u8> {`
- 68: `pub fn save(&self, path: impl AsRef<Path>) -> Result<()> { self.image.save(path.as_ref()).map_err(image_error) }`
- 69: `pub fn save_with_fmt(&self, path: impl AsRef<Path>, format: ImageFormat) -> Result<()> { self.image.save_with_format(path.as_ref(), format).map_err(image_error) }`
- 72: `pub fn encode(&self, format: ImageFormat) -> Result<Vec<u8>> {`
- 78: `pub fn thumbnail(&self, width: u32, height: u32) -> Result<Self> {`
- 83: `pub fn transform<F, E>(&self, transform: F) -> Result<Self> where F: FnOnce(&DynamicImage) -> std::result::Result<DynamicImage, E>, E: std::fmt::Display{ Ok(Self {image: transform(&self.image).map_err(|error| DataloaderError::Image(error.to`
- 87: `pub fn to_tensor<T: Element>(&self,layout: ImageTensorLayout,normalize: bool) -> Result<Tensor<T>> {`
- 94: `pub fn to_sized_tensor(&self,w:u32,h:u32) -> Result<Tensor<f32>> {`
- 102: `pub fn to_normalized_tensor<T: Element>(&self,layout: ImageTensorLayout,mean: [f32; 3],std: [f32; 3],) -> Result<Tensor<T>> {`
- 110: `fn tensor_from_hwc<T: Element>(&self,mut values: Vec<T>,width: u32,height: u32,layout: ImageTensorLayout) -> Result<Tensor<T>> {`
- 128: `pub fn image_tensor(image: &Image,w:u32,h:u32) -> Result<Tensor<f32>> {`
- 135: `pub fn load_split(root: &Path,class_to_id: &HashMap<String, usize>) -> Result<(Vec<Tensor<f32>>, Vec<usize>)> {`
- 154: `pub fn class_directories(root: &Path) -> Result<Vec<String>> {`
- 165: `pub struct ImageDataset {`
- 169: `impl ImageDataset {`
- 170: `pub fn new(images: Vec<Image>) -> Self { Self { images } }`
- 171: `pub fn load_as_dataframe(path: impl AsRef<Path>, recursive: bool) -> Result<DataFrame> { Self::from_dir(path, recursive)?.to_dataframe() }`
- 172: `pub fn from_paths<I, P>(paths: I) -> Result<Self> where I: IntoIterator<Item = P>, P: AsRef<Path>{ paths.into_iter().map(Image::open).collect::<Result<Vec<_>>>().map(Self::new) }`
- 175: `pub fn from_dir(path: impl AsRef<Path>, recursive: bool) -> Result<Self> {`
- 185: `pub fn concat(&mut self,other: ImageDataset){`
- 190: `pub fn intersect(&mut self,other:&Self) -> Result<Self>{`
- 200: `pub fn union(&mut self,other:&Self) -> Result<Self>{`
- 210: `pub fn difference(&mut self,other:&Self) -> Result<Self>{`
- 219: `pub fn from_dataframe(frame: &DataFrame,path_column: &str,pixels_column: &str) -> Result<Self> {`
- 241: `pub fn len(&self) -> usize { self.images.len() }`
- 242: `pub fn is_empty(&self) -> bool { self.images.is_empty() }`
- 243: `pub fn get(&self, index: usize) -> Option<&Image> { self.images.get(index) }`
- 244: `pub fn images(&self) -> &[Image] { &self.images }`
- 246: `pub fn to_dataframe(&self) -> Result<DataFrame> {`
- 255: `pub fn transform<F, E>(&self, transform: F) -> Result<Self> where F: Fn(&DynamicImage) -> std::result::Result<DynamicImage, E>, E: std::fmt::Display,{ self.images.iter().map(|image| image.transform(|pixels| transform(pixels))).collect::<Res`
- 258: `pub fn batches(&self, batch_size: usize, drop_last: bool) -> Result<Vec<&[Image]>> {`
- 266: `pub fn save_images(&self, directory: impl AsRef<Path>) -> Result<Vec<PathBuf>> {`
- 279: `fn collect_image_paths(path: &Path, recursive: bool, output: &mut Vec<PathBuf>) -> Result<()> {`
- 292: `pub fn is_supported_image(path: &Path) -> bool { matches!(path.extension().and_then(|value| value.to_str()).map(str::to_ascii_lowercase).as_deref(),Some("png" | "jpg" | "jpeg" | "gif" | "bmp" | "tif" | "tiff" | "webp" | "ico" | "pnm" | "qoi`
- 293: `pub fn image_error(error: impl std::fmt::Display) -> DataloaderError { DataloaderError::Image(error.to_string()) }`

### `src/crates/Dataloader/src/io.rs`
- 10: `pub fn load_csv<P: AsRef<Path>>(path: P, _options: &LoadOptions) -> Result<DataFrame> {`
- 18: `pub fn load_excel<P: AsRef<Path>>(path: P, options: &LoadOptions) -> Result<DataFrame> {`
- 30: `pub fn load_csv_sync<P: AsRef<Path>>(path: P, _options: &LoadOptions) -> Result<DataFrame> {`
- 40: `pub fn load_excel_sync<P: AsRef<Path>>(path: P, options: &LoadOptions) -> Result<DataFrame> {`
- 45: `pub fn save_csv<P: AsRef<Path>>(df: &DataFrame, path: P, options: &LoadOptions) -> Result<()> {`
- 54: `pub fn detect_ftype<P: AsRef<Path>>(path: P) -> Result<FileType> {`
- 65: `pub enum FileType {`
- 71: `pub fn load_file<P: AsRef<Path>>(path: P, options: &LoadOptions) -> Result<DataFrame> {`
- 79: `pub fn load_file_sync<P: AsRef<Path>>(path: P, options: &LoadOptions) -> Result<DataFrame> {`

### `src/crates/Dataloader/src/lib.rs`
- 1: `pub mod conversion;`
- 2: `pub mod dataframe;`
- 3: `pub mod error;`
- 4: `pub mod io;`
- 5: `pub mod types;`
- 6: `pub mod preprocessing;`
- 7: `pub mod images;`

### `src/crates/Dataloader/src/preprocessing.rs`
- 5: `pub struct LabelEncoder {`
- 9: `impl LabelEncoder {`
- 10: `pub fn fit(column: &DataColumn) -> Self {`
- 19: `pub fn classes(&self) -> &[DataValue] { &self.classes }`
- 22: `pub fn transform(&self, column: &DataColumn, output_name: impl Into<String>) -> Result<DataColumn> {`
- 28: `pub fn inverse_transform(&self, column: &DataColumn, output_name: impl Into<String>) -> Result<DataColumn> {`
- 44: `pub fn value_counts(column: &DataColumn) -> Vec<(DataValue, usize)> {`

### `src/crates/Dataloader/src/types.rs`
- 6: `pub enum DataValue {`
- 27: `impl DataValue {`
- 28: `pub fn is_numeric(&self) -> bool { matches!(self, DataValue::Int8(_) | DataValue::Int16(_) | DataValue::Int32(_) | DataValue::Int64(_) | DataValue::UInt8(_) | DataValue::UInt16(_) | DataValue::UInt32(_) | DataValue::UInt64(_) | DataValue::F`
- 30: `pub fn is_tensorizable(&self) -> bool{ matches!(self,DataValue::Vec(_)) }`
- 32: `pub fn id(&self,hsher:&mut DefaultHasher) -> u64{`
- 67: `pub fn as_f64(&self) -> Option<f64> {`
- 83: `pub fn type_name(&self) -> &'static str {`
- 107: `impl Display for DataValue {`
- 108: `fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {`
- 134: `pub struct DataColumn {`
- 139: `impl DataColumn {`
- 140: `pub fn new(name: impl Into<String>, values: Vec<DataValue>) -> Self { Self {name: name.into(),values} }`
- 141: `pub fn len(&self) -> usize { self.values.len() }`
- 142: `pub fn is_empty(&self) -> bool { self.values.is_empty() }`
- 143: `pub fn dtype(&self) -> &'static str {`
- 147: `pub fn is_numeric(&self) -> bool { self.values.iter().all(|v| v.is_numeric() || matches!(v, DataValue::Null))}`
- 148: `pub fn is_tensorizable(&self) -> bool { self.values.iter().all(|v| v.is_tensorizable() || matches!(v, DataValue::Null))}`
- 149: `pub fn as_numeric_f64(&self) -> Result<Vec<Option<f64>>, crate::error::DataloaderError> {`
- 157: `pub struct LoadOptions {`
- 165: `impl LoadOptions {`
- 166: `pub fn new() -> Self { Self::default() }`
- 167: `pub fn with_header(mut self, has_header: bool) -> Self {`
- 171: `pub fn with_separator(mut self, sep: char) -> Self {`
- 175: `pub fn with_skip_rows(mut self, skip: usize) -> Self {`
- 179: `pub fn with_null_values(mut self, nulls: Vec<String>) -> Self {`
- 183: `pub fn with_dtype_overrides(mut self, overrides: Vec<(String, String)>) -> Self {`

### `src/crates/MachineLearnModels/src/classifier.rs`
- 1: `pub mod Classifier{`
- 12: `pub struct LogisticClassifier<T: Float, S> {`
- 25: `impl<T: Float> LogisticClassifier<T, Configured> {`
- 27: `pub fn init(lr: f64, include_bias: bool,batch: Batch,regularise: Option<Regularisation>) -> Self {`
- 31: `pub fn set_data(mut self,x: Tensor<T>,y: Tensor<T>) -> Result<Self, ModelError> {`
- 44: `pub fn fit(self, epochs: usize) -> Result<LogisticClassifier<T, Trained>, ModelError> {`
- 137: `impl<T: Float> LogisticClassifier<T, Trained> {`
- 138: `pub fn predict(&self, x: &Tensor<T>) -> Result<Tensor<T>, ModelError> {`
- 149: `pub fn weights(&self) -> &Tensor<T> { self.w.as_ref().expect("trained model must have weights") }`
- 156: `pub struct Perceptron<T: Float, S> {`
- 167: `impl<T: Float> Perceptron<T, Configured> {`
- 169: `pub fn init(lr: f64, include_bias: bool,batch: Batch) -> Self {`
- 173: `pub fn set_data(mut self,x: Tensor<T>,y: Tensor<T>) -> Result<Self, ModelError> {`
- 186: `pub fn fit(self, epochs: usize) -> Result<Perceptron<T, Trained>, ModelError> {`
- 227: `impl<T: Float> Perceptron<T, Trained> {`
- 228: `pub fn predict(&self, x: &Tensor<T>) -> Result<Tensor<T>, ModelError> {`
- 238: `pub fn weights(&self) -> &Tensor<T> { self.w.as_ref().expect("trained model must have weights") }`
- 245: `pub struct RidgeClassifier<T: Float, S> {`
- 258: `impl<T: Float> RidgeClassifier<T, Configured> {`
- 260: `pub fn init(lr: f64,lambda:f64, include_bias: bool,batch: Batch) -> Self {`
- 264: `pub fn set_data(mut self,x: Tensor<T>,y: Tensor<T>) -> Result<Self, ModelError> {`
- 277: `pub fn fit(self, epochs: usize) -> Result<RidgeClassifier<T, Trained>, ModelError> {`
- 330: `impl<T: Float> RidgeClassifier<T, Trained> {`
- 331: `pub fn predict(&self, x: &Tensor<T>) -> Result<Tensor<T>, ModelError> {`
- 341: `pub fn weights(&self) -> &Tensor<T> { self.w.as_ref().expect("trained model must have weights") }`
- 348: `pub struct LassoClassifier<T: Float, S> {`
- 361: `impl<T: Float> LassoClassifier<T, Configured> {`
- 363: `pub fn init(lr: f64,lambda:f64, include_bias: bool,batch: Batch) -> Self {`
- 367: `pub fn set_data(mut self,x: Tensor<T>,y: Tensor<T>) -> Result<Self, ModelError> {`
- 380: `pub fn fit(self, epochs: usize) -> Result<LassoClassifier<T, Trained>, ModelError> {`
- 433: `impl<T: Float> LassoClassifier<T, Trained> {`
- 434: `pub fn predict(&self, x: &Tensor<T>) -> Result<Tensor<T>, ModelError> {`
- 444: `pub fn weights(&self) -> &Tensor<T> { self.w.as_ref().expect("trained model must have weights") }`
- 451: `pub struct ElasticNetClassifier<T: Float, S> {`
- 465: `impl<T: Float> ElasticNetClassifier<T, Configured> {`
- 467: `pub fn init(lr: f64,l1:f64,l2:f64,include_bias: bool,batch: Batch) -> Self {`
- 471: `pub fn set_data(mut self,x: Tensor<T>,y: Tensor<T>) -> Result<Self, ModelError> {`
- 484: `pub fn fit(self, epochs: usize) -> Result<ElasticNetClassifier<T, Trained>, ModelError> {`
- 548: `impl<T: Float> ElasticNetClassifier<T, Trained> {`
- 549: `pub fn predict(&self, x: &Tensor<T>) -> Result<Tensor<T>, ModelError> {`
- 559: `pub fn weights(&self) -> &Tensor<T> { self.w.as_ref().expect("trained model must have weights") }`

### `src/crates/MachineLearnModels/src/clustering.rs`
- 1: `pub mod Clustering{`
- 8: `pub struct KnnConfig{`
- 15: `pub enum Metric{`
- 24: `pub enum InitMethod{`
- 31: `pub fn ClusteringInitMethod<T:Float>(x:InitMethod, data: &Tensor<T>, k:usize) -> Result<Vec<Vec<T>>,ModelError>{`
- 81: `pub fn dist<T:Float>(v1: &Vec<T>,v2: &Vec<T>,cfg: &KnnConfig) -> f64{`
- 91: `pub fn pdim<T:Float>(v1: &Vec<T>,v2: &Vec<T>,p:f64) -> T{`
- 103: `pub struct KMeans<T: Float>{`
- 109: `pub struct KMeansConfig<T: Float>{`
- 116: `impl<T: Float> Default for KMeansConfig<T> {`
- 117: `fn default() -> Self { Self {k: 3,max_iter: 100,tolerance: T::from_f64(1e-4),init: InitMethod::Random} }`
- 120: `impl<T: Float + std::iter::Sum> KMeans<T> {`
- 121: `pub fn new(config: KMeansConfig<T>) -> Self {Self { cfg: config, centroids: None }}`
- 123: `pub fn fit(&mut self, x: &Tensor<T>) -> Result<(), ModelError> {`
- 160: `pub fn predict(&self, x: &Tensor<T>) -> Result<Vec<usize>,ModelError> {`
- 182: `pub fn fit_predict(&mut self, x: &Tensor<T>) -> Result<Vec<usize>,ModelError> {`
- 187: `pub fn centroids(&self) -> Option<&Vec<Vec<T>>> { self.centroids.as_ref() }`
- 197: `pub struct DBSCAN<T: Float> {`
- 204: `pub struct DBSCANConfig<T: Float> {`
- 209: `impl<T: Float> Default for DBSCANConfig<T> {`
- 210: `fn default() -> Self { Self {eps: T::from_f64(0.5),min: 5} }`
- 213: `impl<T: Float> DBSCAN<T> {`
- 214: `pub fn new(config: DBSCANConfig<T>) -> Self { Self { eps: config.eps, min: config.min, labels: None} }`
- 216: `pub fn fit(&mut self, x: &Tensor<T>) -> Result<(), ModelError> {`
- 234: `pub fn fit_predict(&mut self, x: &Tensor<T>) -> Result<Vec<i32>,ModelError> {`
- 239: `pub fn labels(&self) -> Option<&Vec<i32>> { self.labels.as_ref() }`
- 241: `fn region_query(&self, rows: &[Vec<T>], point_idx: usize) -> Vec<usize> {`
- 250: `fn expand_cluster(&self,rows: &[Vec<T>],labels: &mut [i32],point_idx: usize,neighbors: &[usize],cluster_id: &mut i32) {`
- 269: `pub struct HierarchicalClustering<T: Float> {`
- 277: `pub enum Linkage {`
- 285: `pub struct HierarchicalConfig<T: Float> {`
- 291: `impl<T: Float> Default for HierarchicalConfig<T> {`
- 292: `fn default() -> Self { Self {n_clusters: 2,linkage: Linkage::Average,_phantom:PhantomData} }`
- 295: `impl<T: Float> HierarchicalClustering<T> {`
- 296: `pub fn new(config: HierarchicalConfig<T>) -> Self { Self {n_clusters: config.n_clusters,linkage: config.linkage,labels: None,_phantom:PhantomData} }`
- 298: `pub fn fit(&mut self, x: &Tensor<T>) -> Result<(), ModelError> {`
- 323: `pub fn fit_predict(&mut self, x: &Tensor<T>) -> Result<Vec<usize>,ModelError> {`
- 328: `pub fn labels(&self) -> Option<&Vec<usize>> { self.labels.as_ref() }`
- 330: `fn find_closest_clusters(&self, rows: &[Vec<T>], clusters: &[Vec<usize>]) -> Result<(usize, usize), ModelError> {`
- 345: `fn cluster_dist(&self, rows: &[Vec<T>], cluster1: &[usize], cluster2: &[usize]) -> T {`
- 390: `fn centroid(&self, rows: &[Vec<T>], cluster: &[usize]) -> Vec<T> {`
- 408: `pub struct GaussianMixture<T: Float> {`
- 419: `pub struct GMMConfig<T: Float> {`
- 425: `impl<T: Float> Default for GMMConfig<T> {`
- 426: `fn default() -> Self { Self { n_components: 2, max_iter: 100, tolerance: T::from_f64(1e-4) } }`
- 429: `impl<T: Float + std::iter::Sum> GaussianMixture<T> {`
- 430: `pub fn new(config: GMMConfig<T>) -> Self { Self {n_components: config.n_components,max_iter: config.max_iter,tolerance: config.tolerance,weights: None,means: None,covariances: None,responsibilities: None} }`
- 432: `pub fn fit(&mut self, x: &Tensor<T>) -> Result<(),ModelError> {`
- 461: `pub fn predict(&self, x: &Tensor<T>) -> Result<Vec<usize>,ModelError> {`
- 486: `pub fn fit_predict(&mut self, x: &Tensor<T>) -> Result<Vec<usize>, ModelError> {`
- 491: `fn initialize_parameters(&mut self, rows: &[Vec<T>], p: usize) -> Result<(), ModelError> {`
- 512: `fn e_step(&mut self, rows: &[Vec<T>]) -> Result<(),ModelError> {`
- 535: `fn m_step(&mut self, rows: &[Vec<T>]) -> Result<(), ModelError> {`
- 592: `fn gaussian_pdf(&self, x: &[T], mean: &[T], cov: &[T]) -> T {`
- 615: `fn log_likelihood(&self, rows: &[Vec<T>]) -> Result<T, ModelError> {`

### `src/crates/MachineLearnModels/src/common.rs`
- 3: `pub struct Configured;`
- 4: `pub struct Trained;`
- 7: `pub enum Batch{`
- 14: `pub enum Regularisation{`
- 23: `pub fn euclid_dist<T:Float>(v1: &[T], v2: &[T]) -> T { v1.iter().zip(v2.iter()).fold(T::zero(), |acc, (a, b)| acc + (*a - *b) * (*a - *b)).sqrt() }`

### `src/crates/MachineLearnModels/src/errors.rs`
- 5: `pub enum ModelError{`
- 14: `impl From<TensorError> for ModelError {`
- 15: `fn from(err: TensorError) -> Self {`
- 20: `impl From<DataloaderError> for ModelError{`
- 21: `fn from(err: DataloaderError) -> Self {`

### `src/crates/MachineLearnModels/src/lib.rs`
- 1: `pub mod SVM;`
- 2: `pub mod Trees;`
- 3: `pub mod classifier;`
- 4: `pub mod clustering;`
- 5: `pub mod errors;`
- 6: `pub mod regressor;`
- 7: `pub mod common;`
- 8: `pub mod Ensembles;`

### `src/crates/MachineLearnModels/src/regressor.rs`
- 1: `pub mod Regressor{`
- 12: `pub struct LinearRegressor<T: Float, S> {`
- 25: `impl<T: Float> LinearRegressor<T, Configured> {`
- 27: `pub fn init(lr: f64, include_bias: bool,batch: Batch,regularise: Option<Regularisation>) -> Self {`
- 31: `pub fn set_data(mut self,x: Tensor<T>,y: Tensor<T>) -> Result<Self, ModelError> {`
- 44: `pub fn fit(self, epochs: usize) -> Result<LinearRegressor<T, Trained>, ModelError> {`
- 136: `impl<T: Float> LinearRegressor<T, Trained> {`
- 137: `pub fn predict(&self, x: &Tensor<T>) -> Result<Tensor<T>, ModelError> {`
- 148: `pub fn weights(&self) -> &Tensor<T> { self.w.as_ref().expect("trained model must have weights") }`
- 154: `pub struct RidgeRegressor<T: Float, S> {`
- 167: `impl<T: Float> RidgeRegressor<T, Configured> {`
- 169: `pub fn init(lr: f64,lambda:f64, include_bias: bool,batch: Batch) -> Self {`
- 173: `pub fn set_data(mut self,x: Tensor<T>,y: Tensor<T>) -> Result<Self, ModelError> {`
- 186: `pub fn fit(self, epochs: usize) -> Result<RidgeRegressor<T, Trained>, ModelError> {`
- 238: `impl<T: Float> RidgeRegressor<T, Trained> {`
- 239: `pub fn predict(&self, x: &Tensor<T>) -> Result<Tensor<T>, ModelError> {`
- 249: `pub fn weights(&self) -> &Tensor<T> { self.w.as_ref().expect("trained model must have weights") }`
- 256: `pub struct LassoRegressor<T: Float, S> {`
- 269: `impl<T: Float> LassoRegressor<T, Configured> {`
- 271: `pub fn init(lr: f64,lambda:f64, include_bias: bool,batch: Batch) -> Self {`
- 275: `pub fn set_data(mut self,x: Tensor<T>,y: Tensor<T>) -> Result<Self, ModelError> {`
- 288: `pub fn fit(self, epochs: usize) -> Result<LassoRegressor<T, Trained>, ModelError> {`
- 340: `impl<T: Float> LassoRegressor<T, Trained> {`
- 341: `pub fn predict(&self, x: &Tensor<T>) -> Result<Tensor<T>, ModelError> {`
- 351: `pub fn weights(&self) -> &Tensor<T> { self.w.as_ref().expect("trained model must have weights") }`
- 358: `pub struct ElasticNetRegressor<T: Float, S> {`
- 372: `impl<T: Float> ElasticNetRegressor<T, Configured> {`
- 374: `pub fn init(lr: f64,l1:f64,l2:f64,include_bias: bool,batch: Batch) -> Self {`
- 378: `pub fn set_data(mut self,x: Tensor<T>,y: Tensor<T>) -> Result<Self, ModelError> {`
- 391: `pub fn fit(self, epochs: usize) -> Result<ElasticNetRegressor<T, Trained>, ModelError> {`
- 454: `impl<T: Float> ElasticNetRegressor<T, Trained> {`
- 455: `pub fn predict(&self, x: &Tensor<T>) -> Result<Tensor<T>, ModelError> {`
- 465: `pub fn weights(&self) -> &Tensor<T> { self.w.as_ref().expect("trained model must have weights") }`
- 471: `pub struct Perceptron<T: Float, S> {`
- 482: `impl<T: Float> Perceptron<T, Configured> {`
- 484: `pub fn init(lr: f64, include_bias: bool,batch: Batch) -> Self {`
- 488: `pub fn set_data(mut self,x: Tensor<T>,y: Tensor<T>) -> Result<Self, ModelError> {`
- 501: `pub fn fit(self, epochs: usize) -> Result<Perceptron<T, Trained>, ModelError> {`
- 541: `impl<T: Float> Perceptron<T, Trained> {`
- 542: `pub fn predict(&self, x: &Tensor<T>) -> Result<Tensor<T>, ModelError> {`
- 552: `pub fn weights(&self) -> &Tensor<T> { self.w.as_ref().expect("trained model must have weights") }`

### `src/crates/MachineLearnModels/src/Ensembles/common.rs`
- 2: `pub enum Voting{`
- 8: `pub enum Sampling{`
- 13: `pub struct Configured;`
- 14: `pub struct Trained;`

### `src/crates/MachineLearnModels/src/Ensembles/mod.rs`
- 1: `pub mod classifier;`
- 2: `pub mod regressor;`
- 3: `pub mod Voting;`
- 4: `pub mod common;`

### `src/crates/MachineLearnModels/src/Ensembles/regressor.rs`
- 12: `pub struct RandomForest<T: Float, S> {`
- 22: `impl<T: Float> Default for RandomForest<T, Configured> {`
- 23: `fn default() -> Self { Self {n: 10,split: Sampling::Bagging,x: None,y: None,config: RegressorTreeConfig::default(),trees: Vec::new(),_phantom: PhantomData} }`
- 26: `impl<T: Float> RandomForest<T, Configured> {`
- 27: `pub fn new(n: usize, split: Option<Sampling>) -> Self {`
- 31: `pub fn with_tree_config(mut self, config: RegressorTreeConfig<T>) -> Self {`
- 36: `pub fn set_data(mut self, x: Tensor<T>, y: Tensor<T>) -> Result<Self, ModelError> {`
- 44: `pub fn fit(self) -> Result<RandomForest<T, Trained>, ModelError> {`
- 82: `impl<T: Float> RandomForest<T, Trained> {`
- 83: `pub fn predict(&self, x: &Tensor<T>) -> Result<Tensor<T>, ModelError> {`
- 94: `pub fn n_trees(&self) -> usize { self.trees.len() }`

### `src/crates/MachineLearnModels/src/SVM/common.rs`
- 4: `pub struct SvmConfig {`
- 12: `impl Default for SvmConfig {`
- 13: `fn default() -> Self { Self {c: 1.0,epsilon: 0.1,lr: 0.01,epochs: 100,kernel: Kernel::Linear}}`

### `src/crates/MachineLearnModels/src/SVM/kernel.rs`
- 5: `pub enum Kernel {`
- 12: `impl Default for Kernel {`
- 13: `fn default() -> Self { Self::Linear }`
- 16: `impl Kernel {`
- 17: `pub fn eval<T: Float>(&self, lhs: &[T], rhs: &[T]) -> T {`
- 33: `pub fn eval_tensor<T:Float>(&self,lhs: &Tensor<T>,rhs:&Tensor<T>) -> TensorResult<T>{`
- 48: `pub fn valid_kernel(kernel: &Kernel) -> bool {`

### `src/crates/MachineLearnModels/src/SVM/mod.rs`
- 1: `pub mod OvR;`
- 2: `pub mod common;`
- 3: `pub mod kernel;`
- 5: `pub mod svm_classifier;`
- 7: `pub mod svm_regressor;`

### `src/crates/MachineLearnModels/src/SVM/SvmClassifier.rs`
- 6: `pub struct SvmClassifier<T: Float, State> {`
- 15: `pub struct SvmClassifierModel<T: Float> {`
- 24: `impl<T: Float> SvmClassifier<T, Configured> {`
- 25: `pub fn new(config: SvmConfig) -> Result<Self, ModelError> {`
- 32: `pub fn init(config: SvmConfig) -> Result<Self, ModelError> { Self::new(config) }`
- 34: `pub fn set_data(mut self, x: Tensor<T>, y: Tensor<i64>) -> Result<Self, ModelError> {`
- 45: `pub fn fit(self) -> Result<SvmClassifier<T, Trained>, ModelError> {`
- 189: `impl<T: Float> SvmClassifier<T, Trained> {`
- 190: `pub fn predict(&self, x: &Tensor<T>) -> Result<Tensor<i64>, ModelError> { self.model().predict(x) }`
- 191: `pub fn decision_function(&self, x: &Tensor<T>) -> Result<Tensor<T>, ModelError> { self.model().decision_function(x) }`
- 192: `pub fn classes(&self) -> &[i64] { &self.model().classes }`
- 193: `pub fn model(&self) -> &SvmClassifierModel<T> { self.model.as_ref().expect("Trained model state ref failed") }`
- 196: `impl<T: Float> SvmClassifierModel<T> {`
- 197: `pub fn classes(&self) -> &[i64] { &self.classes }`
- 198: `pub fn n_features(&self) -> usize { self.n_features }`
- 200: `pub fn decision_function(&self, x: &Tensor<T>) -> Result<Tensor<T>, ModelError> {`
- 223: `pub fn predict(&self, x: &Tensor<T>) -> Result<Tensor<i64>, ModelError> {`
- 234: `fn validate_features<T: Float>(x: &Tensor<T>, expected: usize) -> Result<(), ModelError> {`

### `src/crates/MachineLearnModels/src/SVM/SvmRegressor.rs`
- 6: `pub struct SvmRegressor<T: Float, State> {`
- 15: `pub struct SvmRegressorModel<T: Float> {`
- 23: `fn is_invalid_svm_conf(config: &SvmConfig) -> bool{`
- 28: `impl<T: Float> SvmRegressor<T, Configured> {`
- 29: `pub fn new(conf: SvmConfig) -> Result<Self, ModelError> {`
- 34: `pub fn init(config: SvmConfig) -> Result<Self, ModelError> { Self::new(config) }`
- 36: `pub fn set_data(mut self, x: Tensor<T>, y: Tensor<T>) -> Result<Self, ModelError> {`
- 44: `pub fn fit(self) -> Result<SvmRegressor<T, Trained>, ModelError> {`
- 248: `impl<T: Float> SvmRegressor<T, Trained> {`
- 249: `pub fn predict(&self, x: &Tensor<T>) -> Result<Tensor<T>, ModelError> { self.model().predict(x) }`
- 250: `pub fn model(&self) -> &SvmRegressorModel<T> { self.model.as_ref().expect("Failed to return refernce to trained model state") }`
- 253: `impl<T: Float> SvmRegressorModel<T> {`
- 254: `pub fn n_features(&self) -> usize { self.n_features }`
- 256: `pub fn predict(&self, x: &Tensor<T>) -> Result<Tensor<T>, ModelError> {`
- 275: `fn validate_xy<T: Float>(x: &Tensor<T>, y: &Tensor<T>) -> Result<(), ModelError> {`

### `src/crates/MachineLearnModels/src/Trees/classifier.rs`
- 7: `pub enum ClassNode<T: Float> {`
- 17: `pub struct DecisionTreeClassifier<T: Float> {`
- 23: `pub struct DecisionTreeClassifierModel<T: Float> {`
- 29: `impl<T: Float> DecisionTreeClassifier<T> {`
- 30: `pub fn new(config: ClassifierTreeConfig) -> Result<Self, ModelError> {`
- 35: `pub fn set_data(mut self, x: Tensor<T>, y: Tensor<i64>) -> Result<Self, ModelError> {`
- 43: `pub fn fit(self) -> Result<DecisionTreeClassifierModel<T>, ModelError> {`
- 60: `impl<T: Float> DecisionTreeClassifierModel<T> {`
- 61: `pub fn classes(&self) -> &[i64] { &self.classes }`
- 63: `pub fn predict(&self, x: &Tensor<T>) -> Result<Tensor<i64>, ModelError> {`
- 72: `fn build_class_tree<T: Float>(rows: &[Vec<T>],labels: &[i64],indices: &[usize],depth: usize,cfg: &ClassifierTreeConfig,leaf_count: &mut usize) -> ClassNode<T> {`
- 142: `pub fn validate_config(config: &ClassifierTreeConfig) -> Result<(), ModelError> {`

### `src/crates/MachineLearnModels/src/Trees/common.rs`
- 10: `pub enum ClassifierDecisionFn{`
- 17: `pub enum RegressorDecisionFn<T:Float>{`
- 23: `pub enum Splitter {`
- 29: `pub struct RegressorTreeConfig <T:Float>{`
- 40: `impl <T:Float> Default for  RegressorTreeConfig<T> {`
- 41: `fn default() -> Self {`
- 46: `impl <T:Float> RegressorTreeConfig<T>{`
- 47: `pub fn new(max_depth: Option<usize>,min_samples_split: Option<usize>,min_samples_leaf: Option<usize>,max_features: Option<usize>,max_leaf_nodes: Option<usize>,min_impurity_decrease: Option<f64>,splitter: Option<Splitter>,decision_fn: Option`
- 54: `pub struct ClassifierTreeConfig {`
- 65: `impl Default for ClassifierTreeConfig {`
- 66: `fn default() -> Self {`
- 71: `impl ClassifierTreeConfig{`
- 72: `pub fn new(max_depth: Option<usize>,min_samples_split: Option<usize>,min_samples_leaf: Option<usize>,max_features: Option<usize>,max_leaf_nodes: Option<usize>,min_impurity_decrease: Option<f64>,splitter: Option<Splitter>,decision_fn: Option`
- 77: `pub fn validate_x<T: Float>(x: &Tensor<T>) -> Result<(), ModelError> {`
- 82: `pub fn validate_predict_x<T: Float>(x: &Tensor<T>, p: usize) -> Result<(), ModelError> {`
- 89: `pub fn predict_regr<T: Float>(node: &RegrNode<T>, row: &[T]) -> T {`
- 97: `pub fn predict_class<T: Float>(node: &ClassNode<T>, row: &[T]) -> i64 {`
- 104: `pub fn mean<T: Float>(targets: &[T], indices: &[usize]) -> T { indices.iter().fold(T::zero(), |s, &i| s + targets[i]) / T::from_f64(indices.len() as f64) }`
- 107: `pub fn variance_sum<T: Float>(targets: &[T], indices: &[usize]) -> f64 {`
- 114: `pub fn majority(labels: &[i64], indices: &[usize]) -> i64 {`
- 121: `pub fn gini(labels: &[i64], indices: &[usize]) -> f64 {`
- 129: `pub fn entropy(labels:&[i64],indices:&[usize]) -> f64{`
- 140: `pub fn classifier_decision_fn(labels:&[i64],indices:&[usize],cfg:&ClassifierTreeConfig) -> f64{`
- 149: `pub fn regressor_decision_fn<T:Float>(targets:&[T],indices:&[usize],cfg:&RegressorTreeConfig<T>) -> f64{`

### `src/crates/MachineLearnModels/src/Trees/mod.rs`
- 1: `mod classifier;`
- 2: `mod common;`
- 3: `mod regressor;`

### `src/crates/MachineLearnModels/src/Trees/regressor.rs`
- 7: `pub enum RegrNode<T: Float> {`
- 17: `pub struct DecisionTreeRegressor<T: Float> {`
- 23: `pub struct DecisionTreeRegressorModel<T: Float> {`
- 28: `impl<T: Float> DecisionTreeRegressor<T> {`
- 29: `pub fn new(config: RegressorTreeConfig<T>) -> Result<Self, ModelError> {`
- 34: `pub fn set_data(mut self, x: Tensor<T>, y: Tensor<T>) -> Result<Self, ModelError> {`
- 44: `pub fn fit(self) -> Result<DecisionTreeRegressorModel<T>, ModelError> {`
- 59: `impl<T: Float> DecisionTreeRegressorModel<T> {`
- 60: `pub fn predict(&self, x: &Tensor<T>) -> Result<Tensor<T>, ModelError> {`
- 69: `fn build_regr_tree<T: Float>(rows: &[Vec<T>],targets: &[T],indices: &[usize],depth: usize,cfg: &RegressorTreeConfig<T>,leaf_count: &mut usize) -> RegrNode<T> {`
- 132: `pub fn validate_config<T:Float>(config: &RegressorTreeConfig<T>) -> Result<(), ModelError> {`

### `src/crates/Macro/src/lib.rs`
- 8: `pub fn with_grad(input: TokenStream) -> TokenStream{`

### `src/crates/Metrics/src/lib.rs`
- 1: `pub mod metrics;`

### `src/crates/Metrics/src/metrics.rs`
- 5: `pub mod Loss {`
- 9: `pub fn MSE<T: Float>(pred: &Tensor<T>, target: &Tensor<T>) -> TensorResult<T> {`
- 22: `pub fn MAE<T: Float>(pred: &Tensor<T>, target: &Tensor<T>) -> TensorResult<T> {`
- 35: `pub fn RMSE<T: Float>(pred: &Tensor<T>, target: &Tensor<T>) -> TensorResult<T> {`
- 42: `pub fn Huber<T: Float>(pred: &Tensor<T>, target: &Tensor<T>, delta: T) -> TensorResult<T> {`
- 63: `pub fn SmoothL1<T: Float>(pred: &Tensor<T>, target: &Tensor<T>) -> TensorResult<T> {`
- 69: `pub fn BCE<T: Float>(pred: &Tensor<T>, target: &Tensor<T>) -> TensorResult<T> {`
- 91: `pub fn BCElogits<T: Float>(pred: &Tensor<T>, target: &Tensor<T>) -> TensorResult<T> {`
- 114: `pub fn CCE<T: Float>(pred: &Tensor<T>, target: &Tensor<T>) -> TensorResult<T> {`
- 130: `pub fn CCElogits<T: Float>(pred: &Tensor<T>, target: &Tensor<i64>) -> TensorResult<T> {`
- 164: `pub fn NLL<T: Float>(pred: &Tensor<T>, target: &Tensor<i64>) -> TensorResult<T> {`
- 193: `pub fn KLdiv<T: Float>(pred: &Tensor<T>, target: &Tensor<T>) -> TensorResult<T> {`
- 209: `pub fn RevKLdiv<T: Float>(pred: &Tensor<T>, target: &Tensor<T>) -> TensorResult<T> {`
- 225: `pub fn Hinge<T: Float>(pred: &Tensor<T>, target: &Tensor<T>) -> TensorResult<T> {`
- 240: `pub fn CosineLoss<T: Float>(`
- 276: `pub fn PoissonNNL<T: Float>(pred: &Tensor<T>, target: &Tensor<T>) -> TensorResult<T> {`
- 290: `pub mod Classific {`
- 295: `pub fn Accuracy<T: Float>(pred: &Tensor<T>, target: &Tensor<i64>) -> TensorResult<f64> {`
- 314: `pub fn ConfusionMat<T: Float>(`
- 342: `pub fn Precision<T: Float>(`
- 367: `pub fn Recall<T: Float>(`
- 392: `pub fn F1<T: Float>(`
- 411: `pub fn MacroF1<T: Float>(`
- 421: `pub fn MicroF1<T: Float>(`
- 461: `pub fn Specificity<T: Float>(`
- 490: `pub fn Auc_Roc<T: Float>(pred: &Tensor<T>, target: &Tensor<i64>) -> TensorResult<f64> {`
- 537: `pub mod regression {`
- 544: `pub fn R2_score<T: Float>(pred: &Tensor<T>, target: &Tensor<T>) -> TensorResult<f64> {`
- 571: `pub fn AdjR2_score<T: Float>(`
- 585: `pub fn MAPE<T: Float>(pred: &Tensor<T>, target: &Tensor<T>) -> TensorResult<f64> {`
- 613: `pub fn MSLE<T: Float>(pred: &Tensor<T>, target: &Tensor<T>) -> TensorResult<f64> {`
- 630: `pub fn MSE<T: Float>(pred: &Tensor<T>, target: &Tensor<T>) -> TensorResult<f64> {`
- 635: `pub fn MAE<T: Float>(pred: &Tensor<T>, target: &Tensor<T>) -> TensorResult<f64> {`
- 640: `pub fn RMSE<T: Float>(pred: &Tensor<T>, target: &Tensor<T>) -> TensorResult<f64> {`
- 646: `pub fn explained_variance<T: Float>(pred: &Tensor<T>, target: &Tensor<T>) -> TensorResult<f64> {`
- 665: `pub fn MaxAbsErr<T: Float>(pred: &Tensor<T>, target: &Tensor<T>) -> TensorResult<f64> {`
- 677: `pub fn MedianAbsErr<T: Float>(pred: &Tensor<T>, target: &Tensor<T>) -> TensorResult<f64> {`

### `src/crates/ModelSaveLoad/src/lib.rs`
- 1: `pub fn add(left: u64, right: u64) -> u64 {`
- 6: `mod tests {`
- 10: `fn it_works() {`

### `src/crates/NeuralNets/src/common.rs`
- 2: `pub type Result<T> = std::result::Result<T, TensorError>;`
- 4: `pub(crate) fn invalid(message: impl Into<String>) -> TensorError {`
- 10: `pub enum Activation {`
- 31: `pub enum Initializer {`
- 60: `pub enum Loss {`
- 75: `pub struct FitOptions {`
- 82: `impl Default for FitOptions {`
- 83: `fn default() -> Self { Self {epochs: 100,batch_size: 32,shuffle: true,seed: 42} }`
- 87: `pub struct EpochMetrics {`
- 94: `pub fn valid_unit(x: f64) -> bool {x.is_finite() && (0.0..1.0).contains(&x)}`
- 95: `pub fn valid_positive(x: f64) -> bool {x.is_finite() && x > 0.0}`
- 96: `pub fn valid_nonnegative(x: f64) -> bool {x.is_finite() && x >= 0.0}`
- 98: `pub fn validate_feature_input<T: Float>(input: &Tensor<T>, features: usize, name: &str) -> Result<()> {`
- 103: `pub fn flatten<T: Float>(input: &Tensor<T>) -> Result<Tensor<T>> {`
- 108: `pub fn validate_activation(activation: Activation) -> Result<()> {`

### `src/crates/NeuralNets/src/layer.rs`
- 7: `pub enum Layer<T: Float> {`
- 45: `impl<T: Float> Layer<T> {`
- 47: `pub fn unwrapped(&self) -> &Self {`
- 55: `pub fn params(&self) -> Vec<Tensor<T>> {`
- 77: `pub fn param_count(&self) -> usize{`
- 83: `fn _param_cnt_helper(&self,cnt:&mut usize) {`
- 109: `pub fn set_params(&mut self, params: &[Tensor<T>]) -> Result<()> {`
- 162: `pub fn output_size(&self, input_features: Option<usize>) -> Option<usize> {`
- 183: `pub fn input_size(&self) -> Option<usize>{`
- 205: `pub fn forward(&self, input: &Tensor<T>) -> Result<Tensor<T>> {`
- 292: `pub fn forward_graph(&mut self,input: &Comp<T>,training: bool,rng: &mut Rng) -> Result<(Comp<T>, Vec<Comp<T>>)> {`
- 509: `pub fn initialize<T: Float>(shape: &[usize],fan_in: usize,fan_out: usize,initializer: Initializer,rng: &mut Rng) -> Result<Tensor<T>> {`
- 537: `pub fn set_wt_b<T: Float>(weight: &mut Tensor<T>,bias: &mut Tensor<T>,params: &[Tensor<T>]) -> Result<()> {`
- 547: `fn unflatten<T: Float>(input: &Tensor<T>,layer: &Unflatten) -> Result<Tensor<T>> { Ok(input.reshape(&unflatten_shape(input.shape(),layer)?)?) }`
- 548: `fn unflatten_comp<T: Float>(input: &Comp<T>,layer: &Unflatten) -> Result<Comp<T>> { Ok(input.reshape(&unflatten_shape(&input.shape(),layer)?)?) }`
- 550: `fn unflatten_shape(shape: &[usize],layer: &Unflatten) -> Result<Vec<isize>> {`
- 560: `fn adaptive_pool1d<T: Float>(input: &Tensor<T>,output_size: usize,max: bool) -> Result<Tensor<T>> {`
- 575: `fn adaptive_pool2d<T: Float>(input: &Tensor<T>,output_size: (usize,usize),max: bool) -> Result<Tensor<T>> {`
- 597: `fn adaptive_pool1d_comp<T: Float>(input: &Comp<T>,output_size: usize,max: bool) -> Result<Comp<T>> {`
- 613: `fn adaptive_pool2d_comp<T: Float>(input: &Comp<T>,output_size: (usize,usize),max: bool) -> Result<Comp<T>> {`
- 636: `pub(crate) fn activate_tensor<T: Float>(x: &Tensor<T>,activation: Activation) -> Result<Tensor<T>> {`
- 658: `pub(crate) fn apply_activation<T: Float>(x: &Comp<T>, activation: Activation) -> Result<Comp<T>> {`

### `src/crates/NeuralNets/src/lib.rs`
- 1: `pub mod layers;`
- 2: `pub mod common;`
- 3: `pub mod layer;`
- 4: `pub mod loss;`
- 5: `pub mod nn;`
- 6: `pub mod optim;`

### `src/crates/NeuralNets/src/loss.rs`
- 5: `pub fn loss_comp<T: Float>(prediction: &Comp<T>,target: &Tensor<T>,loss: Loss) -> Result<Comp<T>> {`
- 76: `pub fn loss_and_gradient<T: Float>(prediction: &Tensor<T>,target: &Tensor<T>,loss: Loss) -> Result<(Tensor<T>, Tensor<T>)> {`
- 86: `pub fn metrics_loss_value<T: Float>(prediction: &Tensor<T>,target: &Tensor<T>,loss: Loss) -> Result<T> {`
- 100: `fn validate_unit_interval<T: Float>(target: &Tensor<T>, name: &str) -> Result<()> {`
- 105: `fn validate_categorical<T: Float>(prediction: &Comp<T>, target: &Tensor<T>) -> Result<()> {`
- 111: `pub fn one_hot<T: Float>(labels: &Tensor<i32>,classes: usize,device: Utilities::device::Device::Device) -> Result<Tensor<T>> {`

### `src/crates/NeuralNets/src/nn.rs`
- 6: `pub struct Sequential<T: Float> {`
- 13: `pub type NeuralNetwork<T> = Sequential<T>;`
- 14: `pub type NN<T> = Sequential<T>;`
- 16: `impl<T: Float> Default for Sequential<T> {`
- 17: `fn default() -> Self { Self::new() }`
- 20: `impl<T: Float> Sequential<T> {`
- 23: `pub fn new() -> Self { Self::new_on(Device::Cpu) }`
- 26: `pub fn new_on(device: Device) -> Self { Self {layers: Vec::new(),embedding: None,device,rng: Rng::seed(42)} }`
- 29: `pub fn new_from(layers:&[Layer<T>],tok_emb: Option<TokenEmbedding<T>>) -> Self{`
- 35: `pub fn set_seed(&mut self, seed: u64) {self.rng = Rng::seed(seed);}`
- 38: `pub fn layer_count(&self) -> usize {self.layers.len() + usize::from(self.embedding.is_some())}`
- 40: `pub fn is_empty(&self) -> bool {self.layers.is_empty() && self.embedding.is_none()}`
- 43: `pub fn layers(&self) -> &[Layer<T>] {&self.layers}`
- 46: `pub fn layers_mut(&mut self) -> &mut [Layer<T>] {&mut self.layers}`
- 49: `pub fn embedding(&self) -> Option<&TokenEmbedding<T>> {self.embedding.as_ref()}`
- 52: `pub fn device(&self) -> Device {self.device}`
- 55: `pub fn input_size(&self) -> Option<usize> {`
- 60: `pub fn output_size(&self) -> Option<usize> {`
- 85: `pub fn param_count(&self) -> usize { self.params().iter().map(Tensor::numel).sum()}`
- 88: `pub fn params(&self) -> Vec<Tensor<T>> {`
- 95: `pub fn set_parameters(&mut self, parameters: &[Tensor<T>]) -> Result<()> {`
- 124: `pub fn emplace_embedding(&mut self,vocabulary_size: usize,embedding_dim: usize,initializer: Initializer,rng: &mut Rng) -> Result<&mut Self> {`
- 131: `pub fn add_embedding(&mut self,embed: TokenEmbedding<T>) -> Result<&mut Self>{`
- 138: `pub fn attach_embedding(&mut self,embed: TokenEmbedding<T>) -> Result<&mut Self> {`
- 150: `pub fn add_layers(&mut self,layers: Vec<Layer<T>>) -> Result<&mut Self>{`
- 156: `pub fn add_layer(&mut self, layer: Layer<T>) -> Result<&mut Self> {`
- 243: `pub fn emplace_dense(&mut self,input_size: usize,output_size: usize,activation: Activation,initializer: Initializer,rng: &mut Rng) -> Result<&mut Self> {`
- 248: `pub fn add_dense(&mut self,input_size: usize,output_size: usize) -> Result<&mut Self> {`
- 254: `pub fn append_dense(&mut self,layer: Dense<T>) -> Result<&mut Self>{`
- 261: `pub fn emplace_conv2d(&mut self,in_channels: usize,out_channels: usize,kernel: (usize, usize),stride: (usize, usize),padding: (usize, usize),activation: Activation,initializer: Initializer,rng: &mut Rng) -> Result<&mut Self> {`
- 266: `pub fn add_conv2d(&mut self,in_channels: usize,out_channels: usize,kernel: (usize, usize),stride: (usize, usize),padding: (usize, usize)) -> Result<&mut Self> {`
- 272: `pub fn append_conv2d(&mut self,layer: Conv2d<T>) -> Result<&mut Self> {`
- 280: `pub fn emplace_conv1d(&mut self,in_channels: usize,out_channels: usize,kernel_size: usize,stride: usize,padding: usize,activation: Activation,initializer: Initializer,rng: &mut Rng) -> Result<&mut Self> {`
- 285: `pub fn add_conv1d(&mut self,in_channels: usize,out_channels: usize,kernel_size: usize,stride: usize,padding: usize) -> Result<&mut Self> {`
- 291: `pub fn append_conv1d(&mut self,layer: Conv1d<T>) -> Result<&mut Self> {`
- 298: `pub fn emplace_conv_transpose2d(&mut self,in_channels: usize,out_channels: usize,kernel: (usize, usize),stride: (usize, usize),padding: (usize, usize),activation: Activation,initializer: Initializer,rng: &mut Rng) -> Result<&mut Self> {`
- 302: `pub fn add_conv_transpose2d(&mut self,in_channels: usize,out_channels: usize,kernel: (usize, usize),stride: (usize, usize),padding: (usize, usize)) -> Result<&mut Self> {`
- 307: `pub fn append_conv_transpose2d(&mut self,layer: ConvTranspose2d<T>) -> Result<&mut Self> { self.add_layer(Layer::ConvTranspose2d(layer)) }`
- 311: `pub fn emplace_conv_transpose1d(&mut self,in_channels: usize,out_channels: usize,kernel_size: usize,stride: usize,padding: usize,activation: Activation,initializer: Initializer,rng: &mut Rng) -> Result<&mut Self> {`
- 315: `pub fn add_conv_transpose1d(&mut self,in_channels: usize,out_channels: usize,kernel_size: usize,stride: usize,padding: usize) -> Result<&mut Self> {`
- 320: `pub fn append_conv_transpose1d(&mut self,layer: ConvTranspose1d<T>) -> Result<&mut Self> { self.add_layer(Layer::ConvTranspose1d(layer)) }`
- 324: `pub fn emplace_dropout(&mut self, probability: f64) -> Result<&mut Self> { self.add_layer(Layer::Dropout(Dropout::new(probability)?)) }`
- 326: `pub fn add_dropout(&mut self, probability: f64) -> Result<&mut Self> { self.add_layer(Layer::Dropout(Dropout::new(probability)?)) }`
- 328: `pub fn append_dropout(&mut self, layer: Dropout) -> Result<&mut Self> {self.add_layer(Layer::Dropout(layer)) }`
- 332: `pub fn emplace_layer_norm(&mut self, features: usize, epsilon: T) -> Result<&mut Self> { self.add_layer(Layer::LayerNorm(LayerNorm::new(features,epsilon,self.device)?)) }`
- 334: `pub fn add_layer_norm(&mut self, features: usize) -> Result<&mut Self> { self.add_layer(Layer::LayerNorm(LayerNorm::new(features,T::from_f32(1e-5),self.device)?)) }`
- 336: `pub fn append_layer_norm(&mut self,layer: LayerNorm<T>) -> Result<&mut Self> { self.add_layer(Layer::LayerNorm(layer)) }`
- 340: `pub fn emplace_rms_norm(&mut self,features: usize,epsilon: T) -> Result<&mut Self> { self.add_layer(Layer::RMSNorm(RMSNorm::new(features,epsilon,self.device)?)) }`
- 342: `pub fn add_rms_norm(&mut self,features: usize) -> Result<&mut Self> { self.add_layer(Layer::RMSNorm(RMSNorm::new(features,T::from_f32(1e-5),self.device)?)) }`
- 344: `pub fn append_rms_norm(&mut self,layer: RMSNorm<T>) -> Result<&mut Self> { self.add_layer(Layer::RMSNorm(layer)) }`
- 348: `pub fn emplace_batch_norm1d(&mut self,features: usize,epsilon: T,momentum: T) -> Result<&mut Self> { self.add_layer(Layer::BatchNorm1d(BatchNorm1d::new(features,epsilon,momentum,self.device)?)) }`
- 350: `pub fn add_batch_norm1d(&mut self,features: usize,momentum: T) -> Result<&mut Self> { self.add_layer(Layer::BatchNorm1d(BatchNorm1d::new(features,T::from_f32(1e-5),momentum,self.device)?)) }`
- 352: `pub fn append_batch_norm1d(&mut self,layer: BatchNorm1d<T>) -> Result<&mut Self> { self.add_layer(Layer::BatchNorm1d(layer)) }`
- 356: `pub fn emplace_prelu(&mut self, features: usize) -> Result<&mut Self> { self.add_layer(Layer::PRelu(PRelu::new(features, self.device)?)) }`
- 358: `pub fn add_prelu(&mut self, features: usize) -> Result<&mut Self> { self.add_layer(Layer::PRelu(PRelu::new(features, self.device)?)) }`
- 360: `pub fn append_prelu(&mut self,layer: PRelu<T>) -> Result<&mut Self> { self.add_layer(Layer::PRelu(layer)) }`
- 365: `pub fn emplace_activation(&mut self, activation: Activation) -> Result<&mut Self> { self.add_layer(Layer::Activation(activation)) }`
- 367: `pub fn add_activation(&mut self, activation: Activation) -> Result<&mut Self> { self.add_layer(Layer::Activation(activation)) }`
- 369: `pub fn append_activation(&mut self, activation: Activation) -> Result<&mut Self> { self.add_layer(Layer::Activation(activation)) }`
- 373: `pub fn emplace_flatten(&mut self) -> Result<&mut Self> { self.add_layer(Layer::Flatten) }`
- 375: `pub fn add_flatten(&mut self) -> Result<&mut Self> { self.add_layer(Layer::Flatten) }`
- 377: `pub fn append_flatten(&mut self) -> Result<&mut Self> { self.add_layer(Layer::Flatten) }`
- 381: `pub fn emplace_identity(&mut self) -> Result<&mut Self> { self.add_layer(Layer::Identity(Identity::new())) }`
- 383: `pub fn add_identity(&mut self) -> Result<&mut Self> { self.add_layer(Layer::Identity(Identity::new())) }`
- 385: `pub fn append_identity(&mut self,layer: Identity) -> Result<&mut Self> { self.add_layer(Layer::Identity(layer)) }`
- 390: `pub fn emplace_unflatten(&mut self,dim: isize,unflattened_size: Vec<usize>) -> Result<&mut Self> { self.add_layer(Layer::Unflatten(Unflatten::new(dim,unflattened_size)?)) }`
- 392: `pub fn add_unflatten(&mut self,dim: isize,unflattened_size: Vec<usize>) -> Result<&mut Self> { self.add_layer(Layer::Unflatten(Unflatten::new(dim,unflattened_size)?)) }`
- 394: `pub fn append_unflatten(&mut self,layer: Unflatten) -> Result<&mut Self> { self.add_layer(Layer::Unflatten(layer)) }`
- 398: `pub fn emplace_global_avg_pool2d(&mut self) -> Result<&mut Self> { self.add_layer(Layer::GlobalAvgPool2d)}`
- 400: `pub fn add_global_avg_pool2d(&mut self) -> Result<&mut Self> { self.add_layer(Layer::GlobalAvgPool2d)}`
- 402: `pub fn append_global_avg_pool2d(&mut self) -> Result<&mut Self> { self.add_layer(Layer::GlobalAvgPool2d)}`
- 406: `pub fn emplace_global_max_pool2d(&mut self) -> Result<&mut Self> { self.add_layer(Layer::GlobalMaxPool2d) }`
- 408: `pub fn add_global_max_pool2d(&mut self) -> Result<&mut Self> { self.add_layer(Layer::GlobalMaxPool2d) }`
- 410: `pub fn append_global_max_pool2d(&mut self) -> Result<&mut Self> { self.add_layer(Layer::GlobalMaxPool2d) }`
- 414: `pub fn emplace_global_avg_pool1d(&mut self) -> Result<&mut Self> { self.add_layer(Layer::GlobalAvgPool1d) }`
- 416: `pub fn add_global_avg_pool1d(&mut self) -> Result<&mut Self> { self.add_layer(Layer::GlobalAvgPool1d) }`
- 418: `pub fn append_global_avg_pool1d(&mut self) -> Result<&mut Self> { self.add_layer(Layer::GlobalAvgPool1d) }`
- 422: `pub fn emplace_global_max_pool1d(&mut self) -> Result<&mut Self> { self.add_layer(Layer::GlobalMaxPool1d) }`
- 424: `pub fn add_global_max_pool1d(&mut self) -> Result<&mut Self> { self.add_layer(Layer::GlobalMaxPool1d) }`
- 426: `pub fn append_global_max_pool1d(&mut self) -> Result<&mut Self> { self.add_layer(Layer::GlobalMaxPool1d) }`
- 430: `pub fn emplace_max_pool1d(&mut self,kernel_size: usize,stride: usize,padding: usize) -> Result<&mut Self> { self.add_layer(Layer::MaxPool1d(MaxPool1d::new(kernel_size,stride,padding)?)) }`
- 432: `pub fn add_max_pool1d(&mut self,kernel_size: usize,stride: usize,padding: usize) -> Result<&mut Self> { self.add_layer(Layer::MaxPool1d(MaxPool1d::new(kernel_size,stride,padding)?)) }`
- 434: `pub fn append_max_pool1d(&mut self,layer: MaxPool1d) -> Result<&mut Self> { self.add_layer(Layer::MaxPool1d(layer)) }`
- 439: `pub fn emplace_avg_pool1d(&mut self,kernel_size: usize,stride: usize,padding: usize,count_pad: bool) -> Result<&mut Self> { self.add_layer(Layer::AvgPool1d(AvgPool1d::new(kernel_size,stride,padding,count_pad)?)) }`
- 441: `pub fn add_avg_pool1d(&mut self,kernel_size: usize,stride: usize,padding: usize) -> Result<&mut Self> { self.add_layer(Layer::AvgPool1d(AvgPool1d::new(kernel_size,stride,padding,true)?)) }`
- 443: `pub fn append_avg_pool1d(&mut self,layer: AvgPool1d) -> Result<&mut Self> { self.add_layer(Layer::AvgPool1d(layer)) }`
- 447: `pub fn emplace_max_pool2d(&mut self,kernel: (usize, usize),stride: (usize, usize),padding: (usize, usize)) -> Result<&mut Self> { self.add_layer(Layer::MaxPool2d(MaxPool2d::new(kernel, stride, padding)?)) }`
- 449: `pub fn add_max_pool2d(&mut self,kernel: (usize, usize),stride: (usize, usize),padding: (usize, usize)) -> Result<&mut Self> { self.add_layer(Layer::MaxPool2d(MaxPool2d::new(kernel, stride, padding)?)) }`
- 451: `pub fn append_max_pool2d(&mut self,layer: MaxPool2d) -> Result<&mut Self> { self.add_layer(Layer::MaxPool2d(layer)) }`
- 455: `pub fn emplace_avg_pool2d(&mut self,kernel: (usize, usize),stride: (usize, usize),padding: (usize, usize),count_pad: bool) -> Result<&mut Self> { self.add_layer(Layer::AvgPool2d(AvgPool2d::new(kernel,stride,padding,count_pad)?)) }`
- 457: `pub fn add_avg_pool2d(&mut self,kernel: (usize, usize),stride: (usize, usize),padding: (usize, usize)) -> Result<&mut Self> { self.add_layer(Layer::AvgPool2d(AvgPool2d::new(kernel,stride,padding,true)?)) }`
- 459: `pub fn append_avg_pool2d(&mut self,layer: AvgPool2d) -> Result<&mut Self> { self.add_layer(Layer::AvgPool2d(layer)) }`
- 463: `pub fn emplace_adaptive_max_pool1d(&mut self,output_size: usize) -> Result<&mut Self> { self.add_layer(Layer::AdaptiveMaxPool1d(AdaptiveMaxPool1d::new(output_size)?)) }`
- 465: `pub fn add_adaptive_max_pool1d(&mut self,output_size: usize) -> Result<&mut Self> { self.add_layer(Layer::AdaptiveMaxPool1d(AdaptiveMaxPool1d::new(output_size)?)) }`
- 467: `pub fn append_adaptive_max_pool1d(&mut self,layer: AdaptiveMaxPool1d) -> Result<&mut Self> { self.add_layer(Layer::AdaptiveMaxPool1d(layer)) }`
- 471: `pub fn emplace_adaptive_avg_pool1d(&mut self,output_size: usize) -> Result<&mut Self> { self.add_layer(Layer::AdaptiveAvgPool1d(AdaptiveAvgPool1d::new(output_size)?)) }`
- 473: `pub fn add_adaptive_avg_pool1d(&mut self,output_size: usize) -> Result<&mut Self> { self.add_layer(Layer::AdaptiveAvgPool1d(AdaptiveAvgPool1d::new(output_size)?)) }`
- 475: `pub fn append_adaptive_avg_pool1d(&mut self,layer: AdaptiveAvgPool1d) -> Result<&mut Self> { self.add_layer(Layer::AdaptiveAvgPool1d(layer)) }`
- 479: `pub fn emplace_adaptive_max_pool2d(&mut self,output_size: (usize,usize)) -> Result<&mut Self> { self.add_layer(Layer::AdaptiveMaxPool2d(AdaptiveMaxPool2d::new(output_size)?)) }`
- 481: `pub fn add_adaptive_max_pool2d(&mut self,output_size: (usize,usize)) -> Result<&mut Self> { self.add_layer(Layer::AdaptiveMaxPool2d(AdaptiveMaxPool2d::new(output_size)?)) }`
- 483: `pub fn append_adaptive_max_pool2d(&mut self,layer: AdaptiveMaxPool2d) -> Result<&mut Self> { self.add_layer(Layer::AdaptiveMaxPool2d(layer)) }`
- 487: `pub fn emplace_adaptive_avg_pool2d(&mut self,output_size: (usize,usize)) -> Result<&mut Self> { self.add_layer(Layer::AdaptiveAvgPool2d(AdaptiveAvgPool2d::new(output_size)?)) }`
- 489: `pub fn add_adaptive_avg_pool2d(&mut self,output_size: (usize,usize)) -> Result<&mut Self> { self.add_layer(Layer::AdaptiveAvgPool2d(AdaptiveAvgPool2d::new(output_size)?)) }`
- 491: `pub fn append_adaptive_avg_pool2d(&mut self,layer: AdaptiveAvgPool2d) -> Result<&mut Self> { self.add_layer(Layer::AdaptiveAvgPool2d(layer)) }`
- 496: `pub fn emplace_residual(&mut self, layers: Vec<Layer<T>>) -> Result<&mut Self> { self.add_layer(Layer::Residual(Box::new(ResidualBlock::new(layers)?))) }`
- 498: `pub fn add_residual(&mut self, layers: Vec<Layer<T>>) -> Result<&mut Self> { self.add_layer(Layer::Residual(Box::new(ResidualBlock::new(layers)?))) }`
- 500: `pub fn append_residual(&mut self, layer: ResidualBlock<T>) -> Result<&mut Self> { self.add_layer(Layer::Residual(Box::new(layer))) }`
- 504: `pub fn emplace_lstm(&mut self,input_size: usize,hidden_size: usize,initializer: Initializer,rng: &mut Rng) -> Result<&mut Self> { self.add_layer(Layer::Lstm(Lstm::new(input_size,hidden_size,initializer,rng,self.device)?)) }`
- 507: `pub fn add_lstm(&mut self,input_size: usize,hidden_size: usize) -> Result<&mut Self> {`
- 513: `pub fn append_lstm(&mut self,layer: Lstm<T>) -> Result<&mut Self> { self.add_layer(Layer::Lstm(layer)) }`
- 517: `pub fn emplace_gru(&mut self,input_size: usize,hidden_size: usize,initializer: Initializer,rng: &mut Rng) -> Result<&mut Self> { self.add_layer(Layer::Gru(Gru::new(input_size,hidden_size,initializer,rng,self.device)?)) }`
- 520: `pub fn add_gru(&mut self,input_size: usize,hidden_size: usize) -> Result<&mut Self> {`
- 526: `pub fn append_gru(&mut self,layer: Gru<T>) -> Result<&mut Self> { self.add_layer(Layer::Gru(layer)) }`
- 530: `pub fn add_attention(&mut self) -> Result<&mut Self> { self.add_layer(Layer::Attention(Attention::new())) }`
- 535: `pub fn emplace_multihead_attention(&mut self,embed_dim: usize,num_heads: usize,initializer: Initializer,rng: &mut Rng) -> Result<&mut Self> { self.add_layer(Layer::MultiHeadAttention(MultiHeadAttention::new(embed_dim,num_heads,initializer,r`
- 537: `pub fn emplace_mh_attention(&mut self,embed_dim: usize,num_heads: usize,initializer: Initializer,rng: &mut Rng) -> Result<&mut Self> { self.add_layer(Layer::MultiHeadAttention(MultiHeadAttention::new(embed_dim,num_heads,initializer,rng,self`
- 540: `pub fn add_multihead_attention(&mut self,embed_dim: usize,num_heads: usize) -> Result<&mut Self> {`
- 545: `pub fn add_mh_attention(&mut self,embed_dim: usize,num_heads: usize) -> Result<&mut Self> {`
- 551: `pub fn add_causal_multihead_attention(&mut self,embed_dim: usize,num_heads: usize) -> Result<&mut Self> {`
- 556: `pub fn add_causal_mh_attention(&mut self,embed_dim: usize,num_heads: usize) -> Result<&mut Self> {`
- 562: `pub fn append_multihead_attention(&mut self,layer: MultiHeadAttention<T>) -> Result<&mut Self> { self.add_layer(Layer::MultiHeadAttention(layer)) }`
- 564: `pub fn append_mh_attention(&mut self,layer: MultiHeadAttention<T>) -> Result<&mut Self> { self.add_layer(Layer::MultiHeadAttention(layer)) }`
- 568: `pub fn add_transformer_encoder(&mut self,embed_dim: usize,num_heads: usize,feedforward_dim: usize,dropout: f64) -> Result<&mut Self> {`
- 573: `pub fn add_transformer(&mut self,embed_dim: usize,num_heads: usize,feedforward_dim: usize,dropout: f64) -> Result<&mut Self> {`
- 579: `pub fn add_sinusoidal_positional_encoding(&mut self) -> Result<&mut Self> { self.add_layer(Layer::SinusoidalPositionalEncoding(SinusoidalPositionalEncoding::new())) }`
- 581: `pub fn add_sin_encoder(&mut self) -> Result<&mut Self> { self.add_layer(Layer::SinusoidalPositionalEncoding(SinusoidalPositionalEncoding::new())) }`
- 584: `pub fn add_rotary_positional_encoding(&mut self) -> Result<&mut Self> { self.add_layer(Layer::RotaryPositionalEncoding(RotaryPositionalEncoding::new())) }`
- 586: `pub fn add_rope(&mut self, base: f64) -> Result<&mut Self> { self.add_layer(Layer::RotaryPositionalEncoding(RotaryPositionalEncoding::new_with_base(base)?)) }`
- 589: `pub fn emplace_transformer_encoder(&mut self,embed_dim: usize,num_heads: usize,feedforward_dim: usize,dropout: f64,initializer: Initializer,rng: &mut Rng) -> Result<&mut Self> { self.add_layer(Layer::Transformer(TransformerEncoderLayer::new`
- 591: `pub fn emplace_transformer(&mut self,embed_dim: usize,num_heads: usize,feedforward_dim: usize,dropout: f64,initializer: Initializer,rng: &mut Rng) -> Result<&mut Self> { self.add_layer(Layer::Transformer(TransformerEncoderLayer::new(embed_d`
- 594: `pub fn append_transformer_encoder(&mut self,layer: TransformerEncoderLayer<T>) -> Result<&mut Self> { self.add_layer(Layer::Transformer(layer)) }`
- 596: `pub fn append_transformer(&mut self,layer: TransformerEncoderLayer<T>) -> Result<&mut Self> { self.add_layer(Layer::Transformer(layer)) }`
- 600: `pub fn forward(&self, input: &Tensor<T>) -> Result<Tensor<T>> {`
- 608: `pub fn predict(&self, input: &Tensor<T>) -> Result<Tensor<T>> { self.forward(input) }`
- 611: `pub fn predict_classes(&self, input: &Tensor<T>) -> Result<Tensor<i32>> {`
- 617: `pub fn accuracy(&self, input: &Tensor<T>, target: &Tensor<T>) -> Result<f64> {`
- 624: `pub fn forward_tokens(&self, token_ids: &Tensor<i32>) -> Result<Tensor<T>> {`
- 633: `pub fn predict_tokens(&self, token_ids: &Tensor<i32>) -> Result<Tensor<T>> { self.forward_tokens(token_ids) }`
- 636: `pub fn train_on_batch(&mut self,input: &Tensor<T>,target: &Tensor<T>,loss: Loss,optim: &mut Optimizer<T>) -> Result<T> {`
- 642: `pub fn train_tokens_on_batch(&mut self,token_ids: &Tensor<i32>,target: &Tensor<T>,loss: Loss,optim: &mut Optimizer<T>) -> Result<T> {`
- 668: `fn train_graph_on_batch(&mut self,mut graph: Comp<T>,target: &Tensor<T>,loss: Loss,optim: &mut Optimizer<T>,mut param_comps: Vec<Comp<T>>) -> Result<T> {`
- 693: `pub fn fit(&mut self,input: &Tensor<T>,target: &Tensor<T>,loss: Loss,optim: &mut Optimizer<T>,options: &FitOptions) -> Result<Vec<EpochMetrics>> { self.fit_with(input, target, loss, optim, options, None) }`
- 696: `pub fn fit_with(&mut self,input: &Tensor<T>,target: &Tensor<T>,loss: Loss,optim: &mut Optimizer<T>,options: &FitOptions,mut scheduler: Option<&mut LrScheduler<T>>) -> Result<Vec<EpochMetrics>> {`
- 721: `pub fn fit_with_sched(&mut self,input: &Tensor<T>,target: &Tensor<T>,loss: Loss,optim: &mut Optimizer<T>,options: &FitOptions,scheduler: &mut LrScheduler<T>) -> Result<Vec<EpochMetrics>> { self.fit_with(input, target, loss, optim, options, `
- 724: `pub fn fit_tok_with(&mut self,token_ids: &Tensor<i32>,target: &Tensor<T>,loss: Loss,optim: &mut Optimizer<T>,options: &FitOptions,mut scheduler: Option<&mut LrScheduler<T>>) -> Result<Vec<EpochMetrics>> {`
- 758: `pub fn fit_tok(&mut self,token_ids: &Tensor<i32>,target: &Tensor<T>,loss: Loss,optim: &mut Optimizer<T>,options: &FitOptions) -> Result<Vec<EpochMetrics>> { self.fit_tok_with(token_ids, target, loss, optim, options, None) }`
- 762: `pub fn fit_tok_classidx_with(&mut self,token_ids: &Tensor<i32>,labels: &Tensor<i32>,loss: Loss,optim: &mut Optimizer<T>,options: &FitOptions,scheduler: Option<&mut LrScheduler<T>>) -> Result<Vec<EpochMetrics>> {`
- 769: `pub fn fit_tok_classidx(&mut self,token_ids: &Tensor<i32>,labels: &Tensor<i32>,optim: &mut Optimizer<T>,options: &FitOptions) -> Result<Vec<EpochMetrics>> { self.fit_tok_classidx_with(token_ids,labels,Loss::CategoricalCrossEntropy,optim,opt`
- 773: `pub fn fit_classidx_with(&mut self,input: &Tensor<T>,labels: &Tensor<i32>,loss: Loss,optim: &mut Optimizer<T>,options: &FitOptions) -> Result<Vec<EpochMetrics>> {`
- 780: `pub fn fit_classidx(&mut self,input: &Tensor<T>,labels: &Tensor<i32>,optim: &mut Optimizer<T>,options: &FitOptions) -> Result<Vec<EpochMetrics>> { self.fit_classidx_with(input,labels,Loss::CategoricalCrossEntropy,optim,options) }`
- 784: `pub fn fit_classidx_with_sched(&mut self,input: &Tensor<T>,labels: &Tensor<i32>,loss: Loss,optim: &mut Optimizer<T>,options: &FitOptions,scheduler: &mut LrScheduler<T>) -> Result<Vec<EpochMetrics>> {`
- 790: `pub fn eval_classidx(&self,input: &Tensor<T>,labels: &Tensor<i32>,loss: Loss) -> Result<T> {`
- 797: `pub fn eval(&self, input: &Tensor<T>, target: &Tensor<T>, loss: Loss) -> Result<T> {`
- 803: `pub fn validate_input(&self, input: &Tensor<T>) -> Result<()> {`
- 811: `pub fn validate_dataset_pair(&self, input: &Tensor<T>, target: &Tensor<T>) -> Result<()> {`

### `src/crates/NeuralNets/src/optim.rs`
- 6: `pub enum  LrSched{`
- 17: `pub struct LrScheduler<T: Float> {`
- 23: `impl<T: Float> LrScheduler<T> {`
- 24: `pub fn new(schedule: LrSched, base_lr: T) -> Result<Self> {`
- 34: `pub fn step_decay(base_lr: T, step_size: usize, gamma: f64) -> Result<Self> { Self::new(LrSched::Step { step_size, gamma },base_lr) }`
- 35: `pub fn exponential(base_lr: T, gamma: f64) -> Result<Self> { Self::new(LrSched::Exponential { gamma },base_lr) }`
- 36: `pub fn cosine_annealing(lr: T,steps: usize,lb_lr: T) -> Result<Self> { Self::new(LrSched::CosineAnnealing {steps,lb_lr:lb_lr.to_f64()},lr) }`
- 37: `pub fn schedule(&self) -> LrSched { self.schedule }`
- 38: `pub fn last_epoch(&self) -> Option<usize> { self.last_epoch}`
- 40: `pub fn step(&mut self, epoch: usize,optimizer: &mut Optimizer<T>) -> Result<T> {`
- 58: `pub enum OptimizerKind {`
- 69: `pub struct Optimizer<T: Float> {`
- 78: `impl<T: Float> Optimizer<T> {`
- 81: `pub fn sgd(lr: T) -> Result<Self> { Self::new(lr, OptimizerKind::Sgd) }`
- 82: `pub fn momentum(lr: T, momentum: f64) -> Result<Self> { Self::new(lr, OptimizerKind::Momentum { momentum }) }`
- 83: `pub fn nesterov(lr: T, momentum: f64) -> Result<Self> { Self::new(lr, OptimizerKind::Nesterov { momentum }) }`
- 84: `pub fn rmsprop(lr: T, rho: f64, epsilon: f64) -> Result<Self> { Self::new(lr, OptimizerKind::RmsProp { rho, epsilon }) }`
- 85: `pub fn adam(lr: T) -> Result<Self> { Self::new(lr,OptimizerKind::Adam {beta1: 0.9,beta2: 0.999,epsilon: 1e-8}) }`
- 86: `pub fn adamw(lr: T, weight_decay: f64) -> Result<Self> { Self::new(lr,OptimizerKind::AdamW {beta1: 0.9,beta2: 0.999,epsilon: 1e-8,weight_decay}) }`
- 87: `pub fn adagrad(lr: T) -> Result<Self> { Self::new(lr,OptimizerKind::Adagrad {epsilon: 1e-10,lr_decay: 0.0,weight_decay: 0.0,initial_accumulator: 0.0}) }`
- 88: `pub fn adadelta(lr: T) -> Result<Self> { Self::new(lr,OptimizerKind::Adadelta {rho: 0.9,epsilon: 1e-6}) }`
- 90: `pub fn new(lr: T, kind: OptimizerKind) -> Result<Self> {`
- 104: `pub fn reset(&mut self) {`
- 110: `pub fn step_count(&self) -> usize { self.step}`
- 112: `pub fn set_lr(&mut self, lr: T) -> Result<()> {`
- 118: `pub fn with_grad_clip(mut self, max_norm: T) -> Result<Self> {`
- 124: `pub fn update(&mut self, params: &mut [Tensor<T>], grads: &[Tensor<T>]) -> Result<()> {`

### `src/crates/NeuralNets/src/layers/attention.rs`
- 15: `pub struct Attention;`
- 16: `pub type SelfAttention = Attention;`
- 18: `impl Attention {`
- 20: `pub fn new() -> Self { Self }`
- 23: `pub fn forward<T: Float>(&self, query: &Tensor<T>, key: &Tensor<T>, value: &Tensor<T>) -> Result<Tensor<T>> { Ok(Self::forward_graph(&Comp::constant(query.clone()), &Comp::constant(key.clone()), &Comp::constant(value.clone()))?.data()) }`
- 26: `pub fn forward_graph<T: Float>(query: &Comp<T>, key: &Comp<T>, value: &Comp<T>) -> Result<Comp<T>> {`
- 37: `pub fn param_count(&self) -> usize { 0 }`
- 43: `pub struct MultiHeadAttention<T: Float> {`
- 52: `pub type MultiheadAttention<T> = MultiHeadAttention<T>;`
- 53: `pub type MHAttention<T> = MultiHeadAttention<T>;`
- 54: `pub type MHA<T> = MultiHeadAttention<T>;`
- 56: `impl<T: Float> MultiHeadAttention<T> {`
- 58: `pub fn new(embed_dim: usize, num_heads: usize, initializer: Initializer, rng: &mut Rng, device: Device) -> Result<Self> { Self::new_with_causal(embed_dim, num_heads, initializer, rng, device, false) }`
- 61: `pub fn new_causal(embed_dim: usize, num_heads: usize, initializer: Initializer, rng: &mut Rng, device: Device) -> Result<Self> { Self::new_with_causal(embed_dim, num_heads, initializer, rng, device, true) }`
- 63: `fn new_with_causal(embed_dim: usize, n_heads: usize, initializer: Initializer, rng: &mut Rng, device: Device, causal: bool) -> Result<Self> {`
- 70: `pub fn forward(&self, input: &Tensor<T>) -> Result<Tensor<T>> { Ok(self.forward_graph(&Comp::constant(input.clone()))?.0.data()) }`
- 73: `pub fn forward_graph(&self, input: &Comp<T>) -> Result<(Comp<T>, Vec<Comp<T>>)> {`
- 78: `pub fn forward_graph_with_rope(&self, input: &Comp<T>, rope: Option<&RotaryPositionalEncoding>) -> Result<(Comp<T>, Vec<Comp<T>>)> {`
- 115: `pub fn params(&self) -> Vec<Tensor<T>> { [&self.q, &self.k, &self.v, &self.output].into_iter().flat_map(|d| [d.weights.clone(), d.bias.clone()]).collect() }`
- 118: `pub fn set_params(&mut self, params: &[Tensor<T>]) -> Result<()> {`
- 125: `pub fn param_count(&self) -> usize { self.params().iter().map(Tensor::numel).sum() }`
- 130: `pub struct TransformerEncoderLayer<T: Float> {`
- 140: `pub type TransformerLayer<T> = TransformerEncoderLayer<T>;`
- 141: `pub type TransformerBlock<T> = TransformerEncoderLayer<T>;`
- 142: `pub type Transformer<T> = TransformerEncoderLayer<T>;`
- 144: `impl<T: Float> TransformerEncoderLayer<T> {`
- 147: `pub fn new(embed_dim: usize, num_heads: usize, ffn_dim: usize, dropout: f64, initializer: Initializer, rng: &mut Rng, device: Device) -> Result<Self> {`
- 154: `pub fn forward(&self, input: &Tensor<T>) -> Result<Tensor<T>> { Ok(self.forward_graph(&Comp::constant(input.clone()), false, &mut Rng::seed(0))?.0.data()) }`
- 158: `pub fn forward_graph(&self, input: &Comp<T>, training: bool, rng: &mut Rng) -> Result<(Comp<T>, Vec<Comp<T>>)> {`
- 163: `pub fn forward_graph_with_rope(&self, input: &Comp<T>, training: bool, rng: &mut Rng, rope: Option<&RotaryPositionalEncoding>) -> Result<(Comp<T>, Vec<Comp<T>>)> {`
- 179: `pub fn params(&self) -> Vec<Tensor<T>> {`
- 186: `pub fn set_params(&mut self, params: &[Tensor<T>]) -> Result<()> {`
- 196: `pub fn param_count(&self) -> usize { self.params().iter().map(Tensor::numel).sum() }`
- 199: `fn validate<T: Float>(input: &Comp<T>, features: usize, name: &str) -> Result<()> { if input.ndim() != 3 || input.shape()[1] == 0 || input.shape()[2] != features { return Err(invalid(format!("{name} expects [batch, idx, {features}], got {:?`
- 201: `fn dense_graph<T: Float>(input: &Comp<T>, dense: &Dense<T>) -> Result<(Comp<T>, Comp<T>, Comp<T>)> {`
- 206: `fn layer_norm_graph<T: Float>(input: &Comp<T>, norm: &LayerNorm<T>, params: &mut Vec<Comp<T>>) -> Result<Comp<T>> {`
- 212: `fn apply_dropout<T: Float>(input: &Comp<T>, probability: f64, training: bool, rng: &mut Rng) -> Result<Comp<T>> {`
- 220: `fn set_norm<T: Float>(norm: &mut LayerNorm<T>, params: &[Tensor<T>]) -> Result<()> {`

### `src/crates/NeuralNets/src/layers/basic.rs`
- 8: `pub struct Identity;`
- 10: `impl Identity {`
- 13: `pub fn new() -> Self { Self }`
- 16: `pub fn param_count(&self) -> usize { 0 }`
- 21: `pub struct Unflatten {`
- 26: `impl Unflatten {`
- 29: `pub fn new(dim: isize,unflattened_size: Vec<usize>) -> Result<Self> {`
- 35: `pub fn param_count(&self) -> usize { 0 }`
- 40: `pub struct Dense<T: Float> {`
- 45: `pub type Linear<T> = Dense<T>;`
- 47: `impl<T: Float> Dense<T> {`
- 50: `pub fn new(input_size: usize,output_size: usize,activation: Activation,initializer: Initializer,rng: &mut Rng) -> Result<Self> { Self::new_on(input_size,output_size,activation,initializer,rng,Device::Cpu) }`
- 53: `pub fn new_on(input_size: usize,output_size: usize,activation: Activation,initializer: Initializer,rng: &mut Rng,device: Device) -> Result<Self> { Self::new_with_initializers(input_size,output_size,activation,initializer,Initializer::Zeros,`
- 56: `pub fn input_size(&self) -> usize { self.weights.shape()[0]}`
- 59: `pub fn output_size(&self) -> usize { self.weights.shape()[1]}`
- 62: `pub fn param_count(&self) -> usize{ (1 + self.input_size()) * self.output_size() }`
- 65: `pub fn new_with_initializers(input_size: usize,output_size: usize,activation: Activation,weight_init: Initializer,bias_init: Initializer,rng: &mut Rng,device: Device) -> Result<Self> {`
- 74: `pub fn to_device(&mut self,dev: Device) -> Result<()>{`
- 81: `pub fn with_device(mut self,dev: Device) -> Result<Self>{`
- 88: `pub fn set_params(&mut self, weights: Tensor<T>, bias: Tensor<T>) -> Result<()> {`
- 99: `pub fn set_parameters(&mut self, params: &[Tensor<T>]) -> Result<()>{`
- 112: `pub fn forward(&self, input: &Tensor<T>) -> Result<Tensor<T>> {`
- 121: `pub struct LayerNorm<T: Float> {`
- 128: `impl<T: Float> LayerNorm<T> {`
- 131: `pub fn new(features: usize, epsilon: T, device: Device) -> Result<Self> {`
- 137: `pub fn set_params(&mut self,features: usize,epsilon: T) {`
- 145: `pub fn to_device(&mut self,dev:Device) -> Result<()>{`
- 152: `pub fn with_device(mut self,dev: Device) -> Result<Self>{`
- 159: `pub fn input_size(&self) -> usize {self.features}`
- 162: `pub fn output_size(&self) -> usize {self.features}`
- 165: `pub fn param_count(&self) -> usize {self.features * 2}`
- 170: `pub struct BatchNorm1d<T: Float> {`
- 179: `pub type BatchNorm<T> = BatchNorm1d<T>;`
- 180: `pub type BatchNorm1D<T> = BatchNorm1d<T>;`
- 182: `impl<T: Float> BatchNorm1d<T> {`
- 185: `pub fn new(features: usize, epsilon: T, momentum: T, device: Device) -> Result<Self> {`
- 191: `pub fn to_device(&mut self,dev:Device) -> Result<()>{`
- 200: `pub fn with_device(mut self,dev: Device) -> Result<Self>{`
- 207: `pub fn input_size(&self) -> usize {self.features}`
- 210: `pub fn output_size(&self) -> usize {self.features}`
- 213: `pub fn param_count(&self) -> usize { self.features * 2}`
- 219: `pub struct Dropout {`
- 223: `impl Dropout {`
- 226: `pub fn new(probability: f64) -> Result<Self> {`
- 232: `pub fn with_prob(mut self,probability: f64) -> Self{`
- 238: `pub fn param_count(&self) -> usize { 0 }`
- 244: `pub struct ResidualBlock<T: Float> {`
- 247: `pub type Skip<T> = ResidualBlock<T>;`
- 248: `pub type Residual<T> = ResidualBlock<T>;`
- 250: `impl<T: Float> ResidualBlock<T> {`
- 253: `pub fn new(layers: Vec<Layer<T>>) -> Result<Self> {`
- 259: `pub fn param_count(&self) -> usize { 0 }`
- 264: `pub struct PRelu<T: Float> {`
- 268: `pub type Prelu<T> = PRelu<T>;`
- 270: `impl<T: Float> PRelu<T> {`
- 273: `pub fn new(features: usize, device: Device) -> Result<Self> {`
- 279: `pub fn to_device(&mut self,dev: Device) -> Result<()>{`
- 285: `pub fn with_device(mut self,dev: Device) -> Result<Self>{`
- 291: `pub fn param_count(&self) -> usize{ self.features }`
- 296: `pub struct RmsNorm<T: Float> {`
- 301: `pub type RMSNorm<T> = RmsNorm<T>;`
- 303: `impl<T: Float> RmsNorm<T> {`
- 306: `pub fn new(features: usize,epsilon: T,device: Device) -> Result<Self> {`
- 312: `pub fn to_device(&mut self,dev: Device) -> Result<()> {`
- 318: `pub fn with_device(mut self,dev: Device) -> Result<Self> {`
- 324: `pub fn set_params(&mut self,weight: Tensor<T>) -> Result<()> {`
- 332: `pub fn param_count(&self) -> usize { self.features }`

### `src/crates/NeuralNets/src/layers/cnn.rs`
- 10: `pub struct Conv2d<T: Float> {`
- 20: `pub type Conv2D<T> = Conv2d<T>;`
- 22: `impl<T: Float> Conv2d<T> {`
- 24: `pub fn new(in_channels: usize,out_channels: usize,kernel: (usize, usize),stride: (usize, usize),padding: (usize, usize),activation: Activation,initializer: Initializer,rng: &mut Rng,device: Device) -> Result<Self> {`
- 35: `pub fn forward(&self, input: &Tensor<T>) -> Result<Tensor<T>> {`
- 41: `pub fn set_parameters(&mut self, params: &[Tensor<T>]) -> Result<()> {`
- 51: `pub fn set_params(&mut self, weight:Tensor<T>,bias:Tensor<T>) -> Result<()> {`
- 61: `pub fn sym_stride(&mut self,stride:usize) {`
- 66: `pub fn sym_kernel(&mut self,kernel:usize) {`
- 71: `pub fn sym_pad(&mut self,padding:usize) {`
- 76: `pub fn with_sym_stride(mut self,stride:usize) -> Self{`
- 82: `pub fn with_sym_kernel(mut self,kernel:usize) -> Self{`
- 88: `pub fn with_sym_pad(mut self,padding:usize) -> Self{`
- 94: `pub fn to_device(&mut self,dev:Device) -> Result<()>{`
- 101: `pub fn with_device(mut self,dev: Device) -> Result<Self>{`
- 108: `pub fn with_stride(mut self,stride: (usize, usize)) -> Self{`
- 114: `pub fn param_count(&self) -> usize{ self.out_channels * (self.in_channels * self.kernel.0 * self.kernel.1 + 1) }`
- 121: `pub struct Conv1d<T: Float> {`
- 131: `pub type Conv1D<T> = Conv1d<T>;`
- 133: `impl<T: Float> Conv1d<T> {`
- 136: `pub fn new(in_channels: usize,out_channels: usize,kernel_size: usize,stride: usize,padding: usize,activation: Activation,initializer: Initializer,rng: &mut Rng,device: Device) -> Result<Self> {`
- 145: `pub fn forward(&self, input: &Tensor<T>) -> Result<Tensor<T>> {`
- 154: `pub fn set_parameters(&mut self, params: &[Tensor<T>]) -> Result<()> {`
- 164: `pub fn set_params(&mut self, weight:Tensor<T>,bias: Tensor<T>) -> Result<()> {`
- 174: `pub fn with_stride(mut self,stride: usize) -> Self{`
- 180: `pub fn to_device(&mut self,dev: Device) -> Result<()> {`
- 187: `pub fn with_device(mut self,dev: Device) -> Result<Self>{`
- 194: `pub fn param_count(&self) -> usize{ self.out_channels * (self.in_channels * self.kernel_size + 1) }`
- 200: `pub struct MaxPool2d {`
- 205: `pub type MaxPool2D = MaxPool2d;`
- 207: `impl MaxPool2d {`
- 210: `pub fn new(kernel: (usize, usize),stride: (usize, usize),padding: (usize, usize)) -> Result<Self> {`
- 216: `pub fn with_kernel(mut self,kernel: (usize, usize)) -> Self{`
- 222: `pub fn with_stride(mut self,stride: (usize, usize)) -> Self{`
- 229: `pub fn with_padding(mut self,padding: (usize, usize)) -> Self{`
- 235: `pub fn sym_stride(&mut self,stride:usize) {`
- 240: `pub fn sym_kernel(&mut self,kernel:usize) {`
- 245: `pub fn sym_pad(&mut self,padding:usize) {`
- 250: `pub fn with_sym_stride(mut self,stride:usize) -> Self{`
- 256: `pub fn with_sym_kernel(mut self,kernel:usize) -> Self{`
- 262: `pub fn with_sym_pad(mut self,padding:usize) -> Self{`
- 268: `pub fn set_params(&mut self,kernel: Option<(usize, usize)>, stride: Option<(usize, usize)>,padding: Option<(usize, usize)>){`
- 284: `pub fn param_count(&self) -> usize { 0 }`
- 289: `pub struct AvgPool2d {`
- 295: `pub type AvgPool2D = AvgPool2d;`
- 297: `impl AvgPool2d {`
- 299: `pub fn new(kernel: (usize, usize),stride: (usize, usize),padding: (usize, usize),count_pad: bool) -> Result<Self> {`
- 305: `pub fn with_kernel(mut self,kernel: (usize, usize)) -> Self{`
- 311: `pub fn with_stride(mut self,stride: (usize, usize)) -> Self{`
- 317: `pub fn with_padding(mut self,padding: (usize, usize)) -> Self{`
- 323: `pub fn with_pad_count(mut self) -> Self{`
- 329: `pub fn sym_stride(&mut self,stride:usize) {`
- 334: `pub fn sym_kernel(&mut self,kernel:usize) {`
- 339: `pub fn sym_pad(&mut self,padding:usize) {`
- 344: `pub fn with_sym_stride(mut self,stride:usize) -> Self{`
- 350: `pub fn with_sym_kernel(mut self,kernel:usize) -> Self{`
- 356: `pub fn with_sym_pad(mut self,padding:usize) -> Self{`
- 362: `pub fn set_params(&mut self,kernel: Option<(usize, usize)>, stride: Option<(usize, usize)>,padding: Option<(usize, usize)>,count_pad:Option<bool>){`
- 382: `pub fn param_count(&self) -> usize { 0 }`
- 388: `pub struct MaxPool1d {`
- 393: `pub type MaxPool1D = MaxPool1d;`
- 395: `impl MaxPool1d {`
- 398: `pub fn new(kernel_size: usize, stride: usize, padding: usize) -> Result<Self> {`
- 404: `pub fn with_kernel(mut self,kernel: usize) -> Self{`
- 410: `pub fn with_stride(mut self,stride: usize) -> Self{`
- 416: `pub fn with_padding(mut self,padding: usize) -> Self{`
- 422: `pub fn set_params(&mut self,kernel: Option<usize>, stride: Option<usize>,padding: Option<usize>){`
- 438: `pub fn param_count(&self) -> usize { 0 }`
- 442: `pub struct AvgPool1d {`
- 448: `pub type AvgPool1D = AvgPool1d;`
- 450: `impl AvgPool1d {`
- 452: `pub fn new(kernel_size: usize,stride: usize,padding: usize,count_pad: bool) -> Result<Self> {`
- 458: `pub fn with_kernel(mut self,kernel: usize) -> Self{`
- 464: `pub fn with_stride(mut self,stride: usize) -> Self{`
- 470: `pub fn with_padding(mut self,padding: usize) -> Self{`
- 476: `pub fn with_pad_count(mut self) -> Self{`
- 482: `pub fn set_params(&mut self,kernel: Option<usize>, stride: Option<usize>,padding: Option<usize>,pad_count: Option<bool>){`
- 502: `pub fn param_count(&self) -> usize { 0 }`
- 508: `pub struct ConvTranspose2d<T: Float> {`
- 518: `pub type ConvTranspose2D<T> = ConvTranspose2d<T>;`
- 520: `impl<T: Float> ConvTranspose2d<T> {`
- 523: `pub fn new(in_channels: usize,out_channels: usize,kernel: (usize, usize),stride: (usize, usize),padding: (usize, usize),activation: Activation,initializer: Initializer,rng: &mut Rng,device: Device) -> Result<Self> {`
- 534: `pub fn forward(&self,input: &Tensor<T>) -> Result<Tensor<T>> {`
- 541: `pub fn set_parameters(&mut self,params: &[Tensor<T>]) -> Result<()> {`
- 551: `pub fn set_params(&mut self,weight: Tensor<T>,bias: Tensor<T>) -> Result<()> { self.set_parameters(&[weight,bias]) }`
- 554: `pub fn to_device(&mut self,dev: Device) -> Result<()> {`
- 561: `pub fn with_device(mut self,dev: Device) -> Result<Self> {`
- 568: `pub fn with_stride(mut self,stride: (usize,usize)) -> Self { self.stride = stride; self }`
- 571: `pub fn sym_stride(&mut self,stride:usize) {`
- 576: `pub fn sym_kernel(&mut self,kernel:usize) {`
- 581: `pub fn sym_pad(&mut self,padding:usize) {`
- 586: `pub fn with_sym_stride(mut self,stride:usize) -> Self{`
- 592: `pub fn with_sym_kernel(mut self,kernel:usize) -> Self{`
- 598: `pub fn with_sym_pad(mut self,padding:usize) -> Self{`
- 604: `pub fn param_count(&self) -> usize { self.out_channels * (self.in_channels * self.kernel.0 * self.kernel.1 + 1) }`
- 608: `pub struct ConvTranspose1d<T: Float> {`
- 618: `pub type ConvTranspose1D<T> = ConvTranspose1d<T>;`
- 620: `impl<T: Float> ConvTranspose1d<T> {`
- 623: `pub fn new(in_channels: usize,out_channels: usize,kernel_size: usize,stride: usize,padding: usize,activation: Activation,initializer: Initializer,rng: &mut Rng,device: Device) -> Result<Self> {`
- 632: `pub fn forward(&self,input: &Tensor<T>) -> Result<Tensor<T>> {`
- 641: `pub fn set_parameters(&mut self,params: &[Tensor<T>]) -> Result<()> {`
- 651: `pub fn set_params(&mut self,weight: Tensor<T>,bias: Tensor<T>) -> Result<()> { self.set_parameters(&[weight,bias]) }`
- 654: `pub fn to_device(&mut self,dev: Device) -> Result<()> {`
- 661: `pub fn with_device(mut self,dev: Device) -> Result<Self> {`
- 668: `pub fn with_stride(mut self,stride: usize) -> Self { self.stride = stride; self }`
- 671: `pub fn param_count(&self) -> usize { self.out_channels * (self.in_channels * self.kernel_size + 1) }`
- 675: `pub struct AdaptiveMaxPool1d {`
- 678: `pub type AdaptiveMaxPool1D = AdaptiveMaxPool1d;`
- 680: `impl AdaptiveMaxPool1d {`
- 683: `pub fn new(output_size: usize) -> Result<Self> { if output_size == 0 { return Err(invalid("Adaptive pool output size must be positive")); } Ok(Self {output_size}) }`
- 686: `pub fn param_count(&self) -> usize { 0 }`
- 690: `pub struct AdaptiveAvgPool1d {`
- 693: `pub type AdaptiveAvgPool1D = AdaptiveAvgPool1d;`
- 695: `impl AdaptiveAvgPool1d {`
- 698: `pub fn new(output_size: usize) -> Result<Self> { if output_size == 0 { return Err(invalid("Adaptive pool output size must be positive")); } Ok(Self {output_size}) }`
- 701: `pub fn param_count(&self) -> usize { 0 }`
- 705: `pub struct AdaptiveMaxPool2d {`
- 708: `pub type AdaptiveMaxPool2D = AdaptiveMaxPool2d;`
- 710: `impl AdaptiveMaxPool2d {`
- 713: `pub fn new(output_size: (usize, usize)) -> Result<Self> { if output_size.0 == 0 || output_size.1 == 0 { return Err(invalid("Adaptive pool output dimensions must be positive")); } Ok(Self {output_size}) }`
- 716: `pub fn param_count(&self) -> usize { 0 }`
- 720: `pub struct AdaptiveAvgPool2d { pub output_size: (usize, usize) }`
- 721: `pub type AdaptiveAvgPool2D = AdaptiveAvgPool2d;`
- 722: `impl AdaptiveAvgPool2d {`
- 725: `pub fn new(output_size: (usize, usize)) -> Result<Self> { if output_size.0 == 0 || output_size.1 == 0 { return Err(invalid("Adaptive pool output dimensions must be positive")); } Ok(Self {output_size}) }`
- 728: `pub fn param_count(&self) -> usize { 0 }`
- 731: `pub fn validate_pool(kernel: (usize, usize), stride: (usize, usize)) -> Result<()> { if kernel.0 == 0 || kernel.1 == 0 || stride.0 == 0 || stride.1 == 0 {Err(invalid("Pooling kernel and stride dims must be positive"))} else {Ok(())} }`
- 732: `pub fn validate_conv1d_input<T: Float>(input: &Tensor<T>, channels: usize) -> Result<()> { if input.ndim() != 3 || input.shape()[1] != channels { return Err(invalid(format!("Conv1d expected [batch, {channels}, len], got {:?}",input.shape())`

### `src/crates/NeuralNets/src/layers/mod.rs`
- 1: `pub mod basic;`
- 2: `pub mod cnn;`
- 3: `pub mod rnn;`
- 4: `pub mod spec;`
- 5: `pub mod attention;`
- 6: `pub mod positional;`

### `src/crates/NeuralNets/src/layers/positional.rs`
- 8: `pub struct SinusoidalPositionalEncoding;`
- 9: `pub type PositionalEncoding = SinusoidalPositionalEncoding;`
- 10: `pub type PosEncoder = SinusoidalPositionalEncoding;`
- 11: `pub type SinePosEncoder = SinusoidalPositionalEncoding;`
- 13: `impl SinusoidalPositionalEncoding {`
- 14: `pub fn new() -> Self { Self }`
- 16: `pub fn forward<T: Float>(&self, input: &Tensor<T>) -> Result<Tensor<T>> {`
- 23: `pub fn encode<T: Float>(seq_len: usize, embed_dim: usize, device: Device) -> Result<Tensor<T>> {`
- 37: `pub fn param_count(&self) -> usize { 0 }`
- 44: `pub struct RotaryPositionalEncoding {`
- 48: `pub type RotaryEncoding = RotaryPositionalEncoding;`
- 49: `pub type RotEncoder = RotaryPositionalEncoding;`
- 50: `pub type Rope = RotaryPositionalEncoding;`
- 51: `pub type RoPE = RotaryPositionalEncoding;`
- 53: `impl RotaryPositionalEncoding {`
- 54: `pub fn new() -> Self { Self { base: 10_000.0 } }`
- 56: `pub fn new_with_base(base: f64) -> Result<Self> {`
- 61: `pub fn forward<T: Float>(&self, input: &Tensor<T>) -> Result<Tensor<T>> {`
- 69: `pub fn encode<T: Float>(seq_len: usize,embed_dim: usize,device: Device) -> Result<Tensor<T>> {Self::encode_with_base(seq_len, embed_dim, 10_000.0, device)}`
- 71: `pub fn encode_with_base<T: Float>(seq_len: usize,embed_dim: usize,base: f64,device: Device) -> Result<Tensor<T>> {`
- 91: `pub fn forward_graph<T: Float>(&self,input: &Tensors::autograd::Comp<T>) -> Result<Tensors::autograd::Comp<T>> {`
- 100: `pub fn param_count(&self) -> usize { 0 }`
- 103: `impl Default for RotaryPositionalEncoding { fn default() -> Self { Self::new() }}`
- 105: `fn validate_rope_input(shape: &[usize]) -> Result<()> {`
- 112: `fn rotate<T: Float>(input: &Tensor<T>,factors: &Tensor<T>,inverse: bool) -> Tensors::error::Result<Tensor<T>> {`

### `src/crates/NeuralNets/src/layers/rnn.rs`
- 9: `pub struct Lstm<T: Float> {`
- 17: `pub type LSTM<T> = Lstm<T>;`
- 19: `impl<T: Float> Lstm<T> {`
- 22: `pub fn new(input_sz: usize,hidden_sz: usize,initializer: Initializer,rng: &mut Rng,device: Device) -> Result<Self> {`
- 32: `pub fn forward(&self,input: &Tensor<T>) -> Result<Tensor<T>> { Ok(self.forward_graph(&Comp::constant(input.clone()))?.0.data()) }`
- 43: `pub fn forward_graph(&self,input: &Comp<T>) -> Result<(Comp<T>,Vec<Comp<T>>)> {`
- 72: `pub fn set_parameters(&mut self,params: &[Tensor<T>]) -> Result<()> {`
- 84: `pub fn to_device(&mut self,device: Device) -> Result<()> {`
- 93: `pub fn param_count(&self) -> usize { self.hidden_sz * 4 * (self.input_sz + self.hidden_sz + 2) }`
- 99: `pub struct Gru<T: Float> {`
- 107: `pub type GRU<T> = Gru<T>;`
- 109: `impl<T: Float> Gru<T> {`
- 112: `pub fn new(input_sz: usize,hidden_sz: usize,initializer: Initializer,rng: &mut Rng,device: Device) -> Result<Self> {`
- 122: `pub fn forward(&self,input: &Tensor<T>) -> Result<Tensor<T>> { Ok(self.forward_graph(&Comp::constant(input.clone()))?.0.data()) }`
- 133: `pub fn forward_graph(&self,input: &Comp<T>) -> Result<(Comp<T>,Vec<Comp<T>>)> {`
- 162: `pub fn set_parameters(&mut self,params: &[Tensor<T>]) -> Result<()> {`
- 174: `pub fn to_device(&mut self,device: Device) -> Result<()> {`
- 183: `pub fn param_count(&self) -> usize { self.hidden_sz * 3 * (self.input_sz + self.hidden_sz + 2) }`

### `src/crates/NeuralNets/src/layers/spec.rs`
- 9: `pub struct TokenEmbedding<T: Float> {`
- 14: `pub type TokenEmbed<T> = TokenEmbedding<T>;`
- 15: `pub type TokenEmbedder<T> = TokenEmbedding<T>;`
- 17: `impl<T: Float> TokenEmbedding<T> {`
- 20: `pub fn new(vocab_sz: usize,embed_dim: usize,initializer: Initializer,rng: &mut Rng,device: Device) -> Result<Self> {`
- 27: `pub fn forward(&self, token_ids: &Tensor<i32>) -> Result<Tensor<T>> {`
- 36: `pub fn to_device(&mut self,dev: Device) -> Result<()>{`
- 42: `pub fn with_device(mut self,dev: Device) -> Result<Self>{`
- 49: `pub fn validate_token_indices(token_ids: &Tensor<i32>, vocab_sz: usize) -> Result<Vec<usize>> {`

### `src/crates/Serving/src/lib.rs`
- 1: `pub mod Serving{`
- 5: `pub struct RequestPolicy<T,R>{`
- 9: `impl <T,R> RequestPolicy<T,R>{`
- 10: `pub fn new(f: Box<dyn FnOnce(T) -> R>) -> Self{`
- 14: `pub fn apply_policy(self,data:T) -> R{`
- 20: `pub trait Servable<X> {`
- 21: `fn train(&mut self,input:X);`
- 22: `fn predict(&self,input:X) -> X;`

### `src/crates/Tensors/src/autograd.rs`
- 8: `fn join<A: Send, B: Send>(a: impl FnOnce() -> A + Send, b: impl FnOnce() -> B + Send) -> (A, B) { rayon::join(a, b) }`
- 10: `fn join<A, B>(a: impl FnOnce() -> A, b: impl FnOnce() -> B) -> (A, B) { (a(), b()) }`
- 12: `static NEXT_ID: AtomicUsize = AtomicUsize::new(0);`
- 15: `struct GradGuard(bool);`
- 17: `impl Drop for GradGuard {`
- 18: `fn drop(&mut self) {`
- 24: `pub fn is_grad_enabled() -> bool { GRAD_ON.with(|g| g.get()) }`
- 27: `pub fn no_grad<R>(f: impl FnOnce() -> R) -> R {`
- 32: `pub fn with_grad<R>(f: impl FnOnce() -> R) -> R {`
- 41: `type BackFn<T> = Box<dyn Fn(&Tensor<T>) -> Result<Vec<Option<Tensor<T>>>> + Send + Sync>;`
- 45: `pub struct Node<T: Float> {`
- 55: `pub fn unbroadcast<T: Float>(mut g: Tensor<T>, shape: &[usize]) -> Result<Tensor<T>> {`
- 63: `pub fn expand_to<T: Float>(g: &Tensor<T>, shape: &[usize]) -> Result<Tensor<T>> { g.broadcast_to(shape)?.compact() }`
- 67: `pub fn keep<T: Float>(g: &Tensor<T>, d: usize, keepdim: bool) -> Result<Tensor<T>> {  if keepdim { Ok(g.clone()) } else { g.unsqueeze(d as isize) } }`
- 71: `pub fn rows_to_tensor<T: Float>(data: Vec<T>, shape: &[usize], d: usize) -> Result<Tensor<T>> {`
- 81: `pub fn split_ratio<T: Float>(a: &Tensor<T>, b: &Tensor<T>, greater: bool) -> Result<Tensor<T>> {`
- 88: `pub struct Comp<T: Float>(Arc<Node<T>>);`
- 90: `impl<T: Float> fmt::Debug for Comp<T> {`
- 91: `fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {`
- 97: `impl<T: Float> Comp<T> {`
- 100: `pub fn new(data: Tensor<T>, requires_grad: bool) -> Self {`
- 105: `pub fn leaf(data: Tensor<T>) -> Self { Self::new(data, true) }`
- 108: `pub fn constant(data: Tensor<T>) -> Self { Self::new(data, false) }`
- 109: `pub fn non_leaf(data: Tensor<T>) -> Self { Self::new(data, false) }`
- 113: `pub fn from_op(y: Tensor<T>, parents: Vec<Comp<T>>, back: impl Fn(&Tensor<T>) -> Result<Vec<Option<Tensor<T>>>> + Send + Sync + 'static) -> Self {`
- 119: `pub fn un(&self, y: Tensor<T>, bw: impl Fn(&Tensor<T>) -> Result<Tensor<T>> + Send + Sync + 'static) -> Self {`
- 124: `fn bin(&self, other: &Comp<T>, y: Tensor<T>, op_a: impl Fn(&Tensor<T>) -> Result<Tensor<T>> + Send + Sync + 'static, op_b: impl Fn(&Tensor<T>) -> Result<Tensor<T>> + Send + Sync + 'static) -> Self {`
- 138: `pub fn grad(&self) -> Option<Tensor<T>> { self.0.grad.lock().unwrap().clone() }`
- 141: `pub fn zero_grad(&self) { *self.0.grad.lock().unwrap() = None; }`
- 144: `pub fn requires_grad(&self) -> bool { self.0.requires_grad }`
- 147: `pub fn is_leaf(&self) -> bool { self.0.back.is_none() }`
- 150: `pub fn detach(&self) -> Self { Self::constant(self.data()) }`
- 153: `pub fn shape(&self) -> Vec<usize> { self.0.data.read().unwrap().shape().to_vec() }`
- 156: `pub fn ndim(&self) -> usize { self.0.data.read().unwrap().ndim() }`
- 159: `pub fn numel(&self) -> usize { self.0.data.read().unwrap().numel() }`
- 162: `pub fn device(&self) -> Device { self.0.data.read().unwrap().device() }`
- 165: `pub fn data(&self) -> Tensor<T> { self.0.data.read().unwrap().clone() }`
- 168: `pub fn set_data(&self, t: Tensor<T>) -> Result<()> {`
- 175: `pub fn item(&self) -> Result<T> { self.data().item() }`
- 178: `pub fn to_vec(&self) -> Result<Vec<T>> { self.data().to_vec() }`
- 181: `pub fn lin(&self, f: impl Fn(&Tensor<T>) -> Result<Tensor<T>> + Send + Sync + 'static) -> Result<Self> { Ok(self.un(f(&self.data())?, move |g| f(g))) }`
- 184: `pub fn to_device(&self, dev: Device) -> Result<Self> {`
- 191: `pub fn sgd(&self, lr: T) -> Result<()> {`
- 198: `pub fn topo_sort(&self) -> Vec<Comp<T>> {`
- 216: `pub fn acc_grad(&self, g: Tensor<T>) -> Result<()> {`
- 224: `pub fn backward(&self) -> Result<()> {`
- 230: `pub fn backward_with(&self, b: Tensor<T>) -> Result<()> {`
- 256: `pub fn apply(&self, f: impl Fn(T) -> T + Sync + Send, df: impl Fn(T) -> T + Sync + Send + 'static) -> Result<Self> {`
- 265: `pub fn add(&self, o: &Comp<T>) -> Result<Self> {`
- 273: `pub fn sub(&self, o: &Comp<T>) -> Result<Self> {`
- 281: `pub fn mul(&self, o: &Comp<T>) -> Result<Self> {`
- 290: `pub fn div(&self, o: &Comp<T>) -> Result<Self> {`
- 298: `pub fn maximum(&self, o: &Comp<T>) -> Result<Self> {`
- 306: `pub fn minimum(&self, o: &Comp<T>) -> Result<Self> {`
- 317: `pub fn pow(&self, e: &Comp<T>) -> Result<Self> {`
- 327: `pub fn powf(&self, e: T) -> Result<Self> {`
- 333: `pub fn powi32(&self, n: i32) -> Result<Self> { self.powf(T::from_f64(n as f64)) }`
- 334: `pub fn powi64(&self, n: i64) -> Result<Self> { self.powf(T::from_f64(n as f64)) }`
- 337: `pub fn where_cond(cond: &Tensor<T>, a: &Comp<T>, b: &Comp<T>) -> Result<Self> {`
- 344: `pub fn eq_t(&self, o: &Comp<T>) -> Result<Self> { Ok(Self::constant(self.data().eq_t(&o.data())?)) }`
- 345: `pub fn neq_t(&self, o: &Comp<T>) -> Result<Self> { Ok(Self::constant(self.data().neq_t(&o.data())?)) }`
- 346: `pub fn gt(&self, o: &Comp<T>) -> Result<Self> { Ok(Self::constant(self.data().gt(&o.data())?)) }`
- 347: `pub fn lt(&self, o: &Comp<T>) -> Result<Self> { Ok(Self::constant(self.data().lt(&o.data())?)) }`
- 348: `pub fn ge(&self, o: &Comp<T>) -> Result<Self> { Ok(Self::constant(self.data().ge(&o.data())?)) }`
- 349: `pub fn le(&self, o: &Comp<T>) -> Result<Self> { Ok(Self::constant(self.data().le(&o.data())?)) }`
- 350: `pub fn thresh_eq_t(&self, o: &Comp<T>, thresh: Option<T>) -> Result<Self> { Ok(Self::constant(self.data().thresh_eq_t(&o.data(), thresh)?)) }`
- 351: `pub fn thresh_neq_t(&self, o: &Comp<T>, thresh: Option<T>) -> Result<Self> { Ok(Self::constant(self.data().thresh_neq_t(&o.data(), thresh)?)) }`
- 356: `pub fn add_scalar(&self, v: T) -> Result<Self> { Ok(self.un(self.data().add_scalar(v)?, |g| Ok(g.clone()))) }`
- 361: `pub fn sub_scalar(&self, v: T) -> Result<Self> { Ok(self.un(self.data().sub_scalar(v)?, |g| Ok(g.clone()))) }`
- 366: `pub fn mul_scalar(&self, v: T) -> Result<Self> { Ok(self.un(self.data().mul_scalar(v)?, move |g| g.mul_scalar(v))) }`
- 371: `pub fn div_scalar(&self, v: T) -> Result<Self> { Ok(self.un(self.data().div_scalar(v)?, move |g| g.div_scalar(v))) }`
- 376: `pub fn neg(&self) -> Result<Self> { let y = self.data().neg()?; Ok(self.un(y, |g| g.neg())) }`
- 381: `pub fn abs(&self) -> Result<Self> {`
- 389: `pub fn square(&self) -> Result<Self> {`
- 397: `pub fn clamp(&self, lo: T, hi: T) -> Result<Self> {`
- 406: `pub fn exp(&self) -> Result<Self> {`
- 415: `pub fn ln(&self) -> Result<Self> {`
- 424: `pub fn sqrt(&self) -> Result<Self> {`
- 433: `pub fn sin(&self) -> Result<Self> {`
- 442: `pub fn cos(&self) -> Result<Self> {`
- 451: `pub fn tanh(&self) -> Result<Self> {`
- 460: `pub fn recip(&self) -> Result<Self> {`
- 467: `pub fn floor(&self) -> Result<Self> { let y = self.data().floor()?; Ok(self.un(y, |g| Ok(g.zeros_like()))) }`
- 468: `pub fn ceil(&self) -> Result<Self> { let y = self.data().ceil()?; Ok(self.un(y, |g| Ok(g.zeros_like()))) }`
- 477: `pub fn sigmoid(&self) -> Result<Self> {`
- 487: `pub fn relu(&self) -> Result<Self> {`
- 496: `pub fn lrelu(&self, alpha: T) -> Result<Self> {`
- 505: `pub fn rrelu(&self, alpha: T) -> Result<Self> {`
- 515: `pub fn prelu(&self, alpha: &Comp<T>) -> Result<Self> {`
- 531: `pub fn gelu(&self) -> Result<Self> {`
- 548: `pub fn selu(&self, lambda: T, alpha: T) -> Result<Self> {`
- 561: `pub fn heavside(&self) -> Result<Self>{`
- 572: `pub fn elu(&self, alpha: T) -> Result<Self> {`
- 585: `pub fn softplus(&self) -> Result<Self> {`
- 594: `pub fn hardshrink(&self, lambda: T) -> Result<Self> {`
- 602: `pub fn hardtanh(&self, min: T, max: T) -> Result<Self> {`
- 608: `pub fn hardsigmoid(&self) -> Result<Self> {`
- 614: `pub fn tanhshrink(&self) -> Result<Self> {`
- 620: `pub fn silu(&self) -> Result<Self> { self.mul(&self.sigmoid()?) }`
- 621: `pub fn swish(&self) -> Result<Self> { self.silu() }`
- 625: `pub fn softsign(&self) -> Result<Self> {`
- 631: `pub fn mish(&self) -> Result<Self> {`
- 641: `pub fn tril(&self, diagonal: isize) -> Result<Self> { self.lin(move |t| t.tril(diagonal)) }`
- 642: `pub fn triu(&self, diagonal: isize) -> Result<Self> { self.lin(move |t| t.triu(diagonal)) }`
- 643: `pub fn lower_triangle(&self) -> Result<Self> { self.tril(0) }`
- 644: `pub fn upper_triangle(&self) -> Result<Self> { self.triu(0) }`
- 645: `pub fn alt_tril(&self, diagonal: isize) -> Result<Self> { self.lin(move |t| t.alt_tril(diagonal)) }`
- 646: `pub fn alt_triu(&self, diagonal: isize) -> Result<Self> { self.lin(move |t| t.alt_triu(diagonal)) }`
- 647: `pub fn alt_lower_triangle(&self) -> Result<Self> { self.alt_tril(0) }`
- 648: `pub fn alt_upper_triangle(&self) -> Result<Self> { self.alt_triu(0) }`
- 650: `pub fn reshape(&self, shape: &[isize]) -> Result<Self> {`
- 657: `pub fn flatten(&self) -> Result<Self> {`
- 661: `pub fn transpose(&self, d0: isize, d1: isize) -> Result<Self> {`
- 665: `pub fn t(&self) -> Result<Self> {`
- 669: `pub fn permute(&self, dims: &[usize]) -> Result<Self> {`
- 677: `pub fn unsqueeze(&self, dim: isize) -> Result<Self> {`
- 684: `pub fn squeeze(&self, dim: isize) -> Result<Self> {`
- 691: `pub fn squeeze_all(&self) -> Result<Self> {`
- 695: `pub fn broadcast_to(&self, shape: &[usize]) -> Result<Self> {`
- 699: `pub fn expand(&self, shape: &[usize]) -> Result<Self> {  self.broadcast_to(shape) }`
- 702: `pub fn flip(&self, dim: isize) -> Result<Self> {`
- 706: `pub fn narrow(&self, dim: isize, start: usize, len: usize) -> Result<Self> {`
- 721: `pub fn select(&self, dim: isize, index: usize) -> Result<Self> {`
- 725: `pub fn split(&self, dim: isize, size: usize) -> Result<Vec<Self>> {`
- 731: `pub fn cat(vars: &[&Comp<T>], dim: isize) -> Result<Self> {`
- 744: `pub fn cat_with(&self,vars:&[&Comp<T>],dim:isize) -> Result<Self>{`
- 751: `pub fn stack(vars: &[&Comp<T>], dim: isize) -> Result<Self> {`
- 759: `pub fn stack_with(&self,vars:&[&Comp<T>],dim:isize) -> Result<Self>{`
- 767: `pub fn index_select(&self, dim: isize, indices: &[usize]) -> Result<Self> {`
- 786: `pub fn sum(&self, dim: isize, keepdim: bool) -> Result<Self> {`
- 792: `pub fn mean(&self, dim: isize, keepdim: bool) -> Result<Self> {`
- 796: `pub fn extreme(&self, dim: isize, keepdim: bool, is_max: bool) -> Result<Self> {`
- 805: `pub fn max(&self, dim: isize, keepdim: bool) -> Result<Self> { self.extreme(dim, keepdim, true) }`
- 808: `pub fn min(&self, dim: isize, keepdim: bool) -> Result<Self> { self.extreme(dim, keepdim, false) }`
- 811: `pub fn prod(&self, dim: isize, keepdim: bool) -> Result<Self> {`
- 832: `pub fn sum_all(&self) -> Result<Self> { self.flatten()?.sum(0, false) }`
- 833: `pub fn mean_all(&self) -> Result<Self> { self.flatten()?.mean(0, false) }`
- 834: `pub fn max_all(&self) -> Result<Self> { self.flatten()?.max(0, false) }`
- 835: `pub fn min_all(&self) -> Result<Self> { self.flatten()?.min(0, false) }`
- 836: `pub fn prod_all(&self) -> Result<Self> { self.flatten()?.prod(0, false) }`
- 837: `pub fn range(&self, dim: isize) -> Result<Self> { self.max(dim, true)?.sub(&self.min(dim, true)?) }`
- 838: `pub fn range_all(&self) -> Result<Self> { self.max_all()?.sub(&self.min_all()?) }`
- 841: `pub fn percentile(&self, p: f64, dim: isize, keepdim: bool) -> Result<Self> {`
- 865: `pub fn p99(&self) -> Result<Self> { self.percentile(99.0, 0, true) }`
- 866: `pub fn p95(&self) -> Result<Self> { self.percentile(99.0, 0, true) }`
- 867: `pub fn p90(&self) -> Result<Self> { self.percentile(99.0, 0, true) }`
- 869: `pub fn p99_all(&self) -> Result<Self> { self.flatten()?.percentile(99.0, 0, false) }`
- 870: `pub fn p95_all(&self) -> Result<Self> { self.flatten()?.percentile(95.0, 0, false) }`
- 871: `pub fn p90_all(&self) -> Result<Self> { self.flatten()?.percentile(90.0, 0, false) }`
- 874: `pub fn median(&self, dim: isize, keepdim: bool) -> Result<Self> { self.percentile(50.0, dim, keepdim) }`
- 876: `pub fn percentile_all(&self, p: f64) -> Result<Self> { self.flatten()?.percentile(p, 0, false) }`
- 878: `pub fn median_all(&self) -> Result<Self> { self.percentile_all(50.0) }`
- 880: `pub fn quartile(&self, dim: isize, qtile: Quartile) -> Result<Self> {`
- 885: `pub fn quartile_all(&self, qtile: Quartile) -> Result<Self> { self.flatten()?.quartile(0, qtile)?.reshape(&[]) }`
- 887: `pub fn iqr(&self, dim: isize) -> Result<Self> { self.quartile(dim, Quartile::Q3)?.sub(&self.quartile(dim, Quartile::Q1)?) }`
- 889: `pub fn iqr_all(&self) -> Result<Self> { self.quartile_all(Quartile::Q3)?.sub(&self.quartile_all(Quartile::Q1)?) }`
- 891: `pub fn var(&self, dim: isize, keepdim: bool, is_sample: bool) -> Result<Self> {`
- 897: `pub fn std(&self, dim: isize, keepdim: bool, is_sample: bool) -> Result<Self> { self.var(dim, keepdim, is_sample)?.sqrt() }`
- 899: `pub fn var_all(&self, is_sample: bool) -> Result<Self> { self.flatten()?.var(0, false, is_sample) }`
- 901: `pub fn std_all(&self, is_sample: bool) -> Result<Self> { self.var_all(is_sample)?.sqrt() }`
- 903: `pub fn coeff_of_var(&self, dim: isize, is_sample: bool) -> Result<Self> { self.std(dim, true, is_sample)?.div(&self.mean(dim, true)?)?.mul_scalar(T::from_f64(100.0)) }`
- 905: `pub fn coeff_of_var_all(&self, is_sample: bool) -> Result<Self> { self.std_all(is_sample)?.div(&self.mean_all()?)?.mul_scalar(T::from_f64(100.0)) }`
- 907: `pub fn mag(&self) -> Result<Self> { self.square()?.sum_all()?.sqrt() }`
- 909: `pub fn cov(&self, other: &Self) -> Result<Self> {`
- 916: `pub fn pearson(&self, other: &Self) -> Result<Self> { self.cov(other)?.div(&self.std_all(true)?.mul(&other.std_all(true)?)?) }`
- 918: `pub fn corr(&self, other: &Self) -> Result<Self> { self.pearson(other) }`
- 920: `pub fn cov_matrix(&self) -> Result<Self> {`
- 927: `pub fn corrcoef(&self) -> Result<Self> {`
- 933: `pub fn corr_mat(&self) -> Result<Self> { self.corrcoef() }`
- 935: `pub fn skewness(&self) -> Result<Self> { self.sub(&self.mean_all()?)?.div(&self.std_all(true)?)?.powi32(3)?.mean_all() }`
- 937: `pub fn kurtosis(&self) -> Result<Self> { self.sub(&self.mean_all()?)?.div(&self.std_all(true)?)?.powi32(4)?.mean_all() }`
- 939: `pub fn skewness_all(&self, is_sample: bool, dim: isize) -> Result<Self> { self.sub(&self.mean(dim, true)?)?.div(&self.std(dim, true, is_sample)?)?.powi32(3)?.mean(dim, false) }`
- 941: `pub fn kurtosis_all(&self, is_sample: bool, dim: isize) -> Result<Self> { self.sub(&self.mean(dim, true)?)?.div(&self.std(dim, true, is_sample)?)?.powi32(4)?.mean(dim, false) }`
- 943: `pub fn matmul_nd(&self, o: &Comp<T>) -> Result<Self> {`
- 949: `pub fn matmul(&self, o: &Comp<T>) -> Result<Self> {`
- 957: `pub fn dot(&self, o: &Comp<T>) -> Result<Self> {`
- 962: `pub fn cross(&self, o: &Comp<T>) -> Result<Self> {`
- 972: `pub fn outer(&self, o: &Comp<T>) -> Result<Self> {`
- 977: `pub fn diag(&self) -> Result<Self> {`
- 986: `pub fn trace(&self) -> Result<Self> {`
- 991: `pub fn inv(&self) -> Result<Self> {`
- 997: `pub fn det(&self) -> Result<Self> {`
- 1004: `pub fn solve(&self, b: &Comp<T>) -> Result<Self> {`
- 1017: `pub fn norm(&self, p: f64, dim: isize, keepdim: bool) -> Result<Self> {`
- 1026: `pub fn normalize(&self, dim: isize) -> Result<Self> { let n = self.norm(2.0, dim, true)?.add_scalar(T::from_f64(1e-12))?; self.div(&n) }`
- 1028: `pub fn cosine_similarity(&self, o: &Comp<T>, dim: isize) -> Result<Self> { self.normalize(dim)?.mul(&o.normalize(dim)?)?.sum(dim, false) }`
- 1030: `pub fn pdim_dist(&self, o: &Comp<T>, p: f64, dim: isize, keepdim: bool) -> Result<Self> { self.sub(o)?.norm(p, dim, keepdim) }`
- 1032: `pub fn manhatten(&self, o: &Comp<T>, dim: isize) -> Result<Self> { self.sub(o)?.norm(1.0, dim, true) }`
- 1034: `pub fn euclidean(&self, o: &Comp<T>, dim: isize) -> Result<Self> { self.sub(o)?.norm(2.0, dim, true) }`
- 1036: `pub fn softmax(&self, dim: isize) -> Result<Self> {`
- 1042: `pub fn logsumexp(&self, dim: isize, keepdim: bool) -> Result<Self> {`
- 1049: `pub fn log_softmax(&self, dim: isize) -> Result<Self> { self.sub(&self.logsumexp(dim, true)?) }`
- 1051: `pub fn layer_norm(&self, eps: T) -> Result<Self> {`
- 1065: `impl<T: Float> std::ops::Neg for &Comp<T> { type Output = Comp<T>; fn neg(self) -> Comp<T> { Comp::neg(self).expect("Comp neg failed") } }`
- 1066: `impl<T: Float> std::ops::Neg for Comp<T> { type Output = Comp<T>; fn neg(self) -> Comp<T> { Comp::neg(&self).expect("Comp neg failed") } }`
- 1070: `impl<T: Float> std::ops::$tr<&Comp<T>> for &Comp<T> { type Output = Comp<T>; fn $m(self, rhs: &Comp<T>) -> Comp<T> { Comp::$m(self, rhs).expect(concat!("Comp ", stringify!($m), " failed")) } }`
- 1071: `impl<T: Float> std::ops::$tr<Comp<T>> for Comp<T> { type Output = Comp<T>; fn $m(self, rhs: Comp<T>) -> Comp<T> { Comp::$m(&self, &rhs).expect(concat!("Comp ", stringify!($m), " failed")) } }`
- 1072: `impl<T: Float> std::ops::$tr<&Comp<T>> for Comp<T> { type Output = Comp<T>; fn $m(self, rhs: &Comp<T>) -> Comp<T> { Comp::$m(&self, rhs).expect(concat!("Comp ", stringify!($m), " failed")) } }`
- 1073: `impl<T: Float> std::ops::$tr<Comp<T>> for &Comp<T> { type Output = Comp<T>; fn $m(self, rhs: Comp<T>) -> Comp<T> { Comp::$m(self, &rhs).expect(concat!("Comp ", stringify!($m), " failed")) } }`
- 1076: `impl_bin_ops_comp!(Add, add);`
- 1077: `impl_bin_ops_comp!(Sub, sub);`
- 1078: `impl_bin_ops_comp!(Mul, mul);`
- 1079: `impl_bin_ops_comp!(Div, div);`
- 1083: `impl std::ops::Add<$t> for &Comp<$t> { type Output = Comp<$t>; fn add(self, v: $t) -> Comp<$t> { self.add_scalar(v).unwrap() } }`
- 1084: `impl std::ops::Sub<$t> for &Comp<$t> { type Output = Comp<$t>; fn sub(self, v: $t) -> Comp<$t> { self.sub_scalar(v).unwrap() } }`
- 1085: `impl std::ops::Mul<$t> for &Comp<$t> { type Output = Comp<$t>; fn mul(self, v: $t) -> Comp<$t> { self.mul_scalar(v).unwrap() } }`
- 1086: `impl std::ops::Div<$t> for &Comp<$t> { type Output = Comp<$t>; fn div(self, v: $t) -> Comp<$t> { self.div_scalar(v).unwrap() } }`
- 1087: `impl std::ops::Add<$t> for Comp<$t> { type Output = Comp<$t>; fn add(self, v: $t) -> Comp<$t> { self.add_scalar(v).unwrap() } }`
- 1088: `impl std::ops::Sub<$t> for Comp<$t> { type Output = Comp<$t>; fn sub(self, v: $t) -> Comp<$t> { self.sub_scalar(v).unwrap() } }`
- 1089: `impl std::ops::Mul<$t> for Comp<$t> { type Output = Comp<$t>; fn mul(self, v: $t) -> Comp<$t> { self.mul_scalar(v).unwrap() } }`
- 1090: `impl std::ops::Div<$t> for Comp<$t> { type Output = Comp<$t>; fn div(self, v: $t) -> Comp<$t> { self.div_scalar(v).unwrap() } }`
- 1094: `impl_scalar_ops_comp!(f32);`
- 1095: `impl_scalar_ops_comp!(f64);`

### `src/crates/Tensors/src/display.rs`
- 5: `const EDGE: usize = 3;`
- 9: `fn _fmt_helper<T: Element>(f: &mut fmt::Formatter<'_>, data: &[T], shape: &[usize], depth: usize) -> fmt::Result {`
- 28: `impl<T: Element> Display for Tensor<T> {`
- 29: `fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {`
- 46: `impl <T:Element> Tensor<T>{`
- 49: `pub fn rprint(t: &Tensor<T>) -> Result<(),Box<dyn Error>>{`
- 56: `fn _raw_fmt_helper<T: Element>(data: &[T], shape: &[usize], depth: usize) -> Result<(), Box<dyn Error>> {`
- 69: `impl<T: Element> fmt::Debug for Tensor<T> {`
- 70: `fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {`

### `src/crates/Tensors/src/dtype.rs`
- 6: `pub trait DeviceElem: cudarc::driver::DeviceRepr + cudarc::driver::ValidAsZeroBits + Unpin {}`
- 8: `impl<T: cudarc::driver::DeviceRepr + cudarc::driver::ValidAsZeroBits + Unpin> DeviceElem for T {}`
- 11: `pub trait DeviceElem {}`
- 13: `impl<T> DeviceElem for T {}`
- 15: `pub trait _Element: Copy + Send + Sync + 'static + PartialOrd + Debug + Display + Add<Output = Self> + Sub<Output = Self> + Mul<Output = Self> + Div<Output = Self> + DeviceElem + AddAssign<Self> + SubAssign<Self> + MulAssign<Self> + DivAssi`
- 16: `const NAME: &'static str;`
- 17: `const CUDA_TYPE: Option<&'static str>;`
- 18: `fn zero() -> Self;`
- 19: `fn one() -> Self;`
- 20: `fn lowest() -> Self;`
- 21: `fn highest() -> Self;`
- 22: `fn from_f64(v: f64) -> Self;`
- 23: `fn to_f64(self) -> f64;`
- 24: `fn from_f32(v: f32) -> Self;`
- 25: `fn to_f32(self) -> f32;`
- 26: `fn max(self,other: Self) -> Self{`
- 33: `fn min(self,other: Self) -> Self{`
- 40: `fn clamp(self,lb: Self,ub:Self) -> Self{`
- 44: `fn map(self,f: impl Fn(Self) -> Self ) -> Self{`
- 50: `pub trait Element: _Element + Neg<Output = Self>{`
- 51: `fn abs(self) -> Self {`
- 55: `fn sign(self) -> Self{`
- 61: `pub trait Float: Element {`
- 62: `fn epsilon() -> Self;`
- 63: `fn exp(self) -> Self;`
- 64: `fn ln(self) -> Self;`
- 65: `fn log(self,base:Self) -> Self;`
- 66: `fn sqrt(self) -> Self;`
- 67: `fn sin(self) -> Self;`
- 68: `fn cos(self) -> Self;`
- 69: `fn tanh(self) -> Self;`
- 70: `fn powf(self, e: Self) -> Self;`
- 71: `fn square(self) -> Self;`
- 72: `fn cube(self) -> Self;`
- 73: `fn floor(self) -> Self;`
- 74: `fn ceil(self) -> Self;`
- 75: `fn is_nan(self) -> bool;`
- 80: `impl _Element for $t{`
- 81: `const NAME: &'static str = $name;`
- 82: `const CUDA_TYPE: Option<&'static str> = Some($cuda);`
- 83: `fn zero() -> Self { 0.0 }`
- 84: `fn one() -> Self { 1.0 }`
- 85: `fn lowest() -> Self { <$t>::NEG_INFINITY }`
- 86: `fn highest() -> Self { <$t>::INFINITY }`
- 87: `fn from_f64(v: f64) -> Self { v as $t }`
- 88: `fn to_f64(self) -> f64 { self as f64 }`
- 89: `fn from_f32(v: f32) -> Self{v as $t}`
- 90: `fn to_f32(self) -> f32{self as f32}`
- 93: `impl Element for $t {}`
- 95: `impl Float for $t {`
- 96: `fn exp(self) -> Self { <$t>::exp(self) }`
- 97: `fn ln(self) -> Self { <$t>::ln(self) }`
- 98: `fn sqrt(self) -> Self { <$t>::sqrt(self) }`
- 99: `fn sin(self) -> Self { <$t>::sin(self) }`
- 100: `fn cos(self) -> Self { <$t>::cos(self) }`
- 101: `fn tanh(self) -> Self { <$t>::tanh(self) }`
- 102: `fn powf(self, e: Self) -> Self { <$t>::powf(self, e) }`
- 103: `fn log(self, base:Self) -> Self { <$t>::log(self,base) }`
- 104: `fn square(self) -> Self { <$t>::powf(self, 2.0) }`
- 105: `fn cube(self) -> Self { <$t>::powf(self, 3.0) }`
- 106: `fn floor(self) -> Self { <$t>::floor(self) }`
- 107: `fn ceil(self) -> Self { <$t>::ceil(self) }`
- 108: `fn is_nan(self) -> bool { <$t>::is_nan(self) }`
- 109: `fn epsilon() -> Self { <$t>::EPSILON }`
- 116: `impl _Element for $t{`
- 117: `const NAME: &'static str = $name;`
- 118: `const CUDA_TYPE: Option<&'static str> = None;`
- 119: `fn zero() -> Self { 0 }`
- 120: `fn one() -> Self { 1 }`
- 121: `fn lowest() -> Self { <$t>::MIN }`
- 122: `fn highest() -> Self { <$t>::MAX }`
- 123: `fn from_f64(v: f64) -> Self { v as $t }`
- 124: `fn to_f64(self) -> f64 { self as f64 }`
- 125: `fn from_f32(v: f32) -> Self{v as $t}`
- 126: `fn to_f32(self) -> f32{self as f32}`
- 129: `impl Element for $t {}`
- 136: `impl _Element for $t {`
- 137: `const NAME: &'static str = $name;`
- 138: `const CUDA_TYPE: Option<&'static str> = None;`
- 139: `fn zero() -> Self { 0 }`
- 140: `fn one() -> Self { 1 }`
- 141: `fn lowest() -> Self { <$t>::MIN }`
- 142: `fn highest() -> Self { <$t>::MAX }`
- 143: `fn from_f64(v: f64) -> Self { v as $t }`
- 144: `fn to_f64(self) -> f64 { self as f64 }`
- 145: `fn from_f32(v: f32) -> Self{v as $t}`
- 146: `fn to_f32(self) -> f32{self as f32}`
- 153: `impl_float!(f32, "f32", "float");`
- 154: `impl_float!(f64, "f64", "double");`
- 156: `impl_uint!(u8,"u8");`
- 157: `impl_uint!(u16,"u16");`
- 158: `impl_uint!(u32,"u32");`
- 159: `impl_uint!(u64,"u64");`
- 160: `impl_uint!(usize,"usize");`
- 162: `impl_int!(i8, "i8");`
- 163: `impl_int!(i16, "i16");`
- 164: `impl_int!(i32, "i32");`
- 165: `impl_int!(i64, "i64");`
- 166: `impl_int!(isize, "isize");`
- 168: `pub enum Dtype<T>{`

### `src/crates/Tensors/src/error.rs`
- 5: `pub enum TensorError {`
- 15: `pub type TensorResult<T> = std::result::Result<T, TensorError>;`
- 16: `pub type Result<T> = std::result::Result<T, TensorError>;`
- 18: `impl Error for TensorError {}`
- 20: `impl fmt::Display for TensorError {`
- 21: `fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {`

### `src/crates/Tensors/src/layout.rs`
- 4: `pub struct Layout {`
- 12: `pub fn contiguous_strides(shape: &[usize]) -> Vec<isize> {`
- 23: `pub fn normalize_dim(dim: isize, ndim: usize) -> TensorResult<usize> {`
- 33: `pub fn normalize_dim_inclusive(dim: isize, ndim: usize) -> TensorResult<usize> {`
- 43: `pub fn broadcast_shapes(a: &[usize], b: &[usize]) -> TensorResult<Vec<usize>> {`
- 56: `impl Layout {`
- 59: `pub fn contiguous(shape: &[usize]) -> Self {`
- 64: `pub fn new(shape: Vec<usize>, strides: Vec<isize>, offset: usize) -> TensorResult<Self> {`
- 71: `pub fn shape(&self) -> &[usize] { &self.shape }`
- 73: `pub fn strides(&self) -> &[isize] { &self.strides }`
- 75: `pub fn offset(&self) -> usize { self.offset }`
- 77: `pub fn ndim(&self) -> usize { self.shape.len() }`
- 79: `pub fn numel(&self) -> usize { self.shape.iter().product() }`
- 82: `pub fn is_contiguous(&self) -> bool {`
- 94: `pub fn reshape(&self, new_shape: &[usize]) -> TensorResult<Layout> {`
- 108: `pub fn permute(&self, dims: &[usize]) -> TensorResult<Layout> {`
- 118: `pub fn transpose(&self, d0: usize, d1: usize) -> TensorResult<Layout> {`
- 128: `pub fn broadcast_to(&self, target: &[usize]) -> TensorResult<Layout> {`
- 151: `pub fn narrow(&self, dim: usize, st: usize, l: usize) -> TensorResult<Layout> {`
- 163: `pub fn select(&self, dim: usize, index: usize) -> TensorResult<Layout> {`
- 171: `pub fn unsqueeze(&self, dim: usize) -> Layout {`
- 180: `pub fn squeeze(&self, dim: usize) -> TensorResult<Layout> {`
- 189: `pub fn flip(&self, dim: usize) -> TensorResult<Layout> {`
- 201: `pub fn offsets(&self) -> StridedIter {`
- 206: `pub struct StridedIter {`
- 214: `impl Iterator for StridedIter {`
- 215: `type Item = usize;`
- 217: `fn next(&mut self) -> Option<usize> {`
- 235: `fn all<F>(&mut self,mut f: F) -> bool`
- 248: `fn any<F>(&mut self,mut f: F) -> bool`
- 261: `fn size_hint(&self) -> (usize, Option<usize>) {`

### `src/crates/Tensors/src/lib.rs`
- 1: `pub mod display;`
- 2: `pub mod dtype;`
- 3: `pub mod error;`
- 4: `pub mod tensor;`
- 5: `pub mod storage;`
- 6: `pub mod layout;`
- 7: `pub mod par;`
- 8: `pub mod ops_elementwise;`
- 9: `pub mod ops_linalg;`
- 10: `pub mod ops_stats;`
- 12: `pub mod cuda;`
- 13: `pub mod autograd;`

### `src/crates/Tensors/src/ops_elementwise.rs`
- 11: `pub enum UnaryOp { Neg, Abs, Exp, Ln, Sqrt, Sin, Cos, Tanh, Sigmoid, Relu, Recip, Square, Gelu, Floor, Ceil }`
- 14: `pub enum BinaryOp { Add, Sub, Mul, Div, Max, Min, Eq, Neq, Gt, Lt, Ge, Le, Pow }`
- 16: `impl<T: Element> Tensor<T> {`
- 19: `pub fn unary_with(&self, _op: UnaryOp, f: impl Fn(T) -> T + Sync + Send) -> TensorResult<Self> {`
- 28: `pub fn zip_with(&self, rhs: &Self, _op: BinaryOp, f: impl Fn(T, T) -> T + Sync + Send) -> TensorResult<Self> {`
- 51: `pub fn scalar_op(&self, v: T, op: BinaryOp, f: impl Fn(T, T) -> T + Sync + Send) -> TensorResult<Self> {`
- 61: `pub fn count(&self) -> usize{ self.numel()}`
- 64: `pub fn neg(&self) -> TensorResult<Self> {`
- 69: `pub fn abs(&self) -> TensorResult<Self> { self.unary_with(`
- 74: `pub fn square(&self) -> TensorResult<Self> {`
- 79: `pub fn clamp(&self, lo: T, hi: T) -> TensorResult<Self> {`
- 88: `pub fn add(&self, rhs: &Self) -> TensorResult<Self> {`
- 93: `pub fn sub(&self, rhs: &Self) -> TensorResult<Self> {`
- 98: `pub fn mul(&self, rhs: &Self) -> TensorResult<Self> {`
- 103: `pub fn div(&self, rhs: &Self) -> TensorResult<Self> {`
- 108: `pub fn maximum(&self, rhs: &Self) -> TensorResult<Self> {`
- 113: `pub fn minimum(&self, rhs: &Self) -> TensorResult<Self> {`
- 118: `pub fn relu(&self) -> TensorResult<Self> {`
- 123: `pub fn thresh_eq_t(&self,rhs: &Self,thresh: Option<T>) -> TensorResult<Self>{`
- 128: `pub fn thresh_neq_t(&self,rhs: &Self,thresh: Option<T>) -> TensorResult<Self>{`
- 133: `pub fn eq_t(&self, rhs: &Self) -> TensorResult<Self> {`
- 138: `pub fn neq_t(&self, rhs: &Self) -> TensorResult<Self> {`
- 143: `pub fn gt(&self, rhs: &Self) -> TensorResult<Self> {`
- 148: `pub fn lt(&self, rhs: &Self) -> TensorResult<Self> {`
- 153: `pub fn ge(&self, rhs: &Self) -> TensorResult<Self> {`
- 158: `pub fn le(&self, rhs: &Self) -> TensorResult<Self> {`
- 163: `pub fn add_scalar(&self, v: T) -> TensorResult<Self> {`
- 168: `pub fn sub_scalar(&self, v: T) -> TensorResult<Self> {`
- 173: `pub fn mul_scalar(&self, v: T) -> TensorResult<Self> {`
- 178: `pub fn div_scalar(&self, v: T) -> TensorResult<Self> {`
- 183: `pub fn where_cond(&self, a: &Self, b: &Self) -> TensorResult<Self> {`
- 202: `fn _tri(&self, diagonal: isize, lower: bool) -> TensorResult<Self> {`
- 214: `pub fn tril(&self, diagonal: isize) -> TensorResult<Self> { self._tri(diagonal, true) }`
- 217: `pub fn lower_triangle(&self) -> TensorResult<Self> { self._tri(0, true) }`
- 220: `pub fn triu(&self, diagonal: isize) -> TensorResult<Self> { self._tri(diagonal, false) }`
- 223: `pub fn upper_triangle(&self) -> TensorResult<Self> { self._tri(0, false) }`
- 225: `fn _tri_alt(&self, diagonal: isize, lower: bool) -> TensorResult<Self> {`
- 238: `fn logic_reduce(&self,f: impl FnMut(T) -> bool,all:bool) -> TensorResult<bool>{`
- 248: `pub fn all(&self,f: impl FnMut(T) -> bool) -> TensorResult<bool>{self.logic_reduce(f, true)}`
- 251: `pub fn any(&self,f: impl FnMut(T) -> bool) -> TensorResult<bool>{self.logic_reduce(f, false)}`
- 255: `pub fn alt_tril(&self, diagonal: isize) -> TensorResult<Self> { self._tri_alt(diagonal, true) }`
- 258: `pub fn alt_lower_triangle(&self) -> TensorResult<Self> { self._tri_alt(0, true) }`
- 261: `pub fn alt_triu(&self, diagonal: isize) -> TensorResult<Self> { self._tri_alt(diagonal, false) }`
- 264: `pub fn alt_upper_triangle(&self) -> TensorResult<Self> { self._tri_alt(0, false) }`
- 268: `impl<T: Float> Tensor<T> {`
- 271: `pub fn exp(&self) -> TensorResult<Self> {`
- 276: `pub fn ln(&self) -> TensorResult<Self> {`
- 281: `pub fn sqrt(&self) -> TensorResult<Self> {`
- 286: `pub fn sin(&self) -> TensorResult<Self> {`
- 291: `pub fn cos(&self) -> TensorResult<Self> {`
- 296: `pub fn tanh(&self) -> TensorResult<Self> {`
- 301: `pub fn floor(&self) -> TensorResult<Self> {`
- 306: `pub fn ceil(&self) -> TensorResult<Self> {`
- 311: `pub fn recip(&self) -> TensorResult<Self> {`
- 316: `pub fn sigmoid(&self) -> TensorResult<Self> {`
- 321: `pub fn gelu(&self) -> TensorResult<Self> {`
- 330: `pub fn tanhshrink(&self) -> TensorResult<Self> { self.sub(&self.tanh()?)}`
- 335: `pub fn hardsigmoid(&self) -> TensorResult<Self> { self.add(&self.ones_like().mul_scalar(T::from_f64(3.0))?)?.div_scalar(T::from_f64(6.0))?.clamp(T::zero(), T::one())}`
- 339: `pub fn hardtanh(&self,min:T,max:T) -> TensorResult<Self>{self.clamp(min,max)}`
- 344: `pub fn hardshrink(&self,lambda:T) -> TensorResult<Self> {`
- 350: `pub fn silu(&self) -> TensorResult<Self> {self.mul(&self.sigmoid()?)}`
- 351: `pub fn swish(&self) -> TensorResult<Self> {self.silu()}`
- 355: `pub fn selu(&self,lambda:T,alpha:T) -> TensorResult<Self>{`
- 361: `pub fn softplus(&self) -> TensorResult<Self>{Ok(self.ones_like().add(&self.exp()?).ln()?)}`
- 365: `pub fn softsign(&self) -> TensorResult<Self>{ self.div(&self.ones_like().add(&self.abs()?)) }`
- 369: `pub fn mish(&self) -> TensorResult<Self> { self.mul(&self.softplus()?.tanh()?)}`
- 373: `pub fn elu(&self,alpha:T) -> TensorResult<Self>{ self.map(|x| if x > T::zero() { x } else { alpha * (x.exp() - T::one()) })}`
- 377: `pub fn heavside(&self) -> TensorResult<Self>{ self.map(|x| if x >= T::zero() { T::one() } else { T::zero() })}`
- 380: `pub fn lrelu(&self, alpha: T) -> TensorResult<Self> { self.unary_with(UnaryOp::Relu, |x| if x > T::zero() { x } else { alpha * x })}`
- 383: `pub fn pow(&self, rhs: &Self) -> TensorResult<Self> { self.zip_with(rhs, BinaryOp::Pow, |a, b| a.powf(b)) }`
- 386: `pub fn powf(&self, e: T) -> TensorResult<Self> { self.scalar_op(e, BinaryOp::Pow, |a, b| a.powf(b)) }`
- 389: `pub fn powi32(&self, n: i32) -> TensorResult<Self> { self.powf(T::from_f64(n as f64)) }`
- 390: `pub fn powi64(&self, n: i64) -> TensorResult<Self> { self.powf(T::from_f64(n as f64)) }`
- 393: `pub fn sign(&self) -> TensorResult<Self> { self.map(T::sign) }`
- 402: `impl<T: Element> $tr<&Tensor<T>> for &Tensor<T> {`
- 403: `type Output = Tensor<T>;`
- 406: `impl<T: Element> $tr<Tensor<T>> for Tensor<T> {`
- 407: `type Output = Tensor<T>;`
- 410: `impl<T: Element> $tr<&Tensor<T>> for Tensor<T> {`
- 411: `type Output = Tensor<T>;`
- 414: `impl<T: Element> $tr<Tensor<T>> for &Tensor<T> {`
- 415: `type Output = Tensor<T>;`
- 420: `impl_bin_ops!(Add, add);`
- 421: `impl_bin_ops!(Sub, sub);`
- 422: `impl_bin_ops!(Mul, mul);`
- 423: `impl_bin_ops!(Div, div);`
- 427: `impl Add<$t> for &Tensor<$t> { type Output = Tensor<$t>; fn add(self, v: $t) -> Tensor<$t> { self.add_scalar(v).unwrap() } }`
- 428: `impl Sub<$t> for &Tensor<$t> { type Output = Tensor<$t>; fn sub(self, v: $t) -> Tensor<$t> { self.sub_scalar(v).unwrap() } }`
- 429: `impl Mul<$t> for &Tensor<$t> { type Output = Tensor<$t>; fn mul(self, v: $t) -> Tensor<$t> { self.mul_scalar(v).unwrap() } }`
- 430: `impl Div<$t> for &Tensor<$t> { type Output = Tensor<$t>; fn div(self, v: $t) -> Tensor<$t> { self.div_scalar(v).unwrap() } }`
- 431: `impl Add<$t> for Tensor<$t> { type Output = Tensor<$t>; fn add(self, v: $t) -> Tensor<$t> { self.add_scalar(v).unwrap() } }`
- 432: `impl Sub<$t> for Tensor<$t> { type Output = Tensor<$t>; fn sub(self, v: $t) -> Tensor<$t> { self.sub_scalar(v).unwrap() } }`
- 433: `impl Mul<$t> for Tensor<$t> { type Output = Tensor<$t>; fn mul(self, v: $t) -> Tensor<$t> { self.mul_scalar(v).unwrap() } }`
- 434: `impl Div<$t> for Tensor<$t> { type Output = Tensor<$t>; fn div(self, v: $t) -> Tensor<$t> { self.div_scalar(v).unwrap() } }`
- 437: `impl_scalar_ops!(f32);`
- 438: `impl_scalar_ops!(f64);`
- 439: `impl_scalar_ops!(i32);`
- 440: `impl_scalar_ops!(i64);`
- 442: `impl<T: Element> Neg for &Tensor<T> {`
- 443: `type Output = Tensor<T>;`
- 444: `fn neg(self) -> Tensor<T> { Tensor::neg(self).expect("Tensor neg failed") }`
- 447: `impl<T: Element> Neg for Tensor<T> {`
- 448: `type Output = Tensor<T>;`
- 449: `fn neg(self) -> Tensor<T> { Tensor::neg(&self).expect("Tensor neg failed") }`

### `src/crates/Tensors/src/ops_linalg.rs`
- 13: `impl<T: Element> Tensor<T> {`
- 16: `pub fn conv2d(&self, weight: &Self, bias: Option<&Self>, stride: (usize, usize), padding: (usize, usize)) -> TensorResult<Self> {`
- 57: `pub fn conv_transpose2d(&self,weight: &Self,stride: (usize, usize),padding: (usize, usize)) -> TensorResult<Self> {`
- 99: `pub fn conv_transpose2d_backward(&self,weight: &Self,output_gradient: &Self,stride: (usize, usize),padding: (usize, usize)) -> TensorResult<(Self,Self,Self)> {`
- 157: `pub fn conv2d_backward(&self, weight: &Self, output_gradient: &Self, stride: (usize, usize), padding: (usize, usize)) -> TensorResult<(Self, Self, Self)> {`
- 220: `pub fn max_pool2d_with_indices(&self, kernel: (usize, usize), stride: (usize, usize), padding: (usize, usize)) -> TensorResult<(Self, Tensor<i64>)> {`
- 245: `pub fn max_pool2d_backward(&self, indices: &Tensor<i64>, output_gradient: &Self, kernel: (usize, usize), stride: (usize, usize), padding: (usize, usize)) -> TensorResult<Self> {`
- 266: `pub fn avg_pool2d(&self, kernel: (usize, usize), stride: (usize, usize), padding: (usize, usize), count_include_pad: bool) -> TensorResult<Self> where T: Float {`
- 285: `pub fn avg_pool2d_backward(&self, output_gradient: &Self, kernel: (usize, usize), stride: (usize, usize), padding: (usize, usize), count_include_pad: bool) -> TensorResult<Self> where T: Float {`
- 311: `pub fn matmul(&self, rhs: &Self) -> TensorResult<Self> {`
- 335: `pub fn dot(&self, rhs: &Self) -> TensorResult<Self> {`
- 343: `pub fn cross(&self, rhs: &Self) -> TensorResult<Self> {`
- 353: `pub fn outer(&self, rhs: &Self) -> TensorResult<Self> {`
- 360: `pub fn diag(&self) -> TensorResult<Self> {`
- 376: `pub fn trace(&self) -> TensorResult<T> {`
- 381: `pub fn pool2d_shape(shape: &[usize], kernel: (usize, usize), stride: (usize, usize), padding: (usize, usize)) -> TensorResult<(usize, usize, usize, usize, usize, usize)> {`
- 390: `fn cpu_matmul<T: Element>(a: &Tensor<T>, b: &Tensor<T>, batch: &[usize], m: usize, k: usize, n: usize) -> TensorResult<Tensor<T>> {`
- 428: `pub fn gauss_jordan<T: Float>(lhs: &mut [T], l_lhs: usize, rhs: &mut [T], l_rhs: usize) -> Option<T> {`
- 459: `impl<T: Float> Tensor<T> {`
- 462: `pub fn is_linear_check(&self) -> TensorResult<usize> {`
- 468: `pub fn is_square_check(&self) -> TensorResult<usize> {`
- 474: `pub fn is_cubic_check(&self) -> TensorResult<usize>{`
- 480: `pub fn is_nthbic_check(&self) -> TensorResult<usize>{`
- 487: `pub fn is_linear(&self) -> bool {`
- 492: `pub fn is_square(&self) -> bool{`
- 497: `pub fn is_cubic(&self) -> bool{`
- 502: `pub fn is_nthbic(&self) -> bool{`
- 507: `pub fn solve(&self, b: &Self) -> TensorResult<Self> {`
- 522: `pub fn inv(&self) -> TensorResult<Self> {`
- 528: `pub fn det(&self) -> TensorResult<T> {`
- 540: `pub fn norm(&self, p: f64, dim: isize, keepdim: bool) -> TensorResult<Self> {`
- 550: `pub fn normalize(&self, dim: isize) -> TensorResult<Self> {`
- 556: `pub fn cosine_similarity(&self, rhs: &Self, dim: isize) -> TensorResult<Self> {`
- 561: `pub fn softmax(&self, dim: isize) -> TensorResult<Self> {`
- 574: `pub fn logsumexp(&self, dim: isize, keepdim: bool) -> TensorResult<Self> {`
- 582: `pub fn log_softmax(&self, dim: isize) -> TensorResult<Self> {`
- 587: `pub fn layer_norm(&self, eps: T) -> TensorResult<Self> {`
- 599: `pub fn pdim_dist(&self,other: Tensor<T>,p:f64,dim:isize,keepdim: bool) -> TensorResult<Self>{`
- 605: `pub fn manhatten(&self,other: Tensor<T>,dim:isize) -> TensorResult<Self>{`
- 611: `pub fn euclidean(&self,other: Tensor<T>,dim:isize) -> TensorResult<Self>{`

### `src/crates/Tensors/src/ops_stats.rs`
- 11: `pub enum ReduceOp { Sum, Max, Min }`
- 14: `fn sorted<T: Element + PartialOrd>(s: &[T]) -> Vec<T> {`
- 21: `fn percentile_of<T: Element + PartialOrd>(s: &[T], p: f64) -> T {`
- 31: `fn mode_of<T: Element + PartialOrd>(s: &[T]) -> T {`
- 42: `impl<T: Element + PartialOrd> Tensor<T> {`
- 45: `pub fn median(&self, dim: isize, keepdim: bool) -> TensorResult<Self> { self.via_host(|t| t.reduce_with(dim, keepdim, |s| percentile_of(s, 50.0))) }`
- 47: `pub fn median_all(&self) -> TensorResult<T> { Ok(percentile_of(&self.host_data()?, 50.0)) }`
- 49: `pub fn quartile(&self,dim:isize,qtile: Quartile) -> TensorResult<Tensor<T>>{`
- 59: `pub fn quartile_all(&self,qtile: Quartile) -> TensorResult<T>{`
- 71: `pub fn p99(&self,  dim: isize, keepdim: bool) -> TensorResult<Self> { self.via_host(|t| t.reduce_with(dim, keepdim, |s| percentile_of(s, 99.0))) }`
- 73: `pub fn p95(&self,  dim: isize, keepdim: bool) -> TensorResult<Self> { self.via_host(|t| t.reduce_with(dim, keepdim, |s| percentile_of(s, 95.0))) }`
- 75: `pub fn p90(&self,  dim: isize, keepdim: bool) -> TensorResult<Self> { self.via_host(|t| t.reduce_with(dim, keepdim, |s| percentile_of(s, 90.0))) }`
- 79: `pub fn p99_all(&self) -> TensorResult<T> { Ok(percentile_of(&self.host_data()?, 99.0)) }`
- 81: `pub fn p95_all(&self) -> TensorResult<T> { Ok(percentile_of(&self.host_data()?, 95.0)) }`
- 83: `pub fn p90_all(&self) -> TensorResult<T> { Ok(percentile_of(&self.host_data()?, 90.0)) }`
- 86: `pub fn percentile(&self, p: f64, dim: isize, keepdim: bool) -> TensorResult<Self> { self.via_host(|t| t.reduce_with(dim, keepdim, |s| percentile_of(s, p))) }`
- 88: `pub fn percentile_all(&self, p: f64) -> TensorResult<T> { Ok(percentile_of(&self.host_data()?, p)) }`
- 90: `pub fn mode(&self, dim: isize, keepdim: bool) -> TensorResult<Self> {self.via_host(|t| t.reduce_with(dim, keepdim, mode_of))}`
- 92: `pub fn mode_all(&self) -> TensorResult<T> { Ok(mode_of(&self.host_data()?)) }`
- 96: `impl<T: Element> Tensor<T> {`
- 99: `pub fn reduce_with<R: Element>(&self, dim: isize, keepdim: bool, f: impl Fn(&[T]) -> R + Sync + Send) -> TensorResult<Tensor<R>> {`
- 118: `fn reduce_op(&self, dim: isize, keepdim: bool, op: ReduceOp) -> TensorResult<Self> {`
- 138: `pub fn sum(&self, dim: isize, keepdim: bool) -> TensorResult<Self> { self.reduce_op(dim, keepdim, ReduceOp::Sum) }`
- 142: `pub fn max(&self, dim: isize, keepdim: bool) -> TensorResult<Self> { self.reduce_op(dim, keepdim, ReduceOp::Max) }`
- 146: `pub fn min(&self, dim: isize, keepdim: bool) -> TensorResult<Self> { self.reduce_op(dim, keepdim, ReduceOp::Min) }`
- 150: `pub fn prod(&self, dim: isize, keepdim: bool) -> TensorResult<Self> { self.via_host(|t| t.reduce_with(dim, keepdim, |s| s.iter().fold(T::one(), |a, &b| a * b))) }`
- 153: `pub fn sum_all(&self) -> TensorResult<T> { self.flatten()?.sum(0, false)?.item() }`
- 156: `pub fn max_all(&self) -> TensorResult<T> { self.flatten()?.max(0, false)?.item() }`
- 159: `pub fn min_all(&self) -> TensorResult<T> { self.flatten()?.min(0, false)?.item() }`
- 162: `pub fn prod_all(&self) -> TensorResult<T> { self.flatten()?.prod(0, false)?.item() }`
- 165: `pub fn argmax(&self, dim: isize, keepdim: bool) -> TensorResult<Tensor<i32>> {`
- 170: `pub fn argmin(&self, dim: isize, keepdim: bool) -> TensorResult<Tensor<i32>> {`
- 175: `pub fn mean(&self, dim: isize, keepdim: bool) -> TensorResult<Self> {`
- 181: `pub fn mean_all(&self) -> TensorResult<T> { Ok(T::from_f64(self.sum_all()?.to_f64() / self.numel() as f64)) }`
- 184: `pub fn range(&self,dim:isize) -> TensorResult<Tensor<T>>{`
- 196: `pub fn range_all(&self) -> TensorResult<T>{`
- 203: `pub fn iqr(&self,dim: isize) -> TensorResult<Tensor<T>>{ self.quartile(dim, Quartile::Q3)?.sub(&self.quartile(dim, Quartile::Q1)?)}`
- 206: `pub fn iqr_all(&self) -> TensorResult<T>{Ok(self.quartile_all(Quartile::Q3)? - self.quartile_all(Quartile::Q1)?)}`
- 211: `impl<T: Float> Tensor<T> {`
- 216: `pub fn var(&self, dim: isize, keepdim: bool, is_sample: bool) -> TensorResult<Self> {`
- 226: `pub fn std(&self, dim: isize, keepdim: bool, is_sample: bool) -> TensorResult<Self> { self.var(dim, keepdim, is_sample)?.sqrt() }`
- 231: `pub fn var_all(&self, is_sample: bool) -> TensorResult<T> { self.flatten()?.var(0, false, is_sample)?.item() }`
- 236: `pub fn std_all(&self, is_sample: bool) -> TensorResult<T> { Ok(self.var_all(is_sample)?.sqrt()) }`
- 241: `pub fn coeff_of_var(&self,dim:isize,is_sample:bool) -> TensorResult<Tensor<T>>{ self.std(dim, true, is_sample)?.div(&self.mean(dim, true)?)?.mul_scalar(T::from_f64(100.0)) }`
- 246: `pub fn coeff_of_var_all(&self,is_sample:bool) -> TensorResult<T>{ Ok(self.std_all(is_sample)?.div(self.mean_all()?).mul(T::from_f64(100.0))) }`
- 249: `pub fn mag(&self) -> TensorResult<T> { Ok(self.square()?.sum_all()?.sqrt()) }`
- 253: `pub fn cov(&self, other: &Self) -> TensorResult<T> {`
- 263: `pub fn pearson(&self, other: &Self) -> TensorResult<T> { Ok(T::from_f64(self.cov(other)?.to_f64() / (self.std_all(true)?.to_f64() * other.std_all(true)?.to_f64()))) }`
- 264: `pub fn corr(&self, other: &Self) -> TensorResult<T> { self.pearson(other) }`
- 269: `pub fn cov_matrix(&self) -> TensorResult<Self> {`
- 277: `pub fn corrcoef(&self) -> TensorResult<Self> {`
- 282: `pub fn corr_mat(&self) -> TensorResult<Self> { self.corrcoef()}`
- 285: `pub fn skewness(&self) -> TensorResult<T>{ Ok(self.sub_scalar(self.mean_all()?)?.div_scalar(self.std_all(true)?)?.powi32(3)?.sum_all()?.div(T::from_f64(self.numel() as f64))) }`
- 288: `pub fn skewness_all(&self,is_sample: bool,dim:isize) -> TensorResult<Tensor<T>>{ self.sub(&self.mean(dim, true)?)?.div(&self.std(dim, true, is_sample)?)?.powi32(3)?.mean(dim, false) }`
- 291: `pub fn kurtosis_all(&self,is_sample: bool,dim:isize) -> TensorResult<Tensor<T>>{ self.sub(&self.mean(dim, true)?)?.div(&self.std(dim, true, is_sample)?)?.powi32(4)?.mean(dim, false) }`
- 294: `pub fn kurtosis(&self) -> TensorResult<T>{ Ok(self.sub_scalar(self.mean_all()?)?.div_scalar(self.std_all(true)?)?.powi32(4)?.sum_all()?.div(T::from_f64(self.numel() as f64))) }`

### `src/crates/Tensors/src/par.rs`
- 5: `const MX_PARALLEL: usize = 1 << 15;`
- 7: `pub fn map_slice<A: Sync, R: Send>(src: &[A], f: impl Fn(&A) -> R + Sync + Send) -> Vec<R> {`
- 16: `pub fn map_range<R: Send>(len: usize, f: impl Fn(usize) -> R + Sync + Send) -> Vec<R> {`
- 24: `pub fn zip_slices<A: Sync, B: Sync, R: Send>(a: &[A], b: &[B], f: impl Fn(&A, &B) -> R + Sync + Send) -> Vec<R> {`
- 33: `pub fn for_each_row<R: Send>(out: &mut [R], row_len: usize, work_per_row: usize, f: impl Fn(usize, &mut [R]) + Sync + Send) {`
- 45: `pub fn reduce<T: Sync + Send + Copy, R: Send + Copy>(data: &[T], init: R, f: impl Fn(R, T) -> R + Sync + Send) -> R {`
- 49: `pub fn sort<T: Send + Ord>(data: &mut [T]) {`
- 58: `pub fn reverse<T: Send>(data: &mut [T]) {`
- 67: `pub fn sort_by<T: Send>(data: &mut [T], compare: impl Fn(&T, &T) -> std::cmp::Ordering + Sync + Send) {`
- 77: `pub fn argmin<T: Sync + Send + Copy + PartialOrd>(data: &[T]) -> usize {`
- 88: `pub fn argmax<T: Sync + Send + Copy + PartialOrd>(data: &[T]) -> usize {`

### `src/crates/Tensors/src/storage.rs`
- 5: `pub enum Storage<T: Element> {`
- 11: `impl<T: Element> Storage<T> {`
- 12: `pub fn len(&self) -> usize {`
- 20: `pub fn is_empty(&self) -> bool { self.len() == 0 }`
- 22: `pub fn device(&self) -> Device {`
- 30: `pub fn as_cpu(&self) -> Option<&[T]> {`
- 38: `pub fn as_ptr(&self) -> *const T {`

### `src/crates/Tensors/src/tensor.rs`
- 15: `pub struct Tensor<T: Element> {`
- 20: `impl<T: Element> Tensor<T> {`
- 23: `pub fn from_comp(storage: Storage<T>, layout: Layout) -> Self {`
- 29: `pub fn from_1d(data: Vec<T>) -> Result<Self>{`
- 36: `pub fn NULL() -> Result<Self>{`
- 42: `pub fn from_2d(data: Vec<Vec<T>>) -> Result<Self>{`
- 54: `pub fn from_3d(data: Vec<Vec<Vec<T>>>) -> Result<Self>{`
- 71: `pub fn from_vec(data: Vec<T>, shape: &[usize]) -> Result<Self> {`
- 80: `pub fn scalar(v: T) -> Self {`
- 84: `pub fn downcast_f64(&self) -> Result<Vec<f64>>{`
- 88: `pub fn downcast_f32(&self) -> Result<Vec<f32>>{`
- 93: `pub fn fill(shape: &[usize], v: T) -> Self {`
- 108: `pub fn zeros(shape: &[usize]) -> Self {Self::fill(shape, T::zero())}`
- 111: `pub fn ones(shape: &[usize]) -> Self { Self::fill(shape, T::one()) }`
- 114: `pub fn zeros_like(&self) -> Self { Self::zeros(self.shape()).on_device_unchecked(self.device()) }`
- 117: `pub fn ones_like(&self) -> Self { Self::ones(self.shape()).on_device_unchecked(self.device()) }`
- 120: `pub fn fill_like(&self, v: T) -> Self { Self::fill(self.shape(), v).on_device_unchecked(self.device()) }`
- 123: `pub fn on_device_unchecked(self, dev: Device) -> Self { self.on(dev).expect(&format!("Failed to move tensor to {}",dev))}`
- 126: `pub fn arange(start: T, end: T, step: T) -> Result<Self> {`
- 141: `pub fn eye(n: usize) -> Self {`
- 149: `pub fn from_fn(shape: &[usize], mut f: impl FnMut(&[usize]) -> T) -> Self {`
- 165: `impl<T: Float> Tensor<T> {`
- 168: `pub fn sort(&self) -> Result<Self> {`
- 187: `pub fn reverse(&self) -> Result<Self> {`
- 205: `pub fn sort_desc(&self) -> Result<Self> {`
- 224: `pub fn sort_by(&self,compare: &fn(&T,&T) -> Ordering) -> Result<Self> {`
- 238: `pub fn linspace(start: T, end: T, steps: usize) -> Self {`
- 250: `pub fn rand(shape: &[usize], rng: &mut Rng) -> Self {`
- 255: `pub fn randn(shape: &[usize], rng: &mut Rng) -> Self {`
- 260: `impl<T: Element> Tensor<T> {`
- 262: `pub fn device(&self) -> Device { self.storage.device() }`
- 264: `pub fn device_str(&self) -> Option<&'static str> { T::CUDA_TYPE }`
- 266: `pub fn dtype(&self) -> &'static str { T::NAME }`
- 268: `pub fn shape(&self) -> &[usize] { self.layout.shape() }`
- 270: `pub fn strides(&self) -> &[isize] { self.layout.strides() }`
- 272: `pub fn offset(&self) -> usize { self.layout.offset() }`
- 274: `pub fn ndim(&self) -> usize { self.layout.ndim() }`
- 276: `pub fn numel(&self) -> usize { self.layout.numel() }`
- 278: `pub fn is_contiguous(&self) -> bool { self.layout.is_contiguous() }`
- 280: `pub fn layout(&self) -> &Layout { &self.layout }`
- 282: `pub fn storage(&self) -> &Storage<T> { &self.storage }`
- 285: `pub fn host_data(&self) -> Result<Cow<'_, [T]>> {`
- 304: `pub fn to_vec(&self) -> Result<Vec<T>> {`
- 309: `pub fn item(&self) -> Result<T> {`
- 315: `pub fn get(&self, index: &[usize]) -> Result<T> {`
- 325: `pub fn to_device(&self, dev: Device) -> Result<Self> {`
- 343: `pub fn on(&self,dev: Device) -> Result<Self>{`
- 348: `pub fn cpu(&self) -> Result<Self> {`
- 353: `pub fn cuda(&self, ordinal: usize) -> Result<Self> {`
- 358: `pub fn scalar_like(&self, v: T) -> Result<Self> {`
- 363: `pub fn scalar_on(v:T,dev: Device) -> Result<Self>{`
- 368: `pub fn same_device(&self, other: &Self) -> Result<()> {`
- 375: `pub fn via_host<R: Element>(&self, f: impl FnOnce(&Tensor<T>) -> Result<Tensor<R>>) -> Result<Tensor<R>> {`
- 382: `pub fn compact(&self) -> Result<Self> {`
- 394: `pub fn to_contiguous(&self) -> Result<Self> {`
- 399: `pub fn view_as(&self, layout: Layout) -> Self { Tensor { storage: self.storage.clone(), layout } }`
- 402: `pub fn reshape(&self, shape: &[isize]) -> Result<Self> {`
- 418: `pub fn flatten(&self) -> Result<Self> { self.reshape(&[self.numel() as isize]) }`
- 421: `pub fn transpose(&self, d0: isize, d1: isize) -> Result<Self> {`
- 427: `pub fn t(&self) -> Result<Self> { self.transpose(-2, -1) }`
- 432: `pub fn permute(&self, dims: &[usize]) -> Result<Self> { Ok(self.view_as(self.layout.permute(dims)?)) }`
- 435: `pub fn unsqueeze(&self, dim: isize) -> Result<Self> { Ok(self.view_as(self.layout.unsqueeze(normalize_dim_inclusive(dim, self.ndim())?)))}`
- 438: `pub fn squeeze(&self, dim: isize) -> Result<Self> { Ok(self.view_as(self.layout.squeeze(normalize_dim(dim, self.ndim())?)?))}`
- 441: `pub fn squeeze_all(&self) -> Result<Self> {`
- 447: `pub fn broadcast_to(&self, shape: &[usize]) -> Result<Self> { Ok(self.view_as(self.layout.broadcast_to(shape)?)) }`
- 448: `pub fn expand(&self, shape: &[usize]) -> Result<Self> { self.broadcast_to(shape) }`
- 451: `pub fn narrow(&self, dim: isize, start: usize, len: usize) -> Result<Self> { Ok(self.view_as(self.layout.narrow(normalize_dim(dim, self.ndim())?, start, len)?))}`
- 454: `pub fn select(&self, dim: isize, index: usize) -> Result<Self> { Ok(self.view_as(self.layout.select(normalize_dim(dim, self.ndim())?, index)?))}`
- 457: `pub fn index(self,index: &[isize]) -> Result<Self>{`
- 470: `pub fn slice(self,index: &[usize]) -> Result<Self>{`
- 486: `pub fn flip(&self, dim: isize) -> Result<Self> { Ok(self.view_as(self.layout.flip(normalize_dim(dim, self.ndim())?)?))}`
- 489: `pub fn movedim_last(&self, dim: usize) -> Result<Self> {`
- 496: `pub fn map<R: Element>(&self, f: impl Fn(T) -> R + Sync + Send) -> Result<Tensor<R>> {`
- 503: `pub fn cast<U: Element>(&self) -> Result<Tensor<U>> { self.map(|x| U::from_f64(x.to_f64())) }`
- 507: `pub fn allclose(&self, other: &Self, rtol: f64, atol: f64) -> bool {`
- 520: `pub fn cat(tensors: &[&Tensor<T>], dim: isize) -> Result<Self> {`
- 545: `pub fn cat_with(&self,tensors: &[&Tensor<T>], dim: isize) -> Result<Self>{`
- 553: `pub fn stack(tensors: &[&Tensor<T>], dim: isize) -> Result<Self> {`
- 562: `pub fn stack_with(&self,tensors: &[&Tensor<T>], dim: isize) -> Result<Self>{`
- 571: `pub fn index_select(&self, dim: isize, indices: &[usize]) -> Result<Self> {`
- 602: `pub fn take(&self, indices: &[usize]) -> Result<Self> {`
- 609: `pub fn gather_flat(&self, indices: &[usize]) -> Result<Self> {`
- 615: `pub fn gather(&self, dim: isize, indices: &Tensor<i64>) -> Result<Self> {`
- 644: `pub fn split(&self, dim: isize, size: usize) -> Result<Vec<Self>> {`
- 651: `pub fn chunk(&self, dim: isize, chunks: usize) -> Result<Vec<Self>> {`
- 662: `pub fn masked_select(&self, mask: &Tensor<T>) -> Result<Self> {`
- 677: `pub fn scatter(&self, dim: isize, index: &Tensor<i32>, src: &Tensor<T>) -> Result<Self> {`
- 704: `pub fn argsort(&self) -> Result<Tensor<i64>> {`
- 729: `pub fn unique(&self) -> Result<Self> {`
- 749: `pub fn topk(&self, k: usize) -> Result<(Self, Tensor<i64>)> {`
- 757: `pub fn repeat(&self, dim: isize, repeats: usize) -> Result<Self> {`
- 786: `pub fn len(&self,dim:isize) -> Result<usize>{`
- 790: `pub fn deref_as_f64(&self) -> Result<Vec<f64>>{`
- 794: `pub fn deref_as_f32(&self) -> Result<Vec<f32>>{`
- 800: `pub fn deref_as_f64<T:Float>(v:&Vec<T>) -> Vec<f64>{`
- 804: `pub fn deref_as_f32<T:Float>(v:&Vec<T>) -> Vec<f32>{`

### `src/crates/Tensors/src/cuda/kernels.rs`
- 3: `const SRC: &str = r#"`
- 119: `const T* A = a + bz * m * k;`
- 120: `const T* B = b + bz * k * n;`
- 146: `const T* p = a + (size_t)blockIdx.x * cols;`
- 667: `pub fn source(ctype: &str) -> String {`

### `src/crates/Tensors/src/cuda/mod.rs`
- 4: `mod kernels;`
- 20: `pub fn cu<E: fmt::Display>(e: E) -> TensorError {`
- 25: `pub struct Gpu {`
- 32: `fn device(ordinal: usize) -> Result<Arc<Gpu>> {`
- 33: `static DEVICES: OnceLock<Mutex<HashMap<usize, Arc<Gpu>>>> = OnceLock::new();`
- 46: `pub struct CudaStorage<T: Element> {`
- 52: `impl<T: Element> fmt::Debug for CudaStorage<T> {`
- 53: `fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {`
- 58: `impl<T: Element> CudaStorage<T> {`
- 60: `pub fn len(&self) -> usize {`
- 65: `pub fn from_host(host: &[T], ordinal: usize) -> Result<Self> {`
- 77: `pub fn to_host(&self) -> Result<Vec<T>> {`
- 83: `pub fn func<T: Element>(dev: &Arc<Gpu>, name: &str) -> Result<CudaFunction> {`
- 101: `pub fn cstore<T: Element>(t: &Tensor<T>) -> Result<&CudaStorage<T>> {`
- 109: `pub fn wrap<T: Element>(data: CudaSlice<T>, like: &CudaStorage<T>, shape: &[usize]) -> Tensor<T> {`
- 115: `fn alloc<T: Element>(c: &CudaStorage<T>, n: usize) -> Result<CudaSlice<T>> { c.dev.stream.alloc_zeros::<T>(n.max(1)).map_err(cu) }`
- 119: `pub fn compact<T: Element>(t: &Tensor<T>) -> Result<Tensor<T>> {`
- 139: `pub fn index_select<T: Element>(t: &Tensor<T>, dim: usize, indices: &[usize], out_shape: &[usize]) -> Result<Tensor<T>> {`
- 159: `pub fn gather<T: Element>(t: &Tensor<T>, dim: usize, indices: &[usize], out_shape: &[usize]) -> Result<Tensor<T>> {`
- 178: `fn launch_merge_sort_pass<T: Element>(c: &CudaStorage<T>, input: &CudaSlice<T>, output: &mut CudaSlice<T>, n: usize, run: usize) -> Result<()> {`
- 185: `fn launch_desc_merge_sort_pass<T: Element>(c: &CudaStorage<T>, input: &CudaSlice<T>, output: &mut CudaSlice<T>, n: usize, run: usize) -> Result<()> {`
- 192: `fn launch_cmp_merge_sort_pass<T: Element>(c: &CudaStorage<T>, input: &CudaSlice<T>, output: &mut CudaSlice<T>, n: usize, run: usize, cmp_op: i32) -> Result<()> {`
- 200: `pub fn sort<T: Float>(t: &Tensor<T>) -> Result<Tensor<T>> {`
- 223: `pub fn sort_by<T: Float>(t: &Tensor<T>, compare: fn(&T, &T) -> Ordering) -> Result<Tensor<T>> {`
- 232: `pub fn sort_desc<T: Float>(t: &Tensor<T>) -> Result<Tensor<T>> {`
- 256: `pub fn unary<T: Element>(t: &Tensor<T>, op: UnaryOp) -> Result<Tensor<T>> {`
- 272: `pub fn binary<T: Element>(a: &Tensor<T>, b: &Tensor<T>, op: BinaryOp, out_shape: &[usize]) -> Result<Tensor<T>> {`
- 289: `pub fn matmul<T: Element>(a: &Tensor<T>, b: &Tensor<T>, batch: &[usize], m: usize, k: usize, n: usize) -> Result<Tensor<T>> {`
- 315: `pub fn reduce<T: Element>(t: &Tensor<T>, dim: usize, op: ReduceOp, keepdim: bool) -> Result<Tensor<T>> {`
- 330: `const BLOCK: u32 = 256;`
- 346: `pub fn clamp<T: Element>(t: &Tensor<T>, lo: T, hi: T) -> Result<Tensor<T>> {`
- 361: `pub fn where_cond<T: Element>(cond: &Tensor<T>, a: &Tensor<T>, b: &Tensor<T>, out_shape: &[usize]) -> Result<Tensor<T>> {`
- 378: `pub fn conv2d<T: Element>(`
- 406: `pub fn conv2d_backward<T: Element>(`
- 451: `pub fn conv_transpose2d<T: Element>(`
- 474: `pub fn conv_transpose2d_backward<T: Element>(`
- 518: `pub fn scalar_op<T: Element>(t: &Tensor<T>, scalar: T, op: i32) -> Result<Tensor<T>> {`
- 532: `pub fn fill<T: Element>(shape: &[usize], v: T, ordinal: usize) -> Result<Tensor<T>> {`
- 550: `pub fn arange<T: Element>(start: T, end: T, step: T, ordinal: usize) -> Result<Tensor<T>> {`
- 570: `pub fn softmax<T: Float>(t: &Tensor<T>, dim: usize) -> Result<Tensor<T>> {`
- 579: `const BLOCK: usize = 256;`
- 593: `pub fn layer_norm<T: Float>(t: &Tensor<T>, eps: T) -> Result<Tensor<T>> {`
- 601: `const BLOCK: usize = 256;`
- 614: `pub fn masked_select<T: Element>(t: &Tensor<T>, mask: &Tensor<T>) -> Result<Tensor<T>> {`
- 646: `pub fn scatter<T: Element>(t: &Tensor<T>, dim: usize, index: &Tensor<i32>, src: &Tensor<T>) -> Result<Tensor<T>> {`

### `src/crates/Transforms/src/image.rs`
- 4: `pub enum ImageTransform {`
- 23: `pub enum ResizeFilter {`
- 31: `impl From<ResizeFilter> for FilterType {`
- 32: `fn from(filter: ResizeFilter) -> Self {`
- 43: `pub fn apply(image: &DynamicImage, transform: &ImageTransform) -> Result<DynamicImage, String> {`
- 86: `fn validate_crop(x: u32,y: u32,crop_width: u32,crop_height: u32,width: u32,height: u32) -> Result<(), String> {`
- 93: `pub struct TransformPipeline {`
- 97: `impl TransformPipeline {`
- 98: `pub fn new(transforms: Vec<ImageTransform>) -> Self { Self { transforms } }`
- 99: `pub fn push(&mut self, transform: ImageTransform) { self.transforms.push(transform); }`
- 100: `pub fn transforms(&self) -> &[ImageTransform] { &self.transforms }`
- 101: `pub fn apply(&self, image: &DynamicImage) -> Result<DynamicImage, String> { self.transforms.iter().try_fold(image.clone(), |current, transform| {apply(&current, transform)}) }`
- 102: `pub fn finalize(&self, image: &DynamicImage) -> Result<DynamicImage, String> { self.transforms.iter().try_fold(image.clone(), |current, transform| {apply(&current, transform)}) }`

### `src/crates/Transforms/src/lib.rs`
- 1: `pub mod image;`
- 3: `pub mod dimensionality_reduction {`
- 8: `pub struct PCA<T: Float> {`
- 16: `pub struct PCAConfig {`
- 20: `impl Default for PCAConfig {`
- 21: `fn default() -> Self {`
- 26: `impl<T: Float + std::iter::Sum> PCA<T> {`
- 27: `pub fn new(config: PCAConfig) -> Self {`
- 31: `pub fn fit(&mut self, x: &Tensor<T>) -> Result<(),ModelError> {`
- 51: `pub fn transform(&self, x: &Tensor<T>) -> Result<Tensor<T>, ModelError> {`
- 65: `pub fn fit_transform(&mut self, x: &Tensor<T>) -> Result<Tensor<T>,ModelError> {`
- 70: `pub fn components(&self) -> Option<&Vec<Vec<T>>> { self.components.as_ref() }`
- 72: `pub fn explained_variance(&self) -> Option<&Vec<T>> { self.explained_variance.as_ref() }`
- 74: `fn compute_mean(&self, rows: &[Vec<T>]) -> Vec<T> {`
- 84: `fn center_data(&self, rows: &[Vec<T>], mean: &[T]) -> Vec<Vec<T>> { rows.iter().map(|row| {row.iter().zip(mean.iter()).map(|(&x, &m)| x - m).collect()}).collect() }`
- 86: `fn compute_covariance(&self, centered: &[Vec<T>]) -> Vec<Vec<T>> {`
- 102: `fn compute_eigenvectors(&self,cov: &[Vec<T>],n_components: usize) -> Vec<Vec<T>> {`
- 144: `fn compute_explained_variance(&self, centered: &[Vec<T>], components: &[Vec<T>]) -> Vec<T> {`
- 158: `fn project(&self, data: &[Vec<T>], components: &[Vec<T>]) -> Vec<Vec<T>> {`
- 165: `pub struct TSNE<T: Float> {`
- 174: `pub struct TSNEConfig<T: Float> {`
- 181: `impl<T: Float> Default for TSNEConfig<T> {`
- 182: `fn default() -> Self { Self {n_components: 2,perplexity: 30.0,learning_rate: T::from_f64(200.0),n_iter: 1000} }`
- 185: `impl<T: Float + std::iter::Sum> TSNE<T> {`
- 186: `pub fn new(config: TSNEConfig<T>) -> Self { Self {n_components: config.n_components,learning_rate: config.learning_rate,n_iter: config.n_iter,embedding: None,perplexity:30.0} }`
- 188: `pub fn fit_transform(&mut self, x: &Tensor<T>) -> Result<Tensor<T>, ModelError> {`
- 219: `pub fn embedding(&self) -> Option<&Vec<Vec<T>>> { self.embedding.as_ref() }`
- 222: `fn p_affine(&self, rows: &[Vec<T>]) -> Result<Vec<Vec<T>>, ModelError> {`
- 305: `fn q_affine(&self, embedding: &[Vec<T>]) -> Result<Vec<Vec<T>>, ModelError> {`
- 324: `fn compute_gradient(&self, p: &[Vec<T>], q: &[Vec<T>], embedding: &[Vec<T>]) -> Vec<Vec<T>> {`

### `src/crates/Utilities/src/device.rs`
- 1: `pub mod Device{`
- 6: `pub enum Device {`
- 11: `impl Device {`
- 12: `pub fn is_cpu(&self) -> bool {`
- 15: `pub fn is_cuda(&self) -> bool {`
- 21: `impl fmt::Display for Device {`
- 22: `fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {`
- 30: `impl From<&str> for Device{`
- 31: `fn from(value: &str) -> Self {`

### `src/crates/Utilities/src/lib.rs`
- 1: `pub mod random;`
- 2: `pub mod device;`
- 3: `pub mod misc;`
- 4: `pub mod logger;`
- 5: `pub mod pipelines;`
- 8: `pub mod Utilities{`
- 16: `pub trait Shape{`
- 17: `fn shape(&self) -> &[usize]; // Shape`
- 20: `fn ndim(&self) -> usize{`
- 25: `fn numel(&self) -> usize{`
- 30: `pub trait Storage {`
- 31: `type Elem;`
- 32: `fn len(&self) -> usize;`
- 33: `fn device(&self) -> &Device;`
- 34: `fn as_ptr(&self) -> *const Self::Elem;`
- 35: `fn as_mut_ptr(&mut self) -> *mut Self::Elem;`
- 38: `pub trait Layout {`
- 39: `fn shape(&self) -> &[usize];`
- 41: `fn strides(&self) -> &[isize];`
- 42: `fn offset(&self) -> isize; // Offset in memory/storage`
- 43: `fn is_contiguous(&self) -> bool; // Are the elems contigious in memory/storage`
- 46: `pub trait Tensor<T>: Shape + Layout + Storage + Sized + Add + Sub + Mul + Div + MinMathsContract<Self,T> + VectorOpsContract<Self,T>{`
- 47: `fn unpack(self) -> dyn Iterator<Item = T>;`
- 48: `fn reshape(&self,shape: &[usize]) -> Self; // Get a new reshaped Tensor`
- 49: `fn view(&self,shape: &[usize],strides: &[isize]) -> Self; // Get a slice`
- 50: `fn On(&mut self,dev: &Device ); // Move Tensor to a Device`
- 55: `pub trait MinMathsContract<M: Tensor<T>,T>{`
- 56: `fn Min(&self) -> T;`
- 57: `fn Max(&self) -> T;`
- 58: `fn Count(&self) -> usize;`
- 59: `fn Mag(&self) -> T;`
- 60: `fn Percentile(&self,ptile: f64) -> f64;`
- 62: `fn Mean(&self) -> f64;`
- 63: `fn Median(&self) -> f64;`
- 64: `fn Mode(&self) -> f64;`
- 66: `fn SD(&self) -> f64;`
- 67: `fn Var(&self) -> f64;`
- 69: `fn Cov(&self,other: & impl MinMathsContract<M,T>) -> f64;`
- 70: `fn Pearson_coeff(&self,other: &M) -> f64;`
- 73: `pub trait VectorOpsContract<M: Tensor<T>,T>{`
- 74: `fn Dot(&self,other: &M) -> Self;`
- 75: `fn Cross(&self,other: &M) -> Self;`
- 76: `fn Norm(&self,other: &M) -> Self;`
- 77: `fn Mag(&self,other: &M) -> Self;`
- 78: `fn Empty(&self) -> Self;`
- 79: `fn Eye(&self) -> Self;`
- 80: `fn Arange(&self,range: (T,T,T)) -> Self;`
- 81: `fn Random(&self,dim: &[usize],seed: u64) -> Self;`
- 84: `pub enum Quartile{`

### `src/crates/Utilities/src/logger.rs`
- 6: `pub struct Logger{`
- 16: `pub enum t_Logger{`
- 23: `pub enum LogType{`
- 34: `pub enum OutputStream{`
- 41: `impl Logger{`
- 43: `pub fn new(ty: t_Logger,op: Option<OutputStream>,meta:Option<HashMap<String,String>>) -> Self{`
- 57: `fn flush(&mut self) {`
- 60: `pub fn LOG(&mut self,log_lvl:LogType,mssg: &str) -> Result<(),Box<dyn Error>>{`

### `src/crates/Utilities/src/misc.rs`
- 1: `pub trait IntLike{}`
- 2: `pub trait FloatLike{}`
- 3: `pub trait SignedIntLike{}`
- 5: `impl IntLike for i8{}`
- 6: `impl IntLike for i16{}`
- 7: `impl IntLike for i32{}`
- 8: `impl IntLike for i64{}`
- 9: `impl IntLike for isize{}`
- 10: `impl IntLike for u8{}`
- 11: `impl IntLike for u16{}`
- 12: `impl IntLike for u32{}`
- 13: `impl IntLike for u64{}`
- 14: `impl IntLike for usize{}`
- 16: `impl FloatLike for f32{}`
- 17: `impl FloatLike for f64{}`
- 19: `impl SignedIntLike for i8{}`
- 20: `impl SignedIntLike for i16{}`
- 21: `impl SignedIntLike for i32{}`
- 22: `impl SignedIntLike for i64{}`
- 23: `impl SignedIntLike for isize{}`
- 24: `impl SignedIntLike for f32{}`
- 25: `impl SignedIntLike for f64{}`

### `src/crates/Utilities/src/random.rs`
- 1: `pub mod Random{`
- 7: `pub struct Rng {`
- 11: `impl Rng {`
- 13: `pub fn seed(seed: u64) -> Self {`
- 25: `pub fn next_u64(&mut self) -> u64 {`
- 38: `pub fn uniform(&mut self) -> f64 {`
- 43: `pub fn normal(&mut self) -> f64 {`

### `src/crates/VectorDB/src/lib.rs`
- 1: `pub fn add(left: u64, right: u64) -> u64 {`
- 6: `mod tests {`
- 10: `fn it_works() {`

## Complete included file contents

Each file below is included in full as UTF-8 text. SHA-256 refers to the original file before any secret-like values are redacted.

### `.gitignore`

- 13 bytes; 2 lines; SHA-256 `2c3ba092a9930754abd61d191fc0aef1c9d9cf8c3b03a4551e5bcd65950781c3`.

```text
target/
.env
```

### `Cargo.toml`

- 1,134 bytes; 40 lines; SHA-256 `0cb0a1a18ed1a3ce1ef60f4c0ce6fe20c8dcf0643cbbc8d550eb8032ca86bffe`.

```toml
[workspace]
members =[ 
    "src/crates/Dataloader",
    "src/crates/MachineLearnModels",
    "src/crates/Metrics",
    "src/crates/ModelSaveLoad",
    "src/crates/NeuralNets",
    "src/crates/Optimisers",
    "src/crates/Serving",
    "src/crates/Tensors",
    "src/crates/Transforms",
    "src/crates/Utilities",
    "src/crates/Macro", 
    "src/crates/VectorDB",
]

[workspace.dependencies]
Tensors = { path = "src/crates/Tensors" }

[package]
name = "AiuWlz"
description = ""
version = "0.1.0"
edition = "2024"
license = "GPL-3.0-only"
license-file = "LICENSE"

[dependencies]
Dataloader = { path = "src/crates/Dataloader"}
MachineLearnModels = { path = "src/crates/MachineLearnModels"}
Metrics = { path = "src/crates/Metrics"}
ModelSaveLoad = { path = "src/crates/ModelSaveLoad"}
NeuralNets= { path = "src/crates/NeuralNets"}
Optimisers = { path = "src/crates/Optimisers"}
Serving = { path = "src/crates/Serving"}
Tensors = { path = "src/crates/Tensors" }
Transforms = { path = "src/crates/Transforms"}
Utilities = { path = "src/crates/Utilities"}
Macro = { path = "src/crates/Macro"}
VectorDB = { path = "src/crates/VectorDB"}
```

### `docker-compose.yml`

- 0 bytes; 0 lines; SHA-256 `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.

```yaml

```

### `LICENSE`

- 35,024 bytes; 674 lines; SHA-256 `a87e66d9d9dff8a55a7efa32198d024747e8cee25276bba42c2af24f7e58ea06`.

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

AiuWlz :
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

    AiuWlz Copyright (C) 2026 Ihit R Acharya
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

- 0 bytes; 0 lines; SHA-256 `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.

```text

```

### `README.md`

- 0 bytes; 0 lines; SHA-256 `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.

```md

```

### `src/crates/Dataloader/Cargo.toml`

- 517 bytes; 15 lines; SHA-256 `fc2aa4aba4e36eba8878c153dfd5785a096df5e4d9c3e43df898769f4d21dbb4`.

```toml
[package]
name = "Dataloader"
version = "0.1.0"
edition = "2024"

[dependencies]
polars = { version = "0.42", features = ["lazy", "dtype-datetime", "dtype-date", "dtype-time", "strings"] }
polars-io = { version = "0.42", features = ["csv"] }
polars-time = { version = "0.42" }
calamine = "0.24"
chrono = "0.4"
Tensors = { path = "../Tensors" }
thiserror = "1.0"
polars-core = "0.42"
image = { version = "0.25", default-features = false, features = ["png", "jpeg", "gif", "bmp", "tiff", "webp", "ico", "pnm", "qoi"] }
```

### `src/crates/Dataloader/src/conversion.rs`

- 19,518 bytes; 376 lines; SHA-256 `67a01c9cfbff5d98f3354d654bf7d89bac2f83625082e6b346e0bf0b76d41c91`.

```rust
use std::collections::{HashMap, HashSet};
use std::borrow::Cow;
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
        DataType::Binary => {
            series.binary().map_err(|e| DataloaderError::Conversion(e.to_string()))?.into_iter().map(|opt| match opt {
                Some(bytes) => DataValue::Binary(bytes.to_vec()),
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
        DataValue::Binary(_) => {
            let vals: Vec<Option<Cow<'_, [u8]>>> = column.values.iter().map(|value| match value {
                DataValue::Binary(bytes) => Some(Cow::Owned(bytes.clone())),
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

### `src/crates/Dataloader/src/dataframe.rs`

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

### `src/crates/Dataloader/src/error.rs`

- 819 bytes; 26 lines; SHA-256 `41088acb937672a136529c34cb377736cdeff8a0b281fb6a5829a28e2560d082`.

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
    #[error("Image error: {0}")]
    Image(String),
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

### `src/crates/Dataloader/src/images.rs`

- 15,246 bytes; 293 lines; SHA-256 `c2fc7923583ff1fadef2a59a50bc908a80260f23568d23eb53fee7431c01553f`.

```rust
// pixel value starts with little endian width and height (each 4 byte) followed by row-major RGBA8 pixels

use crate::dataframe::DataFrame;
use crate::error::{DataloaderError, Result};
use crate::types::{DataColumn, DataValue};
use Tensors::{dtype::Element, tensor::Tensor};
use image::{DynamicImage, GenericImageView, ImageFormat, ImageReader};
use std::collections::{HashMap, HashSet};
use std::fs;
use std::path::{Path, PathBuf};

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum ImageTensorLayout {
    ChannelsFirst,
    ChannelsLast,
}

#[derive(Clone, Debug)]
pub struct Image {
    image: DynamicImage,
    src: Option<PathBuf>,
}

impl Image {
    pub fn open(path: impl AsRef<Path>) -> Result<Self> {
        let path = path.as_ref();
        let image = ImageReader::open(path).map_err(image_error)?.decode().map_err(image_error)?;
        Ok(Self {image,src: Some(path.to_path_buf())})
    }

    pub fn from_bytes(bytes: &[u8]) -> Result<Self> { Ok(Self {image:image::load_from_memory(bytes).map_err(image_error)?,src: None})  }

    pub fn from_dyn_img(image: DynamicImage) -> Self { Self {image,src: None} }

    pub fn from_pixels(bytes: &[u8]) -> Result<Self> {
        if bytes.len() < 8 {return Err(DataloaderError::Image("Pixel buff is missing dim header".into()));}
        let w = u32::from_le_bytes(bytes[0..4].try_into().unwrap());
        let h = u32::from_le_bytes(bytes[4..8].try_into().unwrap());
        let  sz = (w as usize).checked_mul(h as usize).and_then(|count| count.checked_mul(4)).and_then(|count| count.checked_add(8)).ok_or_else(|| DataloaderError::Image("Pixel buffer dimensions overflow".into()))?;
        if w == 0 || h == 0 || bytes.len() != sz { return Err(DataloaderError::Image(format!("Invalid RGBA pix buff: expected:{sz} bytes for {w}x{h}, received {}",bytes.len()))); }
        let rgba = image::RgbaImage::from_raw(w, h, bytes[8..].to_vec()).ok_or_else(|| {DataloaderError::Image("Couldn't build RGBA image from pixels".into())})?;
        Ok(Self {image: DynamicImage::ImageRgba8(rgba),src: None})
    }

    pub fn width(&self) -> u32 { self.image.width() }
    pub fn height(&self) -> u32 { self.image.height() }
    pub fn dimensions(&self) -> (u32, u32) { self.image.dimensions() }
    pub fn channels(&self) -> u8 { self.image.color().channel_count() }
    pub fn get_pixel(&self, x: u32, y: u32) -> Option<[u8; 4]> {
        if x >= self.width() || y >= self.height() { return None; }
        Some(self.image.get_pixel(x, y).0)
    }
    pub fn source(&self) -> Option<&Path> { self.src.as_deref() }
    pub fn src(&self) -> Option<&Path> { self.src.as_deref() }
    pub fn as_dyn_img(&self) -> &DynamicImage { &self.image }
    /// Row major pixels
    pub fn raw_pixels(&self) -> Vec<u8> { self.image.to_rgba8().into_raw() }

    pub fn as_vec(&self) -> Vec<u8> {
        let (w, h) = self.dimensions();
        let mut ret = Vec::with_capacity(8 + (w as usize * h as usize * 4));
        ret.extend_from_slice(&w.to_le_bytes());
        ret.extend_from_slice(&h.to_le_bytes());
        ret.extend_from_slice(&self.raw_pixels());
        ret
    }

    pub fn save(&self, path: impl AsRef<Path>) -> Result<()> { self.image.save(path.as_ref()).map_err(image_error) }
    pub fn save_with_fmt(&self, path: impl AsRef<Path>, format: ImageFormat) -> Result<()> { self.image.save_with_format(path.as_ref(), format).map_err(image_error) }

    /// Encode the image into an in-memory file
    pub fn encode(&self, format: ImageFormat) -> Result<Vec<u8>> {
        let mut bytes = std::io::Cursor::new(Vec::new());
        self.image.write_to(&mut bytes, format).map_err(image_error)?;
        Ok(bytes.into_inner())
    }

    pub fn thumbnail(&self, width: u32, height: u32) -> Result<Self> {
        if width == 0 || height == 0 { return Err(DataloaderError::Image("Image dims must be non zero".into())); }
        Ok(Self {image: self.image.thumbnail(width, height),src: self.src.clone()})
    }

    pub fn transform<F, E>(&self, transform: F) -> Result<Self> where F: FnOnce(&DynamicImage) -> std::result::Result<DynamicImage, E>, E: std::fmt::Display{ Ok(Self {image: transform(&self.image).map_err(|error| DataloaderError::Image(error.to_string()))?,src: self.src.clone()}) }

    /// Convert an image into tensor
    /// normalise flag produces elements in the range [0,1)
    pub fn to_tensor<T: Element>(&self,layout: ImageTensorLayout,normalize: bool) -> Result<Tensor<T>> {
        let rgb = self.image.to_rgb8();
        let (w, h) = rgb.dimensions();
        let values = rgb.into_raw().into_iter().map(|value| { T::from_f64(if normalize { value as f64 / 255.0 } else { value as f64 })}).collect();
        self.tensor_from_hwc(values, w, h, layout)
    }
    /// Convert an image into tensor of specified w and h
    pub fn to_sized_tensor(&self,w:u32,h:u32) -> Result<Tensor<f32>> {
        if w == 0 || h == 0 { return Err(DataloaderError::ShapeMismatch("Resize dims must be non zero".into()));}
        let resized = self.as_dyn_img().resize_exact(w,h,image::imageops::FilterType::Lanczos3);
        Ok(Image::from_dyn_img(resized).to_tensor(ImageTensorLayout::ChannelsFirst, true)?)
    }

    /// Convert an image into tensor with channel wise norm
    /// normalise flag produces elements in the range [0,1)
    pub fn to_normalized_tensor<T: Element>(&self,layout: ImageTensorLayout,mean: [f32; 3],std: [f32; 3],) -> Result<Tensor<T>> {
        if mean.iter().any(|value| !value.is_finite()) || std.iter().any(|value| !value.is_finite() || *value == 0.0){ return Err(DataloaderError::Image("Means have be finite and standard deviations finite and non zero".into())); }
        let rgb = self.image.to_rgb8();
        let (w, h) = rgb.dimensions();
        let values = rgb.into_raw().chunks_exact(3).flat_map(|pixel| {(0..3).map(move |channel| {T::from_f64(((pixel[channel] as f64 / 255.0) - mean[channel] as f64) / std[channel] as f64)})}).collect();
        self.tensor_from_hwc(values, w, h, layout)
    }

    fn tensor_from_hwc<T: Element>(&self,mut values: Vec<T>,width: u32,height: u32,layout: ImageTensorLayout) -> Result<Tensor<T>> {
        let shape = match layout {
            ImageTensorLayout::ChannelsLast => vec![height as usize, width as usize, 3],
            ImageTensorLayout::ChannelsFirst => {
                let mut chw = vec![T::zero(); values.len()];
                for y in 0..height as usize {
                    for x in 0..width as usize {
                        for channel in 0..3 { chw[channel * width as usize * height as usize + y * width as usize + x] = values[(y * width as usize + x) * 3 + channel]; }
                    }
                }
                values = chw;
                vec![3, height as usize, width as usize]
            }
        };
        Tensor::from_vec(values, &shape).map_err(|error| DataloaderError::Tensor(error.to_string()))
    }
}

pub fn image_tensor(image: &Image,w:u32,h:u32) -> Result<Tensor<f32>> {
    if w == 0 || h == 0 { return Err(DataloaderError::ShapeMismatch("Resize dims must be non zero".into()));}
    let resized = image.as_dyn_img().resize_exact(w,h,image::imageops::FilterType::Lanczos3);
    Ok(Image::from_dyn_img(resized).to_tensor(ImageTensorLayout::ChannelsFirst, true)?)
}

/// From the provided root and class_to_id hashmap generate a Vector of tensor image and respective class ids 
pub fn load_split(root: &Path,class_to_id: &HashMap<String, usize>) -> Result<(Vec<Tensor<f32>>, Vec<usize>)> {
    let mut images = Vec::new();
    let mut labels = Vec::new();

    for class_name in class_directories(root)? {
        let Some(&class_id) = class_to_id.get(&class_name) else { return Err(DataloaderError::Image("test/train folder contains unknown class '{class_name}'".into())); };
        let class_path = root.join(&class_name);
        let dataset = ImageDataset::from_dir(&class_path, true)?;
        for image in dataset.images() {
            let (w,h) = image.dimensions();
            images.push(image_tensor(image,w,h)?);
            labels.push(class_id);
        }
    }
    if images.is_empty() { return Err(DataloaderError::Image(format!("no images found under {}", root.display()))); }
    Ok((images, labels))
}

/// Get all the dirs in a root dir
pub fn class_directories(root: &Path) -> Result<Vec<String>> {
    let mut names = fs::read_dir(root)?.filter_map(|x| x.ok()).filter_map(|entry| {
        entry.file_type().ok().filter(|kind| kind.is_dir()).map(|_| entry.file_name().to_string_lossy().into_owned())
    }).collect::<Vec<_>>();
    names.sort_unstable();
    names.dedup();
    if names.is_empty() { return Err(DataloaderError::Image(format!("no class subdirectories found in {}", root.display()).into())); }
    Ok(names)
}

#[derive(Clone, Debug, Default)]
pub struct ImageDataset {
    images: Vec<Image>,
}

impl ImageDataset {
    pub fn new(images: Vec<Image>) -> Self { Self { images } }
    pub fn load_as_dataframe(path: impl AsRef<Path>, recursive: bool) -> Result<DataFrame> { Self::from_dir(path, recursive)?.to_dataframe() }
    pub fn from_paths<I, P>(paths: I) -> Result<Self> where I: IntoIterator<Item = P>, P: AsRef<Path>{ paths.into_iter().map(Image::open).collect::<Result<Vec<_>>>().map(Self::new) }

    /// Load image files from dir
    pub fn from_dir(path: impl AsRef<Path>, recursive: bool) -> Result<Self> {
        let mut paths = Vec::new();
        collect_image_paths(path.as_ref(), recursive, &mut paths)?;
        paths.sort();
        paths.dedup();
        if paths.is_empty() { return Err(DataloaderError::EmptyData); }
        Self::from_paths(paths)
    }

    /// Concat two image datasets 
    pub fn concat(&mut self,other: ImageDataset){
        self.images.extend(other.images);
    }

    /// Intersection of two datasets
    pub fn intersect(&mut self,other:&Self) -> Result<Self>{
        let s1 = self.images().iter().filter_map(|x| x.source()).collect::<HashSet<&Path>>();
        let mut s2 = other.images().iter().filter_map(|x| x.source()).collect::<HashSet<&Path>>();
        let mut k = s1.intersection(&mut s2).map(|x| *x).collect::<Vec<&Path>>();
        k.sort_unstable();
        k.dedup();
        Self::from_paths(k)
    }
    
    /// Union of two datasets
    pub fn union(&mut self,other:&Self) -> Result<Self>{
        let s1 = self.images().iter().filter_map(|x| x.source()).collect::<HashSet<&Path>>();
        let mut s2 = other.images().iter().filter_map(|x| x.source()).collect::<HashSet<&Path>>();
        let mut k = s1.union(&mut s2).map(|x| *x).collect::<Vec<&Path>>();
        k.sort_unstable();
        k.dedup();
        Self::from_paths(k)
    }

    /// Difference of two datasets
    pub fn difference(&mut self,other:&Self) -> Result<Self>{
        let s1 = self.images().iter().filter_map(|x| x.source()).collect::<HashSet<&Path>>();
        let mut s2 = other.images().iter().filter_map(|x| x.source()).collect::<HashSet<&Path>>();
        let mut k = s1.difference(&mut s2).map(|x| *x).collect::<Vec<&Path>>();
        k.sort_unstable();
        k.dedup();
        Self::from_paths(k)
    }

    pub fn from_dataframe(frame: &DataFrame,path_column: &str,pixels_column: &str) -> Result<Self> {
        let paths = frame.column(path_column)?;
        let pixels = frame.column(pixels_column)?;
        if paths.len() != pixels.len() {return Err(DataloaderError::ShapeMismatch("Image path and pixel columns have diff lens".into()));}
        let images = paths.values.iter().zip(pixels.values.iter()).map(|(path, pixels)| {
                let source = match path {
                    DataValue::String(path) => Some(PathBuf::from(path)),
                    DataValue::Null => None,
                    other => { return Err(DataloaderError::InvalidDataType(path_column.into(),"string".into(),other.type_name().into())); }
                };
                let bytes = match pixels {
                    DataValue::Binary(bytes) => bytes.as_slice(),
                    DataValue::Null => {return Err(DataloaderError::Image("Null pixel row in Dataframe".into(),));}
                    other => { return Err(DataloaderError::InvalidDataType(pixels_column.into(),"binary".into(),other.type_name().into())); }
                };
                let mut image = Image::from_pixels(bytes)?;
                image.src = source;
                Ok(image)
            }).collect::<Result<Vec<_>>>()?;
        Ok(Self::new(images))
    }

    pub fn len(&self) -> usize { self.images.len() }
    pub fn is_empty(&self) -> bool { self.images.is_empty() }
    pub fn get(&self, index: usize) -> Option<&Image> { self.images.get(index) }
    pub fn images(&self) -> &[Image] { &self.images }

    pub fn to_dataframe(&self) -> Result<DataFrame> {
        if self.is_empty() { return Err(DataloaderError::EmptyData); }
        let paths = self.images.iter().map(|image| match image.source() {
                Some(path) => DataValue::String(path.to_string_lossy().into_owned()),
                None => DataValue::Null,
            }).collect();
        DataFrame::from_columns(vec![DataColumn::new("path", paths),DataColumn::new("pixels", self.images.iter().map(|image| DataValue::Binary(image.raw_pixels())).collect())])
    }

    pub fn transform<F, E>(&self, transform: F) -> Result<Self> where F: Fn(&DynamicImage) -> std::result::Result<DynamicImage, E>, E: std::fmt::Display,{ self.images.iter().map(|image| image.transform(|pixels| transform(pixels))).collect::<Result<Vec<_>>>().map(Self::new) }

    /// Return dataset slices as batches
    pub fn batches(&self, batch_size: usize, drop_last: bool) -> Result<Vec<&[Image]>> {
        if batch_size == 0 { return Err(DataloaderError::Image("Batch size must be non zero".into())); }
        let mut batches: Vec<&[Image]> = self.images.chunks(batch_size).collect();
        if drop_last && self.len() % batch_size != 0 { batches.pop(); }
        Ok(batches)
    }

    
    pub fn save_images(&self, directory: impl AsRef<Path>) -> Result<Vec<PathBuf>> {
        fs::create_dir_all(directory.as_ref())?;
        self.images.iter().enumerate().map(|(index, image)| {
            let ext = image.source().and_then(Path::extension).and_then(|value| value.to_str()).filter(|value| !value.is_empty()).unwrap_or("png");
            let path = directory.as_ref().join(format!("{index:06}.{ext}"));
            image.save(&path)?;
            Ok(path)
        }).collect()
    }


}

fn collect_image_paths(path: &Path, recursive: bool, output: &mut Vec<PathBuf>) -> Result<()> {
    for entry in fs::read_dir(path)? {
        let entry = entry?;
        let entry_path = entry.path();
        if entry.file_type()?.is_dir() && recursive {
            collect_image_paths(&entry_path, true, output)?;
        } else if entry.file_type()?.is_file() && is_supported_image(&entry_path) {
            output.push(entry_path);
        }
    }
    Ok(())
}

pub fn is_supported_image(path: &Path) -> bool { matches!(path.extension().and_then(|value| value.to_str()).map(str::to_ascii_lowercase).as_deref(),Some("png" | "jpg" | "jpeg" | "gif" | "bmp" | "tif" | "tiff" | "webp" | "ico" | "pnm" | "qoi"))}
pub fn image_error(error: impl std::fmt::Display) -> DataloaderError { DataloaderError::Image(error.to_string()) }
```

### `src/crates/Dataloader/src/io.rs`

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

### `src/crates/Dataloader/src/lib.rs`

- 214 bytes; 9 lines; SHA-256 `8848108e7e38d2e6ccb5237e5bd9adec1cefe48183fc91689ae41afc13a6a9ae`.

```rust
pub mod conversion;
pub mod dataframe;
pub mod error;
pub mod io;
pub mod types;
pub mod preprocessing;
pub mod images;
pub use preprocessing::LabelEncoder;
pub use images::{Image, ImageDataset, ImageTensorLayout};
```

### `src/crates/Dataloader/src/preprocessing.rs`

- 2,342 bytes; 49 lines; SHA-256 `5dcff595865f89d24c315c0e2642ebfd86f13109c3605ebfac1a7bfa7769c8f0`.

```rust
use crate::error::{DataloaderError, Result};
use crate::types::{DataColumn, DataValue};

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

    /// Convert categories to zero indexed codes
    pub fn transform(&self, column: &DataColumn, output_name: impl Into<String>) -> Result<DataColumn> {
        let mut encoded = Vec::with_capacity(column.len());
        for value in &column.values { if matches!(value, DataValue::Null) { encoded.push(DataValue::Null); } else if let Some(index) = self.classes.iter().position(|class| class == value) {encoded.push(DataValue::Int32(index as i32));} else { return Err(DataloaderError::Conversion(format!("Unknown category '{value}' for label encoder"))); } }
        Ok(DataColumn::new(output_name, encoded))
    }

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
    for v in &column.values { if let Some((_, count)) = counts.iter_mut().find(|(category, _)| category == v) { *count += 1;} else {counts.push((v.clone(), 1));} }
    counts
}

```

### `src/crates/Dataloader/src/types.rs`

- 8,113 bytes; 187 lines; SHA-256 `1f44d20f57a3e4da089ee3939b7b6a516097ab4e7620e7c61906f3524d6111ca`.

```rust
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
    Vec(Vec<f64>),
    Binary(Vec<u8>),
}

impl DataValue {
    pub fn is_numeric(&self) -> bool { matches!(self, DataValue::Int8(_) | DataValue::Int16(_) | DataValue::Int32(_) | DataValue::Int64(_) | DataValue::UInt8(_) | DataValue::UInt16(_) | DataValue::UInt32(_) | DataValue::UInt64(_) | DataValue::Float32(_) | DataValue::Float64(_))}

    pub fn is_tensorizable(&self) -> bool{ matches!(self,DataValue::Vec(_)) }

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
            DataValue::Binary(v) => v.as_slice(),
            };
        hsher.write(k);
        hsher.finish()
    }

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
            DataValue::Vec(_) => "vec",
            DataValue::Binary(_) => "binary",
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
            DataValue::Binary(v) => write!(f, "<{} bytes>", v.len()),
        }
    }
}


#[derive(Clone, Debug)]
pub struct DataColumn {
    pub name: String,
    pub values: Vec<DataValue>,
}

impl DataColumn {
    pub fn new(name: impl Into<String>, values: Vec<DataValue>) -> Self { Self {name: name.into(),values} }
    pub fn len(&self) -> usize { self.values.len() }
    pub fn is_empty(&self) -> bool { self.values.is_empty() }
    pub fn dtype(&self) -> &'static str {
        if self.values.is_empty() { return "unknown";}
        self.values[0].type_name()
    }
    pub fn is_numeric(&self) -> bool { self.values.iter().all(|v| v.is_numeric() || matches!(v, DataValue::Null))}
    pub fn is_tensorizable(&self) -> bool { self.values.iter().all(|v| v.is_tensorizable() || matches!(v, DataValue::Null))}
    pub fn as_numeric_f64(&self) -> Result<Vec<Option<f64>>, crate::error::DataloaderError> {
        if !self.is_numeric() { return Err(crate::error::DataloaderError::Conversion(format!("Column '{}' is not numeric",self.name))); }
        Ok(self.values.iter().map(|v| v.as_f64()).collect())
    }

}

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
    pub fn with_header(mut self, has_header: bool) -> Self {
        self.has_header = has_header;
        self
    }
    pub fn with_separator(mut self, sep: char) -> Self {
        self.separator = Some(sep);
        self
    }
    pub fn with_skip_rows(mut self, skip: usize) -> Self {
        self.skip_rows = skip;
        self
    }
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

### `src/crates/lib.rs`

- 0 bytes; 0 lines; SHA-256 `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.

```rust

```

### `src/crates/MachineLearnModels/Cargo.toml`

- 172 bytes; 9 lines; SHA-256 `25dac13b2074e8473e663341a6af720ee1b827475e8d9c16f655bb0754085b59`.

```toml
[package]
name = "MachineLearnModels"
version = "0.1.0"
edition = "2024"

[dependencies]
Dataloader = {path = "../Dataloader"}
Tensors = { path = "../Tensors"}
rand = "0.8"
```

### `src/crates/MachineLearnModels/src/classifier.rs`

- 25,253 bytes; 563 lines; SHA-256 `7dae76bc7642f0106ee1eb17edb26bee5758b4412ac2c21a5ae1f914119fcf40`.

```rust
pub mod Classifier{
use std::marker::PhantomData;
use Tensors::{dtype::Float, tensor::Tensor};
use Tensors::error::TensorError;

use crate::common::{Batch, Configured, Regularisation, Trained};
use crate::errors::ModelError::{self};

// =============================================LOGISTIC CLASSIFIER===============================================  

#[derive(Debug)]
pub struct LogisticClassifier<T: Float, S> {
    pub lr: f64,
    pub x: Option<Tensor<T>>,
    pub y: Option<Tensor<T>>,
    pub w: Option<Tensor<T>>,
    pub batch_size: usize,
    pub regularise: Option<Regularisation>,
    pub include_bias: bool,
    _state: PhantomData<S>,
}


// Configured state
impl<T: Float> LogisticClassifier<T, Configured> {

    pub fn init(lr: f64, include_bias: bool,batch: Batch,regularise: Option<Regularisation>) -> Self {
        Self {lr,x: None,y: None,w: None,include_bias,_state: PhantomData,batch_size: match batch{Batch::MiniBatch(v) => v,Batch::NoBatch => usize::MAX,Batch::Stochastic => 1 },regularise}
    }

    pub fn set_data(mut self,x: Tensor<T>,y: Tensor<T>) -> Result<Self, ModelError> {
        // x -> (n,p)
        // y -> (n,1)
        // w -> (p,1)
        // b -> (n,1)
        if y.ndim() != 2 || x.ndim() != 2{ return Err(ModelError::TensorError(TensorError::InvalidShape("X and Y has to be a 2d tensor".to_string()))); }        
        if y.shape()[0] != x.shape()[0] { return Err(ModelError::TensorError(TensorError::InvalidShape("X and Y Tensors are of unequal length".to_string()))); } 
        if y.shape()[1] != 1{ return Err(ModelError::TensorError(TensorError::InvalidShape("Y has to be 2d tensor with 2nd dim being 1".to_string()))); } 
        self.x = Some(x);
        self.y = Some(y);
        Ok(self)
    }

    pub fn fit(self, epochs: usize) -> Result<LogisticClassifier<T, Trained>, ModelError> {
        // x -> (n,p)
        // y -> (n,1)
        // w -> (p,1)
        // b -> (n,1)
        let x_data = self.x.as_ref().ok_or(ModelError::MissingData("X".to_string()))?;
        let y_data = self.y.as_ref().ok_or(ModelError::MissingData("Y".to_string()))?;
        let lr = T::from_f64(self.lr);
        let n = x_data.shape()[0];
        let p = x_data.shape()[1];
        let batch_size = self.batch_size.min(n);

        if n == 0 { return Err(ModelError::InvalidData("Empty training data".into()));}
        if self.batch_size == 0 {return Err(ModelError::InvalidData("Batch size must be positive".into()));}

        // Initialize weights
        let mut w = if self.include_bias { Tensor::<T>::zeros(&[p + 1, 1]) } else { Tensor::<T>::zeros(&[p, 1]) };

        let x_train = if self.include_bias {
            let b0 = Tensor::<T>::ones(&[n, 1]);
            Tensor::<T>::cat(&[&b0,x_data], 1)?
        } else { x_data.clone() };

        for _ in 0..epochs {
            for st in (0..n).step_by(batch_size){
                let ed = (st + batch_size).min(n);
                let bs = ed - st;
                let x_batch = x_train.narrow(0, st, bs)?;
                let y_batch = y_data.narrow(0, st, bs)?;
                let logits = x_batch.matmul(&w)?;
                let pred = logits.sigmoid()?;
                let errs = pred.sub(&y_batch)?;
                let mut grad = x_batch.t()?.matmul(&errs)?.div_scalar(T::from_f64(bs as f64))?;
                if let Some(ref z) = self.regularise{
                    match z{
                        Regularisation::L1(v) | Regularisation::Lasso(v) => {
                            let grad_reg = w.sign()?.mul_scalar(T::from_f64(*v))?;
                            let grad_reg = if self.include_bias{
                                // Zero out the first row (bias term) of grad_reg
                                let zero_row = Tensor::<T>::zeros(&[1, 1]);
                                let other_rows = grad_reg.narrow(0, 1, grad_reg.shape()[0] - 1)?;
                                Tensor::<T>::cat(&[&zero_row, &other_rows], 0)?
                            } else {
                                grad_reg
                            };
                            grad = grad.add(&grad_reg)?;
                        },
                        Regularisation::L2(v) | Regularisation::Ridge(v) => {
                            let grad_reg = w.mul_scalar(T::from_f64(*v))?;
                            let grad_reg = if self.include_bias{
                                // Zero out the first row (bias term) of grad_reg
                                let zero_row = Tensor::<T>::zeros(&[1, 1]);
                                let other_rows = grad_reg.narrow(0, 1, grad_reg.shape()[0] - 1)?;
                                Tensor::<T>::cat(&[&zero_row, &other_rows], 0)?
                            } else {
                                grad_reg
                            };
                            grad = grad.add(&grad_reg)?;

                        },
                        Regularisation::ElastiNet(l1,l2 ) => {
                            let grad_l1 = w.sign()?.mul_scalar(T::from_f64(*l1))?;
                            let grad_l1 = if self.include_bias{
                                // Zero out the first row (bias term) of grad_l1
                                let zero_row = Tensor::<T>::zeros(&[1, 1]);
                                let other_rows = grad_l1.narrow(0, 1, grad_l1.shape()[0] - 1)?;
                                Tensor::<T>::cat(&[&zero_row, &other_rows], 0)?
                            } else {
                                grad_l1
                            };

                            let grad_l2 = w.mul_scalar(T::from_f64(*l2))?;
                            let grad_l2 = if self.include_bias{
                                // Zero out the first row (bias term) of grad_l2
                                let zero_row = Tensor::<T>::zeros(&[1, 1]);
                                let other_rows = grad_l2.narrow(0, 1, grad_l2.shape()[0] - 1)?;
                                Tensor::<T>::cat(&[&zero_row, &other_rows], 0)?
                            } else {
                                grad_l2
                            };
                            grad = grad.add(&grad_l1.add(&grad_l2)?)?;
                        }
                    }
                }
                w = w.sub(&grad.mul_scalar(lr)?)?;
            }
        }
        let LogisticClassifier { lr, x, y, include_bias, batch_size,regularise, .. } = self;
        Ok(LogisticClassifier {lr,x,y,w: Some(w),include_bias,batch_size,_state: PhantomData,regularise})
    }
}

// Trained state
impl<T: Float> LogisticClassifier<T, Trained> {
    pub fn predict(&self, x: &Tensor<T>) -> Result<Tensor<T>, ModelError> {
        let w = self.w.as_ref().ok_or(ModelError::MissingData("w".to_string()))?;
        // x -> (n,p)
        // y -> (n,1)
        // w -> (p,1)
        // b -> (n,1)
        if x.ndim() != 2 || x.shape()[1] != w.shape()[0] { return Err(ModelError::TensorError(TensorError::InvalidShape(format!("Expected shape with last dim {}, got {:?}", w.shape()[0], x.shape())))); }

        x.matmul(w).map_err(ModelError::TensorError)?.sigmoid().map_err(ModelError::TensorError)
    }

    pub fn weights(&self) -> &Tensor<T> { self.w.as_ref().expect("trained model must have weights") }
}



// =============================================PERCEPTRON CLASSIFIER===============================================  

pub struct Perceptron<T: Float, S> {
    pub lr: f64,
    pub x: Option<Tensor<T>>,
    pub y: Option<Tensor<T>>,
    pub w: Option<Tensor<T>>,
    pub batch_size: usize,
    pub include_bias: bool,
    _state: PhantomData<S>,
}

// Configured state
impl<T: Float> Perceptron<T, Configured> {

    pub fn init(lr: f64, include_bias: bool,batch: Batch) -> Self {
        Self {lr,x: None,y: None,w: None,include_bias,_state: PhantomData,batch_size: match batch{Batch::MiniBatch(v) => v,Batch::NoBatch => usize::MAX,Batch::Stochastic => 1 }}
    }

    pub fn set_data(mut self,x: Tensor<T>,y: Tensor<T>) -> Result<Self, ModelError> {
        // x -> (n,p)
        // y -> (n,1)
        // w -> (p,1)
        // b -> (n,1)
        if y.ndim() != 2 || x.ndim() != 2{ return Err(ModelError::TensorError(TensorError::InvalidShape("X and Y has to be a 2d tensor".to_string()))); }        
        if y.shape()[0] != x.shape()[0] { return Err(ModelError::TensorError(TensorError::InvalidShape("X and Y Tensors are of unequal length".to_string()))); } 
        if y.shape()[1] != 1{ return Err(ModelError::TensorError(TensorError::InvalidShape("Y has to be 2d tensor with 2nd dim being 1".to_string()))); } 
        self.x = Some(x);
        self.y = Some(y);
        Ok(self)
    }

    pub fn fit(self, epochs: usize) -> Result<Perceptron<T, Trained>, ModelError> {
        // x -> (n,p)
        // y -> (n,1)
        // w -> (p,1)
        // b -> (n,1)
        let x_data = self.x.as_ref().ok_or(ModelError::MissingData("X".to_string()))?;
        let y_data = self.y.as_ref().ok_or(ModelError::MissingData("Y".to_string()))?;
        let lr = T::from_f64(self.lr);
        let n = x_data.shape()[0];
        let p = x_data.shape()[1];
        let batch_size = self.batch_size.min(n);
        if n == 0 { return Err(ModelError::InvalidData("Empty training data".into()));}
        if self.batch_size == 0 {return Err(ModelError::InvalidData("Batch size must be positive".into()));}

        // Initialize weights
        let mut w = if self.include_bias { Tensor::<T>::zeros(&[p + 1, 1]) } else { Tensor::<T>::zeros(&[p, 1]) };

        let x_train = if self.include_bias {
            let b0 = Tensor::<T>::ones(&[n, 1]);
            Tensor::<T>::cat(&[&b0,x_data], 1)?
        } else { x_data.clone() };

        for _ in 0..epochs {
            for st in (0..n).step_by(batch_size){
                let ed = (st + batch_size).min(n);
                let bs = ed - st;
                let x_batch = x_train.narrow(0, st, bs)?;
                let y_batch = y_data.narrow(0, st, bs)?;
                let logits = x_batch.matmul(&w)?;
                let pred = logits.heavside()?;
                let errs = pred.sub(&y_batch)?;
                let grad = x_batch.t()?.matmul(&errs)?.div_scalar(T::from_f64(bs as f64))?;
                w = w.sub(&grad.mul_scalar(lr)?)?;
            }
        }
        let Perceptron { lr, x, y, include_bias, batch_size, .. } = self;
        Ok( Perceptron{lr,x,y,w: Some(w),include_bias,batch_size,_state: PhantomData})
    }
}

// Trained state
impl<T: Float> Perceptron<T, Trained> {
    pub fn predict(&self, x: &Tensor<T>) -> Result<Tensor<T>, ModelError> {
        let w = self.w.as_ref().ok_or(ModelError::MissingData("w".to_string()))?;
        // x -> (n,p)
        // y -> (n,1)
        // w -> (p,1)
        // b -> (n,1)
        if x.ndim() != 2 || x.shape()[1] != w.shape()[0] { return Err(ModelError::TensorError(TensorError::InvalidShape(format!("Expected shape with last dim {}, got {:?}", w.shape()[0], x.shape())))); }
        x.matmul(w).map_err(ModelError::TensorError)?.heavside().map_err(ModelError::TensorError)
    }

    pub fn weights(&self) -> &Tensor<T> { self.w.as_ref().expect("trained model must have weights") }
    
}

// =============================================RIDGE CLASSIFIER===============================================  

#[derive(Debug)]
pub struct RidgeClassifier<T: Float, S> {
    pub lr: f64,
    pub x: Option<Tensor<T>>,
    pub y: Option<Tensor<T>>,
    pub w: Option<Tensor<T>>,
    pub lambda: f64, 
    pub batch_size: usize,
    pub include_bias: bool,
    _state: PhantomData<S>,
}


// Configured state
impl<T: Float> RidgeClassifier<T, Configured> {

    pub fn init(lr: f64,lambda:f64, include_bias: bool,batch: Batch) -> Self {
        Self {lr,x: None,y: None,w: None,include_bias,_state: PhantomData,batch_size: match batch{Batch::MiniBatch(v) => v,Batch::NoBatch => usize::MAX,Batch::Stochastic => 1 },lambda}
    }

    pub fn set_data(mut self,x: Tensor<T>,y: Tensor<T>) -> Result<Self, ModelError> {
        // x -> (n,p)
        // y -> (n,1)
        // w -> (p,1)
        // b -> (n,1)
        if y.ndim() != 2 || x.ndim() != 2{ return Err(ModelError::TensorError(TensorError::InvalidShape("X and Y has to be a 2d tensor".to_string()))); }        
        if y.shape()[0] != x.shape()[0] { return Err(ModelError::TensorError(TensorError::InvalidShape("X and Y Tensors are of unequal length".to_string()))); } 
        if y.shape()[1] != 1{ return Err(ModelError::TensorError(TensorError::InvalidShape("Y has to be 2d tensor with 2nd dim being 1".to_string()))); } 
        self.x = Some(x);
        self.y = Some(y);
        Ok(self)
    }

    pub fn fit(self, epochs: usize) -> Result<RidgeClassifier<T, Trained>, ModelError> {
        // x -> (n,p)
        // y -> (n,1)
        // w -> (p,1)
        // b -> (n,1)
        let x_data = self.x.as_ref().ok_or(ModelError::MissingData("X".to_string()))?;
        let y_data = self.y.as_ref().ok_or(ModelError::MissingData("Y".to_string()))?;
        let lr = T::from_f64(self.lr);
        let n = x_data.shape()[0];
        let p = x_data.shape()[1];
        let batch_size = self.batch_size.min(n);

        if n == 0 { return Err(ModelError::InvalidData("Empty training data".into()));}
        if self.batch_size == 0 {return Err(ModelError::InvalidData("Batch size must be positive".into()));}

        // Initialize weights
        let mut w = if self.include_bias { Tensor::<T>::zeros(&[p + 1, 1]) } else { Tensor::<T>::zeros(&[p, 1]) };

        let x_train = if self.include_bias {
            let b0 = Tensor::<T>::ones(&[n, 1]);
            Tensor::<T>::cat(&[&b0,x_data], 1)?
        } else { x_data.clone() };

        for _ in 0..epochs {
            for st in (0..n).step_by(batch_size){
                let ed = (st + batch_size).min(n);
                let bs = ed - st;
                let x_batch = x_train.narrow(0, st, bs)?;
                let y_batch = y_data.narrow(0, st, bs)?;
                let logits = x_batch.matmul(&w)?;
                let pred = logits.sigmoid()?;
                let errs = pred.sub(&y_batch)?;

                let grad_data = x_batch.t()?.matmul(&errs)?.div_scalar(T::from_f64(bs as f64))?;
                let grad_reg = w.mul_scalar(T::from_f64(self.lambda))?;

                let grad_reg = if self.include_bias{
                    // Zero out the first row (bias term) of grad_reg
                    let zero_row = Tensor::<T>::zeros(&[1, 1]);
                    let other_rows = grad_reg.narrow(0, 1, grad_reg.shape()[0] - 1)?;
                    Tensor::<T>::cat(&[&zero_row, &other_rows], 0)?
                } else {
                    grad_reg
                };
                w = w.sub(&grad_data.add(&grad_reg)?.mul_scalar(lr)?)?;
            }
        }
        let RidgeClassifier { lr, x, y, include_bias, batch_size, lambda,..} = self;
        Ok(RidgeClassifier {lr,x,y,w: Some(w),include_bias,batch_size,_state: PhantomData,lambda})
    }
}

// Trained state
impl<T: Float> RidgeClassifier<T, Trained> {
    pub fn predict(&self, x: &Tensor<T>) -> Result<Tensor<T>, ModelError> {
        let w = self.w.as_ref().ok_or(ModelError::MissingData("w".to_string()))?;
        // x -> (n,p)
        // y -> (n,1)
        // w -> (p,1)
        // b -> (n,1)
        if x.ndim() != 2 || x.shape()[1] != w.shape()[0] { return Err(ModelError::TensorError(TensorError::InvalidShape(format!("Expected shape with last dim {}, got {:?}", w.shape()[0], x.shape())))); }
        x.matmul(w).map_err(ModelError::TensorError)?.sigmoid().map_err(ModelError::TensorError)
    }

    pub fn weights(&self) -> &Tensor<T> { self.w.as_ref().expect("trained model must have weights") }
}


// =============================================LASSO CLASSIFIER===============================================  

#[derive(Debug)]
pub struct LassoClassifier<T: Float, S> {
    pub lr: f64,
    pub x: Option<Tensor<T>>,
    pub y: Option<Tensor<T>>,
    pub w: Option<Tensor<T>>,
    pub lambda: f64, 
    pub batch_size: usize,
    pub include_bias: bool,
    _state: PhantomData<S>,
}


// Configured state
impl<T: Float> LassoClassifier<T, Configured> {

    pub fn init(lr: f64,lambda:f64, include_bias: bool,batch: Batch) -> Self {
        Self {lr,x: None,y: None,w: None,include_bias,_state: PhantomData,batch_size: match batch{Batch::MiniBatch(v) => v,Batch::NoBatch => usize::MAX,Batch::Stochastic => 1 },lambda}
    }

    pub fn set_data(mut self,x: Tensor<T>,y: Tensor<T>) -> Result<Self, ModelError> {
        // x -> (n,p)
        // y -> (n,1)
        // w -> (p,1)
        // b -> (n,1)
        if y.ndim() != 2 || x.ndim() != 2{ return Err(ModelError::TensorError(TensorError::InvalidShape("X and Y has to be a 2d tensor".to_string()))); }        
        if y.shape()[0] != x.shape()[0] { return Err(ModelError::TensorError(TensorError::InvalidShape("X and Y Tensors are of unequal length".to_string()))); } 
        if y.shape()[1] != 1{ return Err(ModelError::TensorError(TensorError::InvalidShape("Y has to be 2d tensor with 2nd dim being 1".to_string()))); } 
        self.x = Some(x);
        self.y = Some(y);
        Ok(self)
    }

    pub fn fit(self, epochs: usize) -> Result<LassoClassifier<T, Trained>, ModelError> {
        // x -> (n,p)
        // y -> (n,1)
        // w -> (p,1)
        // b -> (n,1)
        let x_data = self.x.as_ref().ok_or(ModelError::MissingData("X".to_string()))?;
        let y_data = self.y.as_ref().ok_or(ModelError::MissingData("Y".to_string()))?;
        let lr = T::from_f64(self.lr);
        let n = x_data.shape()[0];
        let p = x_data.shape()[1];
        let batch_size = self.batch_size.min(n);

        if n == 0 { return Err(ModelError::InvalidData("Empty training data".into()));}
        if self.batch_size == 0 {return Err(ModelError::InvalidData("Batch size must be positive".into()));}

        // Initialize weights
        let mut w = if self.include_bias { Tensor::<T>::zeros(&[p + 1, 1]) } else { Tensor::<T>::zeros(&[p, 1]) };

        let x_train = if self.include_bias {
            let b0 = Tensor::<T>::ones(&[n, 1]);
            Tensor::<T>::cat(&[&b0,x_data], 1)?
        } else { x_data.clone() };

        for _ in 0..epochs {
            for st in (0..n).step_by(batch_size){
                let ed = (st + batch_size).min(n);
                let bs = ed - st;
                let x_batch = x_train.narrow(0, st, bs)?;
                let y_batch = y_data.narrow(0, st, bs)?;
                let logits = x_batch.matmul(&w)?;
                let pred = logits.sigmoid()?;
                let errs = pred.sub(&y_batch)?;

                let grad_data = x_batch.t()?.matmul(&errs)?.div_scalar(T::from_f64(bs as f64))?;
                let grad_reg = w.sign()?.mul_scalar(T::from_f64(self.lambda))?;

                let grad_reg = if self.include_bias{
                    // Zero out the first row (bias term) of grad_reg
                    let zero_row = Tensor::<T>::zeros(&[1, 1]);
                    let other_rows = grad_reg.narrow(0, 1, grad_reg.shape()[0] - 1)?;
                    Tensor::<T>::cat(&[&zero_row, &other_rows], 0)?
                } else {
                    grad_reg
                };
                w = w.sub(&grad_data.add(&grad_reg)?.mul_scalar(lr)?)?;
            }
        }
        let LassoClassifier { lr, x, y, include_bias, batch_size, lambda,..} = self;
        Ok(LassoClassifier {lr,x,y,w: Some(w),include_bias,batch_size,_state: PhantomData,lambda})
    }
}

// Trained state
impl<T: Float> LassoClassifier<T, Trained> {
    pub fn predict(&self, x: &Tensor<T>) -> Result<Tensor<T>, ModelError> {
        let w = self.w.as_ref().ok_or(ModelError::MissingData("w".to_string()))?;
        // x -> (n,p)
        // y -> (n,1)
        // w -> (p,1)
        // b -> (n,1)
        if x.ndim() != 2 || x.shape()[1] != w.shape()[0] { return Err(ModelError::TensorError(TensorError::InvalidShape(format!("Expected shape with last dim {}, got {:?}", w.shape()[0], x.shape())))); }
        x.matmul(w).map_err(ModelError::TensorError)?.sigmoid().map_err(ModelError::TensorError)
    }

    pub fn weights(&self) -> &Tensor<T> { self.w.as_ref().expect("trained model must have weights") }
}


// =============================================ELASTICNET CLASSIFIER===============================================  

#[derive(Debug)]
pub struct ElasticNetClassifier<T: Float, S> {
    pub lr: f64,
    pub x: Option<Tensor<T>>,
    pub y: Option<Tensor<T>>,
    pub w: Option<Tensor<T>>,
    pub l1: f64, 
    pub l2: f64,
    pub batch_size: usize,
    pub include_bias: bool,
    _state: PhantomData<S>,
}


// Configured state
impl<T: Float> ElasticNetClassifier<T, Configured> {

    pub fn init(lr: f64,l1:f64,l2:f64,include_bias: bool,batch: Batch) -> Self {
        Self {lr,x: None,y: None,w: None,include_bias,_state: PhantomData,batch_size: match batch{Batch::MiniBatch(v) => v,Batch::NoBatch => usize::MAX,Batch::Stochastic => 1 },l1,l2}
    }

    pub fn set_data(mut self,x: Tensor<T>,y: Tensor<T>) -> Result<Self, ModelError> {
        // x -> (n,p)
        // y -> (n,1)
        // w -> (p,1)
        // b -> (n,1)
        if y.ndim() != 2 || x.ndim() != 2{ return Err(ModelError::TensorError(TensorError::InvalidShape("X and Y has to be a 2d tensor".to_string()))); }        
        if y.shape()[0] != x.shape()[0] { return Err(ModelError::TensorError(TensorError::InvalidShape("X and Y Tensors are of unequal length".to_string()))); } 
        if y.shape()[1] != 1{ return Err(ModelError::TensorError(TensorError::InvalidShape("Y has to be 2d tensor with 2nd dim being 1".to_string()))); } 
        self.x = Some(x);
        self.y = Some(y);
        Ok(self)
    }

    pub fn fit(self, epochs: usize) -> Result<ElasticNetClassifier<T, Trained>, ModelError> {
        // x -> (n,p)
        // y -> (n,1)
        // w -> (p,1)
        // b -> (n,1)
        let x_data = self.x.as_ref().ok_or(ModelError::MissingData("X".to_string()))?;
        let y_data = self.y.as_ref().ok_or(ModelError::MissingData("Y".to_string()))?;
        let lr = T::from_f64(self.lr);
        let n = x_data.shape()[0];
        let p = x_data.shape()[1];
        let batch_size = self.batch_size.min(n);

        if n == 0 { return Err(ModelError::InvalidData("Empty training data".into()));}
        if self.batch_size == 0 {return Err(ModelError::InvalidData("Batch size must be positive".into()));}

        // Initialize weights
        let mut w = if self.include_bias { Tensor::<T>::zeros(&[p + 1, 1]) } else { Tensor::<T>::zeros(&[p, 1]) };

        let x_train = if self.include_bias {
            let b0 = Tensor::<T>::ones(&[n, 1]);
            Tensor::<T>::cat(&[&b0,x_data], 1)?
        } else { x_data.clone() };

        for _ in 0..epochs {
            for st in (0..n).step_by(batch_size){
                let ed = (st + batch_size).min(n);
                let bs = ed - st;
                let x_batch = x_train.narrow(0, st, bs)?;
                let y_batch = y_data.narrow(0, st, bs)?;
                let logits = x_batch.matmul(&w)?;
                let pred = logits.sigmoid()?;
                let errs = pred.sub(&y_batch)?;

                let grad_data = x_batch.t()?.matmul(&errs)?.div_scalar(T::from_f64(bs as f64))?;
                let grad_l1 = w.sign()?.mul_scalar(T::from_f64(self.l1))?;
                let grad_l2= w.mul_scalar(T::from_f64(self.l2))?;

                let grad_l1 = if self.include_bias{
                    // Zero out the first row (bias term) of grad_reg
                    let zero_row = Tensor::<T>::zeros(&[1, 1]);
                    let other_rows = grad_l1.narrow(0, 1, grad_l1.shape()[0] - 1)?;
                    Tensor::<T>::cat(&[&zero_row, &other_rows], 0)?
                } else {
                    grad_l1
                };

                let grad_l2 = if self.include_bias{
                    // Zero out the first row (bias term) of grad_reg
                    let zero_row = Tensor::<T>::zeros(&[1, 1]);
                    let other_rows = grad_l2.narrow(0, 1, grad_l2.shape()[0] - 1)?;
                    Tensor::<T>::cat(&[&zero_row, &other_rows], 0)?
                } else {
                    grad_l2
                };

                w = w.sub(&grad_data.add(&grad_l1.add(&grad_l2)?)?.mul_scalar(lr)?)?;
            }
        }
        let ElasticNetClassifier { lr, x, y, include_bias, batch_size, l1,l2,..} = self;
        Ok(ElasticNetClassifier {lr,x,y,w: Some(w),include_bias,batch_size,_state: PhantomData,l1,l2})
    }
}

// Trained state
impl<T: Float> ElasticNetClassifier<T, Trained> {
    pub fn predict(&self, x: &Tensor<T>) -> Result<Tensor<T>, ModelError> {
        let w = self.w.as_ref().ok_or(ModelError::MissingData("w".to_string()))?;
        // x -> (n,p)
        // y -> (n,1)
        // w -> (p,1)
        // b -> (n,1)
        if x.ndim() != 2 || x.shape()[1] != w.shape()[0] { return Err(ModelError::TensorError(TensorError::InvalidShape(format!("Expected shape with last dim {}, got {:?}", w.shape()[0], x.shape())))); }
        x.matmul(w).map_err(ModelError::TensorError)?.sigmoid().map_err(ModelError::TensorError)
    }

    pub fn weights(&self) -> &Tensor<T> { self.w.as_ref().expect("trained model must have weights") }
}


}
```

### `src/crates/MachineLearnModels/src/clustering.rs`

- 22,775 bytes; 632 lines; SHA-256 `b8641c85f2cb85600aa87be30336451e338bf4181853eec99bd97bd2e9e34d42`.

```rust
pub mod Clustering{
    use std::{error::Error, marker::PhantomData};
    use Tensors::{dtype::Float, tensor::{Tensor, deref_as_f64}};
    use rand::seq::SliceRandom;
    use crate::{common::euclid_dist, errors::ModelError};

#[derive(Debug,Clone)]
pub struct KnnConfig{
   pub k: usize,
   pub metric: Metric,
   pub init: InitMethod
}

#[derive(Debug,Clone)]
pub enum Metric{
    Manhatten,
    Euclidien,
    Minkowski(f64),
    Chebyshev,
    Pdim(f64),
}

#[derive(Debug,Clone,Copy)]
pub enum InitMethod{
    Starting,
    Ending,
    Random,
    PartitionedMedian
}

pub fn ClusteringInitMethod<T:Float>(x:InitMethod, data: &Tensor<T>, k:usize) -> Result<Vec<Vec<T>>,ModelError>{
    if data.ndim() != 2 {return Err(ModelError::InvalidData("Data must be 2-dimensional".into()));}
    let n = data.shape()[0];
    let p = data.shape()[1];
    if n < k {return Err(ModelError::InvalidData("Number of samples must be at least k".into()));}
    let data_vec = data.to_vec().map_err(|e| ModelError::ConceptError(e.to_string()))?;
    match x{
        InitMethod::Starting => {
            let mut centroids = Vec::with_capacity(k);
            for i in 0..k {
                let start = i * p;
                centroids.push(data_vec[start..start+p].to_vec());
            }
            Ok(centroids)
        },
        InitMethod::Ending => {
            let mut centroids = Vec::with_capacity(k);
            for i in 0..k {
                let idx = n - k + i;
                let start = idx * p;
                centroids.push(data_vec[start..start+p].to_vec());
            }
            Ok(centroids)
        },
        InitMethod::Random => {
            let mut rng = rand::thread_rng();
            let mut indices: Vec<usize> = (0..n).collect();
            indices.shuffle(&mut rng);
            let mut centroids = Vec::with_capacity(k);
            for i in 0..k {
                let idx = indices[i];
                let start = idx * p;
                centroids.push(data_vec[start..start+p].to_vec());
            }
            Ok(centroids)
        },
        InitMethod::PartitionedMedian => {
            let step = n / k;
            let mut centroids = Vec::with_capacity(k);
            for i in 0..k {
                let idx = i * step;
                let start = idx * p;
                centroids.push(data_vec[start..start+p].to_vec());
            }
            Ok(centroids)
        },
    }
}


pub fn dist<T:Float>(v1: &Vec<T>,v2: &Vec<T>,cfg: &KnnConfig) -> f64{
    let (v1,v2) = (deref_as_f64(v1),deref_as_f64(v2));
    match cfg.metric{
        Metric::Minkowski(v) | Metric::Pdim(v) => pdim(&v1, &v2, v),
        Metric::Euclidien => pdim(&v1, &v2, 2.0),
        Metric::Chebyshev => pdim(&v1, &v2, f64::INFINITY),
        Metric::Manhatten => pdim(&v1, &v2, 1.0)
    }
}

pub fn pdim<T:Float>(v1: &Vec<T>,v2: &Vec<T>,p:f64) -> T{
    match p{
        1.0 => v1.iter().zip(v2.iter()).fold(T::zero(),|acc, (v1,v2)| acc + (*v1-*v2).abs()),
        2.0 => v1.iter().zip(v2.iter()).fold(T::zero(),|acc, (v1,v2)| acc + (*v1-*v2).powf(T::from_f64(2.0))),
        f64::INFINITY => v1.iter().zip(v2.iter()).map(|(a,b)| (*a-*b).abs()).max_by(|a,b| a.partial_cmp(b).unwrap_or(std::cmp::Ordering::Equal)).unwrap_or(T::zero()),
        _ => v1.iter().zip(v2.iter()).fold(T::zero(),|acc,(a,b)| { acc + (*a- *b).abs().powf(T::from_f64(p))}).powf(T::from_f64(1.0/p))
    }
}

// ============================================== KMEANS ========================================================

#[derive(Debug,Clone)]
pub struct KMeans<T: Float>{
    cfg: KMeansConfig<T>,
    centroids: Option<Vec<Vec<T>>>,
}

#[derive(Debug,Clone)]
pub struct KMeansConfig<T: Float>{
    pub k: usize,
    pub max_iter: usize,
    pub tolerance: T,
    pub init: InitMethod,
}

impl<T: Float> Default for KMeansConfig<T> {
    fn default() -> Self { Self {k: 3,max_iter: 100,tolerance: T::from_f64(1e-4),init: InitMethod::Random} }
}

impl<T: Float + std::iter::Sum> KMeans<T> {
    pub fn new(config: KMeansConfig<T>) -> Self {Self { cfg: config, centroids: None }}

    pub fn fit(&mut self, x: &Tensor<T>) -> Result<(), ModelError> {
        if x.ndim() != 2 { return Err(ModelError::InvalidData("X must be 2-dimensional".into())); }
        let n = x.shape()[0];
        let p = x.shape()[1];
        let data = x.to_vec().map_err(|e| ModelError::ConceptError(e.to_string()))?;
        let rows: Vec<Vec<T>> = (0..n).map(|i| data[i * p..(i + 1) * p].to_vec()).collect();
        let mut centroids = ClusteringInitMethod(self.cfg.init, x, self.cfg.k)?;
        for _ in 0..self.cfg.max_iter {
            let mut clusters: Vec<Vec<usize>> = vec![vec![]; self.cfg.k];
            for (idx, row) in rows.iter().enumerate() {
                let mut best_cluster = 0;
                let mut best_dist = T::from_f64(f64::MAX);
                for (i, centroid) in centroids.iter().enumerate() {
                    let d = euclid_dist(row, centroid);
                    if d < best_dist {
                        best_dist = d;
                        best_cluster = i;
                    }
                }
                clusters[best_cluster].push(idx);
            }

            let mut new_centroids = centroids.clone();
            for (cluster_idx, cluster) in clusters.iter().enumerate() {
                if cluster.is_empty() { continue; }
                // Mean of the values in each cluster to decide new centroids
                for feat in 0..p { new_centroids[cluster_idx][feat] =  cluster.iter().map(|&idx| rows[idx][feat]).sum::<T>() / T::from_f64(cluster.len() as f64); }
            }
            // Check converg 
            let max_shift = centroids.iter().zip(new_centroids.iter()).map(|(old, new)| euclid_dist(old, new)).fold(T::zero(), |acc, d| if d > acc { d } else { acc });
            centroids = new_centroids;
            if max_shift < self.cfg.tolerance { break; }
        }
        self.centroids = Some(centroids);
        Ok(())
    }

    pub fn predict(&self, x: &Tensor<T>) -> Result<Vec<usize>,ModelError> {
        let centroids = self.centroids.as_ref().ok_or("Model not fitted").map_err(|x| ModelError::ConceptError(x.into()))?;
        let n = x.shape()[0];
        let p = x.shape()[1];
        let data = x.to_vec().map_err(|e| ModelError::ConceptError(e.to_string()))?;
        let rows: Vec<Vec<T>> = (0..n).map(|i| data[i * p..(i + 1) * p].to_vec()).collect();
        let mut ret = Vec::with_capacity(n);
        for row in rows.iter() {
            let mut best_cluster = 0;
            let mut best_dist = T::from_f64(f64::MAX);
            for (i, centroid) in centroids.iter().enumerate() {
                let d = euclid_dist(row, centroid);
                if d < best_dist {
                    best_dist = d;
                    best_cluster = i;
                }
            }
            ret.push(best_cluster);
        }
        Ok(ret)
    }

    pub fn fit_predict(&mut self, x: &Tensor<T>) -> Result<Vec<usize>,ModelError> {
        self.fit(x)?;
        self.predict(x)
    }

    pub fn centroids(&self) -> Option<&Vec<Vec<T>>> { self.centroids.as_ref() }

}

// ============================================== DBSCAN ========================================================
// Core,border and noise pts
// Mark in a set 
// Then density connection

#[derive(Debug,Clone)]
pub struct DBSCAN<T: Float> {
    eps: T,
    min: usize,
    labels: Option<Vec<i32>>,
}

#[derive(Debug,Clone)]
pub struct DBSCANConfig<T: Float> {
    pub eps: T,
    pub min: usize,
}

impl<T: Float> Default for DBSCANConfig<T> {
    fn default() -> Self { Self {eps: T::from_f64(0.5),min: 5} }
}

impl<T: Float> DBSCAN<T> {
    pub fn new(config: DBSCANConfig<T>) -> Self { Self { eps: config.eps, min: config.min, labels: None} }

    pub fn fit(&mut self, x: &Tensor<T>) -> Result<(), ModelError> {
        if x.ndim() != 2 { return Err(ModelError::InvalidData("X must be 2-dimensional".into())); }
        let n = x.shape()[0];
        let p = x.shape()[1];
        let data = x.to_vec()?;
        let rows: Vec<Vec<T>> = (0..n).map(|i| data[i * p..(i + 1) * p].to_vec()).collect();
        let mut labels = vec![0i32; n];
        let mut cluster_id = 0;
        for i in 0..n {
            if labels[i] != 0 { continue; }
            let neighbors = self.region_query(&rows, i);
            if neighbors.len() < self.min { labels[i] = -1;} // Noise 
            else { self.expand_cluster(&rows, &mut labels, i, &neighbors, &mut cluster_id); }
        }
        self.labels = Some(labels);
        Ok(())
    }

    pub fn fit_predict(&mut self, x: &Tensor<T>) -> Result<Vec<i32>,ModelError> {
        self.fit(x)?;
        Ok(self.labels.clone().unwrap())
    }

    pub fn labels(&self) -> Option<&Vec<i32>> { self.labels.as_ref() }

    fn region_query(&self, rows: &[Vec<T>], point_idx: usize) -> Vec<usize> {
        let mut neighbors = Vec::new();
        for (i, row) in rows.iter().enumerate() {
            if euclid_dist(&rows[point_idx], row) <= self.eps { neighbors.push(i); }
        }
        neighbors
    }

    // Made using AI
    fn expand_cluster(&self,rows: &[Vec<T>],labels: &mut [i32],point_idx: usize,neighbors: &[usize],cluster_id: &mut i32) {
        *cluster_id += 1;
        labels[point_idx] = *cluster_id;
        let mut seed_queue: Vec<usize> = neighbors.to_vec();
        while let Some(curr_idx) = seed_queue.pop() {
            if labels[curr_idx] == -1 { labels[curr_idx] = *cluster_id; }
            if labels[curr_idx] != 0 { continue; }
            labels[curr_idx] = *cluster_id;
            let current_neighbors = self.region_query(rows, curr_idx);
            if current_neighbors.len() >= self.min { seed_queue.extend(current_neighbors); }
        }
    }

}

// ========================================== Hierarchical Clustering ========================================================


#[derive(Debug)]
pub struct HierarchicalClustering<T: Float> {
    n_clusters: usize,
    linkage: Linkage,
    labels: Option<Vec<usize>>,
    _phantom: PhantomData<T>
}

#[derive(Debug,Clone)]
pub enum Linkage {
    Single,
    Complete,
    Average,
    Ward,
}

#[derive(Debug)]
pub struct HierarchicalConfig<T: Float> {
    pub n_clusters: usize,
    pub linkage: Linkage,
    _phantom: PhantomData<T>
}

impl<T: Float> Default for HierarchicalConfig<T> {
    fn default() -> Self { Self {n_clusters: 2,linkage: Linkage::Average,_phantom:PhantomData} }
}

impl<T: Float> HierarchicalClustering<T> {
    pub fn new(config: HierarchicalConfig<T>) -> Self { Self {n_clusters: config.n_clusters,linkage: config.linkage,labels: None,_phantom:PhantomData} }

    pub fn fit(&mut self, x: &Tensor<T>) -> Result<(), ModelError> {
        if x.ndim() != 2 { return Err(ModelError::InvalidData("X must be 2-dimensional".into())); }
        let n = x.shape()[0];
        let p = x.shape()[1];
        let data = x.to_vec()?;
        let rows: Vec<Vec<T>> = (0..n).map(|i| data[i * p..(i + 1) * p].to_vec()).collect();
        let mut labels = vec![0usize; n];
        let mut clusters: Vec<Vec<usize>> = (0..n).map(|i| vec![i]).collect();

        while clusters.len() > self.n_clusters {
            let (best_i, best_j) = self.find_closest_clusters(&rows, &clusters)?;
            let merged = clusters[best_i].iter().chain(clusters[best_j].iter()).copied().collect();
            clusters.remove(best_j.max(best_i));
            clusters.remove(best_i.min(best_j));
            clusters.push(merged);
        }

        for (cluster_id, cluster) in clusters.iter().enumerate() {
            for &idx in cluster {labels[idx] = cluster_id;}
        }

        self.labels = Some(labels);
        Ok(())
    }

    pub fn fit_predict(&mut self, x: &Tensor<T>) -> Result<Vec<usize>,ModelError> {
        self.fit(x)?;
        Ok(self.labels.clone().unwrap())
    }

    pub fn labels(&self) -> Option<&Vec<usize>> { self.labels.as_ref() }

    fn find_closest_clusters(&self, rows: &[Vec<T>], clusters: &[Vec<usize>]) -> Result<(usize, usize), ModelError> {
        let mut best_dist = T::from_f64(f64::MAX);
        let mut best_pair = (0, 0);
        for i in 0..clusters.len() {
            for j in (i + 1)..clusters.len() {
                let dist = self.cluster_dist(rows, &clusters[i], &clusters[j]);
                if dist < best_dist {
                    best_dist = dist;
                    best_pair = (i, j);
                }
            }
        }
        Ok(best_pair)
    }

    fn cluster_dist(&self, rows: &[Vec<T>], cluster1: &[usize], cluster2: &[usize]) -> T {
        match self.linkage {
            Linkage::Single => {
                let mut min_dist = T::from_f64(f64::MAX);
                for &i in cluster1 {
                    for &j in cluster2 {
                        let d = euclid_dist(&rows[i], &rows[j]);
                        if d < min_dist { min_dist = d; }
                    }
                }
                min_dist
            }
            Linkage::Complete => {
                let mut max_dist = T::zero();
                for &i in cluster1 {
                    for &j in cluster2 {
                        let d = euclid_dist(&rows[i], &rows[j]);
                        if d > max_dist  {max_dist = d; }
                    }
                }
                max_dist
            }
            Linkage::Average => {
                let mut sum = T::zero();
                let mut count = 0usize;
                for &i in cluster1 {
                    for &j in cluster2 {
                        sum += euclid_dist(&rows[i], &rows[j]);
                        count += 1;
                    }
                }
                sum / T::from_f64(count as f64)
            }
            Linkage::Ward => {
            // dist(c1,c2)^2 * (l1*l2)/(l1+l2)
                let c1 = self.centroid(rows, cluster1);
                let c2 = self.centroid(rows, cluster2);
                let n1 = cluster1.len() as f64;
                let n2 = cluster2.len() as f64;
                let dist = euclid_dist(&c1, &c2);
                dist * dist * T::from_f64((n1 * n2) / (n1 + n2))
            }
        }
    }

    fn centroid(&self, rows: &[Vec<T>], cluster: &[usize]) -> Vec<T> {
        let p = rows[0].len();
        let mut centroid = vec![T::zero(); p];        
        for &idx in cluster {
            for (i, &val) in rows[idx].iter().enumerate() { centroid[i] += val;}
        }        
        for k in 0..p { centroid[k] /= T::from_f64(cluster.len() as f64); }
        centroid
    }

}



// ========================================== GMM Clustering ========================================================

// Gaussian Mixture Model
#[derive(Debug,Clone)]
pub struct GaussianMixture<T: Float> {
    n_components: usize,
    max_iter: usize,
    tolerance: T,
    weights: Option<Vec<T>>,
    means: Option<Vec<Vec<T>>>,
    covariances: Option<Vec<Vec<T>>>,
    responsibilities: Option<Vec<Vec<T>>>,
}

#[derive(Debug,Clone)]
pub struct GMMConfig<T: Float> {
    pub n_components: usize,
    pub max_iter: usize,
    pub tolerance: T,
}

impl<T: Float> Default for GMMConfig<T> {
    fn default() -> Self { Self { n_components: 2, max_iter: 100, tolerance: T::from_f64(1e-4) } }
}

impl<T: Float + std::iter::Sum> GaussianMixture<T> {
    pub fn new(config: GMMConfig<T>) -> Self { Self {n_components: config.n_components,max_iter: config.max_iter,tolerance: config.tolerance,weights: None,means: None,covariances: None,responsibilities: None} }

    pub fn fit(&mut self, x: &Tensor<T>) -> Result<(),ModelError> {
        if x.ndim() != 2 { return Err(ModelError::InvalidData("X must be 2-dimensional".into())); }
        let n = x.shape()[0];
        let p = x.shape()[1];
        let data = x.to_vec()?;
        let rows: Vec<Vec<T>> = (0..n).map(|i| data[i * p..(i + 1) * p].to_vec()).collect();

        // Initialize parameters
        self.initialize_parameters(&rows, p)?;

        for _ in 0..self.max_iter {
            let old_log_likelihood = self.log_likelihood(&rows)?;
            
            // E-step
            self.e_step(&rows)?;
            
            // M-step
            self.m_step(&rows)?;
            
            let new_log_likelihood = self.log_likelihood(&rows)?;
            
            if (old_log_likelihood - new_log_likelihood).abs() < self.tolerance {
                break;
            }
        }

        Ok(())
    }

    pub fn predict(&self, x: &Tensor<T>) -> Result<Vec<usize>,ModelError> {
        let n = x.shape()[0];
        let p = x.shape()[1];
        let data = x.to_vec()?;
        let rows: Vec<Vec<T>> = (0..n).map(|i| data[i * p..(i + 1) * p].to_vec()).collect();

        let mut predictions = Vec::with_capacity(n);
        for row in rows.iter() {
            let mut best_component = 0;
            let mut best_prob = T::zero();
            
            for (k, weight) in self.weights.as_ref().unwrap().iter().enumerate() {
                let mean = &self.means.as_ref().unwrap()[k];
                let prob = *weight * self.gaussian_pdf(row, mean, &self.covariances.as_ref().unwrap()[k]);
                if prob > best_prob {
                    best_prob = prob;
                    best_component = k;
                }
            }
            predictions.push(best_component);
        }
        
        Ok(predictions)
    }

    pub fn fit_predict(&mut self, x: &Tensor<T>) -> Result<Vec<usize>, ModelError> {
        self.fit(x)?;
        self.predict(x)
    }

    fn initialize_parameters(&mut self, rows: &[Vec<T>], p: usize) -> Result<(), ModelError> {
        let n = rows.len();
        self.weights = Some(vec![T::from_f64(1.0 / self.n_components as f64); self.n_components]); // sum(wi) = 1
        
        let mut means = Vec::with_capacity(self.n_components);
        for k in 0..self.n_components {
            let idx = (k * n / self.n_components) % n;
            means.push(rows[idx].clone());
        }
        self.means = Some(means);
        
        // Initialize covariances as 1s 
        let mut covariances = Vec::with_capacity(self.n_components);
        for _ in 0..self.n_components {
            covariances.push(vec![T::one(); p]);
        }
        self.covariances = Some(covariances);
        
        Ok(())
    }

    fn e_step(&mut self, rows: &[Vec<T>]) -> Result<(),ModelError> {
        // wx * N(mu,sigma,x) / sumation( wi * N(mu,sigma,i) )

        let n = rows.len();
        let mut responsibilities = vec![vec![T::zero(); self.n_components]; n];
        for (i, row) in rows.iter().enumerate() {
            let mut sum = T::zero();
            for k in 0..self.n_components {
                let weight = self.weights.as_ref().unwrap()[k];
                let mean = &self.means.as_ref().unwrap()[k];
                let cov = &self.covariances.as_ref().unwrap()[k];
                responsibilities[i][k] = weight * self.gaussian_pdf(row, mean, cov);
                sum += responsibilities[i][k];
            }
            
            if sum > T::zero() {
                for k in 0..self.n_components { responsibilities[i][k] /= sum; }
            }
        }
        self.responsibilities = Some(responsibilities);
        Ok(())
    }

    fn m_step(&mut self, rows: &[Vec<T>]) -> Result<(), ModelError> {
        let n = rows.len();
        let p = rows[0].len();
        let responsibilities = self.responsibilities.as_ref().unwrap();
        
        // Update weights
        let mut new_weights = vec![T::zero(); self.n_components];
        for k in 0..self.n_components {
            let sum: T = responsibilities.iter().map(|r| r[k]).sum();
            new_weights[k] = sum / T::from_f64(n as f64);
        }
        self.weights = Some(new_weights);
        
        // Update means
        let mut new_means = vec![vec![T::zero(); p]; self.n_components];
        for k in 0..self.n_components {
            let mut sum = T::zero();
            for (i, row) in rows.iter().enumerate() {
                let resp = responsibilities[i][k];
                for (feat_idx, &val) in row.iter().enumerate() {
                    new_means[k][feat_idx] = new_means[k][feat_idx] + resp * val;
                }
                sum = sum + resp;
            }
            
            if sum > T::zero() {
                for feat in 0..p {
                    new_means[k][feat] = new_means[k][feat] / sum;
                }
            }
        }
        self.means = Some(new_means);
        
        // Update covariances (simplified diagonal)
        let mut new_covariances = vec![vec![T::zero(); p]; self.n_components];
        for k in 0..self.n_components {
            let mut sum = T::zero();
            for (i, row) in rows.iter().enumerate() {
                let resp = responsibilities[i][k];
                for feat in 0..p {
                    let diff = row[feat] - self.means.as_ref().unwrap()[k][feat];
                    new_covariances[k][feat] = new_covariances[k][feat] + resp * diff * diff;
                }
                sum = sum + resp;
            }
            
            if sum > T::zero() {
                for feat in 0..p {
                    new_covariances[k][feat] = new_covariances[k][feat] / sum;
                }
            }
        }
        self.covariances = Some(new_covariances);
        
        Ok(())
    }

    fn gaussian_pdf(&self, x: &[T], mean: &[T], cov: &[T]) -> T {
        // multivariate gaussian pdf = e^(-0.5 * (x - mean)^2 / cov)/(2*pi)^n/2 * det^0.5
        // det = diagonal mat with covbariance (each dim is assumed independent)
        let n = x.len();
        let mut exp = T::zero();
        
        for i in 0..n {
            let diff = x[i] - mean[i];
            exp += (diff * diff) / (cov[i] + T::from_f64(1e-10));
        }
        
        exp *= -T::from_f64(0.5);
        
        let mut det = T::one();
        for i in 0..n {
            det *= cov[i] + T::from_f64(1e-10);
        }
        
        let norm = T::from_f64((2.0 * std::f64::consts::PI).powf(n as f64/2.0)) * det.sqrt();
        exp.exp() / norm
    }

    // sumation(log(wi * N(mui,vari,i)))
    fn log_likelihood(&self, rows: &[Vec<T>]) -> Result<T, ModelError> {
        let mut log_likelihood = T::zero();
        for row in rows.iter() {
            let mut sample_prob = T::zero();
            for k in 0..self.n_components {
                let weight = self.weights.as_ref().unwrap()[k];
                let mean = &self.means.as_ref().unwrap()[k];
                let cov = &self.covariances.as_ref().unwrap()[k];
                sample_prob += weight * self.gaussian_pdf(row, mean, cov);
            }
            log_likelihood += sample_prob.ln();
        }
        
        Ok(log_likelihood)
    }

}
}
```

### `src/crates/MachineLearnModels/src/common.rs`

- 433 bytes; 23 lines; SHA-256 `dee1516685be08e65c5f2624750571429db1658a22bcf030ac9cb39d5a0030bf`.

```rust
use Tensors::dtype::Float;

pub struct Configured;
pub struct Trained;

#[derive(Debug)]
pub enum Batch{
    Stochastic,
    MiniBatch(usize),
    NoBatch,
}

#[derive(Debug)]
pub enum Regularisation{
    L1(f64),
    L2(f64),
    Ridge(f64),
    Lasso(f64),
    ElastiNet(f64,f64)
}


pub fn euclid_dist<T:Float>(v1: &[T], v2: &[T]) -> T { v1.iter().zip(v2.iter()).fold(T::zero(), |acc, (a, b)| acc + (*a - *b) * (*a - *b)).sqrt() }
```

### `src/crates/MachineLearnModels/src/Ensembles/classifier.rs`

- 0 bytes; 0 lines; SHA-256 `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.

```rust

```

### `src/crates/MachineLearnModels/src/Ensembles/common.rs`

- 175 bytes; 14 lines; SHA-256 `0a95e36fa67fc72fcbc539506117c52deb336ebf0b68d45007c0c2ab42f75a34`.

```rust
#[derive(Debug,Clone)]
pub enum Voting{
    Hard,
    Soft
}

#[derive(Debug,Clone)]
pub enum Sampling{
    Bagging,
    Pasting,
}

pub struct Configured;
pub struct Trained;
```

### `src/crates/MachineLearnModels/src/Ensembles/mod.rs`

- 70 bytes; 4 lines; SHA-256 `22666d9d5bb1a5720f9d1a14d66b44d10a517aa5b09227307f8fd7b27fa73066`.

```rust
pub mod classifier;
pub mod regressor;
pub mod Voting;
pub mod common;
```

### `src/crates/MachineLearnModels/src/Ensembles/regressor.rs`

- 4,295 bytes; 95 lines; SHA-256 `3d8f6af1db5fc1e89a222846bd5e4b448c3d6ee471b9916961a9363b9f0e55b7`.

```rust
use std::marker::PhantomData;

use Tensors::{dtype::Float, tensor::Tensor};
use rand::{seq::SliceRandom, Rng};

use crate::{
    Ensembles::common::{Configured, Sampling, Trained},
    errors::ModelError,
    Trees::{DecisionTreeRegressor, DecisionTreeRegressorModel, RegressorTreeConfig},
};

pub struct RandomForest<T: Float, S> {
    n: usize,
    split: Sampling,
    x: Option<Tensor<T>>,
    y: Option<Tensor<T>>,
    config: RegressorTreeConfig<T>,
    trees: Vec<DecisionTreeRegressorModel<T>>,
    _phantom: PhantomData<S>,
}

impl<T: Float> Default for RandomForest<T, Configured> {
    fn default() -> Self { Self {n: 10,split: Sampling::Bagging,x: None,y: None,config: RegressorTreeConfig::default(),trees: Vec::new(),_phantom: PhantomData} }
}

impl<T: Float> RandomForest<T, Configured> {
    pub fn new(n: usize, split: Option<Sampling>) -> Self {
        Self {n,split: split.unwrap_or(Sampling::Bagging),..Self::default()}
    }

    pub fn with_tree_config(mut self, config: RegressorTreeConfig<T>) -> Self {
        self.config = config;
        self
    }

    pub fn set_data(mut self, x: Tensor<T>, y: Tensor<T>) -> Result<Self, ModelError> {
        if x.ndim() != 2 || x.shape()[0] == 0 || x.shape()[1] == 0 { return Err(ModelError::InvalidData("X must be a nonempty (samples, features) tensor".into())); }
        if !((y.ndim() == 1 && y.shape()[0] == x.shape()[0]) || (y.ndim() == 2 && y.shape() == [x.shape()[0], 1])){ return Err(ModelError::InvalidData("Y must contain one numeric target per row of X".into())); }
        self.x = Some(x);
        self.y = Some(y);
        Ok(self)
    }

    pub fn fit(self) -> Result<RandomForest<T, Trained>, ModelError> {
        if self.n == 0 { return Err(ModelError::ConfigError("A random forest must contain at least one tree".into())); }
        let x = self.x.ok_or_else(|| ModelError::MissingData("X".into()))?;
        let y = self.y.ok_or_else(|| ModelError::MissingData("Y".into()))?;
        let n = x.shape()[0];
        let p = x.shape()[1];
        let x_values = x.to_vec()?;
        let y_values = y.to_vec()?;
        let mut tree_config = self.config.clone();
        if tree_config.max_features.is_none() { tree_config.max_features = Some((p as f64).sqrt().ceil() as usize); }
        let mut rng = rand::thread_rng();
        let mut trees = Vec::with_capacity(self.n);
        for _ in 0..self.n {
            let sample_indices = match &self.split {
                Sampling::Bagging => (0..n).map(|_| rng.gen_range(0..n)).collect::<Vec<_>>(),
                Sampling::Pasting => {
                    let mut indices = (0..n).collect::<Vec<_>>();
                    indices.shuffle(&mut rng);
                    indices
                }
            };

            let mut sampled_x = Vec::with_capacity(sample_indices.len() * p);
            let mut sampled_y = Vec::with_capacity(sample_indices.len());
            for index in sample_indices {
                sampled_x.extend_from_slice(&x_values[index * p..(index + 1) * p]);
                sampled_y.push(y_values[index]);
            }
            let tree_x = Tensor::from_vec(sampled_x, &[sampled_y.len(), p])?;
            let cnt = sampled_y.len();
            let tree_y = Tensor::from_vec(sampled_y, &[cnt, 1])?;
            let tree = DecisionTreeRegressor::new(tree_config.clone())?.set_data(tree_x, tree_y)?.fit()?;
            trees.push(tree);
        }
        Ok(RandomForest {n: self.n,split: self.split,x: None,y: None,config: self.config,trees,_phantom: PhantomData})
    }
}

impl<T: Float> RandomForest<T, Trained> {
    pub fn predict(&self, x: &Tensor<T>) -> Result<Tensor<T>, ModelError> {
        if self.trees.is_empty() { return Err(ModelError::ConceptError("Cannot predict with a forest that has no trained trees".into())); }
        let mut predictions = self.trees[0].predict(x)?.to_vec()?;
        for tree in &self.trees[1..] {
            for (sum, prediction) in predictions.iter_mut().zip(tree.predict(x)?.to_vec()?) { *sum += prediction; }
        }
        let divisor = T::from_f64(self.trees.len() as f64);
        for prediction in &mut predictions { *prediction /= divisor; }
        Ok(Tensor::from_vec(predictions, &[x.shape()[0], 1])?)
    }

    pub fn n_trees(&self) -> usize { self.trees.len() }
}
```

### `src/crates/MachineLearnModels/src/Ensembles/Voting.rs`

- 0 bytes; 0 lines; SHA-256 `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.

```rust

```

### `src/crates/MachineLearnModels/src/errors.rs`

- 545 bytes; 24 lines; SHA-256 `566f231b3d3b29e65653ffd46bf488fa0f4ba8be0e5a863fc351becb0d0d0310`.

```rust
use Dataloader::error::DataloaderError;
use Tensors::error::TensorError;

#[derive(Debug)]
pub enum ModelError{
    TensorError(TensorError),
    DataLoaderError(DataloaderError),
    ConfigError(String),
    ConceptError(String),
    InvalidData(String),
    MissingData(String)
}

impl From<TensorError> for ModelError {
    fn from(err: TensorError) -> Self {
        ModelError::TensorError(err)
    }
}

impl From<DataloaderError> for ModelError{
    fn from(err: DataloaderError) -> Self {
        ModelError::DataLoaderError(err)
    }
}
```

### `src/crates/MachineLearnModels/src/lib.rs`

- 137 bytes; 8 lines; SHA-256 `7a2ece151acaa86ba7d92c38e84826671a4b6c824fa58c57b7ba27ec242f1bed`.

```rust
pub mod SVM;
pub mod Trees;
pub mod classifier;
pub mod clustering;
pub mod errors;
pub mod regressor;
pub mod common;
pub mod Ensembles;
```

### `src/crates/MachineLearnModels/src/regressor.rs`

- 24,750 bytes; 560 lines; SHA-256 `b463141bd8be33081f142d0cfc06eee384ebfc8b853b6d7c582d3be0ac65f2fd`.

```rust
pub mod Regressor{
use std::marker::PhantomData;
use Tensors::{dtype::Float, tensor::Tensor};
use Tensors::error::TensorError;

use crate::common::{Batch, Configured, Regularisation, Trained};
use crate::errors::ModelError::{self};

// =============================================LINEAR REGRESSOR===============================================  

#[derive(Debug)]
pub struct LinearRegressor<T: Float, S> {
    pub lr: f64,
    pub x: Option<Tensor<T>>,
    pub y: Option<Tensor<T>>,
    pub w: Option<Tensor<T>>,
    pub batch_size: usize,
    pub regularise: Option<Regularisation>,
    pub include_bias: bool,
    _state: PhantomData<S>,
}


// Configured state
impl<T: Float> LinearRegressor<T, Configured> {

    pub fn init(lr: f64, include_bias: bool,batch: Batch,regularise: Option<Regularisation>) -> Self {
        Self {lr,x: None,y: None,w: None,include_bias,_state: PhantomData,batch_size: match batch{Batch::MiniBatch(v) => v,Batch::NoBatch => usize::MAX,Batch::Stochastic => 1 },regularise}
    }

    pub fn set_data(mut self,x: Tensor<T>,y: Tensor<T>) -> Result<Self, ModelError> {
        // x -> (n,p)
        // y -> (n,1)
        // w -> (p,1)
        // b -> (n,1)
        if y.ndim() != 2 || x.ndim() != 2{ return Err(ModelError::TensorError(TensorError::InvalidShape("X and Y has to be a 2d tensor".to_string()))); }        
        if y.shape()[0] != x.shape()[0] { return Err(ModelError::TensorError(TensorError::InvalidShape("X and Y Tensors are of unequal length".to_string()))); } 
        if y.shape()[1] != 1{ return Err(ModelError::TensorError(TensorError::InvalidShape("Y has to be 2d tensor with 2nd dim being 1".to_string()))); } 
        self.x = Some(x);
        self.y = Some(y);
        Ok(self)
    }

    pub fn fit(self, epochs: usize) -> Result<LinearRegressor<T, Trained>, ModelError> {
        // x -> (n,p)
        // y -> (n,1)
        // w -> (p,1)
        // b -> (n,1)
        let x_data = self.x.as_ref().ok_or(ModelError::MissingData("X".to_string()))?;
        let y_data = self.y.as_ref().ok_or(ModelError::MissingData("Y".to_string()))?;
        let lr = T::from_f64(self.lr);
        let n = x_data.shape()[0];
        let p = x_data.shape()[1];
        let batch_size = self.batch_size.min(n);

        if n == 0 { return Err(ModelError::InvalidData("Empty training data".into()));}
        if self.batch_size == 0 {return Err(ModelError::InvalidData("Batch size must be positive".into()));}

        // Initialize weights
        let mut w = if self.include_bias { Tensor::<T>::zeros(&[p + 1, 1]) } else { Tensor::<T>::zeros(&[p, 1]) };

        let x_train = if self.include_bias {
            let b0 = Tensor::<T>::ones(&[n, 1]);
            Tensor::<T>::cat(&[&b0,x_data], 1)?
        } else { x_data.clone() };

        for _ in 0..epochs {
            for st in (0..n).step_by(batch_size){
                let ed = (st + batch_size).min(n);
                let bs = ed - st;
                let x_batch = x_train.narrow(0, st, bs)?;
                let y_batch = y_data.narrow(0, st, bs)?;
                let pred = x_batch.matmul(&w)?;
                let errs = pred.sub(&y_batch)?;
                let mut grad = x_batch.t()?.matmul(&errs)?.div_scalar(T::from_f64(bs as f64))?;
                if let Some(ref z) = self.regularise{
                    match z{
                        Regularisation::L1(v) | Regularisation::Lasso(v) => {
                            let grad_reg = w.sign()?.mul_scalar(T::from_f64(*v))?;
                            let grad_reg = if self.include_bias{
                                // Zero out the first row (bias term) of grad_reg
                                let zero_row = Tensor::<T>::zeros(&[1, 1]);
                                let other_rows = grad_reg.narrow(0, 1, grad_reg.shape()[0] - 1)?;
                                Tensor::<T>::cat(&[&zero_row, &other_rows], 0)?
                            } else {
                                grad_reg
                            };
                            grad = grad.add(&grad_reg)?;
                        },
                        Regularisation::L2(v) | Regularisation::Ridge(v) => {
                            let grad_reg = w.mul_scalar(T::from_f64(*v))?;
                            let grad_reg = if self.include_bias{
                                // Zero out the first row (bias term) of grad_reg
                                let zero_row = Tensor::<T>::zeros(&[1, 1]);
                                let other_rows = grad_reg.narrow(0, 1, grad_reg.shape()[0] - 1)?;
                                Tensor::<T>::cat(&[&zero_row, &other_rows], 0)?
                            } else {
                                grad_reg
                            };
                            grad = grad.add(&grad_reg)?;

                        },
                        Regularisation::ElastiNet(l1,l2 ) => {
                            let grad_l1 = w.sign()?.mul_scalar(T::from_f64(*l1))?;
                            let grad_l1 = if self.include_bias{
                                // Zero out the first row (bias term) of grad_l1
                                let zero_row = Tensor::<T>::zeros(&[1, 1]);
                                let other_rows = grad_l1.narrow(0, 1, grad_l1.shape()[0] - 1)?;
                                Tensor::<T>::cat(&[&zero_row, &other_rows], 0)?
                            } else {
                                grad_l1
                            };

                            let grad_l2 = w.mul_scalar(T::from_f64(*l2))?;
                            let grad_l2 = if self.include_bias{
                                // Zero out the first row (bias term) of grad_l2
                                let zero_row = Tensor::<T>::zeros(&[1, 1]);
                                let other_rows = grad_l2.narrow(0, 1, grad_l2.shape()[0] - 1)?;
                                Tensor::<T>::cat(&[&zero_row, &other_rows], 0)?
                            } else {
                                grad_l2
                            };
                            grad = grad.add(&grad_l1.add(&grad_l2)?)?;
                        }
                    }
                }
                w = w.sub(&grad.mul_scalar(lr)?)?;
            }
        }
        let LinearRegressor { lr, x, y, include_bias, batch_size,regularise, .. } = self;
        Ok(LinearRegressor {lr,x,y,w: Some(w),include_bias,batch_size,_state: PhantomData,regularise})
    }
}

// Trained state
impl<T: Float> LinearRegressor<T, Trained> {
    pub fn predict(&self, x: &Tensor<T>) -> Result<Tensor<T>, ModelError> {
        let w = self.w.as_ref().ok_or(ModelError::MissingData("w".to_string()))?;
        // x -> (n,p)
        // y -> (n,1)
        // w -> (p,1)
        // b -> (n,1)
        if x.ndim() != 2 || x.shape()[1] != w.shape()[0] { return Err(ModelError::TensorError(TensorError::InvalidShape(format!("Expected shape with last dim {}, got {:?}", w.shape()[0], x.shape())))); }

        x.matmul(w).map_err(ModelError::TensorError)
    }

    pub fn weights(&self) -> &Tensor<T> { self.w.as_ref().expect("trained model must have weights") }
}

// =============================================RIDGE REGRESSOR===============================================  

#[derive(Debug)]
pub struct RidgeRegressor<T: Float, S> {
    pub lr: f64,
    pub x: Option<Tensor<T>>,
    pub y: Option<Tensor<T>>,
    pub w: Option<Tensor<T>>,
    pub lambda: f64, 
    pub batch_size: usize,
    pub include_bias: bool,
    _state: PhantomData<S>,
}


// Configured state
impl<T: Float> RidgeRegressor<T, Configured> {

    pub fn init(lr: f64,lambda:f64, include_bias: bool,batch: Batch) -> Self {
        Self {lr,x: None,y: None,w: None,include_bias,_state: PhantomData,batch_size: match batch{Batch::MiniBatch(v) => v,Batch::NoBatch => usize::MAX,Batch::Stochastic => 1 },lambda}
    }

    pub fn set_data(mut self,x: Tensor<T>,y: Tensor<T>) -> Result<Self, ModelError> {
        // x -> (n,p)
        // y -> (n,1)
        // w -> (p,1)
        // b -> (n,1)
        if y.ndim() != 2 || x.ndim() != 2{ return Err(ModelError::TensorError(TensorError::InvalidShape("X and Y has to be a 2d tensor".to_string()))); }        
        if y.shape()[0] != x.shape()[0] { return Err(ModelError::TensorError(TensorError::InvalidShape("X and Y Tensors are of unequal length".to_string()))); } 
        if y.shape()[1] != 1{ return Err(ModelError::TensorError(TensorError::InvalidShape("Y has to be 2d tensor with 2nd dim being 1".to_string()))); } 
        self.x = Some(x);
        self.y = Some(y);
        Ok(self)
    }

    pub fn fit(self, epochs: usize) -> Result<RidgeRegressor<T, Trained>, ModelError> {
        // x -> (n,p)
        // y -> (n,1)
        // w -> (p,1)
        // b -> (n,1)
        let x_data = self.x.as_ref().ok_or(ModelError::MissingData("X".to_string()))?;
        let y_data = self.y.as_ref().ok_or(ModelError::MissingData("Y".to_string()))?;
        let lr = T::from_f64(self.lr);
        let n = x_data.shape()[0];
        let p = x_data.shape()[1];
        let batch_size = self.batch_size.min(n);

        if n == 0 { return Err(ModelError::InvalidData("Empty training data".into()));}
        if self.batch_size == 0 {return Err(ModelError::InvalidData("Batch size must be positive".into()));}

        // Initialize weights
        let mut w = if self.include_bias { Tensor::<T>::zeros(&[p + 1, 1]) } else { Tensor::<T>::zeros(&[p, 1]) };

        let x_train = if self.include_bias {
            let b0 = Tensor::<T>::ones(&[n, 1]);
            Tensor::<T>::cat(&[&b0,x_data], 1)?
        } else { x_data.clone() };

        for _ in 0..epochs {
            for st in (0..n).step_by(batch_size){
                let ed = (st + batch_size).min(n);
                let bs = ed - st;
                let x_batch = x_train.narrow(0, st, bs)?;
                let y_batch = y_data.narrow(0, st, bs)?;
                let pred = x_batch.matmul(&w)?;
                let errs = pred.sub(&y_batch)?;

                let grad_data = x_batch.t()?.matmul(&errs)?.div_scalar(T::from_f64(bs as f64))?;
                let grad_reg = w.mul_scalar(T::from_f64(self.lambda))?;

                let grad_reg = if self.include_bias{
                    // Zero out the first row (bias term) of grad_reg
                    let zero_row = Tensor::<T>::zeros(&[1, 1]);
                    let other_rows = grad_reg.narrow(0, 1, grad_reg.shape()[0] - 1)?;
                    Tensor::<T>::cat(&[&zero_row, &other_rows], 0)?
                } else {
                    grad_reg
                };
                w = w.sub(&grad_data.add(&grad_reg)?.mul_scalar(lr)?)?;
            }
        }
        let RidgeRegressor { lr, x, y, include_bias, batch_size, lambda,..} = self;
        Ok(RidgeRegressor {lr,x,y,w: Some(w),include_bias,batch_size,_state: PhantomData,lambda})
    }
}

// Trained state
impl<T: Float> RidgeRegressor<T, Trained> {
    pub fn predict(&self, x: &Tensor<T>) -> Result<Tensor<T>, ModelError> {
        let w = self.w.as_ref().ok_or(ModelError::MissingData("w".to_string()))?;
        // x -> (n,p)
        // y -> (n,1)
        // w -> (p,1)
        // b -> (n,1)
        if x.ndim() != 2 || x.shape()[1] != w.shape()[0] { return Err(ModelError::TensorError(TensorError::InvalidShape(format!("Expected shape with last dim {}, got {:?}", w.shape()[0], x.shape())))); }
        x.matmul(w).map_err(ModelError::TensorError)
    }

    pub fn weights(&self) -> &Tensor<T> { self.w.as_ref().expect("trained model must have weights") }
}


// =============================================LASSO REGRESSOR===============================================  

#[derive(Debug)]
pub struct LassoRegressor<T: Float, S> {
    pub lr: f64,
    pub x: Option<Tensor<T>>,
    pub y: Option<Tensor<T>>,
    pub w: Option<Tensor<T>>,
    pub lambda: f64, 
    pub batch_size: usize,
    pub include_bias: bool,
    _state: PhantomData<S>,
}


// Configured state
impl<T: Float> LassoRegressor<T, Configured> {

    pub fn init(lr: f64,lambda:f64, include_bias: bool,batch: Batch) -> Self {
        Self {lr,x: None,y: None,w: None,include_bias,_state: PhantomData,batch_size: match batch{Batch::MiniBatch(v) => v,Batch::NoBatch => usize::MAX,Batch::Stochastic => 1 },lambda}
    }

    pub fn set_data(mut self,x: Tensor<T>,y: Tensor<T>) -> Result<Self, ModelError> {
        // x -> (n,p)
        // y -> (n,1)
        // w -> (p,1)
        // b -> (n,1)
        if y.ndim() != 2 || x.ndim() != 2{ return Err(ModelError::TensorError(TensorError::InvalidShape("X and Y has to be a 2d tensor".to_string()))); }        
        if y.shape()[0] != x.shape()[0] { return Err(ModelError::TensorError(TensorError::InvalidShape("X and Y Tensors are of unequal length".to_string()))); } 
        if y.shape()[1] != 1{ return Err(ModelError::TensorError(TensorError::InvalidShape("Y has to be 2d tensor with 2nd dim being 1".to_string()))); } 
        self.x = Some(x);
        self.y = Some(y);
        Ok(self)
    }

    pub fn fit(self, epochs: usize) -> Result<LassoRegressor<T, Trained>, ModelError> {
        // x -> (n,p)
        // y -> (n,1)
        // w -> (p,1)
        // b -> (n,1)
        let x_data = self.x.as_ref().ok_or(ModelError::MissingData("X".to_string()))?;
        let y_data = self.y.as_ref().ok_or(ModelError::MissingData("Y".to_string()))?;
        let lr = T::from_f64(self.lr);
        let n = x_data.shape()[0];
        let p = x_data.shape()[1];
        let batch_size = self.batch_size.min(n);

        if n == 0 { return Err(ModelError::InvalidData("Empty training data".into()));}
        if self.batch_size == 0 {return Err(ModelError::InvalidData("Batch size must be positive".into()));}

        // Initialize weights
        let mut w = if self.include_bias { Tensor::<T>::zeros(&[p + 1, 1]) } else { Tensor::<T>::zeros(&[p, 1]) };

        let x_train = if self.include_bias {
            let b0 = Tensor::<T>::ones(&[n, 1]);
            Tensor::<T>::cat(&[&b0,x_data], 1)?
        } else { x_data.clone() };

        for _ in 0..epochs {
            for st in (0..n).step_by(batch_size){
                let ed = (st + batch_size).min(n);
                let bs = ed - st;
                let x_batch = x_train.narrow(0, st, bs)?;
                let y_batch = y_data.narrow(0, st, bs)?;
                let pred = x_batch.matmul(&w)?;
                let errs = pred.sub(&y_batch)?;

                let grad_data = x_batch.t()?.matmul(&errs)?.div_scalar(T::from_f64(bs as f64))?;
                let grad_reg = w.sign()?.mul_scalar(T::from_f64(self.lambda))?;

                let grad_reg = if self.include_bias{
                    // Zero out the first row (bias term) of grad_reg
                    let zero_row = Tensor::<T>::zeros(&[1, 1]);
                    let other_rows = grad_reg.narrow(0, 1, grad_reg.shape()[0] - 1)?;
                    Tensor::<T>::cat(&[&zero_row, &other_rows], 0)?
                } else {
                    grad_reg
                };
                w = w.sub(&grad_data.add(&grad_reg)?.mul_scalar(lr)?)?;
            }
        }
        let LassoRegressor { lr, x, y, include_bias, batch_size, lambda,..} = self;
        Ok(LassoRegressor {lr,x,y,w: Some(w),include_bias,batch_size,_state: PhantomData,lambda})
    }
}

// Trained state
impl<T: Float> LassoRegressor<T, Trained> {
    pub fn predict(&self, x: &Tensor<T>) -> Result<Tensor<T>, ModelError> {
        let w = self.w.as_ref().ok_or(ModelError::MissingData("w".to_string()))?;
        // x -> (n,p)
        // y -> (n,1)
        // w -> (p,1)
        // b -> (n,1)
        if x.ndim() != 2 || x.shape()[1] != w.shape()[0] { return Err(ModelError::TensorError(TensorError::InvalidShape(format!("Expected shape with last dim {}, got {:?}", w.shape()[0], x.shape())))); }
        x.matmul(w).map_err(ModelError::TensorError)
    }

    pub fn weights(&self) -> &Tensor<T> { self.w.as_ref().expect("trained model must have weights") }
}


// =============================================ELASTICNET REGRESSOR===============================================  

#[derive(Debug)]
pub struct ElasticNetRegressor<T: Float, S> {
    pub lr: f64,
    pub x: Option<Tensor<T>>,
    pub y: Option<Tensor<T>>,
    pub w: Option<Tensor<T>>,
    pub l1: f64, 
    pub l2: f64,
    pub batch_size: usize,
    pub include_bias: bool,
    _state: PhantomData<S>,
}


// Configured state
impl<T: Float> ElasticNetRegressor<T, Configured> {

    pub fn init(lr: f64,l1:f64,l2:f64,include_bias: bool,batch: Batch) -> Self {
        Self {lr,x: None,y: None,w: None,include_bias,_state: PhantomData,batch_size: match batch{Batch::MiniBatch(v) => v,Batch::NoBatch => usize::MAX,Batch::Stochastic => 1 },l1,l2}
    }

    pub fn set_data(mut self,x: Tensor<T>,y: Tensor<T>) -> Result<Self, ModelError> {
        // x -> (n,p)
        // y -> (n,1)
        // w -> (p,1)
        // b -> (n,1)
        if y.ndim() != 2 || x.ndim() != 2{ return Err(ModelError::TensorError(TensorError::InvalidShape("X and Y has to be a 2d tensor".to_string()))); }        
        if y.shape()[0] != x.shape()[0] { return Err(ModelError::TensorError(TensorError::InvalidShape("X and Y Tensors are of unequal length".to_string()))); } 
        if y.shape()[1] != 1{ return Err(ModelError::TensorError(TensorError::InvalidShape("Y has to be 2d tensor with 2nd dim being 1".to_string()))); } 
        self.x = Some(x);
        self.y = Some(y);
        Ok(self)
    }

    pub fn fit(self, epochs: usize) -> Result<ElasticNetRegressor<T, Trained>, ModelError> {
        // x -> (n,p)
        // y -> (n,1)
        // w -> (p,1)
        // b -> (n,1)
        let x_data = self.x.as_ref().ok_or(ModelError::MissingData("X".to_string()))?;
        let y_data = self.y.as_ref().ok_or(ModelError::MissingData("Y".to_string()))?;
        let lr = T::from_f64(self.lr);
        let n = x_data.shape()[0];
        let p = x_data.shape()[1];
        let batch_size = self.batch_size.min(n);

        if n == 0 { return Err(ModelError::InvalidData("Empty training data".into()));}
        if self.batch_size == 0 {return Err(ModelError::InvalidData("Batch size must be positive".into()));}

        // Initialize weights
        let mut w = if self.include_bias { Tensor::<T>::zeros(&[p + 1, 1]) } else { Tensor::<T>::zeros(&[p, 1]) };

        let x_train = if self.include_bias {
            let b0 = Tensor::<T>::ones(&[n, 1]);
            Tensor::<T>::cat(&[&b0,x_data], 1)?
        } else { x_data.clone() };

        for _ in 0..epochs {
            for st in (0..n).step_by(batch_size){
                let ed = (st + batch_size).min(n);
                let bs = ed - st;
                let x_batch = x_train.narrow(0, st, bs)?;
                let y_batch = y_data.narrow(0, st, bs)?;
                let pred = x_batch.matmul(&w)?;
                let errs = pred.sub(&y_batch)?;

                let grad_data = x_batch.t()?.matmul(&errs)?.div_scalar(T::from_f64(bs as f64))?;
                let grad_l1 = w.sign()?.mul_scalar(T::from_f64(self.l1))?;
                let grad_l2= w.mul_scalar(T::from_f64(self.l2))?;

                let grad_l1 = if self.include_bias{
                    // Zero out the first row (bias term) of grad_reg
                    let zero_row = Tensor::<T>::zeros(&[1, 1]);
                    let other_rows = grad_l1.narrow(0, 1, grad_l1.shape()[0] - 1)?;
                    Tensor::<T>::cat(&[&zero_row, &other_rows], 0)?
                } else {
                    grad_l1
                };

                let grad_l2 = if self.include_bias{
                    // Zero out the first row (bias term) of grad_reg
                    let zero_row = Tensor::<T>::zeros(&[1, 1]);
                    let other_rows = grad_l2.narrow(0, 1, grad_l2.shape()[0] - 1)?;
                    Tensor::<T>::cat(&[&zero_row, &other_rows], 0)?
                } else {
                    grad_l2
                };

                w = w.sub(&grad_data.add(&grad_l1.add(&grad_l2)?)?.mul_scalar(lr)?)?;
            }
        }
        let ElasticNetRegressor { lr, x, y, include_bias, batch_size, l1,l2,..} = self;
        Ok(ElasticNetRegressor {lr,x,y,w: Some(w),include_bias,batch_size,_state: PhantomData,l1,l2})
    }
}

// Trained state
impl<T: Float> ElasticNetRegressor<T, Trained> {
    pub fn predict(&self, x: &Tensor<T>) -> Result<Tensor<T>, ModelError> {
        let w = self.w.as_ref().ok_or(ModelError::MissingData("w".to_string()))?;
        // x -> (n,p)
        // y -> (n,1)
        // w -> (p,1)
        // b -> (n,1)
        if x.ndim() != 2 || x.shape()[1] != w.shape()[0] { return Err(ModelError::TensorError(TensorError::InvalidShape(format!("Expected shape with last dim {}, got {:?}", w.shape()[0], x.shape())))); }
        x.matmul(w).map_err(ModelError::TensorError)
    }

    pub fn weights(&self) -> &Tensor<T> { self.w.as_ref().expect("trained model must have weights") }
}


// =============================================PERCEPTRON REGRESSOR===============================================  

pub struct Perceptron<T: Float, S> {
    pub lr: f64,
    pub x: Option<Tensor<T>>,
    pub y: Option<Tensor<T>>,
    pub w: Option<Tensor<T>>,
    pub batch_size: usize,
    pub include_bias: bool,
    _state: PhantomData<S>,
}

// Configured state
impl<T: Float> Perceptron<T, Configured> {

    pub fn init(lr: f64, include_bias: bool,batch: Batch) -> Self {
        Self {lr,x: None,y: None,w: None,include_bias,_state: PhantomData,batch_size: match batch{Batch::MiniBatch(v) => v,Batch::NoBatch => usize::MAX,Batch::Stochastic => 1 }}
    }

    pub fn set_data(mut self,x: Tensor<T>,y: Tensor<T>) -> Result<Self, ModelError> {
        // x -> (n,p)
        // y -> (n,1)
        // w -> (p,1)
        // b -> (n,1)
        if y.ndim() != 2 || x.ndim() != 2{ return Err(ModelError::TensorError(TensorError::InvalidShape("X and Y has to be a 2d tensor".to_string()))); }        
        if y.shape()[0] != x.shape()[0] { return Err(ModelError::TensorError(TensorError::InvalidShape("X and Y Tensors are of unequal length".to_string()))); } 
        if y.shape()[1] != 1{ return Err(ModelError::TensorError(TensorError::InvalidShape("Y has to be 2d tensor with 2nd dim being 1".to_string()))); } 
        self.x = Some(x);
        self.y = Some(y);
        Ok(self)
    }

    pub fn fit(self, epochs: usize) -> Result<Perceptron<T, Trained>, ModelError> {
        // x -> (n,p)
        // y -> (n,1)
        // w -> (p,1)
        // b -> (n,1)
        let x_data = self.x.as_ref().ok_or(ModelError::MissingData("X".to_string()))?;
        let y_data = self.y.as_ref().ok_or(ModelError::MissingData("Y".to_string()))?;
        let lr = T::from_f64(self.lr);
        let n = x_data.shape()[0];
        let p = x_data.shape()[1];
        let batch_size = self.batch_size.min(n);
        if n == 0 { return Err(ModelError::InvalidData("Empty training data".into()));}
        if self.batch_size == 0 {return Err(ModelError::InvalidData("Batch size must be positive".into()));}

        // Initialize weights
        let mut w = if self.include_bias { Tensor::<T>::zeros(&[p + 1, 1]) } else { Tensor::<T>::zeros(&[p, 1]) };

        let x_train = if self.include_bias {
            let b0 = Tensor::<T>::ones(&[n, 1]);
            Tensor::<T>::cat(&[&b0,x_data], 1)?
        } else { x_data.clone() };

        for _ in 0..epochs {
            for st in (0..n).step_by(batch_size){
                let ed = (st + batch_size).min(n);
                let bs = ed - st;
                let x_batch = x_train.narrow(0, st, bs)?;
                let y_batch = y_data.narrow(0, st, bs)?;
                let pred = x_batch.matmul(&w)?;
                let errs = pred.sub(&y_batch)?;
                let grad = x_batch.t()?.matmul(&errs)?.div_scalar(T::from_f64(bs as f64))?;
                w = w.sub(&grad.mul_scalar(lr)?)?;
            }
        }
        let Perceptron { lr, x, y, include_bias, batch_size, .. } = self;
        Ok( Perceptron{lr,x,y,w: Some(w),include_bias,batch_size,_state: PhantomData})
    }
}

// Trained state
impl<T: Float> Perceptron<T, Trained> {
    pub fn predict(&self, x: &Tensor<T>) -> Result<Tensor<T>, ModelError> {
        let w = self.w.as_ref().ok_or(ModelError::MissingData("w".to_string()))?;
        // x -> (n,p)
        // y -> (n,1)
        // w -> (p,1)
        // b -> (n,1)
        if x.ndim() != 2 || x.shape()[1] != w.shape()[0] { return Err(ModelError::TensorError(TensorError::InvalidShape(format!("Expected shape with last dim {}, got {:?}", w.shape()[0], x.shape())))); }
        x.matmul(w).map_err(ModelError::TensorError)
    }

    pub fn weights(&self) -> &Tensor<T> { self.w.as_ref().expect("trained model must have weights") }
    
}




}

```

### `src/crates/MachineLearnModels/src/SVM/common.rs`

- 306 bytes; 14 lines; SHA-256 `fc32cb9d680895d750ba3442e6459b09ad298e4644bdc68e45fe525621e43d7e`.

```rust
use crate::SVM::Kernel;

#[derive(Clone, Debug)]
pub struct SvmConfig {
    pub c: f64,
    pub epsilon: f64,
    pub lr: f64,
    pub epochs: usize,
    pub kernel: Kernel,
}

impl Default for SvmConfig {
    fn default() -> Self { Self {c: 1.0,epsilon: 0.1,lr: 0.01,epochs: 100,kernel: Kernel::Linear}}
}
```

### `src/crates/MachineLearnModels/src/SVM/kernel.rs`

- 2,282 bytes; 55 lines; SHA-256 `cd79284bb72a46cea0fd3ab165043f247a0fa36c4b389b7cde34d28f3afa8b9b`.

```rust
use Tensors::{dtype::Float, error::TensorResult, tensor::Tensor};

// SVM kernels
#[derive(Clone, Debug, PartialEq)]
pub enum Kernel {
    Linear, // aT * b
    Polynomial { degree: u32, gamma: f64, coef0: f64 }, // (gamma * aT * b + coef0) ^ degree
    Rbf { gamma: f64 }, // e ^ (-gamma * ||a-b||^2)
    Sigmoid { gamma: f64,coef0:f64 } // tanh(gamma * aT * b + coef0)
}

impl Default for Kernel {
    fn default() -> Self { Self::Linear }
}

impl Kernel {
    pub fn eval<T: Float>(&self, lhs: &[T], rhs: &[T]) -> T {
        let dot = lhs.iter().zip(rhs).fold(T::zero(), |sum, (&a, &b)| sum + a * b);
        match *self {
            Self::Linear => dot,
            Self::Polynomial {degree,gamma,coef0} => (dot * T::from_f64(gamma) + T::from_f64(coef0)).powf(T::from_f64(degree as f64)),
            Self::Rbf { gamma } => {
                let dist = lhs.iter().zip(rhs).fold(T::zero(), |acc, (&a, &b)| {
                    let d = a - b;
                    acc + d * d
                });
                (-T::from_f64(gamma) * dist).exp()
            },
            Self::Sigmoid { gamma, coef0 } => { (dot * T::from_f64(gamma) + T::from_f64(coef0)).tanh() }
        }
    }

    pub fn eval_tensor<T:Float>(&self,lhs: &Tensor<T>,rhs:&Tensor<T>) -> TensorResult<T>{
        let dot = lhs.dot(rhs)?;
        match *self {
            Self::Linear => dot.sum_all(),
            Self::Polynomial {degree,gamma,coef0} => (dot.mul_scalar(T::from_f64(gamma))?.add_scalar(T::from_f64(coef0))?).powf(T::from_f64(degree as f64))?.sum_all(),
            Self::Rbf { gamma } => {
                let dist = lhs.sub(&rhs)?.powf(T::from_f64(2.0))?.sum_all()?;
                Ok((-T::from_f64(gamma) * dist).exp())
            },
            Self::Sigmoid { gamma, coef0 } => (dot.mul_scalar(T::from_f64(gamma))?.add_scalar(T::from_f64(coef0))?).tanh()?.sum_all()
        }
    }

}

pub fn valid_kernel(kernel: &Kernel) -> bool {
    match kernel {
        Kernel::Linear => true,
        Kernel::Polynomial { degree, gamma, coef0 } => *degree > 0 && gamma.is_finite() && *gamma > 0.0 && coef0.is_finite(),
        Kernel::Rbf { gamma } => gamma.is_finite() && *gamma > 0.0,
        Kernel::Sigmoid { gamma, coef0 } =>  gamma.is_finite() && *gamma > 0.0 && coef0.is_finite()
    }
}
```

### `src/crates/MachineLearnModels/src/SVM/mod.rs`

- 293 bytes; 11 lines; SHA-256 `1d8cae4f245f8af1c6dc68e99c106035d3622673ede8d605bb7e9bf44347ab50`.

```rust
pub mod OvR;
pub mod common;
pub mod kernel;
#[path = "SvmClassifier.rs"]
pub mod svm_classifier;
#[path = "SvmRegressor.rs"]
pub mod svm_regressor;

pub use kernel::Kernel;
pub use svm_classifier::{SvmClassifier, SvmClassifierModel};
pub use svm_regressor::{SvmRegressor, SvmRegressorModel};
```

### `src/crates/MachineLearnModels/src/SVM/OvO.rs`

- 1 bytes; 1 lines; SHA-256 `01ba4719c80b6fe911b091a7c05124b64eeece964e09c058ef8f9805daca546b`.

```rust

```

### `src/crates/MachineLearnModels/src/SVM/OvR.rs`

- 275 bytes; 10 lines; SHA-256 `36ed02778beb8b6c539ab100b8657c9c4c5a7fa0c2cf2fdfb2536d021e49c477`.

```rust

//! One-vs-rest multiclass SVM classifier.
//!
//! The classifier implementation trains one binary margin model per class.
pub use super::svm_classifier::{
 SvmClassifier, SvmClassifierModel,
};

pub use crate::common::{Configured,Trained};
pub use super::common::SvmConfig;
```

### `src/crates/MachineLearnModels/src/SVM/SvmClassifier.rs`

- 10,364 bytes; 237 lines; SHA-256 `46c69d75f44c59f646050a78ed2f6f482836c370d342f0316c7b233dc9c15128`.

```rust
use std::marker::PhantomData;
use Tensors::{dtype::Float, tensor::Tensor};
use super::kernel::Kernel;
use crate::{SVM::{common::SvmConfig, kernel::valid_kernel}, common::{Configured, Trained}, errors::ModelError};

pub struct SvmClassifier<T: Float, State> {
    x: Option<Tensor<T>>,
    y: Option<Tensor<i64>>,
    config: SvmConfig,
    model: Option<SvmClassifierModel<T>>,
    _state: PhantomData<State>,
}

#[derive(Clone)]
pub struct SvmClassifierModel<T: Float> {
    support_vectors: Vec<T>,
    n_features: usize,
    classes: Vec<i64>,
    coefficients: Vec<T>, // class-major: classes x training rows
    intercepts: Vec<T>,
    kernel: Kernel,
}

impl<T: Float> SvmClassifier<T, Configured> {
    pub fn new(config: SvmConfig) -> Result<Self, ModelError> {
        if !config.c.is_finite() || config.c <= 0.0 || !config.lr.is_finite() || config.lr <= 0.0 || config.lr > 1.0 || config.epochs == 0 || !valid_kernel(&config.kernel){
            return Err(ModelError::ConfigError( "SVM C and lr must be positive,epochs must be non-zero and kernel has o be valid".into(), ));
        }
        Ok(Self {x: None,y: None,config,model: None,_state: PhantomData})
    }

    pub fn init(config: SvmConfig) -> Result<Self, ModelError> { Self::new(config) }

    pub fn set_data(mut self, x: Tensor<T>, y: Tensor<i64>) -> Result<Self, ModelError> {
        if x.ndim() != 2 || x.shape()[0] == 0 || x.shape()[1] == 0 { return Err(ModelError::InvalidData( "X must be a nonempty (samples, features) tensor".into())); }
        if !((y.ndim() == 1 && y.shape()[0] == x.shape()[0]) || (y.ndim() == 2 && y.shape() == [x.shape()[0], 1])){ return Err(ModelError::InvalidData( "Y must contain one label per row of X".into())); }
        self.x = Some(x);
        self.y = Some(y);
        Ok(self)
    }

    /// SMO for SVM
    /// f(x) = sum(alpha_i * y_i * K(x_i,x)) + b
    // Made with major AI assistance
    pub fn fit(self) -> Result<SvmClassifier<T, Trained>, ModelError> {
        let x = self.x.ok_or_else(|| ModelError::MissingData("X".into()))?;
        let y = self.y.ok_or_else(|| ModelError::MissingData("Y".into()))?;
        let n = x.shape()[0];
        let p = x.shape()[1];
        if n == 0 || p == 0 { return Err(ModelError::InvalidData("X has to be non-empty".into())); }
        let mut classes = y.to_vec()?;
        if classes.len() < 2 { return Err(ModelError::InvalidData("Classification requires at least two class".into())); }
        classes.sort_unstable();
        classes.dedup();

        let x = x.to_vec()?;
        let y = y.to_vec()?;

        let tolerance = T::from_f64(1e-3);
        let alpha_eps = T::from_f64(1e-8);
        let c = T::from_f64(self.config.c);

        let zero = T::zero();
        let one = T::one();
        let two = T::from_f64(2.0);

        let mut kmat = vec![zero; n * n]; // Precomputed kernel mat
        for i in 0..n {
            let xis = i * p; 
            let xi = &x[xis..xis+p]; // Get data sample i
            for j in 0..=i{
                let xjs = j * p;
                let xj = &x[xjs..xjs+p]; // Get data sample j
                let v = self.config.kernel.eval(xi, xj);
                kmat[i * n + j] = v;
                kmat[j * n + i] = v;
            }
        }
        let kernel = |i: usize, j: usize| -> T { kmat[i * n + j] };
        
        let mut coefficients = vec![zero; classes.len() * n];
        let mut intercepts = vec![zero; classes.len()];
        
        
        // Optimising
        // f(x) = sum(alpha_i * y_i * K(x_i,x)) + b
        for (class_idx, class) in classes.iter().enumerate() {
            let trgt:Vec<T> = y.iter().map(|l| {if l == class{one}else{-one}}).collect();

            let mut alpha = vec![zero; n];
            let mut bias = zero;
            let mut errors = vec![zero; n];

            // E_i = f(xi) - yi, f(xi)=0 for init
            for i in 0..n { errors[i] = -trgt[i]; }

            let mut no_change_pass = 0;
            let max_passes = self.config.epochs;

            while no_change_pass < max_passes{
                let mut changed = 0;
                for i in 0..n{
                    let yi = trgt[i];
                    let ei = errors[i];
                    let ye = yi * ei;

                    // KKT Violation
                    if !(ye < -tolerance && alpha[i] < c) || (ye > tolerance && alpha[i] > zero) { continue; }

                    // Find max |e_i - e_j| to have optimal optimisation of the second alpha
                    let mut best_j = None;
                    let mut best_diff = zero;
                    for j in 0..n {
                        if i == j { continue;}
                        let delta = errors[i] - errors[j];
                        let magnitude = if delta < zero {-delta} else {delta};
                        if best_j.is_none() || magnitude > best_diff {
                            best_diff = magnitude;
                            best_j = Some(j);
                        }
                    }
                
                    // if n = 0
                    let Some(j) = best_j else {continue;};

                    let o_ai = alpha[i];
                    let o_aj = alpha[j];
                    let yj = trgt[j];
                    let ej = errors[j];

                    // For different labels:
                    // L=max(0,alpha_j-alpha_i)
                    // H=min(C,C+alpha_j-alpha_i)

                    // For equal labels:
                    // L=max(0,alpha_i+alpha_j-C)
                    // H=min(C,alpha_i+alpha_j)

                    let (l,h) = if yi != yj {
                        let l = if o_aj > o_ai {o_aj - o_ai}else{zero};
                        let h = c + (if c + o_aj - o_ai < zero {zero} else{o_aj - o_ai});
                        (l,h)
                    } else{
                        let tot_a = o_ai + o_aj;
                        let l = if tot_a > c { tot_a - c } else { zero };
                        let h = if tot_a < c { tot_a } else { c };
                        (l, h)   
                    };
                    // Very small updates get skipped
                    if h - l <= alpha_eps{ continue }
                    // eta = 2kij - kii - kjj

                    let eta = two * kernel(i, j) - kernel(i, i) - kernel(j, j);
                    if eta >= zero { continue; }

                    // Update alpha_j, then clip it to [L, H].
                    let mut n_aj = o_aj - yj * (ei - ej) / eta;
                    n_aj = n_aj.clamp(l,h);

                    if (n_aj - o_aj).abs() < alpha_eps { continue; }

                    let n_ai = o_ai + yi * yj * (o_aj - n_aj);

                    alpha[i] = n_ai;
                    alpha[j] = n_aj;
                    let b1 = bias - ei - yi * (n_ai - o_ai) * kernel(i, i) - yj * (n_aj - o_aj) * kernel(i, j);
                    let b2 = bias - ej - yi * (n_ai - o_ai) * kernel(i, j) - yj * (n_aj - o_aj) * kernel(j, j);
                    bias = if n_ai > zero && n_ai < c { b1 } else if n_aj > zero && n_aj < c { b2 } else { (b1 + b2) / two};
                    for k in 0..n {
                        let diff_i = yi * (n_ai - o_ai);
                        let diff_j = yj * (n_aj - o_aj);
                        errors[k] += diff_i * kernel(i, k) + diff_j * kernel(j, k) + (bias - (b1 + b2) / two);
                    }
                    changed += 1;
                }
                if changed == 0 { no_change_pass += 1; } else { no_change_pass = 0;}
            }
            let offset = class_idx * n;
            for i in 0..n { coefficients[offset + i] = alpha[i] * trgt[i]; }
            intercepts[class_idx] = bias;
        }
        let model = SvmClassifierModel {support_vectors: x,n_features: p,classes,coefficients,intercepts,kernel: self.config.kernel.clone()};
        Ok(SvmClassifier {x: None,y: None,config: self.config,model: Some(model),_state: PhantomData})
    }
}



impl<T: Float> SvmClassifier<T, Trained> {
    pub fn predict(&self, x: &Tensor<T>) -> Result<Tensor<i64>, ModelError> { self.model().predict(x) }
    pub fn decision_function(&self, x: &Tensor<T>) -> Result<Tensor<T>, ModelError> { self.model().decision_function(x) }
    pub fn classes(&self) -> &[i64] { &self.model().classes }
    pub fn model(&self) -> &SvmClassifierModel<T> { self.model.as_ref().expect("Trained model state ref failed") }
}

impl<T: Float> SvmClassifierModel<T> {
    pub fn classes(&self) -> &[i64] { &self.classes }
    pub fn n_features(&self) -> usize { self.n_features }

    pub fn decision_function(&self, x: &Tensor<T>) -> Result<Tensor<T>, ModelError> {
        validate_features(x, self.n_features)?;
        let values = x.to_vec()?;
        let n = x.shape()[0];
        let support_count = self.support_vectors.len() / self.n_features;
        
        let mut scores = vec![T::zero(); n * self.classes.len()];
        for i in 0..n {
            let r_st = self.n_features + i;
            let row = &values[r_st..r_st + self.n_features];
            for c in 0..self.classes.len() {
                let mut score = self.intercepts[c];
                for j in 0..support_count {
                    let s_st = j * self.n_features;
                    let support = &self.support_vectors[s_st..s_st + self.n_features];
                    score += self.coefficients[c * support_count + j] * self.kernel.eval(row, support);
                }
                scores[i * self.classes.len() + c] = score;
            }
        }
        Ok(Tensor::from_vec(scores, &[n, self.classes.len()])?)
    }

    pub fn predict(&self, x: &Tensor<T>) -> Result<Tensor<i64>, ModelError> {
        let scores = self.decision_function(x)?.to_vec()?;
        let k = self.classes.len();
        let predictions = scores.chunks(k).map(|row| {
                let best = row.iter().enumerate().max_by(|a, b| a.1.partial_cmp(b.1).unwrap_or(std::cmp::Ordering::Equal)).map(|(i, _)| i).unwrap_or(0);
                self.classes[best]
            }).collect();
        Ok(Tensor::from_vec(predictions, &[x.shape()[0]])?)
    }
}

fn validate_features<T: Float>(x: &Tensor<T>, expected: usize) -> Result<(), ModelError> {
    if x.ndim() != 2 || x.shape()[1] != expected { return Err(ModelError::InvalidData(format!("Expected X with shape (samples, {expected}), got {:?}",x.shape()))); }
    Ok(())
}
```

### `src/crates/MachineLearnModels/src/SVM/SvmRegressor.rs`

- 10,934 bytes; 285 lines; SHA-256 `838d871acea61699b4a045f0313a370372ddfa7d8e13aef325b5ed7f4d76bf79`.

```rust
use std::marker::PhantomData;
use Tensors::{dtype::Float, tensor::Tensor};
use super::kernel::Kernel;
use crate::{SVM::{common::SvmConfig, kernel::valid_kernel}, common::{Configured, Trained}, errors::ModelError};

pub struct SvmRegressor<T: Float, State> {
    x: Option<Tensor<T>>,
    y: Option<Tensor<T>>,
    conf: SvmConfig,
    model: Option<SvmRegressorModel<T>>,
    _state: PhantomData<State>,
}

#[derive(Clone)]
pub struct SvmRegressorModel<T: Float> {
    supports: Vec<T>,
    n_features: usize,
    coeff: Vec<T>,
    intercept: T,
    kernel: Kernel,
}

fn is_invalid_svm_conf(config: &SvmConfig) -> bool{
    !config.c.is_finite() || config.c <= 0.0 || !config.lr.is_finite() || config.lr <= 0.0 || config.lr > 1.0 || !config.epsilon.is_finite() || config.epsilon < 0.0 || config.epochs == 0 || !valid_kernel(&config.kernel)
}


impl<T: Float> SvmRegressor<T, Configured> {
    pub fn new(conf: SvmConfig) -> Result<Self, ModelError> {
        if is_invalid_svm_conf(&conf){ return Err(ModelError::ConfigError("SVM C and lr must be positive, epsilon non-negative, and epochs to be non-zero and positive".into())); }
        Ok(Self {x: None,y: None,conf,model: None,_state: PhantomData})
    }

    pub fn init(config: SvmConfig) -> Result<Self, ModelError> { Self::new(config) }

    pub fn set_data(mut self, x: Tensor<T>, y: Tensor<T>) -> Result<Self, ModelError> {
        validate_xy(&x, &y)?;
        self.x = Some(x);
        self.y = Some(y);
        Ok(self)
    }


    pub fn fit(self) -> Result<SvmRegressor<T, Trained>, ModelError> {
        let x = self.x.ok_or_else(|| ModelError::MissingData("X".into()))?;
        let y = self.y.ok_or_else(|| ModelError::MissingData("Y".into()))?;
        let n = x.shape()[0];
        let p = x.shape()[1];

        if n == 0 || p == 0 { return Err(ModelError::InvalidData("X has to be non-empty".into())); }
        if y.len(0).map_err(ModelError::TensorError)? != n { return Err(ModelError::InvalidData( "X and y must have the same number of samples".into())); }

        let x = x.to_vec()?;
        let y = y.to_vec()?;

        let c = T::from_f64(self.conf.c);
        let epsilon = T::from_f64(self.conf.epsilon);
        let alpha_eps = T::from_f64(1e-8);

        let zero = T::zero();
        let one = T::one();
        let two = T::from_f64(2.0);

        // Precompute kernel mat
        let mut kmat = vec![zero; n * n];
        for i in 0..n {
            let xi = &x[i * p..(i + 1) * p];
            for j in 0..=i {
                let xj = &x[j * p..(j + 1) * p];
                let v = self.conf.kernel.eval(xi, xj);
                kmat[i * n + j] = v;
                kmat[j * n + i] = v;
            }
        }

        let kernel = |i: usize, j: usize| -> T {kmat[i * n + j]};

        // Signed dual coefficients:
        // a[i] violation above epsilon
        // a*[i] violation below epsilon
        // beta[i] = a[i] - a*[i]
        // 
        // -C <= beta[i] <= C
        // sum(beta[i]) = 0

        let mut beta = vec![zero; n];

        // f[i] = sum_j beta[j] * K(x_j, x_i)
        let mut f = vec![zero; n];
        let mut no_change_pass = 0;
        let max_passes = self.conf.epochs;

        // Pairwise optimization.
        // Each update:
        // beta[i] += delta
        // beta[j] -= delta
        // hence sum(beta)=0

        while no_change_pass < max_passes {
            let mut changed = 0;

            for i in 0..n {
                for j in (i + 1)..n {
                    let bi = beta[i];
                    let bj = beta[j];

                    // -C <= bi + delta <= C
                    // -C <= bj - delta <= C
                    let lo = {
                        let a = -c - bi;
                        let b = bj - c;
                        if a > b { a } else { b }
                    };

                    let hi = {
                        let a = c - bi;
                        let b = bj + c;
                        if a < b { a } else { b }
                    };

                    if hi - lo <= alpha_eps { continue; }

                    // Smooth pairwise objective
                    //
                    // 0.5 * q * delta^2 + g * delta
                    //
                    // The remaining term is:
                    // epsilon * (|bi + delta| + |bj - delta|)

                    let q = kernel(i, i) + kernel(j, j) - two * kernel(i, j);

                    // q has to have non negative eigen values for kernel entries to be valid
                    if q < -alpha_eps { return Err(ModelError::InvalidData("Kernel matrix is not positive semidefinite".into())); }

                    let q = if q < zero { zero } else { q };
                    
                    let g = f[i] - f[j] - y[i] + y[j];

                    // Absolute value terms change slope at
                    // delta = -bi and delta = bj.
                    //
                    // Interval boundaries at stationary point to find its min.
                    let mut points = vec![lo, hi];

                    let break_i = -bi;
                    let break_j = bj;

                    if break_i > lo && break_i < hi { points.push(break_i); }

                    if break_j > lo && break_j < hi { points.push(break_j); }

                    points.sort_by(|a, b| {a.partial_cmp(b).unwrap()});

                    // Stationary points
                    let initial_len = points.len();

                    for k in 0..(initial_len - 1) {
                        let left = points[k];
                        let right = points[k + 1];

                        if right - left <= alpha_eps {continue;}
                        let mid = (left + right) / two;

                        let si = if bi + mid > zero {one} else if bi + mid < zero {-one} else {zero};

                        let sj = if bj - mid > zero {one} else if bj - mid < zero {-one} else {zero};

                        // q * delta + g + epsilon * (si - sj) = 0
                        if q > alpha_eps {
                            let candidate = -(g + epsilon * (si - sj)) / q;

                            if candidate > left && candidate < right { points.push(candidate);}
                        }
                    }

                    // If q is zero, the objective is piecewise linear;
                    // its minimum occurs at an interval boundary.
                    let mut best_delta = zero;
                    let mut best_objective: Option<T> = None;

                    // Smooth pairwise objective
                    // 0.5 * q * delta^2 + g * delta + epsilon * (|bi + delta| + |bj - delta|)

                    for delta in points {
                        if delta < lo || delta > hi {continue;}
                        let new_bi = bi + delta;
                        let new_bj = bj - delta;
                        let objective = (q * (delta * delta) / two) + g * delta + (epsilon * (new_bi.abs() + new_bj.abs() - bi.abs() - bj.abs()));
                        if best_objective.is_none() || objective < best_objective.unwrap(){
                            best_objective = Some(objective);
                            best_delta = delta;
                        }
                    }

                    if best_delta.abs() <= alpha_eps {continue;}

                    beta[i] = bi + best_delta;
                    beta[j] = bj - best_delta;

                    // Incrementally update predictions without bias.
                    for k in 0..n {
                        f[k] += best_delta * (kernel(i, k) - kernel(j, k));
                    }
                    changed += 1;
                }
            }

            if changed == 0 {
                no_change_pass += 1;
            } else {
                no_change_pass = 0;
            }
        }

        // Recover intercept from supports
        // For beta[i] != 0 and |beta[i]| < C:
        // b = y[i] - f[i] - epsilon * sign(beta[i])

        let mut bias_sum = zero;
        let mut bias_count = 0usize;

        for i in 0..n {
            if beta[i].abs() > alpha_eps && beta[i].abs() < c - alpha_eps{
                let sign = if beta[i] > zero {one} else {-one};
                bias_sum += y[i] - f[i] - epsilon * sign;
                bias_count += 1;
            }
        }

        // Fallback when no free support vectors exist usignn approximation

        let bias = if bias_count > 0 { bias_sum / T::from_f64(bias_count as f64)} else {
            let mut sum = zero;
            for i in 0..n {
                let sign = if beta[i] > zero {one} else if beta[i] < zero {-one} else {zero};
                sum += y[i] - f[i] - epsilon * sign;
            }
            sum / T::from_f64(n as f64)
        };

        let model = SvmRegressorModel {supports: x,n_features: p,coeff: beta,intercept: bias,kernel: self.conf.kernel.clone()};

        Ok(SvmRegressor {x: None,y: None,conf: self.conf,model: Some(model),_state: PhantomData})
    }
}


impl<T: Float> SvmRegressor<T, Trained> {
    pub fn predict(&self, x: &Tensor<T>) -> Result<Tensor<T>, ModelError> { self.model().predict(x) }
    pub fn model(&self) -> &SvmRegressorModel<T> { self.model.as_ref().expect("Failed to return refernce to trained model state") }
}

impl<T: Float> SvmRegressorModel<T> {
    pub fn n_features(&self) -> usize { self.n_features }

    pub fn predict(&self, x: &Tensor<T>) -> Result<Tensor<T>, ModelError> {
        if x.ndim() != 2 || x.shape()[1] != self.n_features { return Err(ModelError::InvalidData(format!("Expected X with shape (samples, {}), got {:?}",self.n_features,x.shape()))); }
        let values = x.to_vec()?;
        let n = x.shape()[0];
        let count = self.supports.len() / self.n_features;
        let mut predictions = vec![T::zero(); n];
        for i in 0..n {
            let row = &values[i * self.n_features..(i + 1) * self.n_features];
            let mut value = self.intercept;
            for j in 0..count {
                let support = &self.supports[j * self.n_features..(j + 1) * self.n_features];
                value += self.coeff[j] * self.kernel.eval(row, support);
            }
            predictions[i] = value;
        }
        Ok(Tensor::from_vec(predictions, &[n, 1])?)
    }
}

fn validate_xy<T: Float>(x: &Tensor<T>, y: &Tensor<T>) -> Result<(), ModelError> {
    // x -> [n,p]
    if x.ndim() != 2 || x.shape()[0] == 0 || x.shape()[1] == 0 {
        return Err(ModelError::InvalidData("X must be a nonempty tensor of dim (N,P) where N is no of data points,P is no of Independent variables".into()));
    }
    // y -> [n,1] ,[n,]
    if !((y.ndim() == 1 && y.shape()[0] == x.shape()[0]) || (y.ndim() == 2 && y.shape() == [x.shape()[0], 1])){
        return Err(ModelError::InvalidData("Y must have shape (N,) or (N, 1) where N is no of target points and must be equal to no of data points in X".into(),));
    }
    Ok(())
}
```

### `src/crates/MachineLearnModels/src/Trees/classifier.rs`

- 5,686 bytes; 145 lines; SHA-256 `23b95ac4db54394e660d6809dd8900956a4d9d4e13fab9d4eb6806ebf9511f7d`.

```rust
use Tensors::{dtype::Float, tensor::Tensor};
use rand::seq::SliceRandom;

use crate::{Trees::{common::{ ClassifierTreeConfig, classifier_decision_fn, majority, predict_class, validate_predict_x, validate_x}}, errors::ModelError};

#[derive(Clone)]
pub enum ClassNode<T: Float> {
    Leaf(i64),
    Split {
        feature: usize,
        threshold: T,
        left: Box<ClassNode<T>>,
        right: Box<ClassNode<T>>,
    },
}

pub struct DecisionTreeClassifier<T: Float> {
   pub x: Option<Tensor<T>>,
   pub y: Option<Tensor<i64>>,
   pub config: ClassifierTreeConfig,
}

pub struct DecisionTreeClassifierModel<T: Float> {
   pub root: ClassNode<T>,
   pub n_features: usize,
   pub classes: Vec<i64>,
}

impl<T: Float> DecisionTreeClassifier<T> {
    pub fn new(config: ClassifierTreeConfig) -> Result<Self, ModelError> {
        validate_config(&config)?;
        Ok(Self {x: None,y: None,config})
    }

    pub fn set_data(mut self, x: Tensor<T>, y: Tensor<i64>) -> Result<Self, ModelError> {
        validate_x(&x)?;
        if !((y.ndim() == 1 && y.shape()[0] == x.shape()[0]) || (y.ndim() == 2 && y.shape() == [x.shape()[0], 1])) { return Err(ModelError::InvalidData("Y must contain one class label per row of X".into())); }
        self.x = Some(x);
        self.y = Some(y);
        Ok(self)
    }

    pub fn fit(self) -> Result<DecisionTreeClassifierModel<T>, ModelError> {
        let x = self.x.ok_or_else(|| ModelError::MissingData("X".into()))?;
        let y = self.y.ok_or_else(|| ModelError::MissingData("Y".into()))?;
        let n = x.shape()[0];
        let p = x.shape()[1];
        let values = x.to_vec()?;
        let labels = y.to_vec()?;
        let rows = (0..n).map(|i| values[i * p..(i + 1) * p].to_vec()).collect::<Vec<_>>();
        let indices = (0..n).collect::<Vec<_>>();
        let mut classes = labels.clone();
        classes.sort_unstable();
        classes.dedup();
        let mut leaf_count = 0;
        Ok(DecisionTreeClassifierModel {root: build_class_tree(&rows, &labels, &indices, 0, &self.config, &mut leaf_count),n_features: p,classes})
    }
}

impl<T: Float> DecisionTreeClassifierModel<T> {
    pub fn classes(&self) -> &[i64] { &self.classes }
    
    pub fn predict(&self, x: &Tensor<T>) -> Result<Tensor<i64>, ModelError> {
        validate_predict_x(x, self.n_features)?;
        let values = x.to_vec()?;
        let p = self.n_features;
        let preds = (0..x.shape()[0]).map(|i| predict_class(&self.root, &values[i * p..(i + 1) * p])).collect();
        Ok(Tensor::from_vec(preds, &[x.shape()[0]])?)
    }
}

fn build_class_tree<T: Float>(rows: &[Vec<T>],labels: &[i64],indices: &[usize],depth: usize,cfg: &ClassifierTreeConfig,leaf_count: &mut usize) -> ClassNode<T> {
    let leaf = ClassNode::Leaf(majority(labels, indices));
    if depth >= cfg.max_depth || indices.len() < cfg.min_samples_split {
        *leaf_count += 1;
        return leaf;
    }
    
    if let Some(max_leaves) = cfg.max_leaf_nodes {
        if *leaf_count >= max_leaves {
            return leaf;
        }
    }
    
    // If all labels same
    if indices.iter().all(|&i| labels[i] == labels[indices[0]]) {
        *leaf_count += 1;
        return leaf;
    }
    
    let parent = classifier_decision_fn(labels, indices,cfg);
    let (mut best_gain, mut best_feature, mut best_thresh) = (0.0, 0usize, T::zero());
    let mut best_parts = None;
    
    // Determine number of features to consider
    let n_features = rows[0].len();
    let features_to_consider: Vec<usize> = match cfg.max_features {
        Some(max_feat) => {
            let mut feat_indices: Vec<usize> = (0..n_features).collect();
            feat_indices.shuffle(&mut rand::thread_rng());
            feat_indices.truncate(max_feat);
            feat_indices
        },
        None => (0..n_features).collect(),
    };
    
    for feature in features_to_consider {
        let mut candidates = indices.iter().map(|&i| rows[i][feature]).collect::<Vec<_>>();
        candidates.sort_by(|a, b| a.partial_cmp(b).unwrap_or(std::cmp::Ordering::Equal));
        candidates.dedup_by(|a, b| *a == *b);
        
        for pair in candidates.windows(2) {
            let thresh = (pair[0] + pair[1]) / T::from_f64(2.0);
            let (left, right): (Vec<_>, Vec<_>) = indices.iter().copied().partition(|&i| rows[i][feature] <= thresh);
            
            if left.len() < cfg.min_samples_leaf || right.len() < cfg.min_samples_leaf { continue; }
            if left.is_empty() || right.is_empty() { continue;}
            
            let weighted = left.len() as f64 * classifier_decision_fn(labels, &left,cfg) + right.len() as f64 * classifier_decision_fn(labels, &right,cfg);
            let gain = parent - weighted / indices.len() as f64;
            
            if gain < cfg.min_impurity_decrease { continue; }
            
            if gain > best_gain {
                best_gain = gain;
                best_feature = feature;
                best_thresh = thresh;
                best_parts = Some((left,right));
            }
        }
    }
    
    match best_parts {
        Some((left, right)) if best_gain > 0.0 => {ClassNode::Split {feature: best_feature,threshold: best_thresh,left: Box::new(build_class_tree(rows, labels, &left, depth + 1, cfg, leaf_count)),right: Box::new(build_class_tree(rows, labels, &right, depth + 1, cfg, leaf_count))}},
        _ => {
            *leaf_count += 1;
            leaf
        },
    }
}

pub fn validate_config(config: &ClassifierTreeConfig) -> Result<(), ModelError> {
    if config.min_samples_split < 2 {return Err(ModelError::ConfigError("min_samples_split must be at least 2".into()));}
    Ok(())
}
```

### `src/crates/MachineLearnModels/src/Trees/common.rs`

- 6,285 bytes; 154 lines; SHA-256 `174f72427f711e96ce55e5ad8a664501ced20c62d3da375729473ecb6465fa53`.

```rust
use std::{cmp::Reverse, collections::{BTreeMap, HashMap}, fmt::Debug};

use Tensors::{dtype::Float, tensor::Tensor};

use crate::{Trees::{classifier::ClassNode, regressor::RegrNode}, errors::ModelError};


#[derive(Clone, Debug)]

pub enum ClassifierDecisionFn{
    Gini,
    Entropy,
    Custom(fn(&[i64],&[usize]) -> f64),
}

#[derive(Clone, Debug)]
pub enum RegressorDecisionFn<T:Float>{
    VarianceSum,
    Custom(fn(&[T],&[usize]) -> f64),
}

#[derive(Clone, Debug)]
pub enum Splitter {
    Best,
    Random,
}

#[derive(Clone, Debug)]
pub struct RegressorTreeConfig <T:Float>{
    pub max_depth: usize,
    pub min_samples_split: usize,
    pub min_samples_leaf: usize,
    pub max_features: Option<usize>,
    pub max_leaf_nodes: Option<usize>,
    pub min_impurity_decrease: f64,
    pub splitter: Splitter,
    pub decision_fn:RegressorDecisionFn<T> 
}

impl <T:Float> Default for  RegressorTreeConfig<T> {
    fn default() -> Self { 
        Self{max_depth:8,min_samples_split:2,min_samples_leaf:1,max_features:None,max_leaf_nodes:None,min_impurity_decrease:0.0,splitter:Splitter::Best,decision_fn:RegressorDecisionFn::VarianceSum} 
    }
}

impl <T:Float> RegressorTreeConfig<T>{
    pub fn new(max_depth: Option<usize>,min_samples_split: Option<usize>,min_samples_leaf: Option<usize>,max_features: Option<usize>,max_leaf_nodes: Option<usize>,min_impurity_decrease: Option<f64>,splitter: Option<Splitter>,decision_fn: Option<RegressorDecisionFn<T>>) -> Self{
        Self { max_depth: max_depth.unwrap_or(8), min_samples_split: min_samples_split.unwrap_or(2),min_samples_leaf: min_samples_leaf.unwrap_or(1),max_features,max_leaf_nodes,min_impurity_decrease: min_impurity_decrease.unwrap_or(0.0),splitter: splitter.unwrap_or(Splitter::Best),decision_fn: decision_fn.unwrap_or(RegressorDecisionFn::VarianceSum) }
    }
}


#[derive(Clone, Debug)]
pub struct ClassifierTreeConfig {
    pub max_depth: usize,
    pub min_samples_split: usize,
    pub min_samples_leaf: usize,
    pub max_features: Option<usize>,
    pub max_leaf_nodes: Option<usize>,
    pub min_impurity_decrease: f64,
    pub splitter: Splitter,
    pub decision_fn: ClassifierDecisionFn
}

impl Default for ClassifierTreeConfig {
    fn default() -> Self { 
        Self {max_depth: 8,min_samples_split: 2,min_samples_leaf: 1,max_features: None,max_leaf_nodes: None,min_impurity_decrease: 0.0,splitter: Splitter::Best,decision_fn: ClassifierDecisionFn::Gini } 
    }
}

impl ClassifierTreeConfig{
    pub fn new(max_depth: Option<usize>,min_samples_split: Option<usize>,min_samples_leaf: Option<usize>,max_features: Option<usize>,max_leaf_nodes: Option<usize>,min_impurity_decrease: Option<f64>,splitter: Option<Splitter>,decision_fn: Option<ClassifierDecisionFn>) -> Self{
        Self { max_depth: max_depth.unwrap_or(8), min_samples_split: min_samples_split.unwrap_or(2),min_samples_leaf: min_samples_leaf.unwrap_or(1),max_features,max_leaf_nodes,min_impurity_decrease: min_impurity_decrease.unwrap_or(0.0),splitter: splitter.unwrap_or(Splitter::Best),decision_fn: decision_fn.unwrap_or(ClassifierDecisionFn::Gini) }
    }
}

pub fn validate_x<T: Float>(x: &Tensor<T>) -> Result<(), ModelError> {
    if x.ndim() != 2 || x.shape()[0] == 0 || x.shape()[1] == 0 { return Err(ModelError::InvalidData("X must be a nonempty (samples, features) tensor".into())); }
    Ok(())
}

pub fn validate_predict_x<T: Float>(x: &Tensor<T>, p: usize) -> Result<(), ModelError> {
    if x.ndim() != 2 || x.shape()[1] != p { return Err(ModelError::InvalidData(format!("Expected X with shape (samples, {p}), got {:?}",x.shape()))); }
    Ok(())
}


/// Recursive fxn to predict y during inference
pub fn predict_regr<T: Float>(node: &RegrNode<T>, row: &[T]) -> T {
    match node {
        RegrNode::Leaf(v) => *v,
        RegrNode::Split {feature,threshold,left,right} => predict_regr(if row[*feature] <= *threshold {left} else {right},row),
    }
}

/// Recursive fxn to classify y during inference
pub fn predict_class<T: Float>(node: &ClassNode<T>, row: &[T]) -> i64 {
    match node {
        ClassNode::Leaf(v) => *v,
        ClassNode::Split {feature,threshold,left,right} => predict_class(if row[*feature] <= *threshold {left} else {right},row),
    }
}

pub fn mean<T: Float>(targets: &[T], indices: &[usize]) -> T { indices.iter().fold(T::zero(), |s, &i| s + targets[i]) / T::from_f64(indices.len() as f64) }

/// (x - x_bar)^2
pub fn variance_sum<T: Float>(targets: &[T], indices: &[usize]) -> f64 {
    if indices.is_empty() { return 0.0; }
    let m = mean(targets, indices);
    indices.iter().map(|&i| { (targets[i] - m).to_f64().powi(2)}).sum()
}

// Max freq using btreemap 
pub fn majority(labels: &[i64], indices: &[usize]) -> i64 {
    let mut counts = BTreeMap::<i64, usize>::new();
    for &i in indices { *counts.entry(labels[i]).or_default() += 1; }
    counts.into_iter().max_by_key(|&(label, count)| (count, Reverse(label))).map(|(label, _)| label).unwrap_or_default()
}

// Gini impurity
pub fn gini(labels: &[i64], indices: &[usize]) -> f64 {
    if indices.is_empty() { return 0.0; }
    let mut counts = HashMap::<i64, usize>::new();
    for &i in indices { *counts.entry(labels[i]).or_default() += 1; }
    1.0 - counts.values().map(|&n| {(n as f64 / indices.len() as f64).powi(2)}).sum::<f64>()
}

// Entropy
pub fn entropy(labels:&[i64],indices:&[usize]) -> f64{
    if indices.is_empty() { return 0.0; }
    let mut counts = HashMap::<i64, usize>::new();
    for &i in indices { *counts.entry(labels[i]).or_default() += 1; }
    let tot_cnt = indices.len();
    counts.iter().fold(0.0, |acc,(_,&freq)| {
        let v = freq as f64 / tot_cnt as f64;
        acc + (-v * v.log2())
    })
}
    
pub fn classifier_decision_fn(labels:&[i64],indices:&[usize],cfg:&ClassifierTreeConfig) -> f64{
    match cfg.decision_fn{
        ClassifierDecisionFn::Gini => gini(labels,indices),
        ClassifierDecisionFn::Entropy => entropy(labels,indices),
        ClassifierDecisionFn::Custom(f) => f(labels,indices)
    }
}


pub fn regressor_decision_fn<T:Float>(targets:&[T],indices:&[usize],cfg:&RegressorTreeConfig<T>) -> f64{
    match cfg.decision_fn{
        RegressorDecisionFn::Custom(f) => f(targets,indices),
        RegressorDecisionFn::VarianceSum => variance_sum(targets,indices)
    }
}
```

### `src/crates/MachineLearnModels/src/Trees/mod.rs`

- 267 bytes; 7 lines; SHA-256 `2ba306bb0441224b7427e91ffa118c87e1aad615aa6f991d298b9be5d4e0638b`.

```rust
mod classifier;
mod common;
mod regressor;

pub use classifier::{ClassNode,DecisionTreeClassifier,DecisionTreeClassifierModel};
pub use regressor::{RegrNode,DecisionTreeRegressor,DecisionTreeRegressorModel};
pub use common::{ClassifierTreeConfig,RegressorTreeConfig};
```

### `src/crates/MachineLearnModels/src/Trees/regressor.rs`

- 5,230 bytes; 135 lines; SHA-256 `7f9cfd7855d930886bbd74e976c66e28f29dab6fec8e1281120a42a4ac4e799f`.

```rust
use Tensors::{dtype::Float, tensor::Tensor};
use rand::seq::SliceRandom;

use crate::{Trees::{RegressorTreeConfig, common::{mean, predict_regr, regressor_decision_fn, validate_predict_x, validate_x, variance_sum}}, errors::ModelError};

#[derive(Clone)]
pub enum RegrNode<T: Float> {
    Leaf(T),
    Split {
        feature: usize,
        threshold: T,
        left: Box<RegrNode<T>>,
        right: Box<RegrNode<T>>,
    },
}

pub struct DecisionTreeRegressor<T: Float> {
    x: Option<Tensor<T>>,
    y: Option<Tensor<T>>,
    config: RegressorTreeConfig<T>,
}

pub struct DecisionTreeRegressorModel<T: Float> {
    root: RegrNode<T>,
    n_features: usize,
}

impl<T: Float> DecisionTreeRegressor<T> {
    pub fn new(config: RegressorTreeConfig<T>) -> Result<Self, ModelError> {
        validate_config(&config)?;
        Ok(Self {x: None,y: None,config})
    }

    pub fn set_data(mut self, x: Tensor<T>, y: Tensor<T>) -> Result<Self, ModelError> {
        validate_x(&x)?;
        if !((y.ndim() == 1 && y.shape()[0] == x.shape()[0]) || (y.ndim() == 2 && y.shape() == [x.shape()[0], 1])){
            return Err(ModelError::InvalidData( "Y must contain one numeric target per row of X".into()));
        }
        self.x = Some(x);
        self.y = Some(y);
        Ok(self)
    }

    pub fn fit(self) -> Result<DecisionTreeRegressorModel<T>, ModelError> {
        let x = self.x.ok_or_else(|| ModelError::MissingData("X".into()))?;
        let y = self.y.ok_or_else(|| ModelError::MissingData("Y".into()))?;
        let n = x.shape()[0];
        let p = x.shape()[1];
        let values = x.to_vec()?;
        let targets = y.to_vec()?;
        let rows = (0..n).map(|i| values[i * p..(i + 1) * p].to_vec()).collect::<Vec<_>>();
        let indices = (0..n).collect::<Vec<_>>();
        let mut leaf_count = 0;
        let root = build_regr_tree(&rows, &targets, &indices, 0, &self.config, &mut leaf_count);
        Ok(DecisionTreeRegressorModel {root,n_features: p})
    }
}

impl<T: Float> DecisionTreeRegressorModel<T> {
    pub fn predict(&self, x: &Tensor<T>) -> Result<Tensor<T>, ModelError> {
        validate_predict_x(x, self.n_features)?;
        let values = x.to_vec()?;
        let p = self.n_features;
        Ok(Tensor::from_vec((0..x.shape()[0]).map(|i| predict_regr(&self.root, &values[i * p..(i + 1) * p])).collect(), &[x.shape()[0], 1])?)
    }
}


fn build_regr_tree<T: Float>(rows: &[Vec<T>],targets: &[T],indices: &[usize],depth: usize,cfg: &RegressorTreeConfig<T>,leaf_count: &mut usize) -> RegrNode<T> {
    let leaf = RegrNode::Leaf(mean(targets, indices));
    
    if depth >= cfg.max_depth || indices.len() < cfg.min_samples_split {
        *leaf_count += 1;
        return leaf;
    }
    
    if let Some(max_leaves) = cfg.max_leaf_nodes {
        if *leaf_count >= max_leaves { return leaf; }
    }
    
    let parent = variance_sum(targets, indices);
    let (mut best_gain, mut best_feature, mut best_thresh) = (0.0, 0usize, T::zero());
    let mut best_parts = None;
    
    // Determine number of features to consider
    let n_features = rows[0].len();
    let features_to_consider: Vec<usize> = match cfg.max_features {
        Some(max_feat) => {
            let mut feat_indices: Vec<usize> = (0..n_features).collect();
            feat_indices.shuffle(&mut rand::thread_rng());
            feat_indices.truncate(max_feat);
            feat_indices
        },
        None => (0..n_features).collect(),
    };
    
    for feature in features_to_consider {
        let mut candidates = indices.iter().map(|&i| rows[i][feature]).collect::<Vec<_>>();
        candidates.sort_by(|a, b| a.partial_cmp(b).unwrap_or(std::cmp::Ordering::Equal));
        candidates.dedup_by(|a, b| *a == *b);
        
        for pair in candidates.windows(2) {
            let thresh = (pair[0] + pair[1]) / T::from_f64(2.0);
            let (left, right): (Vec<_>, Vec<_>) = indices.iter().copied().partition(|&i| rows[i][feature] <= thresh);
            
            if left.len() < cfg.min_samples_leaf || right.len() < cfg.min_samples_leaf { continue; }
            
            if left.is_empty() || right.is_empty() { continue; }
            
            let gain = parent - regressor_decision_fn(targets, &left,cfg) - regressor_decision_fn(targets, &right,cfg);
            
            if gain < cfg.min_impurity_decrease { continue; }
            
            if gain > best_gain {
                best_gain = gain;
                best_feature = feature;
                best_thresh = thresh;
                best_parts = Some((left, right));
            }
        }
    }
    
    match best_parts {
        Some((left, right)) if best_gain > 0.0 => {RegrNode::Split {feature: best_feature,threshold: best_thresh,left: Box::new(build_regr_tree(rows, targets, &left, depth + 1, cfg, leaf_count)),right: Box::new(build_regr_tree(rows, targets, &right, depth + 1, cfg, leaf_count))}},
        _ => {
            *leaf_count += 1;
            leaf
        },
    }
}

pub fn validate_config<T:Float>(config: &RegressorTreeConfig<T>) -> Result<(), ModelError> {
    if config.min_samples_split < 2 {return Err(ModelError::ConfigError("min_samples_split must be at least 2".into()));}
    Ok(())
}
```

### `src/crates/Macro/Cargo.toml`

- 209 bytes; 13 lines; SHA-256 `3639272bf091324e5b571f065bf6ee5e88e34366e181f6b8c7466b2b9ad0ae63`.

```toml
[package]
name = "Macro"
version = "0.1.0"
edition = "2024"

[lib]
proc-macro = true

[dependencies]
syn = { version = "2", features = ["full"] }
quote = "1"
proc-macro2 = "1"
Tensors = { path= "../Tensors" }
```

### `src/crates/Macro/src/lib.rs`

- 1,376 bytes; 61 lines; SHA-256 `218880835cb96bbd9ff3e214e55a0e6c03bb41f05d185852c7810ef2aca972a9`.

```rust
use proc_macro::TokenStream;
use proc_macro2::Span;
use syn::{Block, Ident, Pat, Stmt, parse_macro_input};
use Tensors::autograd;


#[proc_macro]
pub fn with_grad(input: TokenStream) -> TokenStream{
    let parsed = parse_macro_input!(input as Block);
    quote::quote! {
        autograd::with_grad( || #parsed)
    }.into()
}

macro_rules! If {
    ($expr:expr,$a:expr,$b:expr) => {
        if $expr{
            $a
        }else{
            $b
        }
    };
    ($t1:ty,$t2:ty) => {
        if $t1 == $t2 {
            true
        }else{
            false
        }
    }
}


// #[proc_macro]
// pub fn autograd(input: TokenStream) -> TokenStream{
//     let parsed = parse_macro_input!(input as Block);
//     let mut ret:TokenStream = quote::quote! {
//         autograd::with_grad( || #parsed)
//     }.into();
// 
//     let last_var = parsed.stmts.iter().rev().find_map(|x|{
//         if let Stmt::Local(last) = x{
//             if let Pat::Ident(ident) = &last.pat {
//                 return Some(ident.ident.to_string());
//             }
//         }
//         None
//     });
//     
//     if let Some(last_varib) = last_var{
//         let last_varib = Ident::new(&last_varib, Span::call_site());
//         ret.extend(quote::quote! {
//             #last_varib.backward();
//         });
//         ret
//     }else{
//         ret
//     }
// 
// }


```

### `src/crates/Metrics/Cargo.toml`

- 109 bytes; 7 lines; SHA-256 `914c43af9ecf052e2b237b716e09ad3a7da474b606e606e3aff8f3e67c6caaa2`.

```toml
[package]
name = "Metrics"
version = "0.1.0"
edition = "2024"

[dependencies]
Tensors = { path="../Tensors" }
```

### `src/crates/Metrics/src/lib.rs`

- 16 bytes; 1 lines; SHA-256 `4d7a9697550a44b72cdd56e678a51e664090a49df29b6724d9cc4259d9fe0f20`.

```rust
pub mod metrics;
```

### `src/crates/Metrics/src/metrics.rs`

- 23,363 bytes; 687 lines; SHA-256 `eed897de2943659bfde58534115da3adda3d863b947db62a721e3efe3fbc117a`.

```rust
use Tensors::dtype::{Element, Float};
use Tensors::error::{TensorError, TensorResult};
use Tensors::tensor::Tensor;

pub mod Loss {
    use super::*;
    /// Mean squared error
    /// MSE = mean((pred - target)^2)
    pub fn MSE<T: Float>(pred: &Tensor<T>, target: &Tensor<T>) -> TensorResult<T> {
        if pred.shape() != target.shape() {
            return Err(TensorError::ShapeMismatch {
                op: "mse",
                lhs: pred.shape().to_vec(),
                rhs: target.shape().to_vec(),
            });
        }
        pred.sub(target)?.square()?.mean_all()
    }

    /// Mean absolute error
    /// MAE = mean(|pred - target|)
    pub fn MAE<T: Float>(pred: &Tensor<T>, target: &Tensor<T>) -> TensorResult<T> {
        if pred.shape() != target.shape() {
            return Err(TensorError::ShapeMismatch {
                op: "mae",
                lhs: pred.shape().to_vec(),
                rhs: target.shape().to_vec(),
            });
        }
        pred.sub(target)?.abs()?.mean_all()
    }

    /// Root mean squared error
    /// RMSE = sqrt(mean((pred - target)^2))
    pub fn RMSE<T: Float>(pred: &Tensor<T>, target: &Tensor<T>) -> TensorResult<T> {
        Ok(MSE(pred, target)?.sqrt())
    }

    /// Huber Loss
    /// delta: thresh where loss transitions from quadratic to linear
    /// Loss = {|diff| < delta -> 0.5 * diff^2,delta * (diff - 0.5 * diff)}
    pub fn Huber<T: Float>(pred: &Tensor<T>, target: &Tensor<T>, delta: T) -> TensorResult<T> {
        if pred.shape() != target.shape() {
            return Err(TensorError::ShapeMismatch {
                op: "huber",
                lhs: pred.shape().to_vec(),
                rhs: target.shape().to_vec(),
            });
        }
        let diff = pred.sub(target)?;
        let abs_diff = diff.abs()?;
        let quadratic = abs_diff.le(&Tensor::scalar(delta))?;
        let ret = quadratic.where_cond(
            &diff.square()?.mul_scalar(T::from_f64(0.5))?,
            &abs_diff
                .mul_scalar(delta)?
                .sub(&Tensor::scalar(delta * delta * T::from_f64(0.5)))?,
        )?;
        ret.mean_all()
    }

    /// Smooth L1 (Huber with delta=1.0)
    pub fn SmoothL1<T: Float>(pred: &Tensor<T>, target: &Tensor<T>) -> TensorResult<T> {
        Huber(pred, target, T::one())
    }

    /// Binary Cross Entropy
    /// BCE = -mean(target * log( pred)+ (1 - target)* log(1- pred))
    pub fn BCE<T: Float>(pred: &Tensor<T>, target: &Tensor<T>) -> TensorResult<T> {
        if pred.shape() != target.shape() {
            return Err(TensorError::ShapeMismatch {
                op: "binary_cross_entropy",
                lhs: pred.shape().to_vec(),
                rhs: target.shape().to_vec(),
            });
        }
        let eps = T::epsilon();
        let clamped = pred.clamp(eps, T::one() - eps)?;
        target
            .mul(&clamped.ln()?)?
            .add(
                &target
                    .sub_scalar(T::one())?
                    .mul(&clamped.sub_scalar(T::one())?.ln()?)?,
            )?
            .neg()?
            .mean_all()
    }

    /// Binary Cross Entropy with Logits as input
    pub fn BCElogits<T: Float>(pred: &Tensor<T>, target: &Tensor<T>) -> TensorResult<T> {
        if pred.shape() != target.shape() {
            return Err(TensorError::ShapeMismatch {
                op: "binary_cross_entropy_with_logits",
                lhs: pred.shape().to_vec(),
                rhs: target.shape().to_vec(),
            });
        }
        let mx = pred.neg()?.max_all()?;
        let term1 = pred
            .neg()?
            .mul_scalar(T::one())?
            .exp()?
            .ln()?
            .add_scalar(mx)?;
        let term2 = pred.sub_scalar(mx)?.exp()?.ln()?.add_scalar(mx)?;
        pred.mul(target)?.sub(&term1)?.add(&term2)?.mean_all()
    }

    /// Categorical cross entropy
    /// CE = -sum(target * log(pred))
    /// pred: predicted probabilities, shape [batch, num_classes]
    /// target: one-hot encoded labels, shape [batch, num_classes]
    pub fn CCE<T: Float>(pred: &Tensor<T>, target: &Tensor<T>) -> TensorResult<T> {
        if pred.shape() != target.shape() {
            return Err(TensorError::ShapeMismatch {
                op: "cross_entropy",
                lhs: pred.shape().to_vec(),
                rhs: target.shape().to_vec(),
            });
        }
        let eps = T::epsilon();
        let clamped = pred.clamp(eps, T::one())?;
        Ok(target.mul(&clamped.ln()?)?.neg()?.sum_all()? / T::from_f64(pred.shape()[0] as f64))
    }

    /// Cross Entropy with Logits (combines LogSoftmax + NLLLoss)
    /// pred: raw logits, shape [batch, num_classes]
    /// target: class indices, shape [batch]
    pub fn CCElogits<T: Float>(pred: &Tensor<T>, target: &Tensor<i64>) -> TensorResult<T> {
        if pred.ndim() != 2 {
            return Err(TensorError::InvalidShape(
                "CCElogits expects 2D logits".into(),
            ));
        }
        let (batch_sz, n_class) = (pred.shape()[0], pred.shape()[1]);
        if target.numel() != batch_sz {
            return Err(TensorError::ShapeMismatch {
                op: "CCElogits",
                lhs: pred.shape().to_vec(),
                rhs: target.shape().to_vec(),
            });
        }
        // Log softmax = z - sum(log(e^z))
        let logits = pred.sub(&pred.max(1, true)?)?;
        let log_softmax = logits.exp()?.sum(1, true)?.ln()?.neg()?.add(&logits)?;

        let target = target.to_vec()?;
        let log_softmax = log_softmax.to_vec()?;
        let mut loss = T::zero();
        for i in 0..batch_sz {
            let idx = target[i] as usize;
            if idx < n_class {
                loss += log_softmax[i * n_class + idx];
            }
        }
        Ok(loss.neg() / T::from_f64(batch_sz as f64))
    }

    /// Negative Log Likelihood
    /// NLL = -mean(log(pred[target_class]))
    /// pred: log probabilities, shape [batch, num_classes]
    /// target: class indices, shape [batch]
    pub fn NLL<T: Float>(pred: &Tensor<T>, target: &Tensor<i64>) -> TensorResult<T> {
        if pred.ndim() != 2 {
            return Err(TensorError::InvalidShape(
                "nll_loss expects 2D log probabilities".into(),
            ));
        }
        let (batch_sz, n_class) = (pred.shape()[0], pred.shape()[1]);
        if target.numel() != batch_sz {
            return Err(TensorError::ShapeMismatch {
                op: "nll_loss",
                lhs: pred.shape().to_vec(),
                rhs: target.shape().to_vec(),
            });
        }

        let pred_data = pred.to_vec()?;
        let target = target.to_vec()?;
        let mut loss = T::zero();
        for i in 0..batch_sz {
            let idx = target[i] as usize;
            if idx < n_class {
                loss -= pred_data[i * n_class + idx];
            }
        }
        Ok(loss / T::from_f64(batch_sz as f64))
    }

    /// Forward KL Divergence Loss
    /// KL(t || p) = sum(t * log(t/p))
    pub fn KLdiv<T: Float>(pred: &Tensor<T>, target: &Tensor<T>) -> TensorResult<T> {
        if pred.shape() != target.shape() {
            return Err(TensorError::ShapeMismatch {
                op: "kl_div",
                lhs: pred.shape().to_vec(),
                rhs: target.shape().to_vec(),
            });
        }
        let eps = T::epsilon();
        let p_clamped = pred.clamp(eps, T::one())?;
        let t_clamped = target.clamp(eps, T::one())?;
        t_clamped.mul(&t_clamped.div(&p_clamped)?.ln()?)?.sum_all()
    }

    /// Reverse KL Divergence Loss
    /// KL(p || t) = sum(p * log(p/t))
    pub fn RevKLdiv<T: Float>(pred: &Tensor<T>, target: &Tensor<T>) -> TensorResult<T> {
        if pred.shape() != target.shape() {
            return Err(TensorError::ShapeMismatch {
                op: "kl_div",
                lhs: pred.shape().to_vec(),
                rhs: target.shape().to_vec(),
            });
        }
        let eps = T::epsilon();
        let p_clamped = pred.clamp(eps, T::one())?;
        let t_clamped = target.clamp(eps, T::one())?;
        t_clamped.mul(&t_clamped.div(&p_clamped)?.ln()?)?.sum_all()
    }

    /// Hinge Loss
    /// Hinge = mean(relu(1 - t*p))
    pub fn Hinge<T: Float>(pred: &Tensor<T>, target: &Tensor<T>) -> TensorResult<T> {
        if pred.shape() != target.shape() {
            return Err(TensorError::ShapeMismatch {
                op: "hinge",
                lhs: pred.shape().to_vec(),
                rhs: target.shape().to_vec(),
            });
        }
        Tensor::scalar(T::one())
            .sub(&pred.mul(target)?)?
            .relu()?
            .mean_all()
    }

    /// Cosine Loss
    pub fn CosineLoss<T: Float>(
        input1: &Tensor<T>,
        input2: &Tensor<T>,
        target: &Tensor<T>,
        margin: T,
    ) -> TensorResult<T> {
        if input1.shape() != input2.shape() || input1.shape() != target.shape() {
            return Err(TensorError::ShapeMismatch {
                op: "cosine_embedding_loss",
                lhs: input1.shape().to_vec(),
                rhs: input2.shape().to_vec(),
            });
        }

        let n1 = input1.square()?.sum_all()?.sqrt();
        let n2 = input2.square()?.sum_all()?.sqrt();

        let cosine_sim = input1.mul(input2)?.sum_all()? / (n1 * n2);

        let sim = T::one() - cosine_sim;
        let dissim = cosine_sim.sub(margin).max(T::zero());

        let target_data = target.to_vec()?;
        let mut total_loss = T::zero();
        for &t in &target_data {
            if t > T::zero() {
                total_loss += sim;
            } else {
                total_loss += dissim;
            }
        }
        Ok(total_loss / T::from_f64(target_data.len() as f64))
    }

    /// Poisson Negative Log Likelihood Loss
    /// loss = mean(pred - target * log(pred) + log(target!))
    pub fn PoissonNNL<T: Float>(pred: &Tensor<T>, target: &Tensor<T>) -> TensorResult<T> {
        if pred.shape() != target.shape() {
            return Err(TensorError::ShapeMismatch {
                op: "poisson_nll",
                lhs: pred.shape().to_vec(),
                rhs: target.shape().to_vec(),
            });
        }
        let eps = T::epsilon();
        let clamped = pred.clamp(eps, T::highest())?;
        clamped.sub(&target.mul(&clamped.ln()?)?)?.mean_all()
    }
}

pub mod Classific {
    use super::*;

    /// Accuracy
    /// acc = tp + tn / tot_pred
    pub fn Accuracy<T: Float>(pred: &Tensor<T>, target: &Tensor<i64>) -> TensorResult<f64> {
        if pred.shape() != target.shape() {
            return Err(TensorError::ShapeMismatch {
                op: "accuracy",
                lhs: pred.shape().to_vec(),
                rhs: target.shape().to_vec(),
            });
        }
        let pred = pred.to_vec()?;
        let target = target.to_vec()?;
        Ok(pred
            .iter()
            .zip(target.iter())
            .filter(|(p, t)| p.to_f64().round() as i64 == **t)
            .count() as f64
            / pred.len() as f64)
    }

    /// Confusion Matrix
    pub fn ConfusionMat<T: Float>(
        pred: &Tensor<T>,
        target: &Tensor<i64>,
        num_classes: usize,
    ) -> TensorResult<Tensor<i64>> {
        if pred.shape() != target.shape() {
            return Err(TensorError::ShapeMismatch {
                op: "confusion_matrix",
                lhs: pred.shape().to_vec(),
                rhs: target.shape().to_vec(),
            });
        }

        let pred = pred.to_vec()?;
        let target = target.to_vec()?;
        let mut mat = vec![0i64; num_classes * num_classes];
        for (p, t) in pred.iter().zip(target.iter()) {
            let pred_idx = p.to_f64().round() as usize;
            let target_idx = *t as usize;
            if pred_idx < num_classes && target_idx < num_classes {
                mat[target_idx * num_classes + pred_idx] += 1;
            }
        }
        Tensor::from_vec(mat, &[num_classes, num_classes])
    }

    /// Precision
    /// prec = TP / (TP + FP)
    pub fn Precision<T: Float>(
        pred: &Tensor<T>,
        target: &Tensor<i64>,
        num_classes: usize,
    ) -> TensorResult<Vec<f64>> {
        let cm = ConfusionMat(pred, target, num_classes)?;
        let cm = cm.to_vec()?;
        let mut ret = Vec::with_capacity(num_classes);
        for class in 0..num_classes {
            let tp = cm[class * num_classes + class];
            let fp: i64 = (0..num_classes)
                .filter(|&i| i != class)
                .map(|i| cm[i * num_classes + class])
                .sum();
            ret.push(if tp + fp > 0 {
                tp as f64 / (tp + fp) as f64
            } else {
                0.0
            });
        }
        Ok(ret)
    }

    /// Recall (Sensitivity)
    /// recall = TP / (TP + FN)
    pub fn Recall<T: Float>(
        pred: &Tensor<T>,
        target: &Tensor<i64>,
        num_classes: usize,
    ) -> TensorResult<Vec<f64>> {
        let cm = ConfusionMat(pred, target, num_classes)?;
        let cm = cm.to_vec()?;
        let mut ret = Vec::with_capacity(num_classes);
        for class in 0..num_classes {
            let tp = cm[class * num_classes + class];
            let fn_count: i64 = (0..num_classes)
                .filter(|&i| i != class)
                .map(|i| cm[class * num_classes + i])
                .sum();
            ret.push(if tp + fn_count > 0 {
                tp as f64 / (tp + fn_count) as f64
            } else {
                0.0
            });
        }
        Ok(ret)
    }

    /// F1 Score
    /// F1 = 2 * (p * r) / (p + r)
    pub fn F1<T: Float>(
        pred: &Tensor<T>,
        target: &Tensor<i64>,
        num_classes: usize,
    ) -> TensorResult<Vec<f64>> {
        let pr = Precision(pred, target, num_classes)?;
        let rr = Recall(pred, target, num_classes)?;
        let mut ret = Vec::with_capacity(num_classes);
        for (p, r) in pr.iter().zip(rr.iter()) {
            ret.push(if p + r > 0.0 {
                2.0 * p * r / (p + r)
            } else {
                0.0
            });
        }
        Ok(ret)
    }

    /// Macro F1 Score (avg of f1 scores across all classes)
    pub fn MacroF1<T: Float>(
        pred: &Tensor<T>,
        target: &Tensor<i64>,
        num_classes: usize,
    ) -> TensorResult<f64> {
        let x = F1(pred, target, num_classes)?;
        Ok(x.iter().sum::<f64>() / x.len() as f64)
    }

    /// Micro F1 Score (global f1 using total TP, FP, FN)
    pub fn MicroF1<T: Float>(
        pred: &Tensor<T>,
        target: &Tensor<i64>,
        num_classes: usize,
    ) -> TensorResult<f64> {
        let cm = ConfusionMat(pred, target, num_classes)?;
        let cm = cm.to_vec()?;
        let mut t_tp = 0i64;
        let mut t_fp = 0i64;
        let mut t_fn = 0i64;
        for class in 0..num_classes {
            t_tp += cm[class * num_classes + class];
            t_fp += (0..num_classes)
                .filter(|&i| i != class)
                .map(|i| cm[i * num_classes + class])
                .sum::<i64>();
            t_fn += (0..num_classes)
                .filter(|&i| i != class)
                .map(|i| cm[class * num_classes + i])
                .sum::<i64>();
        }
        let p = if t_tp + t_fp > 0 {
            t_tp as f64 / (t_tp + t_fp) as f64
        } else {
            0.0
        };
        let r = if t_tp + t_fn > 0 {
            t_tp as f64 / (t_tp + t_fn) as f64
        } else {
            0.0
        };
        if p + r > 0.0 {
            Ok(2.0 * p * r / (p + r))
        } else {
            Ok(0.0)
        }
    }

    /// Specificity (True Negative Rate)
    /// specificity = TN / (TN + FP)
    pub fn Specificity<T: Float>(
        pred: &Tensor<T>,
        target: &Tensor<i64>,
        num_classes: usize,
    ) -> TensorResult<Vec<f64>> {
        let cm = ConfusionMat(pred, target, num_classes)?;
        let cm = cm.to_vec()?;
        let mut ret = Vec::with_capacity(num_classes);
        for class in 0..num_classes {
            let tn: i64 = (0..num_classes)
                .flat_map(|i| (0..num_classes).map(move |j| (i, j)))
                .filter(|&(i, j)| i != class && j != class)
                .map(|(i, j)| cm[i * num_classes + j])
                .sum();
            let fp: i64 = (0..num_classes)
                .filter(|&i| i != class)
                .map(|i| cm[i * num_classes + class])
                .sum();
            ret.push(if tn + fp > 0 {
                tn as f64 / (tn + fp) as f64
            } else {
                0.0
            });
        }
        Ok(ret)
    }

    /// Area Under ROC Curve (AUC) - simplified implementation
    // Used ai for this
    pub fn Auc_Roc<T: Float>(pred: &Tensor<T>, target: &Tensor<i64>) -> TensorResult<f64> {
        if pred.shape() != target.shape() {
            return Err(TensorError::ShapeMismatch {
                op: "auc_roc",
                lhs: pred.shape().to_vec(),
                rhs: target.shape().to_vec(),
            });
        }
        let pred = pred.to_vec()?;
        let target = target.to_vec()?;

        // Sort by predicted scores
        let mut indexed: Vec<(f64, i64)> = pred
            .iter()
            .zip(target.iter())
            .map(|(p, t)| (p.to_f64(), *t))
            .collect();
        indexed.sort_by(|a, b| a.0.partial_cmp(&b.0).unwrap());

        let mut tpr = 0.0;
        let mut fpr = 0.0;
        let mut auc = 0.0;
        let mut prev_fpr = 0.0;
        let mut prev_tpr = 0.0;
        let total_pos = target.iter().filter(|&t| *t == 1).count() as f64;
        let total_neg = target.iter().filter(|&t| *t == 0).count() as f64;

        if total_pos == 0.0 || total_neg == 0.0 {
            return Ok(0.0);
        }

        for (_, label) in indexed {
            if label == 1 {
                tpr += 1.0 / total_pos;
            } else {
                fpr += 1.0 / total_neg;
                // Trapezoidal rule
                auc += (fpr - prev_fpr) * (tpr + prev_tpr) * 0.5;
                prev_fpr = fpr;
                prev_tpr = tpr;
            }
        }
        Ok(auc)
    }
}

/// Regression Metrics Module
pub mod regression {
    use super::*;

    /// R squared
    /// R2 = 1 - (SS_res / SS_tot)
    /// SS_res = sum((y_true - y_pred)^2)
    /// SS_tot = sum((y_true - y_mean)^2)
    pub fn R2_score<T: Float>(pred: &Tensor<T>, target: &Tensor<T>) -> TensorResult<f64> {
        if pred.shape() != target.shape() {
            return Err(TensorError::ShapeMismatch {
                op: "r2_score",
                lhs: pred.shape().to_vec(),
                rhs: target.shape().to_vec(),
            });
        }
        let ss_res = pred.sub(target)?.square()?.sum_all()?.to_f64();
        let t_mean = target.mean_all()?.to_f64();
        let ss_tot = target
            .sub_scalar(T::from_f64(t_mean))?
            .square()?
            .sum_all()?
            .to_f64();
        if ss_tot == 0.0 {
            if ss_res == 0.0 {
                return Ok(1.0);
            }
            return Ok(0.0);
        }
        Ok(1.0 - ss_res / ss_tot)
    }

    /// Adjusted R squared
    /// AdjR2 = 1 - (1 - R2) * (n - 1) / (n - p - 1)
    /// n: No of samples, p: No of independent varibs
    pub fn AdjR2_score<T: Float>(
        pred: &Tensor<T>,
        target: &Tensor<T>,
        n_iv: usize,
    ) -> TensorResult<f64> {
        let n = pred.numel();
        if n < n_iv + 1 {
            return Ok(0.0);
        }
        Ok(1.0 - (1.0 - R2_score(pred, target)?) * ((n - 1) as f64 / (n - n_iv - 1) as f64))
    }

    /// Mean Absolute Percentage Error
    /// MAPE = mean(|(target - pred) / target|) * 100
    pub fn MAPE<T: Float>(pred: &Tensor<T>, target: &Tensor<T>) -> TensorResult<f64> {
        if pred.shape() != target.shape() {
            return Err(TensorError::ShapeMismatch {
                op: "mape",
                lhs: pred.shape().to_vec(),
                rhs: target.shape().to_vec(),
            });
        }
        let target = target.to_vec()?;
        let pred = pred.to_vec()?;

        let mut sm = 0.0;
        let mut cnt = 0;
        for (t, p) in target.iter().zip(pred.iter()) {
            if t.to_f64().abs() > f64::EPSILON {
                sm += ((t.to_f64() - p.to_f64()) / t.to_f64()).abs();
                cnt += 1;
            }
        }
        if cnt == 0 {
            return Ok(0.0);
        } else {
            Ok((sm / cnt as f64) * 100.0)
        }
    }

    /// Mean Squared Logarithmic Error
    /// MSLE = mean((log(target + 1) - log(pred + 1))^2)
    pub fn MSLE<T: Float>(pred: &Tensor<T>, target: &Tensor<T>) -> TensorResult<f64> {
        if pred.shape() != target.shape() {
            return Err(TensorError::ShapeMismatch {
                op: "msle",
                lhs: pred.shape().to_vec(),
                rhs: target.shape().to_vec(),
            });
        }
        let log_pred = pred.add_scalar(T::one())?.ln()?;
        let log_target = target.add_scalar(T::one())?.ln()?;
        log_pred
            .sub(&log_target)?
            .square()?
            .mean_all()
            .map(|t| t.to_f64())
    }

    pub fn MSE<T: Float>(pred: &Tensor<T>, target: &Tensor<T>) -> TensorResult<f64> {
        super::Loss::MSE(pred, target).map(|t| t.to_f64())
    }

    /// Mean Absolute Error (for reference)
    pub fn MAE<T: Float>(pred: &Tensor<T>, target: &Tensor<T>) -> TensorResult<f64> {
        super::Loss::MAE(pred, target).map(|t| t.to_f64())
    }

    /// Root Mean Squared Error (for reference)
    pub fn RMSE<T: Float>(pred: &Tensor<T>, target: &Tensor<T>) -> TensorResult<f64> {
        super::Loss::RMSE(pred, target).map(|t| t.to_f64())
    }

    /// Explained Variance
    ///  1 - Var(y - y_pred) / Var(y)
    pub fn explained_variance<T: Float>(pred: &Tensor<T>, target: &Tensor<T>) -> TensorResult<f64> {
        if pred.shape() != target.shape() {
            return Err(TensorError::ShapeMismatch {
                op: "explained_variance",
                lhs: pred.shape().to_vec(),
                rhs: target.shape().to_vec(),
            });
        }
        let res = target.sub(pred)?;
        let var_res = res.var_all(true)?.to_f64().max(0.0);
        let var_target = target.var_all(true)?.to_f64();
        if var_target == 0.0 {
            return Ok(1.0);
        } else {
            Ok(1.0 - var_res / var_target)
        }
    }

    /// Max Absolute Error
    pub fn MaxAbsErr<T: Float>(pred: &Tensor<T>, target: &Tensor<T>) -> TensorResult<f64> {
        if pred.shape() != target.shape() {
            return Err(TensorError::ShapeMismatch {
                op: "max_error",
                lhs: pred.shape().to_vec(),
                rhs: target.shape().to_vec(),
            });
        }
        pred.sub(target)?.abs()?.max_all().map(|t| t.to_f64())
    }

    /// Median Absolute Error
    pub fn MedianAbsErr<T: Float>(pred: &Tensor<T>, target: &Tensor<T>) -> TensorResult<f64> {
        if pred.shape() != target.shape() {
            return Err(TensorError::ShapeMismatch {
                op: "median_absolute_error",
                lhs: pred.shape().to_vec(),
                rhs: target.shape().to_vec(),
            });
        }
        pred.sub(target)?.abs()?.median_all().map(|t| t.to_f64())
    }
}
```

### `src/crates/ModelSaveLoad/Cargo.toml`

- 84 bytes; 6 lines; SHA-256 `ca51a73164e60d2d9674b6ba32ea050f597ca569d97d8a3d6b300c8d20737cfb`.

```toml
[package]
name = "ModelSaveLoad"
version = "0.1.0"
edition = "2024"

[dependencies]
```

### `src/crates/ModelSaveLoad/src/lib.rs`

- 210 bytes; 14 lines; SHA-256 `c04c976b49d9540ebad87db788a0887ce2806ffef3f1ea64736bb845e6c7568b`.

```rust
pub fn add(left: u64, right: u64) -> u64 {
    left + right
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn it_works() {
        let result = add(2, 2);
        assert_eq!(result, 4);
    }
}
```

### `src/crates/NeuralNets/Cargo.toml`

- 187 bytes; 9 lines; SHA-256 `fb0fed446f8506755dd773588a041d6c41b9b9a756d7441f2311da4b8d6f1289`.

```toml
[package]
name = "NeuralNets"
version = "0.1.0"
edition = "2024"

[dependencies]
Tensors = { path = "../Tensors" }
Utilities = { path = "../Utilities" }
Metrics = { path = "../Metrics" }
```

### `src/crates/NeuralNets/src/common.rs`

- 2,809 bytes; 114 lines; SHA-256 `3859d8bcc1f942a5056fcd5930c0ecd0e472e3a68df5995df06bdda72f483330`.

```rust
use Tensors::{dtype::Float, error::TensorError, tensor::Tensor};
pub type Result<T> = std::result::Result<T, TensorError>;

pub(crate) fn invalid(message: impl Into<String>) -> TensorError {
    TensorError::InvalidShape(message.into())
}

/// Elementwise activation
#[derive(Clone, Copy, Debug, PartialEq)]
pub enum Activation {
    None,
    Linear,
    Relu,
    LeakyRelu(f64),
    Sigmoid,
    Tanh,
    Gelu,
    Elu(f64),
    Selu,
    SiLu,
    Softplus,
    Mish,
    Softsign,
    HardSigmoid,
    HardTanh {min: f64,max: f64},
    Softmax,
}

/// Weight init strats
#[derive(Clone, Copy, Debug, PartialEq)]
pub enum Initializer {
    He,
    Kaimang,

    Xavier,
    Glorot,

    Normal,
    Uniform { bound: f64 },

    KaimingUniform,
    HeUniform,

    KaimingNormal,
    HeNormal,

    XavierUniform,
    GlorotUniform,

    LeCunNormal,
    LeCunUniform,

    Zeros,
    Ones,
    Constant(f64),
}


#[derive(Clone, Copy, Debug, PartialEq)]
pub enum Loss {
    MeanSquaredError,
    MeanAbsoluteError,
    BinaryCrossEntropy,
    CategoricalCrossEntropy,
    BinaryCrossEntropyWithLogits,
    CategoricalCrossEntropyWithLogits,
    Huber {delta: f64},
    SmoothL1,
    KullbackLeibler,
    Hinge,
    PoissonNll,
}

#[derive(Clone, Debug)]
pub struct FitOptions {
    pub epochs: usize,
    pub batch_size: usize,
    pub shuffle: bool,
    pub seed: u64,
}

impl Default for FitOptions {
    fn default() -> Self { Self {epochs: 100,batch_size: 32,shuffle: true,seed: 42} }
}

#[derive(Clone, Copy, Debug, PartialEq)]
pub struct EpochMetrics {
    pub epoch: usize,
    pub loss: f64,
    pub samples: usize,
}


pub fn valid_unit(x: f64) -> bool {x.is_finite() && (0.0..1.0).contains(&x)}
pub fn valid_positive(x: f64) -> bool {x.is_finite() && x > 0.0}
pub fn valid_nonnegative(x: f64) -> bool {x.is_finite() && x >= 0.0}

pub fn validate_feature_input<T: Float>(input: &Tensor<T>, features: usize, name: &str) -> Result<()> {
    if input.ndim() < 2 || input.shape().last() != Some(&features) { return Err(invalid(format!("{name} expects final dimension {features}, got {:?}",input.shape()))); }
    Ok(())
}

pub fn flatten<T: Float>(input: &Tensor<T>) -> Result<Tensor<T>> {
    if input.ndim() < 2 {return Err(invalid("Flatten layer requires batch dim and at least 1 feature dim"));}
    Ok(input.reshape(&[input.shape()[0] as isize, -1])?)
}

pub fn validate_activation(activation: Activation) -> Result<()> {
    match activation {
        Activation::LeakyRelu(a) | Activation::Elu(a) if !a.is_finite() || a < 0.0 => Err(invalid("activation coeff must be finite and non negative")),
        Activation::HardTanh { min, max } if !min.is_finite() || !max.is_finite() || min >= max => {Err(invalid("hardtanh requires finite min & max where min < max"))}
        _ => Ok(()),
    }
}
```

### `src/crates/NeuralNets/src/layer.rs`

- 39,022 bytes; 677 lines; SHA-256 `56c818af4634456843e503e13fb6be2bf1f0b07974fc4ae89490d86369d1765a`.

```rust
use Tensors::{autograd::Comp, dtype::Float, tensor::Tensor};
use Utilities::random::Random::Rng;
use crate::{common::{Activation, Initializer, Result, flatten, invalid, validate_activation, validate_feature_input}, layers::{attention::{Attention, MultiHeadAttention, TransformerEncoderLayer}, basic::{BatchNorm1d, Dense, Dropout, Identity, LayerNorm, PRelu, RMSNorm, ResidualBlock, Unflatten}, cnn::{AdaptiveAvgPool1d, AdaptiveAvgPool2d, AdaptiveMaxPool1d, AdaptiveMaxPool2d, AvgPool1d, AvgPool2d, Conv1d, Conv2d, ConvTranspose1d, ConvTranspose2d, MaxPool1d, MaxPool2d, validate_conv1d_input}, positional::{RotaryPositionalEncoding, SinusoidalPositionalEncoding}, rnn::{Gru, Lstm}}};

/// Layer Wrapper using for NN
#[derive(Clone,Debug)]
pub enum Layer<T: Float> {
    Dense(Dense<T>),
    Conv1d(Conv1d<T>),
    Conv2d(Conv2d<T>),
    ConvTranspose1d(ConvTranspose1d<T>),
    ConvTranspose2d(ConvTranspose2d<T>),
    Dropout(Dropout),
    Identity(Identity),
    Unflatten(Unflatten),
    LayerNorm(LayerNorm<T>),
    RMSNorm(RMSNorm<T>),
    BatchNorm1d(BatchNorm1d<T>),
    PRelu(PRelu<T>),
    Residual(Box<ResidualBlock<T>>),
    Activation(Activation),
    Flatten,
    MaxPool2d(MaxPool2d),
    AvgPool2d(AvgPool2d),
    MaxPool1d(MaxPool1d),
    AvgPool1d(AvgPool1d),
    AdaptiveMaxPool1d(AdaptiveMaxPool1d),
    AdaptiveAvgPool1d(AdaptiveAvgPool1d),
    AdaptiveMaxPool2d(AdaptiveMaxPool2d),
    AdaptiveAvgPool2d(AdaptiveAvgPool2d),
    GlobalAvgPool1d,
    GlobalMaxPool1d,
    GlobalAvgPool2d,
    GlobalMaxPool2d,
    Lstm(Lstm<T>),
    Gru(Gru<T>),
    Attention(Attention),
    MultiHeadAttention(MultiHeadAttention<T>),
    Transformer(TransformerEncoderLayer<T>),
    SinusoidalPositionalEncoding(SinusoidalPositionalEncoding),
    RotaryPositionalEncoding(RotaryPositionalEncoding),
    Layer(Box<Layer<T>>)
}

impl<T: Float> Layer<T> {

    pub fn unwrapped(&self) -> &Self {
        match self {
            Self::Layer(layer) => layer.unwrapped(),
            layer => layer,
        }
    }

    /// Get the tensor params from the Layer
    pub fn params(&self) -> Vec<Tensor<T>> {
        match self {
            Self::Dense(x) => vec![x.weights.clone(), x.bias.clone()],
            Self::Conv1d(x) => vec![x.weights.clone(), x.bias.clone()],
            Self::Conv2d(x) => vec![x.weights.clone(), x.bias.clone()],
            Self::ConvTranspose1d(x) => vec![x.weights.clone(), x.bias.clone()],
            Self::ConvTranspose2d(x) => vec![x.weights.clone(), x.bias.clone()],
            Self::LayerNorm(x) => vec![x.weight.clone(), x.bias.clone()],
            Self::RMSNorm(x) => vec![x.weight.clone()],
            Self::BatchNorm1d(x) => vec![x.weight.clone(), x.bias.clone()],
            Self::PRelu(x) => vec![x.weight.clone()],
            Self::Residual(x) => x.layers.iter().flat_map(Layer::params).collect(),
            Self::Lstm(x) => vec![x.w_ih.clone(), x.w_hh.clone(), x.b_ih.clone(), x.b_hh.clone()],
            Self::Gru(x) => vec![x.w_ih.clone(), x.w_hh.clone(), x.b_ih.clone(), x.b_hh.clone()],
            Self::MultiHeadAttention(x) => x.params(),
            Self::Transformer(x) => x.params(),
            Self::Layer(x) => x.params(),
            _ => Vec::new(),
        }
    }

    /// Get the total no of trainable params in the entire Layered Network
    pub fn param_count(&self) -> usize{
        let mut cnt = 0;
        self._param_cnt_helper(&mut cnt); 
        cnt
    }

    fn _param_cnt_helper(&self,cnt:&mut usize) {
        match self{
            Layer::AvgPool1d(x) => *cnt += x.param_count(),
            Layer::AvgPool2d(x) => *cnt += x.param_count(),
            Layer::BatchNorm1d(x) => *cnt += x.param_count(),
            Layer::Conv1d(x) => *cnt += x.param_count(),
            Layer::Conv2d(x) => *cnt += x.param_count(),
            Layer::Dense(x) => *cnt += x.param_count(),
            Layer::Dropout(x) => *cnt += x.param_count(),
            Layer::Activation(_) | Layer::Flatten | Layer::Identity(_) | Layer::Unflatten(_) | Layer::SinusoidalPositionalEncoding(_) | Layer::RotaryPositionalEncoding(_) | Layer::AdaptiveAvgPool1d(_) | Layer::AdaptiveAvgPool2d(_) | Layer::AdaptiveMaxPool1d(_) | Layer::AdaptiveMaxPool2d(_) | Layer::GlobalAvgPool1d | Layer::GlobalAvgPool2d | Layer::GlobalMaxPool1d | Layer::GlobalMaxPool2d | Layer::MaxPool1d(_) | Layer::MaxPool2d(_)=> *cnt += 0,
            Layer::LayerNorm(x) => *cnt += x.param_count(),
            Layer::PRelu(x) => *cnt += x.param_count(),
            Layer::Residual(x) => x.layers.iter().for_each(|x| x._param_cnt_helper(cnt)),
            Layer::ConvTranspose1d(x) => *cnt += x.param_count(),
            Layer::ConvTranspose2d(x) => *cnt += x.param_count(),
            Layer::Lstm(x) => *cnt += x.param_count(),
            Layer::Gru(x) => *cnt += x.param_count(),
            Layer::MultiHeadAttention(x) => *cnt += x.param_count(),
            Layer::Transformer(x) => *cnt += x.param_count(),
            Layer::Attention(x) => *cnt += x.param_count(),
            Layer::RMSNorm(x) => *cnt += x.param_count(),
            Layer::Layer(x) => *cnt += x.param_count()
        };
    }

    /// Set the params in the Layer Network
    pub fn set_params(&mut self, params: &[Tensor<T>]) -> Result<()> {
        match self {
            Self::MultiHeadAttention(layer) => layer.set_params(params),
            Self::Transformer(layer) => layer.set_params(params),
            Self::Dense(layer) => {
                if params.len() != 2 { return Err(invalid("Dense layer requires weight and bias tensors")); }
                layer.set_parameters(params)
            }
            Self::Conv1d(layer) => layer.set_parameters(params),
            Self::Conv2d(layer) => layer.set_parameters(params),
            Self::ConvTranspose1d(layer) => layer.set_parameters(params),
            Self::ConvTranspose2d(layer) => layer.set_parameters(params),
            Self::Lstm(layer) => layer.set_parameters(params),
            Self::Gru(layer) => layer.set_parameters(params),

            Self::LayerNorm(layer) => set_wt_b(&mut layer.weight, &mut layer.bias, params),
            Self::RMSNorm(layer) => {
                if params.len() != 1 || params[0].shape() != layer.weight.shape() { return Err(invalid("RMS norm params shape mismatch")); }
                if params[0].device() != layer.weight.device() { return Err(invalid("RMSnorm layer requires weight on same device")); }
                layer.weight = params[0].clone();
                Ok(())
            },
            Self::BatchNorm1d(layer) => set_wt_b(&mut layer.weight, &mut layer.bias, params),
            Self::PRelu(layer) => {
                if params.len() != 1 || params[0].shape() != layer.weight.shape() { return Err(invalid("Prelu shape mismatch")); }
                if params[0].device() != layer.weight.device() { return Err(invalid("prelu layer requires weight on same device")); }
                layer.weight = params[0].clone();
                Ok(())
            },
            Self::Residual(block) => {
                // Get the total size of tensor coming into the layer from all children
                let expected: usize = block.layers.iter().map(|child| child.params().len()).sum();
                if params.len() != expected { return Err(invalid("Residual param count mismatch"));}
                let mut st = 0;
                for child in &mut block.layers {
                    let l = child.params().len();
                    if l > 0 {
                        child.set_params(&params[st..st + l])?;
                        st += l;
                    }
                }
                Ok(())
            },
            Self::Layer(z) => {
                z.set_params(params)?;
                Ok(())
            },
            _ if params.is_empty() => Ok(()),
            _ => Err(invalid("stateless layer cannot accept parameters")),
        }
    }

    /// The output size of Network 
    pub fn output_size(&self, input_features: Option<usize>) -> Option<usize> {
        match self {
            Self::Dense(x) => Some(x.output_size()),
            Self::Conv1d(x) => Some(x.out_channels),
            Self::Conv2d(x) => Some(x.out_channels),
            Self::ConvTranspose1d(x) => Some(x.out_channels),
            Self::ConvTranspose2d(x) => Some(x.out_channels),
            Self::Lstm(x) => Some(x.hidden_sz),
            Self::Gru(x) => Some(x.hidden_sz),
            Self::LayerNorm(x) => Some(x.features),
            Self::RMSNorm(x) => Some(x.features),
            Self::BatchNorm1d(x) => Some(x.features),
            Self::PRelu(x) => Some(x.features),
            Self::Flatten => None,
            Self::MultiHeadAttention(x) => Some(x.embed_dim),
            Self::Transformer(x) => Some(x.embed_dim),
            Self::Layer(z) => z.output_size(input_features),
            _ => input_features,
        }
    }

    pub fn input_size(&self) -> Option<usize>{
        match self {
            Self::Dense(x) => Some(x.input_size()),
            Self::Conv1d(x) => Some(x.in_channels),
            Self::Conv2d(x) => Some(x.in_channels),
            Self::ConvTranspose1d(x) => Some(x.in_channels),
            Self::ConvTranspose2d(x) => Some(x.in_channels),
            Self::Lstm(x) => Some(x.input_sz),
            Self::Gru(x) => Some(x.input_sz),
            Self::LayerNorm(x) => Some(x.input_size()),
            Self::RMSNorm(x) => Some(x.features),
            Self::BatchNorm1d(x) => Some(x.input_size()),
            Self::PRelu(x) => Some(x.features),
            Self::Residual(x) => x.layers.iter().find_map(Layer::input_size),
            Self::MultiHeadAttention(x) => Some(x.embed_dim),
            Self::Transformer(x) => Some(x.embed_dim),
            Self::Flatten | Self::Dropout(_) | Self::Identity(_) | Self::Activation(_) | Self::Attention(_) | Self::SinusoidalPositionalEncoding(_) | Self::RotaryPositionalEncoding(_) | Self::MaxPool1d(_) | Self::MaxPool2d(_) | Self::AvgPool1d(_) | Self::AvgPool2d(_) | Self::AdaptiveAvgPool1d(_) | Self::AdaptiveAvgPool2d(_) | Self::AdaptiveMaxPool1d(_) | Self::AdaptiveMaxPool2d(_) | Self::GlobalAvgPool1d | Self::GlobalAvgPool2d | Self::GlobalMaxPool1d | Self::GlobalMaxPool2d | Self::Unflatten(_) => None,
            Self::Layer(z) => z.input_size()
        }
    }

    /// Fwd pass
    pub fn forward(&self, input: &Tensor<T>) -> Result<Tensor<T>> {
        match self {
            Self::Attention(layer) => layer.forward(input, input, input),
            Self::MultiHeadAttention(layer) => layer.forward(input),
            Self::Transformer(layer) => layer.forward(input),
            Self::SinusoidalPositionalEncoding(layer) => layer.forward(input),
            Self::RotaryPositionalEncoding(layer) => layer.forward(input),
            Self::Dense(layer) => layer.forward(input),
            Self::Conv1d(layer) => layer.forward(input),
            Self::Conv2d(layer) => layer.forward(input),
            Self::ConvTranspose1d(layer) => layer.forward(input),
            Self::ConvTranspose2d(layer) => layer.forward(input),
            Self::Lstm(layer) => layer.forward(input),
            Self::Gru(layer) => layer.forward(input),
            Self::Identity(_) => Ok(input.clone()),
            Self::Unflatten(layer) => unflatten(input,layer),
            Self::Dropout(_) => Ok(input.clone()),
            Self::Layer(z) => z.forward(input),
            Self::BatchNorm1d(layer) => {
                if input.ndim() != 2 { return Err(invalid("Batch norm expects [batch, features] input")); }
                validate_feature_input(input, layer.features, "batch norm")?;
                // ((x - mu)/sigma) * w + b
                input.sub(&layer.running_mean)?.div(&layer.running_var.add_scalar(layer.epsilon)?.sqrt()?)?.mul(&layer.weight)?.add(&layer.bias).map_err(Into::into)
            },
            Self::LayerNorm(layer) => {
                validate_feature_input(input, layer.features, "layer norm")?;
                // ((x - mu)/sigma) * w + b
                input.layer_norm(layer.epsilon)?.mul(&layer.weight)?.add(&layer.bias).map_err(Into::into)
            },
            Self::RMSNorm(layer) => {
                validate_feature_input(input,layer.features,"RMS norm")?;
                //  w * (x / ( sqrt(mean(x^2) + eps)))
                input.div(&input.square()?.mean(-1,true)?.add_scalar(layer.epsilon)?.sqrt()?)?.mul(&layer.weight).map_err(Into::into)
            },
            Self::Activation(activation) => activate_tensor(input, *activation),
            Self::PRelu(layer) => {
                validate_feature_input(input, layer.features, "PReLU")?;
                // input > 0: input else w * input
                input.gt(&input.zeros_like())?.where_cond(input, &input.mul(&layer.weight)?)
            },
            Self::Residual(block) => {
                let mut output = input.clone();
                for child in &block.layers { output = child.forward(&output)?; }
                if output.shape() != input.shape() { return Err(invalid("residual block must preserve the input shape")); }
                input.add(&output).map_err(Into::into)
            }
            Self::Flatten => flatten(input),
            Self::MaxPool2d(layer) => Ok(input.max_pool2d_with_indices(layer.kernel, layer.stride, layer.padding)?.0),
            Self::AvgPool2d(layer) => input.avg_pool2d(layer.kernel,layer.stride,layer.padding,layer.count_pad).map_err(Into::into),
            Self::MaxPool1d(layer) => {
                if input.ndim() != 3 { return Err(invalid("MaxPool1d expects [batch, channels, length] input")); }
                Ok(input.unsqueeze(2)?.max_pool2d_with_indices((1, layer.kernel_size),(1, layer.stride),(0, layer.padding),)?.0.squeeze(2)?)
            }
            Self::AvgPool1d(layer) => {
                if input.ndim() != 3 { return Err(invalid("AvgPool1d expects [batch, channels, length] input")); }
                input.unsqueeze(2)?.avg_pool2d((1, layer.kernel_size),(1, layer.stride),(0, layer.padding),layer.count_pad,)?.squeeze(2).map_err(Into::into)
            }
            Self::AdaptiveMaxPool1d(layer) => adaptive_pool1d(input,layer.output_size,true),
            Self::AdaptiveAvgPool1d(layer) => adaptive_pool1d(input,layer.output_size,false),
            Self::AdaptiveMaxPool2d(layer) => adaptive_pool2d(input,layer.output_size,true),
            Self::AdaptiveAvgPool2d(layer) => adaptive_pool2d(input,layer.output_size,false),
            Self::GlobalAvgPool2d => {
                if input.ndim() != 4 {return Err(invalid("GlobalAvgPool2D expects NCHW 4 rank input"));}
                input.mean(3, true)?.mean(2, true).map_err(Into::into)
            }
            Self::GlobalMaxPool2d => {
                if input.ndim() != 4 {
                    return Err(invalid("GlobalMaxPool2D expects NCHW 4 rank input"));
                }
                input.max(3, true)?.max(2, true).map_err(Into::into)
            }
            Self::GlobalAvgPool1d => {
                if input.ndim() != 3 {
                    return Err(invalid("GlobalAvgPool1D expects [batch, channels, length] input"));
                }
                input.mean(2, true).map_err(Into::into)
            }
            Self::GlobalMaxPool1d => {
                if input.ndim() != 3 {
                    return Err(invalid("GlobalMaxPool1D expects [batch, channels, length] input"));
                }
                input.max(2, true).map_err(Into::into)
            }
        }
    }

    /// Build the autograd graph 
    pub fn forward_graph(&mut self,input: &Comp<T>,training: bool,rng: &mut Rng) -> Result<(Comp<T>, Vec<Comp<T>>)> {
        match self {
            Self::Dense(layer) => {
                let w = Comp::leaf(layer.weights.clone());
                let b = Comp::leaf(layer.bias.clone());
                Ok((apply_activation(&input.matmul(&w)?.add(&b)?, layer.activation)?, vec![w, b]))
            },
            Self::Layer(z) => { z.forward_graph(input, training, rng) },
            Self::Conv1d(layer) => {
                let x = input.data();
                validate_conv1d_input(&x, layer.in_channels)?;
                let x2d = input.unsqueeze(2)?;
                let w = Comp::leaf(layer.weights.clone());
                let b = Comp::leaf(layer.bias.clone());
                let w2d = w.reshape(&[layer.out_channels as isize,layer.in_channels as isize,1,layer.kernel_size as isize])?;
                let b2d = b.reshape(&[1, layer.out_channels as isize, 1, 1])?;
                let x_data = x2d.data();
                let w_data = w2d.data();
                let (stride, padding) = (layer.stride, layer.padding);
                let output = x_data.conv2d(&w_data,Some(&b2d.data()),(1,stride),(0, padding))?;
                let conv = Comp::from_op(output, vec![x2d.clone(), w2d, b2d], move |g| {
                    let (dx, dw, db) = x_data.conv2d_backward(&w_data, g, (1, stride), (0, padding))?;
                    Ok(vec![Some(dx), Some(dw), Some(db)])
                });
                Ok((apply_activation(& conv.squeeze(2)?, layer.activation)?, vec![w, b]))
            },
            Self::Conv2d(layer) => {
                let x = input.data();
                if x.ndim() != 4 || x.shape()[1] != layer.in_channels { return Err(invalid(format!("Conv2d expects [batch, {}, height, width], got {:?}",layer.in_channels,x.shape()))); }
                let w = Comp::leaf(layer.weights.clone());
                let b = Comp::leaf(layer.bias.clone());
                let w_data = w.data();
                let output = x.conv2d(&w_data, Some(&b.data()), layer.stride, layer.padding)?;
                let x = x;
                let weights_saved = w_data.clone();
                let (stride,padding) = (layer.stride,layer.padding);
                let conv = Comp::from_op(output,vec![input.clone(), w.clone(), b.clone()],move |g| {
                        let (dx, dw, db) = x.conv2d_backward(&weights_saved, g, stride, padding)?;
                        Ok(vec![Some(dx), Some(dw), Some(db)])
                    },
                );
                Ok((apply_activation(&conv, layer.activation)?, vec![w, b]))
            },
            Self::ConvTranspose2d(layer) => {
                let x = input.data();
                if x.ndim() != 4 || x.shape()[1] != layer.in_channels { return Err(invalid(format!("ConvTranspose2d expects [batch, {}, height, width], got {:?}",layer.in_channels,x.shape()))); }
                let w = Comp::leaf(layer.weights.clone());
                let b = Comp::leaf(layer.bias.clone());
                let x_data = x.clone();
                let w_data = w.data();
                let grad = x_data.conv_transpose2d(&w_data,layer.stride,layer.padding)?.add(&b.data())?;
                let (stride,padding) = (layer.stride,layer.padding);
                let conv = Comp::from_op(grad,vec![input.clone(),w.clone(),b.clone()],move |g| {
                    let (dx,dw,db) = x_data.conv_transpose2d_backward(&w_data,g,stride,padding)?;
                    Ok(vec![Some(dx),Some(dw),Some(db)])
                });
                Ok((apply_activation(&conv,layer.activation)?,vec![w,b]))
            },
            Self::ConvTranspose1d(layer) => {
                let x = input.data();
                validate_conv1d_input(&x,layer.in_channels)?;
                let x2d = input.unsqueeze(2)?;
                let w = Comp::leaf(layer.weights.clone());
                let b = Comp::leaf(layer.bias.clone());
                let w2d = w.unsqueeze(2)?;
                let b2d = b.reshape(&[1,layer.out_channels as isize,1,1])?;
                let x_data = x2d.data();
                let w_data = w2d.data();
                let grad = x_data.conv_transpose2d(&w_data,(1,layer.stride),(0,layer.padding))?.add(&b2d.data())?;
                let (stride,padding) = ((1,layer.stride),(0,layer.padding));
                let conv = Comp::from_op(grad,vec![x2d.clone(),w2d.clone(),b2d.clone()],move |g| {
                    let (dx,dw,db) = x_data.conv_transpose2d_backward(&w_data,g,stride,padding)?;
                    Ok(vec![Some(dx),Some(dw),Some(db)])
                });
                Ok((apply_activation(&conv.squeeze(2)?,layer.activation)?,vec![w,b]))
            },
            Self::Lstm(layer) => layer.forward_graph(input),
            Self::Gru(layer) => layer.forward_graph(input),
            Self::Attention(_) => Ok((Attention::forward_graph(input, input, input)?, Vec::new())),
            Self::MultiHeadAttention(layer) => layer.forward_graph(input),
            Self::Transformer(layer) => layer.forward_graph(input, training, rng),
            Self::SinusoidalPositionalEncoding(_) => {
                if input.ndim() != 3 || input.shape().iter().any(|&dim| dim == 0) { return Err(invalid("SinusoidalPositionalEncoding expects inputs of shape [batch, idx, features]")); }
                let (idx, embed_dim) = (input.shape()[1], input.shape()[2]);
                let positions = SinusoidalPositionalEncoding::encode::<T>(idx, embed_dim, input.data().device())?;
                Ok((input.add(&Comp::constant(positions))?,Vec::new()))
            },
            Self::RotaryPositionalEncoding(layer) => Ok((layer.forward_graph(input)?, Vec::new())),
            Self::Dropout(layer) => {
                if !training || layer.probability == 0.0 { return Ok((input.clone(), Vec::new())); }
                let data = input.data();
                let random = Tensor::<T>::rand(data.shape(), rng).to_device(data.device())?;
                // We multiply wiht 1/(1-p) to preeserve the mean, suggested by AI  
                let mask = random.gt(&Tensor::scalar(T::from_f64(layer.probability)).to_device(data.device())?)?.mul_scalar(T::from_f64(1.0 / (1.0 - layer.probability)))?;
                Ok((input.mul(&Comp::constant(mask))?, Vec::new()))
            },
            Self::LayerNorm(layer) => {
                let x = input.data();
                validate_feature_input(&x, layer.features, "layer norm")?;
                let w = Comp::leaf(layer.weight.clone());
                let b = Comp::leaf(layer.bias.clone());
                Ok(( input.layer_norm(layer.epsilon)?.mul(&w)?.add(&b)?, vec![w, b]))
            },
            Self::RMSNorm(layer) => {
                validate_feature_input(&input.data(),layer.features,"RMS norm")?;
                let w = Comp::leaf(layer.weight.clone());
                Ok((input.div(&input.square()?.mean(-1,true)?.add_scalar(layer.epsilon)?.sqrt()?)?.mul(&w)?,vec![w]))
            },
            Self::BatchNorm1d(layer) => {
                let x = input.data();
                if x.ndim() != 2 { return Err(invalid("Batch norm expects [batch, features] input")); }
                validate_feature_input(&x, layer.features, "batch norm")?;
                let w = Comp::leaf(layer.weight.clone());
                let b = Comp::leaf(layer.bias.clone());
                let z= if training {
                    let mean = input.mean(0, true)?;
                    let var = input.var(0, true, false)?;
                    // running = (1 - momentum)* running + momrntum * cur
                    layer.running_mean = layer.running_mean.mul_scalar(T::one() - layer.momentum)?.add(&mean.data().mul_scalar(layer.momentum)?)?;
                    layer.running_var = layer.running_var.mul_scalar(T::one() - layer.momentum)?.add(&var.data().mul_scalar(layer.momentum)?)?;
                    input.sub(&mean)?.div(&var.add_scalar(layer.epsilon)?.sqrt()?)?
                } else {
                    input.sub(&Comp::constant(layer.running_mean.clone()))?.div(&Comp::constant(layer.running_var.add_scalar(layer.epsilon)?.sqrt()?))?
                };
                Ok(( z.mul(&w)?.add(&b)?, vec![w, b]))
            },
            Self::PRelu(layer) => {
                validate_feature_input(&input.data(), layer.features, "PReLU")?;
                let w = Comp::leaf(layer.weight.clone());
                Ok((input.prelu(&w)?, vec![w]))
            },
            Self::Residual(block) => {
                let mut out = input.clone();
                let mut params = Vec::new();
                for c in &mut block.layers {
                    let (grad, child_params) = c.forward_graph(&out, training, rng)?;
                    out = grad;
                    params.extend(child_params);
                }
                if out.shape() != input.shape() { return Err(invalid("residual block has to have correct input shape[FATAL]")); }
                Ok((input.add(&out)?, params))
            },
            Self::MaxPool2d(layer) => {
                let x = input.data();
                let (grad, idxs) = x.max_pool2d_with_indices(layer.kernel, layer.stride, layer.padding)?;
                let x_data = x.clone();
                let idxs_data = idxs.clone();
                let (kernel, stride, padding) = (layer.kernel, layer.stride, layer.padding);
                let grad = Comp::from_op(grad, vec![input.clone()], move |g| {
                    Ok(vec![Some(x_data.max_pool2d_backward(&idxs_data,g,kernel,stride,padding)?)])
                });
                Ok((grad, Vec::new()))
            },
            Self::AvgPool2d(layer) => {
                let x = input.data();
                let grad = x.avg_pool2d(layer.kernel,layer.stride,layer.padding,layer.count_pad)?;
                let x_data = x.clone();
                let (kernel, stride, padding, count_include_pad) = (layer.kernel,layer.stride,layer.padding,layer.count_pad);
                let grad = Comp::from_op(grad, vec![input.clone()], move |g| {
                    Ok(vec![Some(x_data.avg_pool2d_backward(g,kernel,stride,padding,count_include_pad)?)])
                });
                Ok((grad, Vec::new()))
            },
            Self::MaxPool1d(layer) => {
                let x = input.data();
                if x.ndim() != 3 { return Err(invalid("MaxPool1d expects [batch, channels, length]")); }
                let x2d = input.unsqueeze(2)?;
                let x_data = x2d.data();
                let (grad, idxs) = x_data.max_pool2d_with_indices((1, layer.kernel_size),(1, layer.stride),(0, layer.padding))?;
                let idxs_data = idxs.clone();
                let (kernel, stride, padding) = ((1, layer.kernel_size),(1, layer.stride),(0, layer.padding));
                let ret = Comp::from_op(grad, vec![x2d], move |g| {
                    Ok(vec![Some(x_data.max_pool2d_backward(&idxs_data,g,kernel,stride,padding)?)])
                });
                Ok((ret.squeeze(2)?, Vec::new()))
            },
            Self::AvgPool1d(layer) => {
                let x = input.data();
                if x.ndim() != 3 { return Err(invalid("AvgPool1d expects [batch, channels, length]")); }
                let x2d = input.unsqueeze(2)?;
                let x_saved = x2d.data();
                let (kernel, stride, padding, include_pad) = ((1, layer.kernel_size),(1, layer.stride),(0, layer.padding),layer.count_pad);
                let grad = x_saved.avg_pool2d(kernel, stride, padding, include_pad)?;
                let grad = Comp::from_op(grad, vec![x2d], move |g| {
                    Ok(vec![Some(x_saved.avg_pool2d_backward(g,kernel,stride,padding,include_pad)?)])
                });
                Ok((grad.squeeze(2)?, Vec::new()))
            },
            Self::Activation(activation) => Ok((apply_activation(input, *activation)?, Vec::new())),
            Self::Flatten => Ok((input.reshape(&[input.shape()[0] as isize, -1])?, Vec::new())),
            Self::Identity(_) => Ok((input.clone(),Vec::new())),
            Self::Unflatten(layer) => Ok((unflatten_comp(input,layer)?,Vec::new())),
            Self::GlobalAvgPool2d => {
                if input.ndim() != 4 { return Err(invalid("GlobalAvgPool2D expects NCHW 4 rank input")); }
                Ok((input.mean(3, true)?.mean(2, true)?, Vec::new()))
            },
            Self::GlobalMaxPool2d => {
                if input.ndim() != 4 { return Err(invalid("GlobalMaxPool2D expects NCHW 4 rank input")); }
                Ok((input.max(3, true)?.max(2, true)?, Vec::new()))
            },
            Self::GlobalAvgPool1d => {
                if input.ndim() != 3 { return Err(invalid("GlobalAvgPool1D expects [batch, channels, length]")); }
                Ok((input.mean(2, true)?, Vec::new()))
            },
            Self::AdaptiveMaxPool1d(layer) => Ok((adaptive_pool1d_comp(input,layer.output_size,true)?,Vec::new())),
            Self::AdaptiveAvgPool1d(layer) => Ok((adaptive_pool1d_comp(input,layer.output_size,false)?,Vec::new())),
            Self::AdaptiveMaxPool2d(layer) => Ok((adaptive_pool2d_comp(input,layer.output_size,true)?,Vec::new())),
            Self::AdaptiveAvgPool2d(layer) => Ok((adaptive_pool2d_comp(input,layer.output_size,false)?,Vec::new())),
            Self::GlobalMaxPool1d => {
                if input.ndim() != 3 { return Err(invalid("GlobalMaxPoold1D expects [batch, channels, length]")) }
                Ok((input.max(2, true)?, Vec::new()))
            },
        }
    }
}

/// Initialise a tensor with the type of init or fin/fout params
pub fn initialize<T: Float>(shape: &[usize],fan_in: usize,fan_out: usize,initializer: Initializer,rng: &mut Rng) -> Result<Tensor<T>> {
    if shape.iter().any(|&d| d == 0) { return Err(invalid("Initializer shape dims be positive")); }
    let fi = fan_in.max(1) as f64;
    let fo = fan_out.max(1) as f64;
    let (mut value, scale, shift) = match initializer {
        Initializer::Zeros => (Tensor::zeros(shape), 0.0, 0.0),
        Initializer::Ones => (Tensor::ones(shape), 0.0, 0.0),
        Initializer::Constant(c) => {
            if !c.is_finite() { return Err(invalid("Const initializer must be finite")); }
            (Tensor::zeros(shape), 0.0, c)
        },
        Initializer::Uniform { bound } => {
            if !bound.is_finite() || bound < 0.0 { return Err(invalid("Uniform initializer must be finite and positive")); }
            (Tensor::rand(shape, rng), 2.0 * bound, -bound)
        },
        Initializer::Normal => (Tensor::randn(shape, rng), 1.0 / fi.sqrt(), 0.0), // 1/sqrt(fan_in) Suggested by AI for stable initialisation
        Initializer::HeNormal | Initializer::KaimingNormal => (Tensor::randn(shape,rng), (2.0 / fi).sqrt(), 0.0),
        Initializer::He | Initializer::KaimingUniform | Initializer::Kaimang | Initializer::HeUniform => (Tensor::rand(shape, rng),2.0 * (6.0 / fi).sqrt(),-(6.0 / fi).sqrt()),
        Initializer::Xavier | Initializer::Glorot=> (Tensor::randn(shape, rng), (2.0 / (fi + fo)).sqrt(), 0.0),
        Initializer::XavierUniform | Initializer::GlorotUniform => (Tensor::rand(shape,rng),2.0 * (6.0 / (fi + fo)).sqrt(),-(6.0 / (fi + fo)).sqrt()),
        Initializer::LeCunNormal => (Tensor::randn(shape,rng), 1.0 / fi.sqrt(), 0.0),
        Initializer::LeCunUniform => (Tensor::rand(shape, rng), 2.0 * (3.0 / fi).sqrt(), -(3.0/fi).sqrt()),
    };
    if scale != 0.0 { value = value.mul_scalar(T::from_f64(scale))?; }
    if shift != 0.0 { value = value.add_scalar(T::from_f64(shift))?; }
    Ok(value)
}

pub fn set_wt_b<T: Float>(weight: &mut Tensor<T>,bias: &mut Tensor<T>,params: &[Tensor<T>]) -> Result<()> {
    if params.len() != 2 { return Err(invalid("Norm layer requires weight and bias tensors"));}
    if params[0].shape() != weight.shape() || params[1].shape() != bias.shape() {return Err(invalid("Norm param shape aren't same"));}
    params[0].same_device(&params[1])?;
    if params[0].device() != weight.device() { return Err(invalid("Norm params are on diff device compared to layer"));}
    *weight = params[0].clone();
    *bias = params[1].clone();
    Ok(())
}

fn unflatten<T: Float>(input: &Tensor<T>,layer: &Unflatten) -> Result<Tensor<T>> { Ok(input.reshape(&unflatten_shape(input.shape(),layer)?)?) }
fn unflatten_comp<T: Float>(input: &Comp<T>,layer: &Unflatten) -> Result<Comp<T>> { Ok(input.reshape(&unflatten_shape(&input.shape(),layer)?)?) }

fn unflatten_shape(shape: &[usize],layer: &Unflatten) -> Result<Vec<isize>> {
    let dim = if layer.dim < 0 { shape.len() as isize + layer.dim } else { layer.dim }; // Negative indexing
    if dim < 0 || dim >= shape.len() as isize { return Err(invalid("Unflatten dims is out of range")); }
    let size = layer.unflattened_size.iter().fold(1usize,|acc,&dim| acc * dim);
    if shape[dim as usize] != size { return Err(invalid("Unflatten sizes doesnt multiply to selected dim")); }
    let mut output = shape.iter().map(|&x| x as isize).collect::<Vec<_>>();
    output.splice(dim as usize..=dim as usize,layer.unflattened_size.iter().map(|&x| x as isize));
    Ok(output)
}

fn adaptive_pool1d<T: Float>(input: &Tensor<T>,output_size: usize,max: bool) -> Result<Tensor<T>> {
    if input.ndim() != 3 { return Err(invalid("AdaptivePool1d expects [batch, channels, length]")); }
    if output_size == 0 { return Err(invalid("AdaptivePool1d output size must be positive")); }
    let len = input.shape()[2];
    let mut outputs = Vec::with_capacity(output_size);
    for i in 0..output_size {
        let st = i * len / output_size;
        let ed = ((i + 1) * len + output_size - 1) / output_size;
        if ed <= st { return Err(invalid("Adaptive1d Poolling window is empty")); }
        let bin = input.narrow(2,st,ed-st)?;
        outputs.push(if max { bin.max(2,true)? } else { bin.mean(2,true)? });
    }
    Tensor::cat(& outputs.iter().collect::<Vec<_>>(),2).map_err(Into::into)
}

fn adaptive_pool2d<T: Float>(input: &Tensor<T>,output_size: (usize,usize),max: bool) -> Result<Tensor<T>> {
    if input.ndim() != 4 { return Err(invalid("AdaptivePool2d expects [batch, channels, height, width]")); }
    if output_size.0 == 0 || output_size.1 == 0 { return Err(invalid("AdaptivePool2d output dims must be positive")); }
    let (h,w) = (input.shape()[2],input.shape()[3]);
    let mut rows = Vec::with_capacity(output_size.0);
    for y in 0..output_size.0 {
        let y0 = y * h / output_size.0;
        let y1 = ((y + 1) * h + output_size.0 - 1) / output_size.0;
        if y1 <= y0 { return Err(invalid("Adaptive pool output size exceeds input size")); }
        let mut cols = Vec::with_capacity(output_size.1);
        for x in 0..output_size.1 {
            let x0 = (x * w) / output_size.1;
            let x1 = ((x + 1) * w + output_size.1 - 1) / output_size.1;
            if x1 <= x0 { return Err(invalid("Adaptive pool output size exceeds input size")); }
            let bin = input.narrow(2,y0,y1-y0)?.narrow(3,x0,x1-x0)?;
            cols.push(if max { bin.max(3,true)?.max(2,true)? } else { bin.mean(3,true)?.mean(2,true)? });
        }
        rows.push(Tensor::cat(&cols.iter().collect::<Vec<_>>(),3)?);
    }
    Tensor::cat(& rows.iter().collect::<Vec<_>>(),2).map_err(Into::into)
}

fn adaptive_pool1d_comp<T: Float>(input: &Comp<T>,output_size: usize,max: bool) -> Result<Comp<T>> {
    let shape = input.shape();
    if shape.len() != 3 { return Err(invalid("AdaptivePool1d expects [batch, channels, length]")); }
    if output_size == 0 { return Err(invalid("AdaptivePool1d output size must be positive")); }
    let mut outputs = Vec::with_capacity(output_size);
    for i in 0..output_size {
        let start = i * shape[2] / output_size;
        let end = ((i + 1) * shape[2] + output_size - 1) / output_size;
        if end <= start { return Err(invalid("Adaptive pool output size exceeds input size")); }
        let bin = input.narrow(2,start,end-start)?;
        outputs.push(if max { bin.max(2,true)? } else { bin.mean(2,true)? });
    }
    let refs = outputs.iter().collect::<Vec<_>>();
    Comp::cat(&refs,2).map_err(Into::into)
}

fn adaptive_pool2d_comp<T: Float>(input: &Comp<T>,output_size: (usize,usize),max: bool) -> Result<Comp<T>> {
    let shape = input.shape();
    if shape.len() != 4 { return Err(invalid("AdaptivePool2d expects [batch, channels, height, width]")); }
    if output_size.0 == 0 || output_size.1 == 0 { return Err(invalid("Adaptive pool output dims must be positive")); }
    let mut rows = Vec::with_capacity(output_size.0);
    for y in 0..output_size.0 {
        let y0 = y * shape[2] / output_size.0;
        let y1 = ((y + 1) * shape[2] + output_size.0 - 1) / output_size.0;
        if y1 <= y0 { return Err(invalid("Adaptive pool output size exceeds input size")); }
        let mut cols = Vec::with_capacity(output_size.1);
        for x in 0..output_size.1 {
            let x0 = x * shape[3] / output_size.1;
            let x1 = ((x + 1) * shape[3] + output_size.1 - 1) / output_size.1;
            if x1 <= x0 { return Err(invalid("Adaptive pool output size exceeds input size")); }
            let bin = input.narrow(2,y0,y1-y0)?.narrow(3,x0,x1-x0)?;
            cols.push(if max { bin.max(3,true)?.max(2,true)? } else { bin.mean(3,true)?.mean(2,true)? });
        }
        rows.push(Comp::cat(&cols.iter().collect::<Vec<_>>(),3)?);
    }
    Comp::cat(&rows.iter().collect::<Vec<_>>(),2).map_err(Into::into)
}

// Do forward pass
pub(crate) fn activate_tensor<T: Float>(x: &Tensor<T>,activation: Activation) -> Result<Tensor<T>> {
    validate_activation(activation)?;
    Ok(match activation {
        Activation::None | Activation::Linear => x.clone(),
        Activation::Relu => x.relu()?,
        Activation::LeakyRelu(a) => x.lrelu(T::from_f64(a))?,
        Activation::Sigmoid => x.sigmoid()?,
        Activation::Tanh => x.tanh()?,
        Activation::Gelu => x.gelu()?,
        Activation::Elu(a) => x.elu(T::from_f64(a))?,
        Activation::Selu => x.selu(T::from_f64(1.0507009873554805),T::from_f64(1.6732632423543772))?,
        Activation::SiLu => x.silu()?,
        Activation::Softplus => x.softplus()?,
        Activation::Mish => x.mish()?,
        Activation::Softsign => x.softsign()?,
        Activation::HardSigmoid => x.hardsigmoid()?,
        Activation::HardTanh { min, max } => x.hardtanh(T::from_f64(min), T::from_f64(max))?,
        Activation::Softmax => x.softmax(-1)?,
    })
}

// Do backward pass
pub(crate) fn apply_activation<T: Float>(x: &Comp<T>, activation: Activation) -> Result<Comp<T>> {
    validate_activation(activation)?;
    Ok(match activation {
        Activation::None | Activation::Linear => x.clone(),
        Activation::Relu => x.relu()?,
        Activation::LeakyRelu(a) => x.lrelu(T::from_f64(a))?,
        Activation::Sigmoid => x.sigmoid()?,
        Activation::Tanh => x.tanh()?,
        Activation::Gelu => x.gelu()?,
        Activation::Elu(a) => x.elu(T::from_f64(a))?,
        Activation::Selu => x.selu(T::from_f64(1.0507009873554805),T::from_f64(1.6732632423543772))?,
        Activation::SiLu => x.silu()?,
        Activation::Softplus => x.softplus()?,
        Activation::Mish => x.mish()?,
        Activation::Softsign => x.softsign()?,
        Activation::HardSigmoid => x.hardsigmoid()?,
        Activation::HardTanh { min, max } => x.hardtanh(T::from_f64(min), T::from_f64(max))?,
        Activation::Softmax => x.softmax(-1)?,
    })
}
```

### `src/crates/NeuralNets/src/layers/attention.rs`

- 12,960 bytes; 227 lines; SHA-256 `7a03a5bc92707cdaf08808df1858a48c89bce9be162e5767bb28fd4f383a9eaa`.

```rust
use Tensors::{autograd::Comp, dtype::Float, tensor::Tensor};
use Utilities::{device::Device::Device, random::Random::Rng};

use crate::{
    Activation, Initializer, Result,
    common::invalid,
    layer::apply_activation,
    layers::basic::{Dense, LayerNorm},
    layers::positional::RotaryPositionalEncoding,
};

/// Normal Attention
/// Inputs: [batch, idx, features]
#[derive(Clone, Copy, Debug, Default)]
pub struct Attention;
pub type SelfAttention = Attention;

impl Attention {
    /// Make a new Attention layer
    pub fn new() -> Self { Self }

    /// Fwd pass softmax((Q * K_T)/ sqrt(key_feature)) * V
    pub fn forward<T: Float>(&self, query: &Tensor<T>, key: &Tensor<T>, value: &Tensor<T>) -> Result<Tensor<T>> { Ok(Self::forward_graph(&Comp::constant(query.clone()), &Comp::constant(key.clone()), &Comp::constant(value.clone()))?.data()) }

    /// Comp graph cvreation
    pub fn forward_graph<T: Float>(query: &Comp<T>, key: &Comp<T>, value: &Comp<T>) -> Result<Comp<T>> {
        if query.ndim() != 3 || key.ndim() != 3 || value.ndim() != 3 { return Err(invalid("Attention expects Q,K,V of shape [batch, idx, features]")); }
        let (qs, ks, vs) = (query.shape(), key.shape(), value.shape());
        if qs[0] != ks[0] || ks[0] != vs[0] || ks[1] != vs[1] || ks[2] != qs[2] { return Err(invalid("Attention batch,  K,V , or Q,K dims do not match")); }
        query.data().same_device(&key.data())?;
        query.data().same_device(&value.data())?;
        let w = query.matmul(&key.transpose(1, 2)?)?.div_scalar(T::from_f64((qs[2] as f64).sqrt()))?.softmax(-1)?;
        w.matmul(value).map_err(Into::into)
    }
    
    /// No of trainable params
    pub fn param_count(&self) -> usize { 0 }
}

/// Multi head attention with learned Q, K, V, and output projections
/// Input: [batch, idx, embed_dim]
#[derive(Clone, Debug)]
pub struct MultiHeadAttention<T: Float> {
    pub embed_dim: usize,
    pub n_heads: usize,
    pub causal: bool,
    pub q: Dense<T>,
    pub k: Dense<T>,
    pub v: Dense<T>,
    pub output: Dense<T>,
}
pub type MultiheadAttention<T> = MultiHeadAttention<T>;
pub type MHAttention<T> = MultiHeadAttention<T>;
pub type MHA<T> = MultiHeadAttention<T>;

impl<T: Float> MultiHeadAttention<T> {
    /// No causal mask
    pub fn new(embed_dim: usize, num_heads: usize, initializer: Initializer, rng: &mut Rng, device: Device) -> Result<Self> { Self::new_with_causal(embed_dim, num_heads, initializer, rng, device, false) }

    /// With causal mask
    pub fn new_causal(embed_dim: usize, num_heads: usize, initializer: Initializer, rng: &mut Rng, device: Device) -> Result<Self> { Self::new_with_causal(embed_dim, num_heads, initializer, rng, device, true) }
    
    fn new_with_causal(embed_dim: usize, n_heads: usize, initializer: Initializer, rng: &mut Rng, device: Device, causal: bool) -> Result<Self> {
        if embed_dim == 0 || n_heads == 0 || embed_dim % n_heads != 0 { return Err(invalid("MultiHeadAttention requires non zero embed_dim divisible by n_heads")); }
        let mut proj = || Dense::new_with_initializers(embed_dim, embed_dim, Activation::None, initializer, Initializer::Zeros, rng, device);
        Ok(Self { embed_dim, n_heads, causal, q: proj()?, k: proj()?, v: proj()?, output: proj()? })
    }

    /// Fwd pass
    pub fn forward(&self, input: &Tensor<T>) -> Result<Tensor<T>> { Ok(self.forward_graph(&Comp::constant(input.clone()))?.0.data()) }

    /// Fwd pass backprop graph
    pub fn forward_graph(&self, input: &Comp<T>) -> Result<(Comp<T>, Vec<Comp<T>>)> {
        self.forward_graph_with_rope(input, None)
    }

    /// Fwd pass with rotary positional encoding applied to the query and key projections.
    pub fn forward_graph_with_rope(&self, input: &Comp<T>, rope: Option<&RotaryPositionalEncoding>) -> Result<(Comp<T>, Vec<Comp<T>>)> {
        validate(input, self.embed_dim, "MultiHeadAttention")?;
        input.data().same_device(&self.q.weights)?;
        let (q, qw, qb) = dense_graph(input, &self.q)?;
        let (k, kw, kb) = dense_graph(input, &self.k)?;
        let (v, vw, vb) = dense_graph(input, &self.v)?;
        let (batch, idx, head_dim) = (input.shape()[0], input.shape()[1], self.embed_dim / self.n_heads);
        // Convert from [batch,idx,embed_dim] to [batch,head_idx,idx,head_size] // where embed_dim = n_head * head_size
        let split_heads = |x: Comp<T>| -> Result<Comp<T>> {
            x.reshape(&[batch as isize, idx as isize, self.n_heads as isize, head_dim as isize])?.permute(&[0, 2, 1, 3])
        };
        let apply_rope = |x: Comp<T>| -> Result<Comp<T>> {
            let x = split_heads(x)?;
            if let Some(rope) = rope {
                if head_dim % 2 != 0 { return Err(invalid("RoPE requires an even attention head dimension")); }
                let x = x.reshape(&[(batch * self.n_heads) as isize, idx as isize, head_dim as isize])?;
                Ok(rope.forward_graph(&x)?.reshape(&[batch as isize, self.n_heads as isize, idx as isize, head_dim as isize])?)
            } else { Ok(x) }
        };
        let q = apply_rope(q)?;
        let k = apply_rope(k)?;
        let v = split_heads(v)?;
        // attention softmax(q * k_T / root(d)) * v
        let mut scores = q.matmul(&k.transpose(2, 3)?)?.div_scalar(T::from_f64((head_dim as f64).sqrt()))?; // [batch,head_idx,idx,idx]
        if self.causal {
            let mask = Tensor::ones(&[idx,idx]).tril(0)?.to_device(input.data().device())?;
            let mask = Comp::constant(mask.reshape(&[1, 1, idx as isize, idx as isize])?.expand(&[batch, self.n_heads, idx,idx])?); // Convert the mask from [ idx,idx] to [batch,head_idx,idx,idx]
            let VLARGE = T::from_f64(-1.0e9);
            // apply mask and set the causal masked out values to vbery non negative number for softmax to zero those out since e^vlarge_neg = 0 so sofmtax prob = 0/smthn+0 = 0
            scores = scores.mul(&mask)?.add(&Comp::constant(Tensor::ones(&[batch, self.n_heads, idx, idx]).to_device(input.data().device())?.sub(&mask.data())?.mul_scalar(VLARGE)?))?;
        }
        let attention= scores.softmax(-1)?.matmul(&v)?.permute(&[0, 2, 1, 3])?.reshape(&[batch as isize, idx as isize, self.embed_dim as isize])?; // Convert back to input dim
        let (result, ow, ob) = dense_graph(&attention, &self.output)?;
        Ok((result, vec![qw, qb, kw, kb, vw, vb, ow, ob]))
    }

    /// Get params of MHA
    pub fn params(&self) -> Vec<Tensor<T>> { [&self.q, &self.k, &self.v, &self.output].into_iter().flat_map(|d| [d.weights.clone(), d.bias.clone()]).collect() }

    /// Set the params
    pub fn set_params(&mut self, params: &[Tensor<T>]) -> Result<()> {
        if params.len() != 8 { return Err(invalid("MultiHeadAttention requires 8 param tensors")); }
        for (i, projection) in [&mut self.q, &mut self.k, &mut self.v, &mut self.output].into_iter().enumerate() { projection.set_parameters(&params[i * 2..i * 2 + 2])?; }
        Ok(())
    }

    /// No of trainable params
    pub fn param_count(&self) -> usize { self.params().iter().map(Tensor::numel).sum() }
}

/// Transformer: Attention and a FFN
#[derive(Clone, Debug)]
pub struct TransformerEncoderLayer<T: Float> {
    pub embed_dim: usize,
    pub ffn_dim: usize,
    pub attention: MultiHeadAttention<T>,
    pub ffn_in: Dense<T>,
    pub ffn_out: Dense<T>,
    pub norm_attention: LayerNorm<T>,
    pub norm_ffn: LayerNorm<T>,
    pub dropout: f64,
}
pub type TransformerLayer<T> = TransformerEncoderLayer<T>;
pub type TransformerBlock<T> = TransformerEncoderLayer<T>;
pub type Transformer<T> = TransformerEncoderLayer<T>;

impl<T: Float> TransformerEncoderLayer<T> {

    /// Creates a new TransformerEncoder
    pub fn new(embed_dim: usize, num_heads: usize, ffn_dim: usize, dropout: f64, initializer: Initializer, rng: &mut Rng, device: Device) -> Result<Self> {
        if ffn_dim == 0 || !dropout.is_finite() || !(0.0..1.0).contains(&dropout) { return Err(invalid("Transformer ffn_dim must be positive and dropout in [0, 1)")); }
        // FFN: in -> relu -> out
        Ok(Self {embed_dim, ffn_dim,attention: MultiHeadAttention::new(embed_dim, num_heads, initializer, rng, device)?,ffn_in: Dense::new_with_initializers(embed_dim, ffn_dim, Activation::Relu, initializer, Initializer::Zeros, rng, device)?,ffn_out: Dense::new_with_initializers(ffn_dim, embed_dim, Activation::None, initializer, Initializer::Zeros, rng, device)?,norm_attention: LayerNorm::new(embed_dim, T::from_f64(1e-5), device)?,norm_ffn: LayerNorm::new(embed_dim, T::from_f64(1e-5), device)?,dropout})
    }

    /// Fwd pass
    pub fn forward(&self, input: &Tensor<T>) -> Result<Tensor<T>> { Ok(self.forward_graph(&Comp::constant(input.clone()), false, &mut Rng::seed(0))?.0.data()) }

    /// Input is Postional embeeding
    /// in -> MHA -> Layernorn(MHA+in) -> FFN -> Layernorm(Layernorn(MHA+in)+FFN) 
    pub fn forward_graph(&self, input: &Comp<T>, training: bool, rng: &mut Rng) -> Result<(Comp<T>, Vec<Comp<T>>)> {
        self.forward_graph_with_rope(input, training, rng, None)
    }

    /// GPT-style forward pass with RoPE applied to Q/K before causal attention.
    pub fn forward_graph_with_rope(&self, input: &Comp<T>, training: bool, rng: &mut Rng, rope: Option<&RotaryPositionalEncoding>) -> Result<(Comp<T>, Vec<Comp<T>>)> {
        validate(input, self.embed_dim, "Transformer")?;
        let (attention, mut params) = self.attention.forward_graph_with_rope(input, rope)?;
        let attention = apply_dropout(&attention, self.dropout, training, rng)?;
        let x = layer_norm_graph(&input.add(&attention)?, &self.norm_attention, &mut params)?;
        let (ffn, fw, fb) = dense_graph(&x, &self.ffn_in)?;
        params.extend([fw, fb]);
        let ffn = apply_dropout(&ffn, self.dropout, training, rng)?;
        let (ffn, fw, fb) = dense_graph(&ffn, &self.ffn_out)?;
        params.extend([fw, fb]);
        let ffn = apply_dropout(&ffn, self.dropout, training, rng)?;
        let ret = layer_norm_graph(&x.add(&ffn)?, &self.norm_ffn, &mut params)?;
        Ok((ret, params))
    }

    /// Get the params as Vec of tensor
    pub fn params(&self) -> Vec<Tensor<T>> {
        let mut params = self.attention.params();
        params.extend([self.norm_attention.weight.clone(), self.norm_attention.bias.clone(), self.ffn_in.weights.clone(), self.ffn_in.bias.clone(), self.ffn_out.weights.clone(), self.ffn_out.bias.clone(), self.norm_ffn.weight.clone(), self.norm_ffn.bias.clone()]);
        params
    }

    /// Set the params
    pub fn set_params(&mut self, params: &[Tensor<T>]) -> Result<()> {
        if params.len() != 16 { return Err(invalid("TransformerEncoder requires 16 param tensors")); }
        self.attention.set_params(&params[..8])?;
        set_norm(&mut self.norm_attention, &params[8..10])?;
        self.ffn_in.set_parameters(&params[10..12])?;
        self.ffn_out.set_parameters(&params[12..14])?;
        set_norm(&mut self.norm_ffn, &params[14..16])
    }

    /// No of trainable params
    pub fn param_count(&self) -> usize { self.params().iter().map(Tensor::numel).sum() }
}

fn validate<T: Float>(input: &Comp<T>, features: usize, name: &str) -> Result<()> { if input.ndim() != 3 || input.shape()[1] == 0 || input.shape()[2] != features { return Err(invalid(format!("{name} expects [batch, idx, {features}], got {:?}", input.shape()))); } else {Ok(())}}

fn dense_graph<T: Float>(input: &Comp<T>, dense: &Dense<T>) -> Result<(Comp<T>, Comp<T>, Comp<T>)> {
    let (w,b) = (Comp::leaf(dense.weights.clone()),Comp::leaf(dense.bias.clone()));
    Ok((apply_activation(&input.matmul(&w)?.add(&b)?, dense.activation)?, w, b))
}

fn layer_norm_graph<T: Float>(input: &Comp<T>, norm: &LayerNorm<T>, params: &mut Vec<Comp<T>>) -> Result<Comp<T>> {
    let (w,b) = (Comp::leaf(norm.weight.clone()),Comp::leaf(norm.bias.clone()));
    params.extend([w.clone(), b.clone()]);
    Ok(input.layer_norm(norm.epsilon)?.mul(&w)?.add(&b)?)
}

fn apply_dropout<T: Float>(input: &Comp<T>, probability: f64, training: bool, rng: &mut Rng) -> Result<Comp<T>> {
    if !training || probability == 0.0 { return Ok(input.clone()); }
    let data = input.data();
    let rnd = Tensor::<T>::rand(data.shape(), rng).to_device(data.device())?;
    let mask = rnd.gt(&Tensor::scalar(T::from_f64(probability)).to_device(data.device())?)?.mul_scalar(T::from_f64(1.0 / (1.0 - probability)))?;
    input.mul(&Comp::constant(mask)).map_err(Into::into)
}

fn set_norm<T: Float>(norm: &mut LayerNorm<T>, params: &[Tensor<T>]) -> Result<()> {
    if params.len() != 2 || params[0].shape() != norm.weight.shape() || params[1].shape() != norm.bias.shape() { return Err(invalid("Transformer layer norm parameter shape mismatch")); }
    params[0].same_device(&params[1])?;
    if params[0].device() != norm.weight.device() { return Err(invalid("Transformer params and layer must be on same device")); }
    norm.weight = params[0].clone();
    norm.bias = params[1].clone();
    Ok(())
}
```

### `src/crates/NeuralNets/src/layers/basic.rs`

- 11,871 bytes; 333 lines; SHA-256 `34594a358a58c61805a404b8e01a6ac4a5cd40386f3b3e2d4c0bf433277dadf3`.

```rust
use Tensors::{dtype::Float, tensor::Tensor};
use Utilities::{device::Device::Device, random::Random::Rng};

use crate::{Activation, Initializer, Result, common::{invalid, validate_activation, validate_feature_input}, layer::{Layer, activate_tensor, initialize}};

/// Identity layer
#[derive(Clone, Copy, Debug, Default)]
pub struct Identity;

impl Identity {

    /// Creates a new Identity layer
    pub fn new() -> Self { Self }
    
    /// No of trainable params in layer
    pub fn param_count(&self) -> usize { 0 }
}

/// Unflatten layer
#[derive(Clone, Debug)]
pub struct Unflatten {
    pub dim: isize,
    pub unflattened_size: Vec<usize>,
}

impl Unflatten {

    /// Creates a new Unflatten layer
    pub fn new(dim: isize,unflattened_size: Vec<usize>) -> Result<Self> {
        if unflattened_size.is_empty() || unflattened_size.contains(&0) { return Err(invalid("Unflatten dimensions must be positive and non zero")); }
        Ok(Self {dim,unflattened_size})
    }

    /// No of trainable params in layer
    pub fn param_count(&self) -> usize { 0 }
}

/// Dense layer
#[derive(Debug,Clone)]
pub struct Dense<T: Float> {
    pub weights: Tensor<T>,
    pub bias: Tensor<T>,
    pub activation: Activation,
}
pub type Linear<T> = Dense<T>;

impl<T: Float> Dense<T> {

    /// Create a new Dense layer
    pub fn new(input_size: usize,output_size: usize,activation: Activation,initializer: Initializer,rng: &mut Rng) -> Result<Self> { Self::new_on(input_size,output_size,activation,initializer,rng,Device::Cpu) }

    /// Create a new Dense layer on device
    pub fn new_on(input_size: usize,output_size: usize,activation: Activation,initializer: Initializer,rng: &mut Rng,device: Device) -> Result<Self> { Self::new_with_initializers(input_size,output_size,activation,initializer,Initializer::Zeros,rng,device) }

    /// The input size expected
    pub fn input_size(&self) -> usize { self.weights.shape()[0]}

    /// The output size expected
    pub fn output_size(&self) -> usize { self.weights.shape()[1]}

    /// No of trainable params
    pub fn param_count(&self) -> usize{ (1 + self.input_size()) * self.output_size() }

    /// Create a new Dense layer with a specfic Initialiser
    pub fn new_with_initializers(input_size: usize,output_size: usize,activation: Activation,weight_init: Initializer,bias_init: Initializer,rng: &mut Rng,device: Device) -> Result<Self> {
        if input_size == 0 || output_size == 0 { return Err(invalid("Dense layer dims have be positive")); }
        validate_activation(activation)?;
        let weights = initialize(&[input_size, output_size],input_size,output_size,weight_init,rng,)?.to_device(device)?;
        let bias = initialize(&[1, output_size], input_size, output_size, bias_init, rng)?.to_device(device)?;
        Ok(Self {weights,bias,activation})
    }

    /// Move layer to the dev
    pub fn to_device(&mut self,dev: Device) -> Result<()>{
        self.weights = self.weights.to_device(dev)?;
        self.bias = self.bias.to_device(dev)?;
        Ok(())
    }

    /// Chaining op with specific device 
    pub fn with_device(mut self,dev: Device) -> Result<Self>{
        self.weights = self.weights.to_device(dev)?;
        self.bias = self.bias.to_device(dev)?;
        Ok(self)
    }

    /// Set the params
    pub fn set_params(&mut self, weights: Tensor<T>, bias: Tensor<T>) -> Result<()> {
        if weights.shape() != self.weights.shape() { return Err(invalid(format!("Expected weight shape {:?}, got {:?}",self.weights.shape(),weights.shape()))); }
        if bias.shape() != self.bias.shape() { return Err(invalid(format!("Expected bias shape {:?}, got {:?}",self.bias.shape(),bias.shape()))); }
        weights.same_device(&bias)?;
        if weights.device() != self.weights.device() { return Err(invalid("New params aren't on same device as layer")); }
        self.weights = weights;
        self.bias = bias;
        Ok(())
    }

    /// Set the params([w,b])
    pub fn set_parameters(&mut self, params: &[Tensor<T>]) -> Result<()>{
        if params.len() != 2 {return Err(invalid("Params isnt of proper len Expected: &[w,b]"))}
        let (weights,bias) = (params[0].clone(),params[1].clone());
        if weights.shape() != self.weights.shape() { return Err(invalid(format!("Expected weight shape {:?}, got {:?}",self.weights.shape(),weights.shape()))); }
        if bias.shape() != self.bias.shape() { return Err(invalid(format!("Expected bias shape {:?}, got {:?}",self.bias.shape(),bias.shape()))); }
        weights.same_device(&bias)?;
        if weights.device() != self.weights.device() { return Err(invalid("New params aren't on same device as layer")); }
        self.weights = weights;
        self.bias = bias;
        Ok(())       
    }

    /// Fwd pass
    pub fn forward(&self, input: &Tensor<T>) -> Result<Tensor<T>> {
        validate_feature_input(input, self.input_size(), "dense")?;
        input.same_device(&self.weights)?;
        activate_tensor(&input.matmul(&self.weights)?.add(&self.bias)?,self.activation)
    }
}

/// Layer norm
#[derive(Clone,Debug)]
pub struct LayerNorm<T: Float> {
    pub features: usize,
    pub weight: Tensor<T>,
    pub bias: Tensor<T>,
    pub epsilon: T,
}

impl<T: Float> LayerNorm<T> {

    /// Create a new Layernorm layer
    pub fn new(features: usize, epsilon: T, device: Device) -> Result<Self> {
        if features == 0 || epsilon <= T::zero() { return Err(invalid("Layer norm features and epsilon must be positive")); }
        Ok(Self {features,weight: Tensor::ones(&[1, features]).to_device(device)?,bias: Tensor::zeros(&[1, features]).to_device(device)?,epsilon})
    }

    /// Set the params 
    pub fn set_params(&mut self,features: usize,epsilon: T) {
        self.epsilon = epsilon;
        self.features = features;
        self.weight = Tensor::ones(&[1,features]);
        self.bias = Tensor::zeros(&[1,features]);
    }

    /// Move the layer to dev
    pub fn to_device(&mut self,dev:Device) -> Result<()>{
        self.weight = self.weight.to_device(dev)?;
        self.bias = self.bias.to_device(dev)?;
        Ok(())
    }

    /// Chaining op with specific device 
    pub fn with_device(mut self,dev: Device) -> Result<Self>{
        self.weight = self.weight.to_device(dev)?;
        self.bias = self.bias.to_device(dev)?;
        Ok(self)
    }

    /// Input size of the layer
    pub fn input_size(&self) -> usize {self.features}

    /// Output size of the layer
    pub fn output_size(&self) -> usize {self.features}

    /// No of trainavble params
    pub fn param_count(&self) -> usize {self.features * 2}
}

/// Batch norm for [batch, features]
#[derive(Clone,Debug)]
pub struct BatchNorm1d<T: Float> {
    pub features: usize,
    pub weight: Tensor<T>,
    pub bias: Tensor<T>,
    pub running_mean: Tensor<T>,
    pub running_var: Tensor<T>,
    pub epsilon: T,
    pub momentum: T,
}
pub type BatchNorm<T> = BatchNorm1d<T>;
pub type BatchNorm1D<T> = BatchNorm1d<T>;

impl<T: Float> BatchNorm1d<T> {

    /// Create a new Batchnorm1D layer
    pub fn new(features: usize, epsilon: T, momentum: T, device: Device) -> Result<Self> {
        if features == 0 || epsilon <= T::zero() || momentum < T::zero() || momentum > T::one() { return Err(invalid("Batch norm requires positive features,epsilon and momentum in [0, 1]")); }
        Ok(Self {features,weight: Tensor::ones(&[1, features]).to_device(device)?,bias: Tensor::zeros(&[1, features]).to_device(device)?,running_mean: Tensor::zeros(&[1, features]).to_device(device)?,running_var: Tensor::ones(&[1, features]).to_device(device)?,epsilon,momentum})
    }

    /// Move the layer to dev
    pub fn to_device(&mut self,dev:Device) -> Result<()>{
        self.weight = self.weight.to_device(dev)?;
        self.bias = self.bias.to_device(dev)?;
        self.running_mean = self.running_mean.to_device(dev)?;
        self.running_var = self.running_var.to_device(dev)?;
        Ok(())
    }

    /// Chaining op with specific device 
    pub fn with_device(mut self,dev: Device) -> Result<Self>{
        self.weight = self.weight.to_device(dev)?;
        self.bias = self.bias.to_device(dev)?;
        Ok(self)
    }

    /// Input size of the layer
    pub fn input_size(&self) -> usize {self.features}

    /// Output size of the layer
    pub fn output_size(&self) -> usize {self.features}

    /// No of trainable params
    pub fn param_count(&self) -> usize { self.features * 2}

}

/// Dropout layer
#[derive(Clone, Copy, Debug)]
pub struct Dropout {
    pub probability: f64,
}

impl Dropout {

    /// Create a new Dropout layer
    pub fn new(probability: f64) -> Result<Self> {
        if !probability.is_finite() || !(0.0..1.0).contains(&probability) {return Err(invalid("Dropout prob must be in [0, 1)"));}
        Ok(Self { probability })
    }

    /// Chaining op for setting probability
    pub fn with_prob(mut self,probability: f64) -> Self{
        self.probability = probability;
        self
    }

    /// No of trainable params
    pub fn param_count(&self) -> usize { 0 }

}

/// Skip connection
#[derive(Clone,Debug)]
pub struct ResidualBlock<T: Float> {
    pub layers: Vec<Layer<T>>,
}
pub type Skip<T> = ResidualBlock<T>;
pub type Residual<T> = ResidualBlock<T>;

impl<T: Float> ResidualBlock<T> {

    /// Create a new Residualblock layer
    pub fn new(layers: Vec<Layer<T>>) -> Result<Self> {
        if layers.is_empty() { return Err(invalid("Residual block must contain at least 1 layer")); }
        Ok(Self { layers })
    }

    /// No of trainable params
    pub fn param_count(&self) -> usize { 0 }
}

/// PReLU with learned negative slope per feature
#[derive(Clone,Debug)]
pub struct PRelu<T: Float> {
    pub features: usize,
    pub weight: Tensor<T>,
}
pub type Prelu<T> = PRelu<T>;

impl<T: Float> PRelu<T> {

    /// Create a new Prelu layer
    pub fn new(features: usize, device: Device) -> Result<Self> {
        if features == 0 { return Err(invalid("PReLU feature count must be positive"));}
        Ok(Self {features,weight: Tensor::fill(&[1, features], T::from_f64(0.25)).to_device(device)?})
    }

    /// Move the layer to the dev
    pub fn to_device(&mut self,dev: Device) -> Result<()>{
        self.weight = self.weight.to_device(dev)?;
        Ok(())
    }

    /// Chaining op with specific device 
    pub fn with_device(mut self,dev: Device) -> Result<Self>{
        self.weight = self.weight.to_device(dev)?;
        Ok(self)
    }

    /// No of trainable params
    pub fn param_count(&self) -> usize{ self.features }

}

#[derive(Clone,Debug)]
pub struct RmsNorm<T: Float> {
    pub features: usize,
    pub weight: Tensor<T>,
    pub epsilon: T,
}
pub type RMSNorm<T> = RmsNorm<T>;

impl<T: Float> RmsNorm<T> {

    /// Create a new RMSNorm layer
    pub fn new(features: usize,epsilon: T,device: Device) -> Result<Self> {
        if features == 0 || epsilon <= T::zero() { return Err(invalid("RMS norm features and epsilon must be positive")); }
        Ok(Self {features,weight: Tensor::ones(&[1, features]).to_device(device)?,epsilon})
    }

    /// Move layer to dev
    pub fn to_device(&mut self,dev: Device) -> Result<()> {
        self.weight = self.weight.to_device(dev)?;
        Ok(())
    }  

    /// Chaining op to move to dev
    pub fn with_device(mut self,dev: Device) -> Result<Self> {
        self.weight = self.weight.to_device(dev)?;
        Ok(self)
    }

    /// Set the params[weight]
    pub fn set_params(&mut self,weight: Tensor<T>) -> Result<()> {
        if weight.shape() != self.weight.shape() { return Err(invalid("RMS norm weight shape mismatch")); }
        if weight.device() != self.weight.device() { return Err(invalid("RMS norm weight is on a different device")); }
        self.weight = weight;
        Ok(())
    }

    // No of trainable params 
    pub fn param_count(&self) -> usize { self.features }
}
```

### `src/crates/NeuralNets/src/layers/cnn.rs`

- 26,007 bytes; 732 lines; SHA-256 `eaabdbb9352b48e21ab424b480c6c5eb20a60b463211daf0b76fb9fbd62b987a`.

```rust
use Tensors::{dtype::Float, tensor::Tensor};
use Utilities::{device::Device::Device, random::Random::Rng};

use crate::{Activation, Initializer, Result, common::{invalid, validate_activation}, layer::{activate_tensor, initialize}};

/// 2D convolution layer
/// Input & Output = [batch_sz,channels,height,width]
/// Kernel = [output_channels,input_channels,height,width]
#[derive(Clone,Debug)]
pub struct Conv2d<T: Float> {
    pub in_channels: usize,
    pub out_channels: usize,
    pub kernel: (usize, usize),
    pub stride: (usize, usize),
    pub padding: (usize, usize),
    pub weights: Tensor<T>,
    pub bias: Tensor<T>, // [1, output_channels, 1, 1]
    pub activation: Activation,
}
pub type Conv2D<T> = Conv2d<T>;

impl<T: Float> Conv2d<T> {
    /// Create a new Conv2D layer
    pub fn new(in_channels: usize,out_channels: usize,kernel: (usize, usize),stride: (usize, usize),padding: (usize, usize),activation: Activation,initializer: Initializer,rng: &mut Rng,device: Device) -> Result<Self> {
        if in_channels == 0 || out_channels == 0 || kernel.0 == 0 || kernel.1 == 0 || stride.0 == 0 || stride.1 == 0{ return Err(invalid("Conv channels, kernel, and strides must be positive")); }
        validate_activation(activation)?;
        let fan_in = in_channels * kernel.0 * kernel.1;
        let fan_out = out_channels * kernel.0 * kernel.1;
        let weights = initialize(&[out_channels, in_channels, kernel.0, kernel.1],fan_in,fan_out,initializer,rng,)?.to_device(device)?;
        let bias = Tensor::zeros(&[1, out_channels, 1, 1]).to_device(device)?;
        Ok(Self {in_channels,out_channels,kernel,stride,padding,weights,bias,activation})
    }

    /// Conv2D forward pass
    pub fn forward(&self, input: &Tensor<T>) -> Result<Tensor<T>> {
        if input.ndim() != 4 || input.shape()[1] != self.in_channels { return Err(invalid(format!("Conv2d expects [batch, {}, height, width], got {:?}",self.in_channels,input.shape()))); }
        activate_tensor(&input.conv2d(&self.weights, Some(&self.bias), self.stride, self.padding)?,self.activation)
    }

    /// Set the weight and bias([w,b])
    pub fn set_parameters(&mut self, params: &[Tensor<T>]) -> Result<()> {
        if params.len() != 2 || params[0].shape() != self.weights.shape() || params[1].shape() != self.bias.shape() { return Err(invalid("Conv2d param shape is diff")); }
        params[0].same_device(&params[1])?;
        if params[0].device() != self.weights.device() { return Err(invalid("Conv2d parameters aren't on same device as the layer")); }
        self.weights = params[0].clone();
        self.bias = params[1].clone();
        Ok(())
    }

    /// Set the weigth and bias
    pub fn set_params(&mut self, weight:Tensor<T>,bias:Tensor<T>) -> Result<()> {
        if weight.shape() != self.weights.shape() || bias.shape() != self.bias.shape() { return Err(invalid("Conv2d param shape is diff")); }
        weight.same_device(&bias)?;
        if weight.device() != self.weights.device() { return Err(invalid("Conv2d parameters aren't on same device as the layer")); }
        self.weights = weight.clone();
        self.bias = bias.clone();
        Ok(())
    }

    /// Sets a symetrical stride
    pub fn sym_stride(&mut self,stride:usize) {
        self.stride = (stride,stride);
    }

    /// Sets a symetrical kernel 
    pub fn sym_kernel(&mut self,kernel:usize) {
        self.kernel = (kernel,kernel);
    }

    /// Sets a symetrical padding 
    pub fn sym_pad(&mut self,padding:usize) {
        self.padding = (padding,padding);
    }

    /// Chaining op with a symetrical stride
    pub fn with_sym_stride(mut self,stride:usize) -> Self{
        self.stride = (stride,stride);
        self
    }

    /// Chaining op with a symetrical kernel 
    pub fn with_sym_kernel(mut self,kernel:usize) -> Self{
        self.kernel = (kernel,kernel);
        self
    }

    /// Chaining op with a symetrical padding 
    pub fn with_sym_pad(mut self,padding:usize) -> Self{
        self.padding = (padding,padding);
        self
    }

    /// Move to the specified device
    pub fn to_device(&mut self,dev:Device) -> Result<()>{
        self.weights = self.weights.to_device(dev)?;
        self.bias = self.bias.to_device(dev)?;
        Ok(())
    }

    /// Chaining op with specific device 
    pub fn with_device(mut self,dev: Device) -> Result<Self>{
        self.weights = self.weights.to_device(dev)?;
        self.bias = self.bias.to_device(dev)?;
        Ok(self)
    }

    /// Chaining with a specific stride
    pub fn with_stride(mut self,stride: (usize, usize)) -> Self{
        self.stride = stride;
        self 
    }

    /// No of trainable params
    pub fn param_count(&self) -> usize{ self.out_channels * (self.in_channels * self.kernel.0 * self.kernel.1 + 1) }
}

/// 1D convolution
/// Input & Output:[batch, channels, length]
/// weight:[out, in, kernel]
#[derive(Clone,Debug)]
pub struct Conv1d<T: Float> {
    pub in_channels: usize,
    pub out_channels: usize,
    pub kernel_size: usize,
    pub stride: usize,
    pub padding: usize,
    pub weights: Tensor<T>,
    pub bias: Tensor<T>,
    pub activation: Activation,
}
pub type Conv1D<T> = Conv1d<T>;

impl<T: Float> Conv1d<T> {

    /// Create a new Conv1D layer
    pub fn new(in_channels: usize,out_channels: usize,kernel_size: usize,stride: usize,padding: usize,activation: Activation,initializer: Initializer,rng: &mut Rng,device: Device) -> Result<Self> {
        if in_channels == 0 || out_channels == 0 || kernel_size == 0 || stride == 0 { return Err(invalid("Conv1d channels, kernel, and stride must be positive")); }
        validate_activation(activation)?;
        let weights = initialize(&[out_channels, in_channels, kernel_size],in_channels * kernel_size,out_channels * kernel_size,initializer,rng)?.to_device(device)?;
        let bias = Tensor::zeros(&[1, out_channels, 1]).to_device(device)?;
        Ok(Self {in_channels,out_channels,kernel_size,stride,padding,weights,bias,activation})
    }

    /// Forward pass
    pub fn forward(&self, input: &Tensor<T>) -> Result<Tensor<T>> {
        validate_conv1d_input(input, self.in_channels)?;
        let x = input.unsqueeze(2)?;
        let w = self.weights.reshape(&[self.out_channels as isize,self.in_channels as isize,1,self.kernel_size as isize])?;
        let b = self.bias.reshape(&[1, self.out_channels as isize, 1, 1])?;
        activate_tensor(&x.conv2d(&w, Some(&b), (1, self.stride), (0, self.padding))?.squeeze(2)?,self.activation)
    }

    /// Set the params([w,b])
    pub fn set_parameters(&mut self, params: &[Tensor<T>]) -> Result<()> {
        if params.len() != 2 || params[0].shape() != self.weights.shape() || params[1].shape() != self.bias.shape(){ return Err(invalid("Conv1d parameter shape mismatch")); }
        params[0].same_device(&params[1])?;
        if params[0].device() != self.weights.device() { return Err(invalid("Conv1d params should be on same device as the layer")); }
        self.weights = params[0].clone();
        self.bias = params[1].clone();
        Ok(())
    }

    /// Set the params
    pub fn set_params(&mut self, weight:Tensor<T>,bias: Tensor<T>) -> Result<()> {
        if weight.shape() != self.weights.shape() || bias.shape() != self.bias.shape(){ return Err(invalid("Conv1d parameter shape mismatch")); }
        weight.same_device(&bias)?;
        if weight.device() != self.weights.device() { return Err(invalid("Conv1d params should be on same device as the layer")); }
        self.weights = weight.clone();
        self.bias = bias.clone();
        Ok(())
    }

    /// Chaining with specific stride
    pub fn with_stride(mut self,stride: usize) -> Self{
        self.stride = stride;
        self
    }

    /// Move to specific device
    pub fn to_device(&mut self,dev: Device) -> Result<()> {
        self.weights = self.weights.to_device(dev)?;
        self.bias = self.bias.to_device(dev)?;
        Ok(())
    }

    /// Chaining op with specific device 
    pub fn with_device(mut self,dev: Device) -> Result<Self>{
        self.weights = self.weights.to_device(dev)?;
        self.bias = self.bias.to_device(dev)?;
        Ok(self)
    }

    /// No of trainable params
    pub fn param_count(&self) -> usize{ self.out_channels * (self.in_channels * self.kernel_size + 1) }

}

/// 2D Max pooling
#[derive(Clone, Copy, Debug)]
pub struct MaxPool2d {
    pub kernel: (usize, usize),
    pub stride: (usize, usize),
    pub padding: (usize, usize),
}
pub type MaxPool2D = MaxPool2d;

impl MaxPool2d {

    /// Create a new Maxpool2D
    pub fn new(kernel: (usize, usize),stride: (usize, usize),padding: (usize, usize)) -> Result<Self> {
        validate_pool(kernel, stride)?;
        Ok(Self {kernel,stride,padding})
    }

    /// Chaining op with a specific kernel
    pub fn with_kernel(mut self,kernel: (usize, usize)) -> Self{
        self.kernel = kernel;
        self
    }

    /// Chaining op with a specific stride
    pub fn with_stride(mut self,stride: (usize, usize)) -> Self{
        self.stride = stride;
        self
    }
    

    /// Chaining op with a specific padding 
    pub fn with_padding(mut self,padding: (usize, usize)) -> Self{
        self.padding = padding;
        self
    }

    /// Sets a symetrical stride
    pub fn sym_stride(&mut self,stride:usize) {
        self.stride = (stride,stride);
    }

    /// Sets a symetrical kernel 
    pub fn sym_kernel(&mut self,kernel:usize) {
        self.kernel = (kernel,kernel);
    }

    /// Sets a symetrical padding 
    pub fn sym_pad(&mut self,padding:usize) {
        self.padding = (padding,padding);
    }

    /// Chaining op with a symetrical stride
    pub fn with_sym_stride(mut self,stride:usize) -> Self{
        self.stride = (stride,stride);
        self
    }

    /// Chaining op with a symetrical kernel 
    pub fn with_sym_kernel(mut self,kernel:usize) -> Self{
        self.kernel = (kernel,kernel);
        self
    }

    /// Chaining op with a symetrical padding 
    pub fn with_sym_pad(mut self,padding:usize) -> Self{
        self.padding = (padding,padding);
        self
    }

    /// Set the params
    pub fn set_params(&mut self,kernel: Option<(usize, usize)>, stride: Option<(usize, usize)>,padding: Option<(usize, usize)>){
        if let Some(padding) = padding{
            self.padding = padding;
        }

        if let Some(kernel) = kernel{
            if kernel.0 != 0 && kernel.1 != 0 {self.kernel = kernel;}
        }

        if let Some(stride) = stride{
            if stride.0 != 0 && stride.1 != 0 {self.stride = stride;}
        }

    }

    /// No of trainable params
    pub fn param_count(&self) -> usize { 0 }
}

/// Avg Pooling
#[derive(Clone, Copy, Debug)]
pub struct AvgPool2d {
    pub kernel: (usize, usize),
    pub stride: (usize, usize),
    pub padding: (usize, usize),
    pub count_pad: bool,
}
pub type AvgPool2D = AvgPool2d;

impl AvgPool2d {
    /// Create a new Avgpool2D layer
    pub fn new(kernel: (usize, usize),stride: (usize, usize),padding: (usize, usize),count_pad: bool) -> Result<Self> {
        validate_pool(kernel, stride)?;
        Ok(Self {kernel,stride,padding,count_pad})
    }

    /// Chaining op with a specific kernel 
    pub fn with_kernel(mut self,kernel: (usize, usize)) -> Self{
        self.kernel = kernel;
        self
    }

    /// Chaining op with a specific stride 
    pub fn with_stride(mut self,stride: (usize, usize)) -> Self{
        self.stride = stride;
        self
    }
    
    /// Chaining op with a specific padding 
    pub fn with_padding(mut self,padding: (usize, usize)) -> Self{
        self.padding = padding;
        self
    }

    /// Chaining op with count_pad set to true 
    pub fn with_pad_count(mut self) -> Self{
        self.count_pad = true;
        self
    }

    /// Sets a symetrical stride
    pub fn sym_stride(&mut self,stride:usize) {
        self.stride = (stride,stride);
    }

    /// Sets a symetrical kernel 
    pub fn sym_kernel(&mut self,kernel:usize) {
        self.kernel = (kernel,kernel);
    }

    /// Sets a symetrical padding 
    pub fn sym_pad(&mut self,padding:usize) {
        self.padding = (padding,padding);
    }

    /// Chaining op with a symetrical stride
    pub fn with_sym_stride(mut self,stride:usize) -> Self{
        self.stride = (stride,stride);
        self
    }

    /// Chaining op with a symetrical kernel 
    pub fn with_sym_kernel(mut self,kernel:usize) -> Self{
        self.kernel = (kernel,kernel);
        self
    }

    /// Chaining op with a symetrical padding 
    pub fn with_sym_pad(mut self,padding:usize) -> Self{
        self.padding = (padding,padding);
        self
    }

    /// Set the params
    pub fn set_params(&mut self,kernel: Option<(usize, usize)>, stride: Option<(usize, usize)>,padding: Option<(usize, usize)>,count_pad:Option<bool>){
        if let Some(padding) = padding{
            self.padding = padding;
        }

        if let Some(kernel) = kernel{
            if kernel.0 != 0 && kernel.1 != 0 {self.kernel = kernel;}
        }

        if let Some(stride) = stride{
            if stride.0 != 0 && stride.1 != 0 {self.stride = stride;}
        }

        if let Some(count_pad) = count_pad{
            self.count_pad = count_pad;
        }

    }

    /// No of trainable params
    pub fn param_count(&self) -> usize { 0 }
}


/// 1D max pool
#[derive(Clone, Copy, Debug)]
pub struct MaxPool1d {
    pub kernel_size: usize,
    pub stride: usize,
    pub padding: usize,
}
pub type MaxPool1D = MaxPool1d;

impl MaxPool1d {

    /// Create a new Maxpool1D layer
    pub fn new(kernel_size: usize, stride: usize, padding: usize) -> Result<Self> {
        validate_pool((1, kernel_size), (1, stride))?;
        Ok(Self {kernel_size,stride,padding})
    }

    /// Chaining op with a specific kernel 
    pub fn with_kernel(mut self,kernel: usize) -> Self{
        self.kernel_size = kernel;
        self
    }

    /// Chaining op with a specific stride 
    pub fn with_stride(mut self,stride: usize) -> Self{
        self.stride = stride;
        self
    }
    
    /// Chaining op with a specific padding 
    pub fn with_padding(mut self,padding: usize) -> Self{
        self.padding = padding;
        self
    }

    /// Set the params
    pub fn set_params(&mut self,kernel: Option<usize>, stride: Option<usize>,padding: Option<usize>){
        if let Some(padding) = padding{
            self.padding = padding;
        }

        if let Some(kernel_size) = kernel{
            if kernel_size != 0 {self.kernel_size = kernel_size;}
        }

        if let Some(stride) = stride{
            if stride != 0 {self.stride = stride;}
        }

    }

    /// No of trainable params
    pub fn param_count(&self) -> usize { 0 }
}

#[derive(Clone, Copy, Debug)]
pub struct AvgPool1d {
    pub kernel_size: usize,
    pub stride: usize,
    pub padding: usize,
    pub count_pad: bool,
}
pub type AvgPool1D = AvgPool1d; 

impl AvgPool1d {
    /// Create a new Avgpool1D layer
    pub fn new(kernel_size: usize,stride: usize,padding: usize,count_pad: bool) -> Result<Self> {
        validate_pool((1, kernel_size), (1, stride))?;
        Ok(Self {kernel_size,stride,padding,count_pad})
    }

    /// Chaining op with a specific kernel 
    pub fn with_kernel(mut self,kernel: usize) -> Self{
        self.kernel_size = kernel;
        self
    }

    /// Chaining op with a specific stride 
    pub fn with_stride(mut self,stride: usize) -> Self{
        self.stride = stride;
        self
    }
    
    /// Chaining op with a specific padding
    pub fn with_padding(mut self,padding: usize) -> Self{
        self.padding = padding;
        self
    }

    /// Chaining op with count_pad set to true 
    pub fn with_pad_count(mut self) -> Self{
        self.count_pad = true;
        self
    }

    /// Set the params
    pub fn set_params(&mut self,kernel: Option<usize>, stride: Option<usize>,padding: Option<usize>,pad_count: Option<bool>){
        if let Some(padding) = padding{
            self.padding = padding;
        }

        if let Some(kernel_size) = kernel{
            if kernel_size != 0 {self.kernel_size = kernel_size;}
        }

        if let Some(stride) = stride{
            if stride != 0 {self.stride = stride;}
        }

        if let Some(pad_count) = pad_count{
            self.count_pad = pad_count;
        }

    }

    /// No of trainable params 
    pub fn param_count(&self) -> usize { 0 }
}



#[derive(Clone,Debug)]
pub struct ConvTranspose2d<T: Float> {
    pub in_channels: usize,
    pub out_channels: usize,
    pub kernel: (usize, usize),
    pub stride: (usize, usize),
    pub padding: (usize, usize),
    pub weights: Tensor<T>,
    pub bias: Tensor<T>,
    pub activation: Activation,
}
pub type ConvTranspose2D<T> = ConvTranspose2d<T>;

impl<T: Float> ConvTranspose2d<T> {

    /// Create a new ConvTranspose2d layer
    pub fn new(in_channels: usize,out_channels: usize,kernel: (usize, usize),stride: (usize, usize),padding: (usize, usize),activation: Activation,initializer: Initializer,rng: &mut Rng,device: Device) -> Result<Self> {
        if in_channels == 0 || out_channels == 0 || kernel.0 == 0 || kernel.1 == 0 || stride.0 == 0 || stride.1 == 0 { return Err(invalid("ConvTranspose2d channels, kernel, and strides must be positive")); }
        validate_activation(activation)?;
        let fan_in = out_channels * kernel.0 * kernel.1;
        let fan_out = in_channels * kernel.0 * kernel.1;
        let weights = initialize(&[in_channels, out_channels, kernel.0, kernel.1],fan_in,fan_out,initializer,rng)?.to_device(device)?;
        let bias = Tensor::zeros(&[1, out_channels, 1, 1]).to_device(device)?;
        Ok(Self {in_channels,out_channels,kernel,stride,padding,weights,bias,activation})
    }

    /// Fwd pass
    pub fn forward(&self,input: &Tensor<T>) -> Result<Tensor<T>> {
        if input.ndim() != 4 || input.shape()[1] != self.in_channels { return Err(invalid(format!("ConvTranspose2d expects [batch, {}, height, width], got {:?}",self.in_channels,input.shape()))); }
        let output = input.conv_transpose2d(&self.weights,self.stride,self.padding)?;
        activate_tensor(&output.add(&self.bias)?,self.activation)
    }

    /// Set the params [weight,bias]
    pub fn set_parameters(&mut self,params: &[Tensor<T>]) -> Result<()> {
        if params.len() != 2 || params[0].shape() != self.weights.shape() || params[1].shape() != self.bias.shape() { return Err(invalid("ConvTranspose2d parameter shape mismatch")); }
        params[0].same_device(&params[1])?;
        if params[0].device() != self.weights.device() { return Err(invalid("ConvTranspose2d parameters aren't on same device as the layer")); }
        self.weights = params[0].clone();
        self.bias = params[1].clone();
        Ok(())
    }

    /// Set the params
    pub fn set_params(&mut self,weight: Tensor<T>,bias: Tensor<T>) -> Result<()> { self.set_parameters(&[weight,bias]) }

    /// Move layer to dev
    pub fn to_device(&mut self,dev: Device) -> Result<()> {
        self.weights = self.weights.to_device(dev)?;
        self.bias = self.bias.to_device(dev)?;
        Ok(())
    }

    /// Chaining op for move to dev
    pub fn with_device(mut self,dev: Device) -> Result<Self> {
        self.weights = self.weights.to_device(dev)?;
        self.bias = self.bias.to_device(dev)?;
        Ok(self)
    }

    /// Chaining op for with stride
    pub fn with_stride(mut self,stride: (usize,usize)) -> Self { self.stride = stride; self }

    /// Sets a symetrical stride
    pub fn sym_stride(&mut self,stride:usize) {
        self.stride = (stride,stride);
    }

    /// Sets a symetrical kernel 
    pub fn sym_kernel(&mut self,kernel:usize) {
        self.kernel = (kernel,kernel);
    }

    /// Sets a symetrical padding 
    pub fn sym_pad(&mut self,padding:usize) {
        self.padding = (padding,padding);
    }

    /// Chaining op with a symetrical stride
    pub fn with_sym_stride(mut self,stride:usize) -> Self{
        self.stride = (stride,stride);
        self
    }

    /// Chaining op with a symetrical kernel 
    pub fn with_sym_kernel(mut self,kernel:usize) -> Self{
        self.kernel = (kernel,kernel);
        self
    }

    /// Chaining op with a symetrical padding 
    pub fn with_sym_pad(mut self,padding:usize) -> Self{
        self.padding = (padding,padding);
        self
    }

    /// No of trainable params
    pub fn param_count(&self) -> usize { self.out_channels * (self.in_channels * self.kernel.0 * self.kernel.1 + 1) }
}

#[derive(Clone,Debug)]
pub struct ConvTranspose1d<T: Float> {
    pub in_channels: usize,
    pub out_channels: usize,
    pub kernel_size: usize,
    pub stride: usize,
    pub padding: usize,
    pub weights: Tensor<T>,
    pub bias: Tensor<T>,
    pub activation: Activation,
}
pub type ConvTranspose1D<T> = ConvTranspose1d<T>;

impl<T: Float> ConvTranspose1d<T> {

    /// Create a new ConvTranspose1d layer
    pub fn new(in_channels: usize,out_channels: usize,kernel_size: usize,stride: usize,padding: usize,activation: Activation,initializer: Initializer,rng: &mut Rng,device: Device) -> Result<Self> {
        if in_channels == 0 || out_channels == 0 || kernel_size == 0 || stride == 0 { return Err(invalid("ConvTranspose1d channels, kernel, and stride must be positive")); }
        validate_activation(activation)?;
        let weights = initialize(&[in_channels, out_channels, kernel_size],out_channels * kernel_size,in_channels * kernel_size,initializer,rng)?.to_device(device)?;
        let bias = Tensor::zeros(&[1, out_channels, 1]).to_device(device)?;
        Ok(Self {in_channels,out_channels,kernel_size,stride,padding,weights,bias,activation})
    }

    ///  Fwd pass
    pub fn forward(&self,input: &Tensor<T>) -> Result<Tensor<T>> {
        validate_conv1d_input(input,self.in_channels)?;
        let x = input.unsqueeze(2)?;
        let weights = self.weights.unsqueeze(2)?;
        let output = x.conv_transpose2d(&weights,(1,self.stride),(0,self.padding))?.squeeze(2)?;
        activate_tensor(&output.add(&self.bias)?,self.activation)
    }

    /// Set the params[weight,bias]
    pub fn set_parameters(&mut self,params: &[Tensor<T>]) -> Result<()> {
        if params.len() != 2 || params[0].shape() != self.weights.shape() || params[1].shape() != self.bias.shape() { return Err(invalid("ConvTranspose1d parameter shape mismatch")); }
        params[0].same_device(&params[1])?;
        if params[0].device() != self.weights.device() { return Err(invalid("ConvTranspose1d parameters aren't on same device as the layer")); }
        self.weights = params[0].clone();
        self.bias = params[1].clone();
        Ok(())
    }

    /// Set the params
    pub fn set_params(&mut self,weight: Tensor<T>,bias: Tensor<T>) -> Result<()> { self.set_parameters(&[weight,bias]) }

    /// Move to the dev
    pub fn to_device(&mut self,dev: Device) -> Result<()> {
        self.weights = self.weights.to_device(dev)?;
        self.bias = self.bias.to_device(dev)?;
        Ok(())
    }

    /// Chaining op for move to dev
    pub fn with_device(mut self,dev: Device) -> Result<Self> {
        self.weights = self.weights.to_device(dev)?;
        self.bias = self.bias.to_device(dev)?;
        Ok(self)
    }

    /// Chaining op for with stride
    pub fn with_stride(mut self,stride: usize) -> Self { self.stride = stride; self }

    /// No of trainable params
    pub fn param_count(&self) -> usize { self.out_channels * (self.in_channels * self.kernel_size + 1) }
}

#[derive(Clone, Copy, Debug)]
pub struct AdaptiveMaxPool1d { 
    pub output_size: usize 
}
pub type AdaptiveMaxPool1D = AdaptiveMaxPool1d;

impl AdaptiveMaxPool1d {

    /// Creates a new AdaptiveMaxPool1d layer
    pub fn new(output_size: usize) -> Result<Self> { if output_size == 0 { return Err(invalid("Adaptive pool output size must be positive")); } Ok(Self {output_size}) }

    /// No of trainable params
    pub fn param_count(&self) -> usize { 0 }
}

#[derive(Clone, Copy, Debug)]
pub struct AdaptiveAvgPool1d { 
    pub output_size: usize 
}
pub type AdaptiveAvgPool1D = AdaptiveAvgPool1d;

impl AdaptiveAvgPool1d {

    /// Creates a new AdaptiveAvgPool1d layer
    pub fn new(output_size: usize) -> Result<Self> { if output_size == 0 { return Err(invalid("Adaptive pool output size must be positive")); } Ok(Self {output_size}) }

    /// No of trainable params
    pub fn param_count(&self) -> usize { 0 }
}

#[derive(Clone, Copy, Debug)]
pub struct AdaptiveMaxPool2d {
    pub output_size: (usize, usize) 
}
pub type AdaptiveMaxPool2D = AdaptiveMaxPool2d;

impl AdaptiveMaxPool2d {

    /// Creates a new AdaptiveMaxPool2d layer
    pub fn new(output_size: (usize, usize)) -> Result<Self> { if output_size.0 == 0 || output_size.1 == 0 { return Err(invalid("Adaptive pool output dimensions must be positive")); } Ok(Self {output_size}) }

    /// No of trainable params
    pub fn param_count(&self) -> usize { 0 }
}

#[derive(Clone, Copy, Debug)]
pub struct AdaptiveAvgPool2d { pub output_size: (usize, usize) }
pub type AdaptiveAvgPool2D = AdaptiveAvgPool2d;
impl AdaptiveAvgPool2d {

    /// Creates a new AdaptiveAvgPool2d layer
    pub fn new(output_size: (usize, usize)) -> Result<Self> { if output_size.0 == 0 || output_size.1 == 0 { return Err(invalid("Adaptive pool output dimensions must be positive")); } Ok(Self {output_size}) }

    /// No of trainable params
    pub fn param_count(&self) -> usize { 0 }
}

pub fn validate_pool(kernel: (usize, usize), stride: (usize, usize)) -> Result<()> { if kernel.0 == 0 || kernel.1 == 0 || stride.0 == 0 || stride.1 == 0 {Err(invalid("Pooling kernel and stride dims must be positive"))} else {Ok(())} }
pub fn validate_conv1d_input<T: Float>(input: &Tensor<T>, channels: usize) -> Result<()> { if input.ndim() != 3 || input.shape()[1] != channels { return Err(invalid(format!("Conv1d expected [batch, {channels}, len], got {:?}",input.shape()))); } else {Ok(())} }
```

### `src/crates/NeuralNets/src/layers/mod.rs`

- 206 bytes; 13 lines; SHA-256 `97146a7a8aac54f8b5a3d664b18ad5b2656b081df1897af8aa4980a66c963239`.

```rust
pub mod basic;
pub mod cnn;
pub mod rnn;
pub mod spec;
pub mod attention;
pub mod positional;

pub use basic::*;
pub use cnn::*;
pub use rnn::*;
pub use spec::*;
pub use attention::*;
pub use positional::*;
```

### `src/crates/NeuralNets/src/layers/positional.rs`

- 6,003 bytes; 133 lines; SHA-256 `ff652bc1b5e00141af8de99c05691262c1c95aae5b3f28ac41c706d8c96f0f0a`.

```rust
use Tensors::{dtype::Float, tensor::Tensor};
use Utilities::device::Device::Device;
use crate::{Result, common::invalid};

/// SinosidualPositionalEmbeddings
/// Input: [batch, sequence, features]
#[derive(Clone, Copy, Debug, Default)]
pub struct SinusoidalPositionalEncoding;
pub type PositionalEncoding = SinusoidalPositionalEncoding;
pub type PosEncoder = SinusoidalPositionalEncoding;
pub type SinePosEncoder = SinusoidalPositionalEncoding;

impl SinusoidalPositionalEncoding {
    pub fn new() -> Self { Self }

    pub fn forward<T: Float>(&self, input: &Tensor<T>) -> Result<Tensor<T>> {
        if input.ndim() != 3 || input.shape().iter().any(|&dim| dim == 0) { return Err(invalid("SinusoidalPositionalEncoding expects inputs of shape [batch, idx, features]")); }
        let (idx, embed_dim) = (input.shape()[1], input.shape()[2]);
        let positions = Self::encode::<T>(idx, embed_dim, input.device())?;
        input.add(&positions).map_err(Into::into)
    }

    pub fn encode<T: Float>(seq_len: usize, embed_dim: usize, device: Device) -> Result<Tensor<T>> {
        if seq_len == 0 || embed_dim == 0 { return Err(invalid("SinosidualPositionalEncoding seq_len and embed dims must be non zero")); }
        let mut ret = Vec::with_capacity(seq_len * embed_dim);
        for pos in 0..seq_len {
            for dim in 0..embed_dim {
                let pair = dim / 2;
                let angle = pos as f64 / 10000_f64.powf((2 * pair) as f64 / embed_dim as f64);
                let v = if dim & 1 == 0 { angle.sin() } else { angle.cos() };
                ret.push(T::from_f64(v));
            }
        }
        Tensor::from_vec(ret, &[1, seq_len, embed_dim])?.to_device(device).map_err(Into::into)
    }

    pub fn param_count(&self) -> usize { 0 }
}


/// Rotary positional encoding
/// Input: [batch, sequence, features]
#[derive(Clone, Copy, Debug)]
pub struct RotaryPositionalEncoding {
    pub base: f64,
}

pub type RotaryEncoding = RotaryPositionalEncoding;
pub type RotEncoder = RotaryPositionalEncoding;
pub type Rope = RotaryPositionalEncoding;
pub type RoPE = RotaryPositionalEncoding;

impl RotaryPositionalEncoding {
    pub fn new() -> Self { Self { base: 10_000.0 } }

    pub fn new_with_base(base: f64) -> Result<Self> {
        if !base.is_finite() || base <= 0.0 { return Err(invalid("RotaryPositionalEncoding base must be finite and positive")); }
        Ok(Self { base })
    }

    pub fn forward<T: Float>(&self, input: &Tensor<T>) -> Result<Tensor<T>> {
        validate_rope_input(input.shape())?;
        let idx = input.shape()[1];
        let embed_dim = input.shape()[2];
        let factors = Self::encode_with_base(idx, embed_dim, self.base, input.device())?;
        rotate(input, &factors, false).map_err(Into::into)
    }

    pub fn encode<T: Float>(seq_len: usize,embed_dim: usize,device: Device) -> Result<Tensor<T>> {Self::encode_with_base(seq_len, embed_dim, 10_000.0, device)}

    pub fn encode_with_base<T: Float>(seq_len: usize,embed_dim: usize,base: f64,device: Device) -> Result<Tensor<T>> {
        if seq_len == 0 || embed_dim == 0 || embed_dim % 2 != 0 { return Err(invalid("RotaryPositionalEncoding requires positive seq_len and an even embed_dim")); }
        if !base.is_finite() || base <= 0.0 { return Err(invalid("RotaryPositionalEncoding base has be finite and positive")); }
        let half_dim = embed_dim / 2;
        let mut vals = Vec::with_capacity(seq_len * embed_dim);
        for pos in 0..seq_len {
            let mut cos_values = Vec::with_capacity(half_dim);
            let mut sin_values = Vec::with_capacity(half_dim);
            for i in 0..half_dim {
                let exponent = (2 * i) as f64 / embed_dim as f64;
                let angle = pos as f64 / base.powf(exponent);
                cos_values.push(T::from_f64(angle.cos()));
                sin_values.push(T::from_f64(angle.sin()));
            }
            vals.extend(cos_values);
            vals.extend(sin_values);
        }
        Tensor::from_vec(vals, &[1, seq_len, embed_dim])?.to_device(device).map_err(Into::into)
    }

    pub fn forward_graph<T: Float>(&self,input: &Tensors::autograd::Comp<T>) -> Result<Tensors::autograd::Comp<T>> {
        validate_rope_input(&input.shape())?;
        let idx = input.shape()[1];
        let embed_dim = input.shape()[2];
        let factors = Self::encode_with_base(idx,embed_dim,self.base,input.data().device())?;
        let out = rotate(&input.data(), &factors, false)?;
        Ok(Tensors::autograd::Comp::from_op(out,vec![input.clone()],move |grad| Ok(vec![Some(rotate(grad, &factors, true)?)])))
    }

    pub fn param_count(&self) -> usize { 0 }
}

impl Default for RotaryPositionalEncoding { fn default() -> Self { Self::new() }}

fn validate_rope_input(shape: &[usize]) -> Result<()> {
    if shape.len() != 3 || shape.iter().any(|&dim| dim == 0) || shape[2] % 2 != 0 { return Err(invalid("RotaryPositionalEncoding expects non empty input of shape [batch, sequence, even_features]")); }
    Ok(())
}

/// Rotate paired halves
/// The inverse flag is fo transpose
fn rotate<T: Float>(input: &Tensor<T>,factors: &Tensor<T>,inverse: bool) -> Tensors::error::Result<Tensor<T>> {
    input.same_device(factors)?;
    let (batch, idx, dim) = (input.shape()[0], input.shape()[1], input.shape()[2]);
    let half_dim = dim / 2;
    let vals = input.to_vec()?;
    let factors = factors.to_vec()?;
    let mut ret = vec![T::zero(); vals.len()];
    for b in 0..batch {
        for pos in 0..idx {
            for i in 0..half_dim {
                let a = (b * idx + pos) * dim + i;
                let b = a + half_dim;
                let cos = factors[pos*dim + i];
                let mut sin = factors[pos*dim + half_dim + i];
                if inverse { sin = -sin;}
                ret[a] = vals[a] * cos - vals[b]*sin;
                ret[b] = vals[a]* sin + vals[b] * cos;
            }
        }
    }
    Tensor::from_vec(ret, &[batch, idx, dim])?.to_device(input.device())
}
```

### `src/crates/NeuralNets/src/layers/rnn.rs`

- 9,752 bytes; 184 lines; SHA-256 `3ac5ce9e93c3588789538f783f4b292337c0ee3868551e9f75fd902ccd0c2a27`.

```rust
use Tensors::{autograd::Comp, dtype::Float, tensor::Tensor};
use Utilities::{device::Device::Device, random::Random::Rng};

use crate::{Initializer, Result, common::invalid, layer::initialize};

/// LSTM layer 
/// Input: [batch, time, features]
#[derive(Clone,Debug)]
pub struct Lstm<T: Float> {
    pub input_sz: usize,
    pub hidden_sz: usize,
    pub w_ih: Tensor<T>, // Input to hidden w  // STores the weigth matrix for each of the 4 gates
    pub w_hh: Tensor<T>, // Hidden to hidden w 
    pub b_ih: Tensor<T>, // STores the bias matrix for each of the 4 gates
    pub b_hh: Tensor<T>, // Hidden ot hidden b 
}
pub type LSTM<T> = Lstm<T>;

impl<T: Float> Lstm<T> {

    /// Create a new Lstm
    pub fn new(input_sz: usize,hidden_sz: usize,initializer: Initializer,rng: &mut Rng,device: Device) -> Result<Self> {
        if input_sz == 0 || hidden_sz == 0 { return Err(invalid("LSTM input and hidden sizes must be non zero")); }
        let w_ih = initialize(&[input_sz, hidden_sz * 4],input_sz,hidden_sz * 4,initializer,rng)?.to_device(device)?;
        let w_hh = initialize(&[hidden_sz, hidden_sz * 4],hidden_sz,hidden_sz * 4,initializer,rng)?.to_device(device)?;
        let b_ih = Tensor::zeros(&[1, hidden_sz * 4]).to_device(device)?;
        let b_hh = Tensor::zeros(&[1, hidden_sz * 4]).to_device(device)?;
        Ok(Self {input_sz,hidden_sz,w_ih,w_hh,b_ih,b_hh})
    }

    /// Fwd pass
    pub fn forward(&self,input: &Tensor<T>) -> Result<Tensor<T>> { Ok(self.forward_graph(&Comp::constant(input.clone()))?.0.data()) }

    /// Internal use comp graph building
    // z = (x_t * w_ih) + b_ih + (h_t * w_hh) + b_hh
    // (z_i, z_f, z_g, z_o) = split(z,4)
    // ig = sigmoid(z_i)   // input gate
    // fg = sigmoid(z_f)   // forget gate
    // cg = tanh(z_g)      // cell gate
    // og = sigmoid(z_o)   // output gate
    // c_(t+1) = fg * c_t + ig * cg 
    // h_(t+1) = og * tanh(c_(t+1)) 
    pub fn forward_graph(&self,input: &Comp<T>) -> Result<(Comp<T>,Vec<Comp<T>>)> {
        if input.ndim() != 3 || input.shape()[1] == 0 || input.shape()[2] != self.input_sz { return Err(invalid(format!("LSTM expects [batch, positive time, {}], got {:?}",self.input_sz,input.shape()))); }
        input.data().same_device(&self.w_ih)?;
        let w_ih = Comp::leaf(self.w_ih.clone());
        let w_hh = Comp::leaf(self.w_hh.clone());
        let b_ih = Comp::leaf(self.b_ih.clone());
        let b_hh = Comp::leaf(self.b_hh.clone());
        let batch = input.shape()[0];

        let mut hidden = Comp::constant(Tensor::zeros(&[batch,self.hidden_sz]).to_device(self.w_ih.device())?);
        let mut cell = Comp::constant(Tensor::zeros(&[batch,self.hidden_sz]).to_device(self.w_ih.device())?);
        let mut outputs = Vec::with_capacity(input.shape()[1]);
        for step in input.split(1,1)? {
            let x = step.squeeze(1)?;
            let g = x.matmul(&w_ih)?.add(&b_ih)?.add(&hidden.matmul(&w_hh)?)?.add(&b_hh)?;
            let mut gates = g.split(1,self.hidden_sz)?.into_iter(); // since g is [batch_size, 4 * hidden_state] and each gate uses [batch.hidden_state]
            let ig = gates.next().ok_or_else(|| invalid("LSTM input gate missing"))?.sigmoid()?;
            let fg = gates.next().ok_or_else(|| invalid("LSTM forget gate missing"))?.sigmoid()?;
            let cg = gates.next().ok_or_else(|| invalid("LSTM cell gate missing"))?.tanh()?;
            let og = gates.next().ok_or_else(|| invalid("LSTM output gate missing"))?.sigmoid()?;
            cell = fg.mul(&cell)?.add(&ig.mul(&cg)?)?;
            hidden = og.mul(&cell.tanh()?)?;
            outputs.push(hidden.unsqueeze(1)?);
        }
        let outputs = outputs.iter().collect::<Vec<_>>();
        Ok((Comp::cat(&outputs,1)?,vec![w_ih,w_hh,b_ih,b_hh]))
    }

    /// Set params
    pub fn set_parameters(&mut self,params: &[Tensor<T>]) -> Result<()> {
        if params.len() != 4 || params[0].shape() != self.w_ih.shape() || params[1].shape() != self.w_hh.shape() || params[2].shape() != self.b_ih.shape() || params[3].shape() != self.b_hh.shape() { return Err(invalid("LSTM parameter shape mismatch")); }
        for param in params { param.same_device(&self.w_ih)?; }
        if params.iter().any(|param| param.device() != self.w_ih.device()) { return Err(invalid("LSTM parameters must be on the layer device")); }
        self.w_ih = params[0].clone();
        self.w_hh = params[1].clone(); 
        self.b_ih = params[2].clone(); 
        self.b_hh = params[3].clone();
        Ok(())
    }

    /// Move layer to dev
    pub fn to_device(&mut self,device: Device) -> Result<()> {
        self.w_ih = self.w_ih.to_device(device)?; 
        self.w_hh = self.w_hh.to_device(device)?;
        self.b_ih = self.b_ih.to_device(device)?; 
        self.b_hh = self.b_hh.to_device(device)?;
        Ok(())
    }

    /// No of trainable params
    pub fn param_count(&self) -> usize { self.hidden_sz * 4 * (self.input_sz + self.hidden_sz + 2) }
}

/// GRU layer
/// Input: [batch, time, features]
#[derive(Clone,Debug)]
pub struct Gru<T: Float> {
    pub input_sz: usize,
    pub hidden_sz: usize,
    pub w_ih: Tensor<T>,
    pub w_hh: Tensor<T>,
    pub b_ih: Tensor<T>,
    pub b_hh: Tensor<T>,
}
pub type GRU<T> = Gru<T>;

impl<T: Float> Gru<T> {

    /// Create a new GRU
    pub fn new(input_sz: usize,hidden_sz: usize,initializer: Initializer,rng: &mut Rng,device: Device) -> Result<Self> {
        if input_sz == 0 || hidden_sz == 0 { return Err(invalid("GRU input and hidden sizes must be positive")); }
        let w_ih = initialize(&[input_sz, hidden_sz * 3],input_sz,hidden_sz * 3,initializer,rng)?.to_device(device)?;
        let w_hh = initialize(&[hidden_sz, hidden_sz * 3],hidden_sz,hidden_sz * 3,initializer,rng)?.to_device(device)?;
        let b_ih = Tensor::zeros(&[1, hidden_sz * 3]).to_device(device)?;
        let b_hh = Tensor::zeros(&[1, hidden_sz * 3]).to_device(device)?;
        Ok(Self {input_sz,hidden_sz,w_ih,w_hh,b_ih,b_hh})
    }

    /// Fwd pass
    pub fn forward(&self,input: &Tensor<T>) -> Result<Tensor<T>> { Ok(self.forward_graph(&Comp::constant(input.clone()))?.0.data()) }

    /// Internal use comp graph building
    /// z_ih = (x_t * w_ih) + b_ih
    /// z_hh = (h_t * w_hh) + b_hh
    /// (x_r, x_z, x_n) = split(z_ih, 3)
    /// (h_r, h_z, h_n) = split(z_hh, 3)
    /// rg = sigmoid(x_r + h_r)       // reset gate
    /// ug = sigmoid(x_z + h_z)       // update gate
    /// cg = tanh(x_n + rg * h_n)     // Cand hidden state
    /// h_(t+1) = (1 - ug) * cg + ug * h_t 
    pub fn forward_graph(&self,input: &Comp<T>) -> Result<(Comp<T>,Vec<Comp<T>>)> {
        if input.ndim() != 3 || input.shape()[1] == 0 || input.shape()[2] != self.input_sz { return Err(invalid(format!("GRU expects [batch, positive time, {}], got {:?}",self.input_sz,input.shape()))); }
        input.data().same_device(&self.w_ih)?;
        let w_ih = Comp::leaf(self.w_ih.clone());
        let w_hh = Comp::leaf(self.w_hh.clone());
        let b_ih = Comp::leaf(self.b_ih.clone());
        let b_hh = Comp::leaf(self.b_hh.clone());
        let batch = input.shape()[0];
        let mut hidden = Comp::constant(Tensor::zeros(&[batch,self.hidden_sz]).to_device(self.w_ih.device())?);
        let mut outputs = Vec::with_capacity(input.shape()[1]);
        for step in input.split(1,1)? {
            let x = step.squeeze(1)?;
            let input_gates = x.matmul(&w_ih)?.add(&b_ih)?;
            let hidden_gates = hidden.matmul(&w_hh)?.add(&b_hh)?;
            let mut input_gates = input_gates.split(1,self.hidden_sz)?.into_iter();
            let mut hidden_gates = hidden_gates.split(1,self.hidden_sz)?.into_iter();
            let rg = input_gates.next().ok_or_else(|| invalid("GRU reset gate missing"))?.add(&hidden_gates.next().ok_or_else(|| invalid("GRU reset gate missing"))?)?.sigmoid()?;
            let ug = input_gates.next().ok_or_else(|| invalid("GRU update gate missing"))?.add(&hidden_gates.next().ok_or_else(|| invalid("GRU update gate missing"))?)?.sigmoid()?;
            let cg = input_gates.next().ok_or_else(|| invalid("GRU candidate gate missing"))?;
            let cg_input = hidden_gates.next().ok_or_else(|| invalid("GRU candidate gate missing"))?;
            let candidate = cg_input.add(&rg.mul(&cg)?)?.tanh()?;
            hidden = ug.mul(&hidden)?.add(&ug.mul_scalar(-T::one())?.add_scalar(T::one())?.mul(&candidate)?)?;
            outputs.push(hidden.unsqueeze(1)?);
        }
        let outputs = outputs.iter().collect::<Vec<_>>();
        Ok((Comp::cat(&outputs,1)?,vec![w_ih,w_hh,b_ih,b_hh]))
    }

    /// Set params
    pub fn set_parameters(&mut self,params: &[Tensor<T>]) -> Result<()> {
        if params.len() != 4 || params[0].shape() != self.w_ih.shape() || params[1].shape() != self.w_hh.shape() || params[2].shape() != self.b_ih.shape() || params[3].shape() != self.b_hh.shape() { return Err(invalid("GRU parameter shape mismatch")); }
        for param in params { param.same_device(&self.w_ih)?; }
        if params.iter().any(|param| param.device() != self.w_ih.device()) { return Err(invalid("GRU parameters must be on the layer device")); }
        self.w_ih = params[0].clone(); 
        self.w_hh = params[1].clone(); 
        self.b_ih = params[2].clone(); 
        self.b_hh = params[3].clone();
        Ok(())
    }

    /// Move layer to dev
    pub fn to_device(&mut self,device: Device) -> Result<()> {
        self.w_ih = self.w_ih.to_device(device)?; 
        self.w_hh = self.w_hh.to_device(device)?;
        self.b_ih = self.b_ih.to_device(device)?; 
        self.b_hh = self.b_hh.to_device(device)?;
        Ok(())
    }

    /// Total no of params
    pub fn param_count(&self) -> usize { self.hidden_sz * 3 * (self.input_sz + self.hidden_sz + 2) }
}
```

### `src/crates/NeuralNets/src/layers/spec.rs`

- 2,186 bytes; 55 lines; SHA-256 `f50e1919547e0bf5ee05116e7929342b266842021108a68ba397a5c07af492b5`.

```rust
use Tensors::{dtype::Float, tensor::Tensor};
use Utilities::{device::Device::Device, random::Random::Rng};

use crate::{Initializer, Result, common::invalid, layer::initialize};

/// Vocab lookup table. 
/// Input(Token Id) -> Output(Embedding)
#[derive(Clone)]
pub struct TokenEmbedding<T: Float> {
    pub vocab_sz: usize,
    pub embed_dim: usize,
    pub weights: Tensor<T>,
}
pub type TokenEmbed<T> = TokenEmbedding<T>;
pub type TokenEmbedder<T> = TokenEmbedding<T>;

impl<T: Float> TokenEmbedding<T> {

    /// Create a new Tokenembedding layer
    pub fn new(vocab_sz: usize,embed_dim: usize,initializer: Initializer,rng: &mut Rng,device: Device) -> Result<Self> {
        if vocab_sz == 0 || embed_dim == 0 { return Err(invalid("Embedding vocab and dims must be positive")); }
        let weights = initialize(&[vocab_sz, embed_dim],embed_dim,embed_dim,initializer,rng)?.to_device(device)?;
        Ok(Self {vocab_sz,embed_dim,weights})
    }

    /// Fwd pass
    pub fn forward(&self, token_ids: &Tensor<i32>) -> Result<Tensor<T>> {
        if token_ids.device() != self.weights.device() { return Err(invalid("Token and embeddings are on diff devices ")); }
        let ids = validate_token_indices(token_ids, self.vocab_sz)?;
        let mut shape: Vec<isize> = token_ids.shape().iter().map(|&d| d as isize).collect();
        shape.push(self.embed_dim as isize);
        self.weights.index_select(0, &ids)?.reshape(&shape).map_err(Into::into)
    }

    /// Move layer to dev 
    pub fn to_device(&mut self,dev: Device) -> Result<()>{
        self.weights = self.weights.to_device(dev)?;
        Ok(())
    }

    /// Chaining op with specific device 
    pub fn with_device(mut self,dev: Device) -> Result<Self>{
        self.weights = self.weights.to_device(dev)?;
        Ok(self)
    }

}

pub fn validate_token_indices(token_ids: &Tensor<i32>, vocab_sz: usize) -> Result<Vec<usize>> {
    let raw = token_ids.to_vec()?;
    if let Some(&bad) = raw.iter().find(|&&id| id < 0 || id as u128 >= vocab_sz as u128){
        return Err(invalid(format!("Token ID {bad} is outside vocab range [0,{vocab_sz})"))); 
    }
    Ok(raw.into_iter().map(|id| id as usize).collect())
}
```

### `src/crates/NeuralNets/src/lib.rs`

- 384 bytes; 15 lines; SHA-256 `894a8598809ea7e969e68976b8feeb1de5668e2db09c8da372d0022efe801421`.

```rust
pub mod layers;
pub mod common;
pub mod layer;
pub mod loss;
pub mod nn;
pub mod optim;
pub use common::{Activation, EpochMetrics, FitOptions, Initializer, Loss, Result};
pub use layers::basic::*;
pub use layers::cnn::*;
pub use layers::rnn::*;
pub use layers::positional::*;
pub use nn::{NeuralNetwork, Sequential};
pub use optim::{LrSched, LrScheduler, Optimizer, OptimizerKind};


```

### `src/crates/NeuralNets/src/loss.rs`

- 7,022 bytes; 121 lines; SHA-256 `f95a56270d0b3e814acc2c01da841d5a69db69f60a017dbb63adb7b07057f99a`.

```rust
use Tensors::{autograd::Comp, dtype::Float, tensor::Tensor};
use crate::common::{Loss, Result, invalid};
use Metrics::metrics::Loss as MetricLoss;

pub fn loss_comp<T: Float>(prediction: &Comp<T>,target: &Tensor<T>,loss: Loss) -> Result<Comp<T>> {
    if prediction.shape() != target.shape() { return Err(invalid(format!("Loss target shape {:?} not match predict shape {:?}",target.shape(),prediction.shape()))); }
    if prediction.numel() == 0 { return Err(invalid("Tesnor is empty,cant calc loss")); }
    prediction.data().same_device(target)?;
    let zero = Comp::constant(prediction.data().zeros_like());
    let value = match loss {
        // mean((x - x_)^2)
        Loss::MeanSquaredError => prediction.sub(&Comp::constant(target.clone()))?.square()?.mean_all()?,
        // mean(|x - x_|)
        Loss::MeanAbsoluteError => prediction.sub(&Comp::constant(target.clone()))?.abs()?.mean_all()?,
        // mean(-((x_ * ln(x) + (1 - x_) * ln(1 - x))))
        Loss::BinaryCrossEntropy => {
            validate_unit_interval(target, "Binary cross entropy targets")?;
            let p = prediction.clamp(T::from_f64(1e-7), T::one() - T::from_f64(1e-7))?;
            let y = Comp::constant(target.clone());
            let one = Comp::constant(p.data().ones_like());
            y.mul(&p.ln()?)?.add(&one.sub(&y)?.mul(&one.sub(&p)?.ln()?)?)?.neg()?.mean_all()?
        },
        // -sum(x_* ln(x)) / N
        Loss::CategoricalCrossEntropy => {
            validate_categorical(prediction, target)?;
            let p = prediction.clamp(T::from_f64(1e-7), T::one())?;
            Comp::constant(target.clone()).mul(&p.ln()?.neg()?)?.sum_all()?.div_scalar(T::from_f64(target.shape()[0] as f64))?
        },
        Loss::BinaryCrossEntropyWithLogits => {
            validate_unit_interval(target, "Binary cross entropy targets")?;
            let y = Comp::constant(target.clone());
            let stable_softplus = prediction.maximum(&zero)?.add(&prediction.abs()?.neg()?.exp()?.add_scalar(T::one())?.ln()?)?;
            stable_softplus.sub(&prediction.mul(&y)?)?.mean_all()?
        },
        Loss::CategoricalCrossEntropyWithLogits => {
            validate_categorical(prediction, target)?;
            Comp::constant(target.clone()).mul(&prediction.log_softmax(-1)?.neg()?)?.sum_all()?.div_scalar(T::from_f64(target.shape()[0] as f64))?
        },
        Loss::Huber { delta } => {
            if !delta.is_finite() || delta <= 0.0 { return Err(invalid("Huber delta must be positive and finite")); }
            let diff = prediction.sub(&Comp::constant(target.clone()))?;
            let abs = diff.abs()?;
            let mask = abs.data().le(&Tensor::scalar(T::from_f64(delta)).to_device(abs.device())?)?;
            let quadratic = diff.square()?.mul_scalar(T::from_f64(0.5))?;
            let linear = abs.mul_scalar(T::from_f64(delta))?.sub_scalar(T::from_f64(0.5 * delta * delta))?;
            Comp::where_cond(&mask, &quadratic, &linear)?.mean_all()?
        },
        Loss::SmoothL1 => {
            let diff = prediction.sub(&Comp::constant(target.clone()))?;
            let abs = diff.abs()?;
            let mask = abs.data().le(&Tensor::scalar(T::one()).to_device(abs.device())?)?;
            let quadratic = diff.square()?.mul_scalar(T::from_f64(0.5))?;
            let linear = abs.sub_scalar(T::from_f64(0.5))?;
            Comp::where_cond(&mask, &quadratic, &linear)?.mean_all()?
        },
        Loss::KullbackLeibler => {
            if target.min_all()? < T::zero() { return Err(invalid("KL loss targets cant be negative")); }
            let eps = T::from_f64(1e-7);
            let y = Comp::constant(target.clamp(eps, T::highest())?);
            let p = prediction.clamp(eps, T::highest())?;
            y.mul(&y.div(&p)?.ln()?)?.mean_all()?
        },
        Loss::Hinge => {
            let y = Comp::constant(target.clone());
            Comp::constant(prediction.data().ones_like()).sub(&prediction.mul(&y)?)?.maximum(&zero)?.mean_all()?
        },
        Loss::PoissonNll => {
            let p = prediction.clamp(T::from_f64(1e-7), T::highest())?;
            p.sub(&Comp::constant(target.clone()).mul(&p.ln()?)?)?.mean_all()?
        }
    };
    Ok(value)
}

/// Calc loss and predict grad
pub fn loss_and_gradient<T: Float>(prediction: &Tensor<T>,target: &Tensor<T>,loss: Loss) -> Result<(Tensor<T>, Tensor<T>)> {
    let pred = Comp::leaf(prediction.clone());
    let grad = loss_comp(&pred, target, loss)?;
    let loss= grad.data();
    grad.backward()?;
    let gradient = pred.grad().ok_or_else(|| invalid("autograd did not produce a prediction gradient"))?;
    Ok((loss, gradient))
}

/// Use the Metrics lib to calculate loss
pub fn metrics_loss_value<T: Float>(prediction: &Tensor<T>,target: &Tensor<T>,loss: Loss) -> Result<T> {
    Ok(match loss {
        Loss::MeanSquaredError => MetricLoss::MSE(prediction, target)?,
        Loss::MeanAbsoluteError => MetricLoss::MAE(prediction, target)?,
        Loss::BinaryCrossEntropy => MetricLoss::BCE(prediction, target)?,
        Loss::CategoricalCrossEntropy => MetricLoss::CCE(prediction, target)?,
        Loss::Huber { delta } => MetricLoss::Huber(prediction, target, T::from_f64(delta))?,
        Loss::SmoothL1 => MetricLoss::SmoothL1(prediction, target)?,
        Loss::KullbackLeibler => {MetricLoss::KLdiv(prediction, target)? / T::from_f64(prediction.numel() as f64)}
        Loss::Hinge => MetricLoss::Hinge(prediction, target)?,
        Loss::BinaryCrossEntropyWithLogits | Loss::CategoricalCrossEntropyWithLogits | Loss::PoissonNll => {loss_comp(&Comp::constant(prediction.clone()), target, loss)?.item()?}
    })
}

fn validate_unit_interval<T: Float>(target: &Tensor<T>, name: &str) -> Result<()> {
    if target.min_all()? < T::zero() || target.max_all()? > T::one() { return Err(invalid(format!("{name} must be in [0, 1]"))); }
    Ok(())
}

fn validate_categorical<T: Float>(prediction: &Comp<T>, target: &Tensor<T>) -> Result<()> {
    if prediction.ndim() != 2 || prediction.shape()[0] == 0 { return Err(invalid("Categorical cross entropy expects [batch, classes]"));}
    if target.min_all()? < T::zero() { return Err(invalid("Categorical targets are usize ids and cant be negaytive"));}
    Ok(())
}

pub fn one_hot<T: Float>(labels: &Tensor<i32>,classes: usize,device: Utilities::device::Device::Device) -> Result<Tensor<T>> {
    if classes == 0 { return Err(invalid("One hot class count must non zero"));}
    if labels.numel() > 0 && (labels.min_all()? < 0 || labels.max_all()? >= classes as i32) { return Err(invalid("Class label is outside the label range"));}
    let count = labels.numel();
    let indices = labels.reshape(&[count as isize, 1])?;
    let base = Tensor::<T>::zeros(&[count, classes]);
    let values = Tensor::<T>::ones(&[count, 1]);
    let mut output_shape: Vec<isize> = labels.shape().iter().map(|&d| d as isize).collect();
    output_shape.push(classes as isize);
    Ok(base.scatter(1, &indices, &values)?.reshape(&output_shape)?.to_device(device)?)
}
```

### `src/crates/NeuralNets/src/nn.rs`

- 55,385 bytes; 819 lines; SHA-256 `aeceb49bf4ec92a2717dc822d6e9c1b5aa36f4f2024d90755f69f0d2584aa5b5`.

```rust
use Tensors::{autograd::Comp, dtype::Float, tensor::Tensor};
use Utilities::{device::Device::Device, random::Random::Rng};
use crate::{common::{Activation, EpochMetrics, FitOptions, Initializer, Loss, Result, invalid}, layer::Layer, layers::{attention::*,basic::*,cnn::*,positional::*,rnn::*,spec::*}, loss::{loss_comp, metrics_loss_value, one_hot}, optim::{LrScheduler, Optimizer}};

/// Similar to Pytorch Sequential api
pub struct Sequential<T: Float> {
    layers: Vec<Layer<T>>,
    embedding: Option<TokenEmbedding<T>>,
    device: Device,
    rng: Rng,
}

pub type NeuralNetwork<T> = Sequential<T>;
pub type NN<T> = Sequential<T>;

impl<T: Float> Default for Sequential<T> {
    fn default() -> Self { Self::new() }
}

impl<T: Float> Sequential<T> {

    /// Make a new Sequential object 
    pub fn new() -> Self { Self::new_on(Device::Cpu) }

    /// Make a new Sequential object  on device 
    pub fn new_on(device: Device) -> Self { Self {layers: Vec::new(),embedding: None,device,rng: Rng::seed(42)} }

    /// Init using an array of Layers
    pub fn new_from(layers:&[Layer<T>],tok_emb: Option<TokenEmbedding<T>>) -> Self{
        let device = tok_emb.as_ref().map(|embedding| embedding.weights.device()).or_else(|| layers.iter().flat_map(Layer::params).next().map(|parameter| parameter.device())).unwrap_or(Device::Cpu);
        Self {layers: layers.to_vec(),embedding: tok_emb,device,rng: Rng::seed(42)}
    }

    /// Update the seed
    pub fn set_seed(&mut self, seed: u64) {self.rng = Rng::seed(seed);}

    /// Count of the total no of Layers
    pub fn layer_count(&self) -> usize {self.layers.len() + usize::from(self.embedding.is_some())}
    
    pub fn is_empty(&self) -> bool {self.layers.is_empty() && self.embedding.is_none()}

    /// Ref to the layers
    pub fn layers(&self) -> &[Layer<T>] {&self.layers}

    /// Mutable Ref to the layers
    pub fn layers_mut(&mut self) -> &mut [Layer<T>] {&mut self.layers}

    /// Ref of the embedding layer
    pub fn embedding(&self) -> Option<&TokenEmbedding<T>> {self.embedding.as_ref()}

    /// Get the current device of obj 
    pub fn device(&self) -> Device {self.device}

    /// The input size to the Sequential layers
    pub fn input_size(&self) -> Option<usize> { 
        self.layers.iter().find_map(Layer::input_size)
    }

    /// Output size of the Sequential layers:
    pub fn output_size(&self) -> Option<usize> {
        for layer in self.layers.iter().rev() {
            let layer = layer.unwrapped();
            match layer {
                Layer::Dense(x) => return Some(x.output_size()),
                Layer::Conv1d(x) => return Some(x.out_channels),
                Layer::Conv2d(x) => return Some(x.out_channels),
                Layer::ConvTranspose1d(x) => return Some(x.out_channels),
                Layer::ConvTranspose2d(x) => return Some(x.out_channels),
                Layer::GlobalAvgPool1d | Layer::GlobalMaxPool1d | Layer::GlobalAvgPool2d | Layer::GlobalMaxPool2d => {}
                Layer::LayerNorm(x) => return Some(x.features),
                Layer::RMSNorm(x) => return Some(x.features),
                Layer::BatchNorm1d(x) => return Some(x.features),
                Layer::Flatten => return None,
                Layer::Lstm(x) => return Some(x.hidden_sz),
                Layer::Gru(x) => return Some(x.hidden_sz),
                Layer::MultiHeadAttention(x) => return Some(x.embed_dim),
                Layer::Transformer(x) => return Some(x.embed_dim),
                _ => {}
            }
        }
        if self.layers.is_empty() { self.embedding.as_ref().map(|embedding| embedding.embed_dim) } else { None }
    }

    /// Total no of trainable params in the Sequential obj
    pub fn param_count(&self) -> usize { self.params().iter().map(Tensor::numel).sum()}

    /// Vce containing containing trainable params Tensors
    pub fn params(&self) -> Vec<Tensor<T>> {
        let mut parameters = self.embedding.iter().map(|embedding| embedding.weights.clone()).collect::<Vec<_>>();
        parameters.extend(self.layers.iter().flat_map(Layer::params));
        parameters
    }

    /// Set the params [embedding_params,rest of the params sequentially] 
    pub fn set_parameters(&mut self, parameters: &[Tensor<T>]) -> Result<()> {
        let expected = self.params().len();

        if parameters.len() == expected || parameters.len() == expected-1{} else if parameters.len() != expected { return Err(invalid(format!("expected {expected} parameter tensors, got {}",parameters.len()))); }
        let mut st = 0;
        if parameters.len() == expected{
            if let Some(embedding) = &mut self.embedding {
                if parameters[0].shape() != embedding.weights.shape() || parameters[0].device() != self.device{ return Err(invalid("EMbeeding param shape or device not same")); }
                embedding.weights = parameters[0].clone();
                st = 1;
            }
        }
        for layer in &mut self.layers {
            let x = layer.params().len();
            if x > 0 {
                let t = &parameters[st..st + x];
                for p in t {
                    if p.device() != self.device { return Err(invalid("model parameters must be on the model device")); }
                }
                layer.set_params(t)?;
                st += x;
            }
        }
        Ok(())
    }


    /// Attach an embedding layer before the rest of the layers
    /// Works only when embedding layer doesnt exist of the layers are empty
    pub fn emplace_embedding(&mut self,vocabulary_size: usize,embedding_dim: usize,initializer: Initializer,rng: &mut Rng) -> Result<&mut Self> {
        if self.embedding.is_some() || !self.layers.is_empty() { return Err(invalid("embedding must be the first and only embedding module in a sequential model")); }
        self.embedding = Some(TokenEmbedding::new(vocabulary_size,embedding_dim,initializer,rng,self.device)?);
        Ok(self)
    }

    /// Attach embedding layer but only if layers is empty     
    pub fn add_embedding(&mut self,embed: TokenEmbedding<T>) -> Result<&mut Self>{
        if !self.layers.is_empty() { return Err(invalid("embedding must be the first and only embedding module in a sequential model")); }
        self.embedding = Some(embed);
        Ok(self)
    }

    /// Attach embedding layer but will not only do so when the input size of the first layer will be equal to embed_dim
    pub fn attach_embedding(&mut self,embed: TokenEmbedding<T>) -> Result<&mut Self> {
        if embed.vocab_sz == 0 || embed.embed_dim == 0 || embed.weights.shape() != [embed.vocab_sz, embed.embed_dim] { return Err(invalid("Embedding weights must match its positive vocabulary and embedding dimensions")); }
        if let Some(expected) = self.layers.iter().find_map(Layer::input_size) {
            if expected != embed.embed_dim { return Err(invalid(format!("Embedding dimension {} does not match first layer input size {expected}", embed.embed_dim))); }
        }
        if !self.layers.is_empty() && embed.weights.device() != self.device { return Err(invalid("Embedding parameters must use the model device")); }
        if self.layers.is_empty() { self.device = embed.weights.device(); }
        self.embedding = Some(embed);
        Ok(self)
    }

    /// Adds multiple layers
    pub fn add_layers(&mut self,layers: Vec<Layer<T>>) -> Result<&mut Self>{
        for i in layers{ self.add_layer(i)?;}
        Ok(self)
    }

    /// Adds a layer to the obj
    pub fn add_layer(&mut self, layer: Layer<T>) -> Result<&mut Self> {
        let params = layer.params();
        if let Some(first) = params.first() {
            if params.iter().any(|p| p.device() != first.device()) { return Err(invalid("Layer parameters are on diff device")); }
        }

        let inited = self.embedding.is_some() || !self.layers.is_empty();
        for p in &params {
            if inited && p.device() != self.device { return Err(invalid("Layer params must use the models device")); }
        }
        if !inited && !params.is_empty() { self.device = params[0].device(); }        
        let mut last_features = None;
        for previous in self.layers.iter().rev() {
            let previous = previous.unwrapped();
            match previous {
                Layer::Dense(d) => {last_features = Some(d.output_size());break;},
                Layer::Conv2d(d) => {last_features = Some(d.out_channels);break;},
                Layer::Conv1d(d) => {last_features = Some(d.out_channels);break;},
                Layer::ConvTranspose1d(d) => {last_features = Some(d.out_channels);break;},
                Layer::ConvTranspose2d(d) => {last_features = Some(d.out_channels);break;},
                Layer::LayerNorm(n) => {last_features = Some(n.features);break;},
                Layer::RMSNorm(n) => {last_features = Some(n.features);break;},
                Layer::BatchNorm1d(n) => {last_features = Some(n.features);break;},
                Layer::PRelu(n) => {last_features = Some(n.features);break;},
                Layer::Flatten => break,
                Layer::Lstm(d) => {last_features = Some(d.hidden_sz);break;},
                Layer::Gru(d) => {last_features = Some(d.hidden_sz);break;},
                Layer::MultiHeadAttention(d) => {last_features = Some(d.embed_dim);break;},
                Layer::Transformer(d) => {last_features = Some(d.embed_dim);break;},
                _ => {}
            }
        }
        let next_layer = layer.unwrapped();
        if let (Some(last), Layer::Dense(next)) = (last_features, next_layer) {
            if last != next.input_size() { return Err(invalid(format!("Input size {} does not match previous feature size {last}",next.input_size()))); }
        }

        if let (Some(last), Layer::LayerNorm(next)) = (last_features, next_layer) {
            if last != next.features { return Err(invalid(format!("Layer norm features {} does not match previous feature size {last}",next.features))); }
        }

        if let (Some(last), Layer::RMSNorm(next)) = (last_features, next_layer) {
            if last != next.features { return Err(invalid(format!("RMS norm features {} does not match previous feature size {last}",next.features))); }
        }

        if let (Some(last), Layer::BatchNorm1d(next)) = (last_features, next_layer) {
            if last != next.features { return Err(invalid(format!("Batch norm features {} does not match previous feature size {last}",next.features))); }
        }

        if let (Some(last), Layer::Conv1d(next)) = (last_features, next_layer) {
            if last != next.in_channels { return Err(invalid(format!("Convolution channels {} do not match previous feature count {last}",next.in_channels))); }
        }

        if let (Some(last), Layer::Conv2d(next)) = (last_features, next_layer) {
            if last != next.in_channels { return Err(invalid(format!("Convolution channels {} do not match previous feature count {last}",next.in_channels))); }
        }

        if let (Some(last), Layer::ConvTranspose1d(next)) = (last_features, next_layer) {
            if last != next.in_channels { return Err(invalid(format!("Convolution channels {} do not match previous feature count {last}",next.in_channels))); }
        }

        if let (Some(last), Layer::ConvTranspose2d(next)) = (last_features, next_layer) {
            if last != next.in_channels { return Err(invalid(format!("Convolution channels {} do not match previous feature count {last}",next.in_channels))); }
        }

        if let (Some(last), Layer::Lstm(next)) = (last_features, next_layer) {
            if last != next.input_sz { return Err(invalid(format!("LSTM input size {} does not match previous feature count {last}",next.input_sz))); }
        }

        if let (Some(last), Layer::Gru(next)) = (last_features, next_layer) {
            if last != next.input_sz { return Err(invalid(format!("GRU input size {} does not match previous feature count {last}",next.input_sz))); }
        }

        if let (Some(last), Layer::MultiHeadAttention(next)) = (last_features, next_layer) {
            if last != next.embed_dim { return Err(invalid(format!("Attention embedding size {} does not match previous feature count {last}",next.embed_dim))); }
        }

        if let (Some(last), Layer::Transformer(next)) = (last_features, next_layer) {
            if last != next.embed_dim { return Err(invalid(format!("Transformer embedding size {} does not match previous feature count {last}",next.embed_dim))); }
        }

        self.layers.push(layer);
        Ok(self)
    }
    // ---------------------------------------------- Dense -----------------------------------------------

    /// Adds a Dense layer
    pub fn emplace_dense(&mut self,input_size: usize,output_size: usize,activation: Activation,initializer: Initializer,rng: &mut Rng) -> Result<&mut Self> {
        self.add_layer(Layer::Dense(Dense::new_with_initializers(input_size,output_size,activation,initializer,Initializer::Zeros,rng,self.device)?))
    }

    /// Adds a Dense layer with defaults for Relu, KaimingUniform init
    pub fn add_dense(&mut self,input_size: usize,output_size: usize) -> Result<&mut Self> {
        let mut z = self.rng.clone();
        self.add_layer(Layer::Dense(Dense::new_with_initializers(input_size,output_size,Activation::Relu,Initializer::KaimingUniform,Initializer::Zeros,&mut z,self.device)?))
    }

    /// Adds a preinitialised Dense layer
    pub fn append_dense(&mut self,layer: Dense<T>) -> Result<&mut Self>{
        self.add_layer(Layer::Dense(layer))
    }

    // ---------------------------------------------- Conv2D -----------------------------------------------

    /// Adds a Conv2D layer
    pub fn emplace_conv2d(&mut self,in_channels: usize,out_channels: usize,kernel: (usize, usize),stride: (usize, usize),padding: (usize, usize),activation: Activation,initializer: Initializer,rng: &mut Rng) -> Result<&mut Self> {
        self.add_layer(Layer::Conv2d(Conv2d::new(in_channels,out_channels,kernel,stride,padding,activation,initializer,rng,self.device)?))
    }

    /// Adds a Conv2D layer with defaults for Relu, KaimingUniform init
    pub fn add_conv2d(&mut self,in_channels: usize,out_channels: usize,kernel: (usize, usize),stride: (usize, usize),padding: (usize, usize)) -> Result<&mut Self> {
        let mut z = self.rng.clone();
        self.add_layer(Layer::Conv2d(Conv2d::new(in_channels,out_channels,kernel,stride,padding,Activation::Relu,Initializer::KaimingUniform,&mut z,self.device)?))
    }
    
    /// Adds a preinitialised Conv2D layer
    pub fn append_conv2d(&mut self,layer: Conv2d<T>) -> Result<&mut Self> {
        self.add_layer(Layer::Conv2d(layer))
    }


    // ---------------------------------------------- Conv1D -----------------------------------------------

    /// Adds a Conv1D layer
    pub fn emplace_conv1d(&mut self,in_channels: usize,out_channels: usize,kernel_size: usize,stride: usize,padding: usize,activation: Activation,initializer: Initializer,rng: &mut Rng) -> Result<&mut Self> {
        self.add_layer(Layer::Conv1d(Conv1d::new(in_channels,out_channels,kernel_size,stride,padding,activation,initializer,rng,self.device)?))
    }

    /// Adds a Conv1D layer with defaults for Relu, KaimingUniform init
    pub fn add_conv1d(&mut self,in_channels: usize,out_channels: usize,kernel_size: usize,stride: usize,padding: usize) -> Result<&mut Self> {
        let mut z = self.rng.clone();
        self.add_layer(Layer::Conv1d(Conv1d::new(in_channels,out_channels,kernel_size,stride,padding,Activation::Relu,Initializer::KaimingUniform,&mut z,self.device)?))
    }

    /// Adds a preinitialised Conv1D layer
    pub fn append_conv1d(&mut self,layer: Conv1d<T>) -> Result<&mut Self> {
        self.add_layer(Layer::Conv1d(layer))
    }


    // ---------------------------------------------- ConvTranspose2D -----------------------------------------------
    /// Adds a ConvTranspose2D layer
    pub fn emplace_conv_transpose2d(&mut self,in_channels: usize,out_channels: usize,kernel: (usize, usize),stride: (usize, usize),padding: (usize, usize),activation: Activation,initializer: Initializer,rng: &mut Rng) -> Result<&mut Self> {
        self.add_layer(Layer::ConvTranspose2d(ConvTranspose2d::new(in_channels,out_channels,kernel,stride,padding,activation,initializer,rng,self.device)?))
    }
    /// Adds a ConvTranspose2D layer
    pub fn add_conv_transpose2d(&mut self,in_channels: usize,out_channels: usize,kernel: (usize, usize),stride: (usize, usize),padding: (usize, usize)) -> Result<&mut Self> {
        let mut z = self.rng.clone();
        self.add_layer(Layer::ConvTranspose2d(ConvTranspose2d::new(in_channels,out_channels,kernel,stride,padding,Activation::Relu,Initializer::KaimingUniform,&mut z,self.device)?))
    }
    /// Adds a preinitialised ConvTranspose2D layer
    pub fn append_conv_transpose2d(&mut self,layer: ConvTranspose2d<T>) -> Result<&mut Self> { self.add_layer(Layer::ConvTranspose2d(layer)) }

    // ---------------------------------------------- ConvTranspose1D -----------------------------------------------
    /// Adds a ConvTranspose1D layer
    pub fn emplace_conv_transpose1d(&mut self,in_channels: usize,out_channels: usize,kernel_size: usize,stride: usize,padding: usize,activation: Activation,initializer: Initializer,rng: &mut Rng) -> Result<&mut Self> {
        self.add_layer(Layer::ConvTranspose1d(ConvTranspose1d::new(in_channels,out_channels,kernel_size,stride,padding,activation,initializer,rng,self.device)?))
    }
    /// Adds a ConvTranspose1D layer
    pub fn add_conv_transpose1d(&mut self,in_channels: usize,out_channels: usize,kernel_size: usize,stride: usize,padding: usize) -> Result<&mut Self> {
        let mut z = self.rng.clone();
        self.add_layer(Layer::ConvTranspose1d(ConvTranspose1d::new(in_channels,out_channels,kernel_size,stride,padding,Activation::Relu,Initializer::KaimingUniform,&mut z,self.device)?))
    }
    /// Adds a preinitialised ConvTranspose1D layer
    pub fn append_conv_transpose1d(&mut self,layer: ConvTranspose1d<T>) -> Result<&mut Self> { self.add_layer(Layer::ConvTranspose1d(layer)) }

    // ---------------------------------------------- Dropout -----------------------------------------------
    /// Adds a Dropout layer
    pub fn emplace_dropout(&mut self, probability: f64) -> Result<&mut Self> { self.add_layer(Layer::Dropout(Dropout::new(probability)?)) }
    /// Adds a Dropout layer
    pub fn add_dropout(&mut self, probability: f64) -> Result<&mut Self> { self.add_layer(Layer::Dropout(Dropout::new(probability)?)) }
    /// Adds a preinitialised Dropout layer
    pub fn append_dropout(&mut self, layer: Dropout) -> Result<&mut Self> {self.add_layer(Layer::Dropout(layer)) }

    // ---------------------------------------------- LayerNorm -----------------------------------------------
    /// Adds a LayerNorm layer
    pub fn emplace_layer_norm(&mut self, features: usize, epsilon: T) -> Result<&mut Self> { self.add_layer(Layer::LayerNorm(LayerNorm::new(features,epsilon,self.device)?)) }
    /// Adds a LayerNorm layer with eps = 1e-5
    pub fn add_layer_norm(&mut self, features: usize) -> Result<&mut Self> { self.add_layer(Layer::LayerNorm(LayerNorm::new(features,T::from_f32(1e-5),self.device)?)) }
    /// Adds a preinitialised LayerNorm layer
    pub fn append_layer_norm(&mut self,layer: LayerNorm<T>) -> Result<&mut Self> { self.add_layer(Layer::LayerNorm(layer)) }

    // ---------------------------------------------- RMSNorm -----------------------------------------------
    /// Adds a RMSNorm layer
    pub fn emplace_rms_norm(&mut self,features: usize,epsilon: T) -> Result<&mut Self> { self.add_layer(Layer::RMSNorm(RMSNorm::new(features,epsilon,self.device)?)) }
    /// Adds a RMSNorm layer with eps = 1e-5
    pub fn add_rms_norm(&mut self,features: usize) -> Result<&mut Self> { self.add_layer(Layer::RMSNorm(RMSNorm::new(features,T::from_f32(1e-5),self.device)?)) }
    /// Adds a preinitialised RMSNorm layer
    pub fn append_rms_norm(&mut self,layer: RMSNorm<T>) -> Result<&mut Self> { self.add_layer(Layer::RMSNorm(layer)) }

    // ---------------------------------------------- LayerNorm -----------------------------------------------
    /// Adds a BatchNorm1D layer
    pub fn emplace_batch_norm1d(&mut self,features: usize,epsilon: T,momentum: T) -> Result<&mut Self> { self.add_layer(Layer::BatchNorm1d(BatchNorm1d::new(features,epsilon,momentum,self.device)?)) }
    /// Adds a BatchNorm1D layer with eps = 1e-5
    pub fn add_batch_norm1d(&mut self,features: usize,momentum: T) -> Result<&mut Self> { self.add_layer(Layer::BatchNorm1d(BatchNorm1d::new(features,T::from_f32(1e-5),momentum,self.device)?)) }
    /// Adds a preinitialised BatchNorm1D layer
    pub fn append_batch_norm1d(&mut self,layer: BatchNorm1d<T>) -> Result<&mut Self> { self.add_layer(Layer::BatchNorm1d(layer)) }

    // ---------------------------------------------- Prelu -----------------------------------------------
    /// Adds a Prelu layer
    pub fn emplace_prelu(&mut self, features: usize) -> Result<&mut Self> { self.add_layer(Layer::PRelu(PRelu::new(features, self.device)?)) } 
    /// Adds a Prelu layer
    pub fn add_prelu(&mut self, features: usize) -> Result<&mut Self> { self.add_layer(Layer::PRelu(PRelu::new(features, self.device)?)) }   
    /// Adds a preinitialised Prelu layer
    pub fn append_prelu(&mut self,layer: PRelu<T>) -> Result<&mut Self> { self.add_layer(Layer::PRelu(layer)) }


    // ---------------------------------------------- Activation -----------------------------------------------
    /// Adds a Activation layer
    pub fn emplace_activation(&mut self, activation: Activation) -> Result<&mut Self> { self.add_layer(Layer::Activation(activation)) }
    /// Adds a Activation layer
    pub fn add_activation(&mut self, activation: Activation) -> Result<&mut Self> { self.add_layer(Layer::Activation(activation)) }
    /// Adds a Activation layer
    pub fn append_activation(&mut self, activation: Activation) -> Result<&mut Self> { self.add_layer(Layer::Activation(activation)) }
    
    // ---------------------------------------------- Flatten -----------------------------------------------
    /// Adds a Flatten layer
    pub fn emplace_flatten(&mut self) -> Result<&mut Self> { self.add_layer(Layer::Flatten) }
    /// Adds a Flatten layer
    pub fn add_flatten(&mut self) -> Result<&mut Self> { self.add_layer(Layer::Flatten) }
    /// Adds a Flatten layer
    pub fn append_flatten(&mut self) -> Result<&mut Self> { self.add_layer(Layer::Flatten) }

    // ---------------------------------------------- Identity -----------------------------------------------
    /// Adds a Identity layer
    pub fn emplace_identity(&mut self) -> Result<&mut Self> { self.add_layer(Layer::Identity(Identity::new())) }
    /// Adds a Identity layer
    pub fn add_identity(&mut self) -> Result<&mut Self> { self.add_layer(Layer::Identity(Identity::new())) }
    /// Adds a preinitilised Identity layer
    pub fn append_identity(&mut self,layer: Identity) -> Result<&mut Self> { self.add_layer(Layer::Identity(layer)) }


    // ---------------------------------------------- Unflatten -----------------------------------------------
    /// Adds a Unflatten layer
    pub fn emplace_unflatten(&mut self,dim: isize,unflattened_size: Vec<usize>) -> Result<&mut Self> { self.add_layer(Layer::Unflatten(Unflatten::new(dim,unflattened_size)?)) }
    /// Adds a Unflatten layer
    pub fn add_unflatten(&mut self,dim: isize,unflattened_size: Vec<usize>) -> Result<&mut Self> { self.add_layer(Layer::Unflatten(Unflatten::new(dim,unflattened_size)?)) }
    /// Adds a preintialised Unflatten layer
    pub fn append_unflatten(&mut self,layer: Unflatten) -> Result<&mut Self> { self.add_layer(Layer::Unflatten(layer)) }

    // ---------------------------------------------- GlobalAvgPool2D -----------------------------------------------
    /// Adds a GlobalAvgPool2D layer
    pub fn emplace_global_avg_pool2d(&mut self) -> Result<&mut Self> { self.add_layer(Layer::GlobalAvgPool2d)}
    /// Adds a GlobalAvgPool2D layer
    pub fn add_global_avg_pool2d(&mut self) -> Result<&mut Self> { self.add_layer(Layer::GlobalAvgPool2d)}
    /// Adds a GlobalAvgPool2D layer
    pub fn append_global_avg_pool2d(&mut self) -> Result<&mut Self> { self.add_layer(Layer::GlobalAvgPool2d)}

    // ---------------------------------------------- GlobalMaxPool2D -----------------------------------------------
    /// Adds a GlobalMaxPool2D layer
    pub fn emplace_global_max_pool2d(&mut self) -> Result<&mut Self> { self.add_layer(Layer::GlobalMaxPool2d) }
    /// Adds a GlobalMaxPool2D layer
    pub fn add_global_max_pool2d(&mut self) -> Result<&mut Self> { self.add_layer(Layer::GlobalMaxPool2d) }
    /// Adds a GlobalMaxPool2D layer
    pub fn append_global_max_pool2d(&mut self) -> Result<&mut Self> { self.add_layer(Layer::GlobalMaxPool2d) }

    // ---------------------------------------------- GlobalAvgPool1D -----------------------------------------------
    /// Adds a GlobalAvgPool1D layer
    pub fn emplace_global_avg_pool1d(&mut self) -> Result<&mut Self> { self.add_layer(Layer::GlobalAvgPool1d) }
    /// Adds a GlobalAvgPool1D layer
    pub fn add_global_avg_pool1d(&mut self) -> Result<&mut Self> { self.add_layer(Layer::GlobalAvgPool1d) }
    /// Adds a GlobalAvgPool1D layer
    pub fn append_global_avg_pool1d(&mut self) -> Result<&mut Self> { self.add_layer(Layer::GlobalAvgPool1d) }

    // ---------------------------------------------- GlobalMaxPool1D -----------------------------------------------
    /// Adds a GlobalMaxPool1D layer
    pub fn emplace_global_max_pool1d(&mut self) -> Result<&mut Self> { self.add_layer(Layer::GlobalMaxPool1d) }
    /// Adds a GlobalMaxPool1D layer
    pub fn add_global_max_pool1d(&mut self) -> Result<&mut Self> { self.add_layer(Layer::GlobalMaxPool1d) }
    /// Adds a GlobalMaxPool1D layer
    pub fn append_global_max_pool1d(&mut self) -> Result<&mut Self> { self.add_layer(Layer::GlobalMaxPool1d) }

    // ---------------------------------------------- MaxPool1D -----------------------------------------------
    /// Adds a MaxPool1D layer
    pub fn emplace_max_pool1d(&mut self,kernel_size: usize,stride: usize,padding: usize) -> Result<&mut Self> { self.add_layer(Layer::MaxPool1d(MaxPool1d::new(kernel_size,stride,padding)?)) }
    /// Adds a MaxPool1D layer
    pub fn add_max_pool1d(&mut self,kernel_size: usize,stride: usize,padding: usize) -> Result<&mut Self> { self.add_layer(Layer::MaxPool1d(MaxPool1d::new(kernel_size,stride,padding)?)) }
    /// Adds a preinitialised MaxPool1D layer
    pub fn append_max_pool1d(&mut self,layer: MaxPool1d) -> Result<&mut Self> { self.add_layer(Layer::MaxPool1d(layer)) }


    // ---------------------------------------------- AvgPool1D -----------------------------------------------
    /// Adds a AvgPool1D layer
    pub fn emplace_avg_pool1d(&mut self,kernel_size: usize,stride: usize,padding: usize,count_pad: bool) -> Result<&mut Self> { self.add_layer(Layer::AvgPool1d(AvgPool1d::new(kernel_size,stride,padding,count_pad)?)) }
    /// Adds a AvgPool1D layer with count_pad=True
    pub fn add_avg_pool1d(&mut self,kernel_size: usize,stride: usize,padding: usize) -> Result<&mut Self> { self.add_layer(Layer::AvgPool1d(AvgPool1d::new(kernel_size,stride,padding,true)?)) }
    /// Adds a preinitiLised AvgPool1D layer
    pub fn append_avg_pool1d(&mut self,layer: AvgPool1d) -> Result<&mut Self> { self.add_layer(Layer::AvgPool1d(layer)) }

    // ---------------------------------------------- MaxPool2D -----------------------------------------------
    /// Adds a MaxPool2D layer
    pub fn emplace_max_pool2d(&mut self,kernel: (usize, usize),stride: (usize, usize),padding: (usize, usize)) -> Result<&mut Self> { self.add_layer(Layer::MaxPool2d(MaxPool2d::new(kernel, stride, padding)?)) }
    /// Adds a MaxPool2D layer
    pub fn add_max_pool2d(&mut self,kernel: (usize, usize),stride: (usize, usize),padding: (usize, usize)) -> Result<&mut Self> { self.add_layer(Layer::MaxPool2d(MaxPool2d::new(kernel, stride, padding)?)) }
    /// Adds a preinitialised MaxPool2D layer
    pub fn append_max_pool2d(&mut self,layer: MaxPool2d) -> Result<&mut Self> { self.add_layer(Layer::MaxPool2d(layer)) }

    // ---------------------------------------------- AvgPool2D -----------------------------------------------
    /// Adds a AvgPool2D layer
    pub fn emplace_avg_pool2d(&mut self,kernel: (usize, usize),stride: (usize, usize),padding: (usize, usize),count_pad: bool) -> Result<&mut Self> { self.add_layer(Layer::AvgPool2d(AvgPool2d::new(kernel,stride,padding,count_pad)?)) }
    /// Adds a AvgPool2D layer with count_pad=True
    pub fn add_avg_pool2d(&mut self,kernel: (usize, usize),stride: (usize, usize),padding: (usize, usize)) -> Result<&mut Self> { self.add_layer(Layer::AvgPool2d(AvgPool2d::new(kernel,stride,padding,true)?)) }
    /// Adds a preinitialised AvgPool2D layer
    pub fn append_avg_pool2d(&mut self,layer: AvgPool2d) -> Result<&mut Self> { self.add_layer(Layer::AvgPool2d(layer)) }

    // ---------------------------------------------- AdaptiveMaxPool1D -----------------------------------------------
    /// Adds an AdaptiveMaxPool1D layer
    pub fn emplace_adaptive_max_pool1d(&mut self,output_size: usize) -> Result<&mut Self> { self.add_layer(Layer::AdaptiveMaxPool1d(AdaptiveMaxPool1d::new(output_size)?)) }
    /// Adds an AdaptiveMaxPool1D layer
    pub fn add_adaptive_max_pool1d(&mut self,output_size: usize) -> Result<&mut Self> { self.add_layer(Layer::AdaptiveMaxPool1d(AdaptiveMaxPool1d::new(output_size)?)) }
    /// Adds a preinitialised AdaptiveMaxPool1D layer
    pub fn append_adaptive_max_pool1d(&mut self,layer: AdaptiveMaxPool1d) -> Result<&mut Self> { self.add_layer(Layer::AdaptiveMaxPool1d(layer)) }

    // ---------------------------------------------- AdaptiveAvgPool1D -----------------------------------------------
    /// Adds an AdaptiveAvgPool1D layer
    pub fn emplace_adaptive_avg_pool1d(&mut self,output_size: usize) -> Result<&mut Self> { self.add_layer(Layer::AdaptiveAvgPool1d(AdaptiveAvgPool1d::new(output_size)?)) }
    /// Adds an AdaptiveAvgPool1D layer
    pub fn add_adaptive_avg_pool1d(&mut self,output_size: usize) -> Result<&mut Self> { self.add_layer(Layer::AdaptiveAvgPool1d(AdaptiveAvgPool1d::new(output_size)?)) }
    /// Adds a preinitialised AdaptiveAvgPool1D layer
    pub fn append_adaptive_avg_pool1d(&mut self,layer: AdaptiveAvgPool1d) -> Result<&mut Self> { self.add_layer(Layer::AdaptiveAvgPool1d(layer)) }

    // ---------------------------------------------- AdaptiveMaxPool2D -----------------------------------------------
    /// Adds an AdaptiveMaxPool2D layer
    pub fn emplace_adaptive_max_pool2d(&mut self,output_size: (usize,usize)) -> Result<&mut Self> { self.add_layer(Layer::AdaptiveMaxPool2d(AdaptiveMaxPool2d::new(output_size)?)) }
    /// Adds an AdaptiveMaxPool2D layer
    pub fn add_adaptive_max_pool2d(&mut self,output_size: (usize,usize)) -> Result<&mut Self> { self.add_layer(Layer::AdaptiveMaxPool2d(AdaptiveMaxPool2d::new(output_size)?)) }
    /// Adds a preinitialised AdaptiveMaxPool2D layer
    pub fn append_adaptive_max_pool2d(&mut self,layer: AdaptiveMaxPool2d) -> Result<&mut Self> { self.add_layer(Layer::AdaptiveMaxPool2d(layer)) }

    // ---------------------------------------------- AdaptiveAvgPool2D -----------------------------------------------
    /// Adds an AdaptiveAvgPool2D layer
    pub fn emplace_adaptive_avg_pool2d(&mut self,output_size: (usize,usize)) -> Result<&mut Self> { self.add_layer(Layer::AdaptiveAvgPool2d(AdaptiveAvgPool2d::new(output_size)?)) }
    /// Adds an AdaptiveAvgPool2D layer
    pub fn add_adaptive_avg_pool2d(&mut self,output_size: (usize,usize)) -> Result<&mut Self> { self.add_layer(Layer::AdaptiveAvgPool2d(AdaptiveAvgPool2d::new(output_size)?)) }
    /// Adds a preinitialised AdaptiveAvgPool2D layer
    pub fn append_adaptive_avg_pool2d(&mut self,layer: AdaptiveAvgPool2d) -> Result<&mut Self> { self.add_layer(Layer::AdaptiveAvgPool2d(layer)) }


    // ---------------------------------------------- Residual -----------------------------------------------
    /// Adds a Residual layer
    pub fn emplace_residual(&mut self, layers: Vec<Layer<T>>) -> Result<&mut Self> { self.add_layer(Layer::Residual(Box::new(ResidualBlock::new(layers)?))) }
    /// Adds a Residual layer
    pub fn add_residual(&mut self, layers: Vec<Layer<T>>) -> Result<&mut Self> { self.add_layer(Layer::Residual(Box::new(ResidualBlock::new(layers)?))) }
    /// Adds a preinitialised Residual layer
    pub fn append_residual(&mut self, layer: ResidualBlock<T>) -> Result<&mut Self> { self.add_layer(Layer::Residual(Box::new(layer))) }

    // ---------------------------------------------- LSTM -----------------------------------------------
    /// Adds an LSTM layer with the selected initializer
    pub fn emplace_lstm(&mut self,input_size: usize,hidden_size: usize,initializer: Initializer,rng: &mut Rng) -> Result<&mut Self> { self.add_layer(Layer::Lstm(Lstm::new(input_size,hidden_size,initializer,rng,self.device)?)) }

    /// Adds an LSTM layer with default Xavier uniform initialization
    pub fn add_lstm(&mut self,input_size: usize,hidden_size: usize) -> Result<&mut Self> {
        let mut rng = self.rng.clone();
        self.add_layer(Layer::Lstm(Lstm::new(input_size,hidden_size,Initializer::XavierUniform,&mut rng,self.device)?))
    }

    /// Adds a preinitialized LSTM layer
    pub fn append_lstm(&mut self,layer: Lstm<T>) -> Result<&mut Self> { self.add_layer(Layer::Lstm(layer)) }

    // ---------------------------------------------- GRU -----------------------------------------------
    /// Adds a GRU layer with the selected initializer
    pub fn emplace_gru(&mut self,input_size: usize,hidden_size: usize,initializer: Initializer,rng: &mut Rng) -> Result<&mut Self> { self.add_layer(Layer::Gru(Gru::new(input_size,hidden_size,initializer,rng,self.device)?)) }

    /// Adds a GRU layer with default Xavier uniform initialization
    pub fn add_gru(&mut self,input_size: usize,hidden_size: usize) -> Result<&mut Self> {
        let mut rng = self.rng.clone();
        self.add_layer(Layer::Gru(Gru::new(input_size,hidden_size,Initializer::XavierUniform,&mut rng,self.device)?))
    }

    /// Adds a preinitialized GRU layer
    pub fn append_gru(&mut self,layer: Gru<T>) -> Result<&mut Self> { self.add_layer(Layer::Gru(layer)) }

    // ------------------------------------------- Attention --------------------------------------------
    /// Adds scaled dot-product self-attention without learned projections.
    pub fn add_attention(&mut self) -> Result<&mut Self> { self.add_layer(Layer::Attention(Attention::new())) }


    // ------------------------------------------- MultiHeadAttention --------------------------------------------
    /// Adds multi-head attention with the selected initializer
    pub fn emplace_multihead_attention(&mut self,embed_dim: usize,num_heads: usize,initializer: Initializer,rng: &mut Rng) -> Result<&mut Self> { self.add_layer(Layer::MultiHeadAttention(MultiHeadAttention::new(embed_dim,num_heads,initializer,rng,self.device)?)) }
    /// Adds multi-head attention with the selected initializer
    pub fn emplace_mh_attention(&mut self,embed_dim: usize,num_heads: usize,initializer: Initializer,rng: &mut Rng) -> Result<&mut Self> { self.add_layer(Layer::MultiHeadAttention(MultiHeadAttention::new(embed_dim,num_heads,initializer,rng,self.device)?)) }

    /// Adds multi-head attention with default Xavier uniform initialization.
    pub fn add_multihead_attention(&mut self,embed_dim: usize,num_heads: usize) -> Result<&mut Self> {
        let mut rng = self.rng.clone();
        self.emplace_multihead_attention(embed_dim,num_heads,Initializer::XavierUniform,&mut rng)
    }
    /// Adds multi-head attention with default Xavier uniform initialization.
    pub fn add_mh_attention(&mut self,embed_dim: usize,num_heads: usize) -> Result<&mut Self> {
        let mut rng = self.rng.clone();
        self.emplace_multihead_attention(embed_dim,num_heads,Initializer::XavierUniform,&mut rng)
    }

    /// Adds a causal multi-head attention layer with default Xavier uniform initialization.
    pub fn add_causal_multihead_attention(&mut self,embed_dim: usize,num_heads: usize) -> Result<&mut Self> {
        let mut rng = self.rng.clone();
        self.add_layer(Layer::MultiHeadAttention(MultiHeadAttention::new_causal(embed_dim,num_heads,Initializer::XavierUniform,&mut rng,self.device)?))
    }
    /// Adds a causal multi-head attention layer with default Xavier uniform initialization.
    pub fn add_causal_mh_attention(&mut self,embed_dim: usize,num_heads: usize) -> Result<&mut Self> {
        let mut rng = self.rng.clone();
        self.add_layer(Layer::MultiHeadAttention(MultiHeadAttention::new_causal(embed_dim,num_heads,Initializer::XavierUniform,&mut rng,self.device)?))
    }

    /// Adds a preinitialized multi-head attention layer.
    pub fn append_multihead_attention(&mut self,layer: MultiHeadAttention<T>) -> Result<&mut Self> { self.add_layer(Layer::MultiHeadAttention(layer)) }
    /// Adds a preinitialized multi-head attention layer.
    pub fn append_mh_attention(&mut self,layer: MultiHeadAttention<T>) -> Result<&mut Self> { self.add_layer(Layer::MultiHeadAttention(layer)) }

    // ------------------------------------------- Transformer --------------------------------------------
    /// Adds a transformer encoder block with default Xavier uniform initialization.
    pub fn add_transformer_encoder(&mut self,embed_dim: usize,num_heads: usize,feedforward_dim: usize,dropout: f64) -> Result<&mut Self> {
        let mut rng = self.rng.clone();
        self.add_layer(Layer::Transformer(TransformerEncoderLayer::new(embed_dim,num_heads,feedforward_dim,dropout,Initializer::XavierUniform,&mut rng,self.device)?))
    }
    /// Adds a transformer encoder block with default Xavier uniform initialization.
    pub fn add_transformer(&mut self,embed_dim: usize,num_heads: usize,feedforward_dim: usize,dropout: f64) -> Result<&mut Self> {
        let mut rng = self.rng.clone();
        self.add_layer(Layer::Transformer(TransformerEncoderLayer::new(embed_dim,num_heads,feedforward_dim,dropout,Initializer::XavierUniform,&mut rng,self.device)?))
    }

    /// Adds sinusoidal position embedding transforn to [batch, sequence, embed_dim] inputs
    pub fn add_sinusoidal_positional_encoding(&mut self) -> Result<&mut Self> { self.add_layer(Layer::SinusoidalPositionalEncoding(SinusoidalPositionalEncoding::new())) }
    /// Adds sinusoidal position embedding transforn to [batch, sequence, embed_dim] inputs
    pub fn add_sin_encoder(&mut self) -> Result<&mut Self> { self.add_layer(Layer::SinusoidalPositionalEncoding(SinusoidalPositionalEncoding::new())) }

    /// Adds rotary positional encoding (RoPE) with the default frequency base.
    pub fn add_rotary_positional_encoding(&mut self) -> Result<&mut Self> { self.add_layer(Layer::RotaryPositionalEncoding(RotaryPositionalEncoding::new())) }
    /// Adds rotary positional encoding with a custom frequency base.
    pub fn add_rope(&mut self, base: f64) -> Result<&mut Self> { self.add_layer(Layer::RotaryPositionalEncoding(RotaryPositionalEncoding::new_with_base(base)?)) }

    /// Adds a transformer encoder block with the selected initializer.
    pub fn emplace_transformer_encoder(&mut self,embed_dim: usize,num_heads: usize,feedforward_dim: usize,dropout: f64,initializer: Initializer,rng: &mut Rng) -> Result<&mut Self> { self.add_layer(Layer::Transformer(TransformerEncoderLayer::new(embed_dim,num_heads,feedforward_dim,dropout,initializer,rng,self.device)?)) }
    /// Adds a transformer encoder block with the selected initializer.
    pub fn emplace_transformer(&mut self,embed_dim: usize,num_heads: usize,feedforward_dim: usize,dropout: f64,initializer: Initializer,rng: &mut Rng) -> Result<&mut Self> { self.add_layer(Layer::Transformer(TransformerEncoderLayer::new(embed_dim,num_heads,feedforward_dim,dropout,initializer,rng,self.device)?)) }

    /// Adds a preinitialized transformer encoder block.
    pub fn append_transformer_encoder(&mut self,layer: TransformerEncoderLayer<T>) -> Result<&mut Self> { self.add_layer(Layer::Transformer(layer)) }
    /// Adds a preinitialized transformer encoder block.
    pub fn append_transformer(&mut self,layer: TransformerEncoderLayer<T>) -> Result<&mut Self> { self.add_layer(Layer::Transformer(layer)) }

    /// Inference fwd
    /// Dropout layer is disabled and layernorm use running stats 
    pub fn forward(&self, input: &Tensor<T>) -> Result<Tensor<T>> {
        self.validate_input(input)?;
        let mut value = input.clone();
        for layer in &self.layers { value = layer.forward(&value)?; }
        Ok(value)
    }

    /// Same as forward
    pub fn predict(&self, input: &Tensor<T>) -> Result<Tensor<T>> { self.forward(input) }

    /// Predict the class
    pub fn predict_classes(&self, input: &Tensor<T>) -> Result<Tensor<i32>> {
        if self.output_size().unwrap_or(0) < 2 {return Err(invalid("predict_classes require at least 2 outputs"));}
        Ok(self.forward(input)?.argmax(-1, false)?)
    }

    /// Returns the accuracy of predictions of the network for the input
    pub fn accuracy(&self, input: &Tensor<T>, target: &Tensor<T>) -> Result<f64> {
        let pred = self.predict_classes(input)?;
        let exp = target.argmax(-1, false)?;
        Ok(pred.eq_t(&exp)?.sum_all()? as f64 / input.shape()[0] as f64)
    }

    /// Run a batch of integer token sequences with embedding.
    pub fn forward_tokens(&self, token_ids: &Tensor<i32>) -> Result<Tensor<T>> {
        let embedding = self.embedding.as_ref().ok_or_else(|| invalid("No embedding layer found"))?;
        if token_ids.ndim() != 2 || token_ids.shape()[0] == 0 || token_ids.shape()[1] == 0 { return Err(invalid("Token input must have shape [batch, sequence] with non zero dims")); }
        if token_ids.device() != self.device { return Err(invalid("Token id and model params must be on same dev")); }
        let embedded = embedding.forward(token_ids)?;
        if self.layers.is_empty() { Ok(embedded) } else { self.forward(&embedded) }
    }

    /// Same as forward_tokens
    pub fn predict_tokens(&self, token_ids: &Tensor<i32>) -> Result<Tensor<T>> { self.forward_tokens(token_ids) }

    /// Forward, autograd backward, then optim update for one mini-batch.
    pub fn train_on_batch(&mut self,input: &Tensor<T>,target: &Tensor<T>,loss: Loss,optim: &mut Optimizer<T>) -> Result<T> {
        self.validate_dataset_pair(input, target)?;
        self.train_graph_on_batch(Comp::constant(input.clone()),target,loss,optim,Vec::new())
    }

    /// Train 1 batch of token id with shape [batch, sequence, ...] or preflattened [batch * sequence, ...]
    pub fn train_tokens_on_batch(&mut self,token_ids: &Tensor<i32>,target: &Tensor<T>,loss: Loss,optim: &mut Optimizer<T>) -> Result<T> {
        let embedding = self.embedding.as_ref().ok_or_else(|| invalid("No embedding layer found"))?;
        if token_ids.ndim() != 2 || token_ids.shape()[0] == 0 || token_ids.shape()[1] == 0 { return Err(invalid("Input must have shape: [batch, sequence] with non zero dims")); }
        if token_ids.device() != self.device { return Err(invalid("Token id and model have to be on same device")); }
        if token_ids.device() != embedding.weights.device() { return Err(invalid("Token ids and embedding weight have to be on same device")); }
        let (batch, seq) = (token_ids.shape()[0], token_ids.shape()[1]);
        let indices = validate_token_indices(token_ids, embedding.vocab_sz)?;
        let weights = embedding.weights.clone();
        let embed_dim = embedding.embed_dim;
        let pfx = [batch, seq];
        let target = if target.shape().starts_with(&pfx) {
            target.clone()
        } else if target.shape().first() == Some(&(batch * seq)) {
            let mut sequence_shape = vec![batch as isize, seq as isize];
            sequence_shape.extend(target.shape()[1..].iter().map(|&d| d as isize));
            target.reshape(&sequence_shape)?
        } else {
            return Err(invalid("Targets must start with [batch, seq] or have a flattened token count [batch * seq,...]"));
        };
        target.same_device(&weights)?;
        let embedding_node = Comp::leaf(weights);
        let graph = embedding_node.index_select(0, &indices)?.reshape(&[batch as isize, seq as isize, embed_dim as isize])?;
        self.train_graph_on_batch(graph, &target, loss, optim, vec![embedding_node])
    }

    // internal use for doing backprop comp from the layers    
    fn train_graph_on_batch(&mut self,mut graph: Comp<T>,target: &Tensor<T>,loss: Loss,optim: &mut Optimizer<T>,mut param_comps: Vec<Comp<T>>) -> Result<T> {
        for layer in &mut self.layers {
            let (next, params) = layer.forward_graph(&graph, true, &mut self.rng)?;
            graph = next;
            param_comps.extend(params);
        }
        let loss_node = if graph.ndim() == 3 && matches!(loss, Loss::CategoricalCrossEntropy | Loss::CategoricalCrossEntropyWithLogits) {
            let (batch, seq, classes) = (graph.shape()[0], graph.shape()[1], graph.shape()[2]);
            let flat_graph = graph.reshape(&[(batch * seq) as isize, classes as isize])?;
            let flat_target = target.reshape(&[(batch * seq) as isize, classes as isize])?;
            loss_comp(&flat_graph, &flat_target, loss)?
        } else {
            loss_comp(&graph, target, loss)?
        };
        let loss_data = loss_node.item()?;
        loss_node.backward()?;
        let mut grads = Vec::with_capacity(param_comps.len());
        for node in param_comps{ grads.push(node.grad().ok_or_else(|| invalid("autograd did not produce a parameter gradient"))?); }
        let mut params = self.params();
        optim.update(&mut params, &grads)?;
        self.set_parameters(&params)?;
        Ok(loss_data)
    }

    /// Fit using normal layer pass, with no scheduler
    pub fn fit(&mut self,input: &Tensor<T>,target: &Tensor<T>,loss: Loss,optim: &mut Optimizer<T>,options: &FitOptions) -> Result<Vec<EpochMetrics>> { self.fit_with(input, target, loss, optim, options, None) }

    /// Fit using the provided scheduler and optimsier
    pub fn fit_with(&mut self,input: &Tensor<T>,target: &Tensor<T>,loss: Loss,optim: &mut Optimizer<T>,options: &FitOptions,mut scheduler: Option<&mut LrScheduler<T>>) -> Result<Vec<EpochMetrics>> {
        self.validate_dataset_pair(input, target)?;
        if options.epochs == 0 || options.batch_size == 0 { return Err(invalid("Epochs and batch size must be non zero")); }
        let mut rng = Rng::seed(options.seed);
        let mut indices: Vec<usize> = (0..input.shape()[0]).collect();
        let mut hist = Vec::with_capacity(options.epochs);
        for e in 0..options.epochs {
            if let Some(schedule) = scheduler.as_deref_mut() { schedule.step(e, optim)?; }
            // Shuffle data at start of each epoch 
            if options.shuffle { for i in (1..indices.len()).rev() { indices.swap(i, (rng.uniform() * (i + 1) as f64) as usize); } }
            let mut w_loss = 0.0;
            let mut seen = 0usize;
            for batch in indices.chunks(options.batch_size) {
                let x = input.index_select(0, batch)?;
                let y = target.index_select(0, batch)?;
                let v = self.train_on_batch(&x, &y, loss, optim)?;
                w_loss += v.to_f64() * batch.len() as f64; // weighted loss
                seen += batch.len();
            }
            hist.push(EpochMetrics {epoch: e + 1,loss: w_loss / seen as f64,samples: seen});
        }
        Ok(hist)
    }

    /// Fit using the provided scheduler and optimsier
    pub fn fit_with_sched(&mut self,input: &Tensor<T>,target: &Tensor<T>,loss: Loss,optim: &mut Optimizer<T>,options: &FitOptions,scheduler: &mut LrScheduler<T>) -> Result<Vec<EpochMetrics>> { self.fit_with(input, target, loss, optim, options, Some(scheduler)) }

    /// Fit tokens using provided sched and optim
    pub fn fit_tok_with(&mut self,token_ids: &Tensor<i32>,target: &Tensor<T>,loss: Loss,optim: &mut Optimizer<T>,options: &FitOptions,mut scheduler: Option<&mut LrScheduler<T>>) -> Result<Vec<EpochMetrics>> {
        if self.embedding.is_none() { return Err(invalid("No embedding layer")); }
        if token_ids.ndim() != 2 || token_ids.shape()[0] == 0 || token_ids.shape()[1] == 0 {return Err(invalid("Tokens must have shape [batch, sequence] with non zero dimsm"));}
        if target.ndim() < 2 || target.shape()[0] != token_ids.shape()[0] || target.shape()[1] != token_ids.shape()[1]{ return Err(invalid("Target must have [batch, sequence] leading dims"));}
        if token_ids.device() != self.device { return Err(invalid("Token ids and model params must be on the same dev")); }
        if options.epochs == 0 || options.batch_size == 0 { return Err(invalid("Epochs and batch size must be non zero"));}
        let embedding_weights = self.embedding.as_ref().ok_or_else(|| invalid("No embedding layer "))?.weights.clone();
        target.same_device(&embedding_weights)?;
        let mut rng = Rng::seed(options.seed);
        let mut indices: Vec<usize> = (0..token_ids.shape()[0]).collect();
        let tok_per_seq = token_ids.shape()[1];
        let mut hist = Vec::with_capacity(options.epochs);
        for e in 0..options.epochs {
            if let Some(schedule) = scheduler.as_deref_mut() { schedule.step(e, optim)?; }
            // Shuffle data every epoch
            if options.shuffle { for i in (1..indices.len()).rev() { indices.swap(i,  (rng.uniform() * (i + 1) as f64) as usize); } }
            let mut w_loss = 0.0;
            let mut n_tok = 0usize;
            let mut n_seq = 0usize;
            for batch in indices.chunks(options.batch_size) {
                let x = token_ids.index_select(0, batch)?;
                let y = target.index_select(0, batch)?;
                let tok_cnt = batch.len() * tok_per_seq;
                let v = self.train_tokens_on_batch(&x, &y, loss, optim)?;
                w_loss += v.to_f64() * tok_cnt as f64;
                n_tok += tok_cnt;
                n_seq += batch.len();
            }
            hist.push(EpochMetrics {epoch: e + 1,loss: w_loss / n_tok as f64,samples: n_seq});
        }
        Ok(hist)
    }

    /// Fits token without sched
    pub fn fit_tok(&mut self,token_ids: &Tensor<i32>,target: &Tensor<T>,loss: Loss,optim: &mut Optimizer<T>,options: &FitOptions) -> Result<Vec<EpochMetrics>> { self.fit_tok_with(token_ids, target, loss, optim, options, None) }


    /// Fits token class index using sched and loss
    pub fn fit_tok_classidx_with(&mut self,token_ids: &Tensor<i32>,labels: &Tensor<i32>,loss: Loss,optim: &mut Optimizer<T>,options: &FitOptions,scheduler: Option<&mut LrScheduler<T>>) -> Result<Vec<EpochMetrics>> {
        if !matches!(loss,Loss::CategoricalCrossEntropy | Loss::CategoricalCrossEntropyWithLogits) { return Err(invalid("CCELoss required for fitting classes")); }
        if token_ids.ndim() != 2 || labels.shape() != token_ids.shape() { return Err(invalid("Labels and token id shape must be [batch, seq]")); }
        self.fit_tok_with(token_ids, &one_hot::<T>(labels,self.output_size().ok_or_else(|| invalid("Network has no output"))?, self.device)?, loss, optim, options, scheduler)
    }
    
    /// Fits token class index without sched using CCELoss
    pub fn fit_tok_classidx(&mut self,token_ids: &Tensor<i32>,labels: &Tensor<i32>,optim: &mut Optimizer<T>,options: &FitOptions) -> Result<Vec<EpochMetrics>> { self.fit_tok_classidx_with(token_ids,labels,Loss::CategoricalCrossEntropy,optim,options,None) }


    /// Fit input taht is categorical using loss
    pub fn fit_classidx_with(&mut self,input: &Tensor<T>,labels: &Tensor<i32>,loss: Loss,optim: &mut Optimizer<T>,options: &FitOptions) -> Result<Vec<EpochMetrics>> {
        if !matches!(loss,Loss::CategoricalCrossEntropy | Loss::CategoricalCrossEntropyWithLogits) { return Err(invalid("CCELoss required for class idx fitting")); }
        if labels.ndim() != 1 || labels.shape()[0] != input.shape().first().copied().unwrap_or(0) { return Err(invalid("Labels and input must have shape [batch]")); }
        self.fit(input, &one_hot::<T>(labels, self.output_size().ok_or_else(|| invalid("Network has no output"))?, self.device)?, loss, optim, options)
    }

    /// Fit input that is catgorical using CCELoss
    pub fn fit_classidx(&mut self,input: &Tensor<T>,labels: &Tensor<i32>,optim: &mut Optimizer<T>,options: &FitOptions) -> Result<Vec<EpochMetrics>> { self.fit_classidx_with(input,labels,Loss::CategoricalCrossEntropy,optim,options) }


    /// Fit input that is catgorical using a schedule
    pub fn fit_classidx_with_sched(&mut self,input: &Tensor<T>,labels: &Tensor<i32>,loss: Loss,optim: &mut Optimizer<T>,options: &FitOptions,scheduler: &mut LrScheduler<T>) -> Result<Vec<EpochMetrics>> {
        if !matches!(loss,Loss::CategoricalCrossEntropy | Loss::CategoricalCrossEntropyWithLogits) { return Err(invalid("CCELoss required for class idx fitting")); }
        if labels.ndim() != 1 || labels.shape()[0] != input.shape().first().copied().unwrap_or(0) { return Err(invalid("Labels and input must have shape [batch]")); }
        self.fit_with_sched(input,&one_hot::<T>(labels,self.output_size().ok_or_else(|| invalid("network has no output layer"))?, self.device)?, loss, optim, options, scheduler)
    }

    pub fn eval_classidx(&self,input: &Tensor<T>,labels: &Tensor<i32>,loss: Loss) -> Result<T> {
        if !matches!(loss,Loss::CategoricalCrossEntropy | Loss::CategoricalCrossEntropyWithLogits) { return Err(invalid("Class idx eval is only for CCELoss")); }
        let classes = self.output_size().ok_or_else(|| invalid("Network has no output"))?;
        if labels.ndim() != 1 || labels.shape()[0] != input.shape().first().copied().unwrap_or(0) { return Err(invalid("Class labels and input must have shape [batch]")); }
        self.eval(input, &one_hot::<T>(labels, classes, self.device)?, loss)
    }

    pub fn eval(&self, input: &Tensor<T>, target: &Tensor<T>, loss: Loss) -> Result<T> {
        self.validate_dataset_pair(input, target)?;
        metrics_loss_value(&self.forward(input)?, target, loss)
    }

    /// Validates if input is proper to the sequential api
    pub fn validate_input(&self, input: &Tensor<T>) -> Result<()> {
        if self.layers.is_empty() { return Err(invalid("Network is empty")); }
        if input.ndim() < 2 || input.shape()[0] == 0 { return Err(invalid("Network must have batch and one param dim atleast")); }
        if input.device() != self.device { return Err(invalid(format!("Input on {}, but model is on {}",input.device(),self.device))); }
        Ok(())
    }

    /// Validates input and target pair
    pub fn validate_dataset_pair(&self, input: &Tensor<T>, target: &Tensor<T>) -> Result<()> {
        self.validate_input(input)?;
        if target.shape().first() != input.shape().first() { return Err(invalid("No of samples/batches isnt same for input and target")); }
        input.same_device(target)?;
        Ok(())
    }


}
```

### `src/crates/NeuralNets/src/optim.rs`

- 13,304 bytes; 232 lines; SHA-256 `06b17435ca5a0dae90dc9bcfec125f8458fb2576509e0fbb2da3ddc54d499ce2`.

```rust
use Tensors::{dtype::Float, tensor::Tensor};
use crate::common::{Result, invalid, valid_nonnegative, valid_positive, valid_unit};

/// Epoch based lr sched
#[derive(Clone, Copy, Debug, PartialEq)]
pub enum  LrSched{
    /// lr * gamma for every step_size 
    Step { step_size: usize, gamma: f64 },
    /// lr * gamma every epoch
    Exponential { gamma: f64 },
    /// Go from lr -> lb_lr in steps, slow lr reduction at start then fast descent
    /// lr = lb_lr + 0.5 * (ub_lr - lb_lr) * (1 + cos(pi * t /T)) , T is total steps,t is current step
    CosineAnnealing {steps: usize,lb_lr: f64},
}

#[derive(Clone, Debug)]
pub struct LrScheduler<T: Float> {
    schedule: LrSched,
    base_lr: T,
    last_epoch: Option<usize>,
}

impl<T: Float> LrScheduler<T> {
    pub fn new(schedule: LrSched, base_lr: T) -> Result<Self> {
        if !base_lr.to_f64().is_finite() || base_lr <= T::zero() { return Err(invalid("base learning rate must be finite and positive")); }
        let valid = match schedule {
            LrSched::Step { step_size, gamma } => { step_size > 0 && valid_positive(gamma) }
            LrSched::Exponential { gamma } => valid_positive(gamma),
            LrSched::CosineAnnealing {steps,lb_lr} => { steps > 0 && lb_lr.is_finite() && lb_lr >= 0.0 && lb_lr <= base_lr.to_f64() }
        };
        if !valid { return Err(invalid("invalid LR sched params")); }
        Ok(Self {schedule,base_lr,last_epoch: None})
    }
    pub fn step_decay(base_lr: T, step_size: usize, gamma: f64) -> Result<Self> { Self::new(LrSched::Step { step_size, gamma },base_lr) }
    pub fn exponential(base_lr: T, gamma: f64) -> Result<Self> { Self::new(LrSched::Exponential { gamma },base_lr) }
    pub fn cosine_annealing(lr: T,steps: usize,lb_lr: T) -> Result<Self> { Self::new(LrSched::CosineAnnealing {steps,lb_lr:lb_lr.to_f64()},lr) }
    pub fn schedule(&self) -> LrSched { self.schedule }
    pub fn last_epoch(&self) -> Option<usize> { self.last_epoch}

    pub fn step(&mut self, epoch: usize,optimizer: &mut Optimizer<T>) -> Result<T> {
        if self.last_epoch.is_some_and(|prev| epoch < prev) { return Err(invalid("learning-rate scheduler epochs must be monotonic")); }
        let base = self.base_lr.to_f64();
        let rate = T::from_f64(match self.schedule {
            LrSched::Step { step_size, gamma } => { base * gamma.powf((epoch / step_size) as f64)}
            LrSched::Exponential { gamma } => base * gamma.powf(epoch as f64),
            LrSched::CosineAnnealing {steps,lb_lr} => {
            // lr = lb_lr + 0.5 * (ub_lr - lb_lr) * (1 + cos(pi * t /T)) , T is total steps,t is curr step
            lb_lr + (base - lb_lr) * (1.0 + (std::f64::consts::PI * epoch.min(steps) as f64 / steps as f64).cos()) * 0.5
            }
        });
        optimizer.set_lr(rate)?;
        self.last_epoch = Some(epoch);
        Ok(rate)
    }
}

#[derive(Clone, Copy, Debug)]
pub enum OptimizerKind {
    Sgd,
    Momentum {momentum: f64},
    Nesterov {momentum: f64},
    RmsProp {rho: f64,epsilon: f64},
    Adagrad {epsilon: f64,lr_decay: f64,weight_decay: f64,initial_accumulator: f64},
    Adadelta {rho: f64,epsilon: f64},
    Adam {beta1: f64,beta2: f64,epsilon: f64},
    AdamW {beta1: f64,beta2: f64,epsilon: f64,weight_decay: f64},
}

pub struct Optimizer<T: Float> {
    pub lr: T,
    pub kind: OptimizerKind,
    pub max_grad_norm: Option<T>,
    dx: Vec<Tensor<T>>,
    dx2: Vec<Tensor<T>>,
    step: usize,
}

impl<T: Float> Optimizer<T> {

    // Used AI suggested defualts for params
    pub fn sgd(lr: T) -> Result<Self> { Self::new(lr, OptimizerKind::Sgd) }
    pub fn momentum(lr: T, momentum: f64) -> Result<Self> { Self::new(lr, OptimizerKind::Momentum { momentum }) }
    pub fn nesterov(lr: T, momentum: f64) -> Result<Self> { Self::new(lr, OptimizerKind::Nesterov { momentum }) }
    pub fn rmsprop(lr: T, rho: f64, epsilon: f64) -> Result<Self> { Self::new(lr, OptimizerKind::RmsProp { rho, epsilon }) }
    pub fn adam(lr: T) -> Result<Self> { Self::new(lr,OptimizerKind::Adam {beta1: 0.9,beta2: 0.999,epsilon: 1e-8}) }
    pub fn adamw(lr: T, weight_decay: f64) -> Result<Self> { Self::new(lr,OptimizerKind::AdamW {beta1: 0.9,beta2: 0.999,epsilon: 1e-8,weight_decay}) }
    pub fn adagrad(lr: T) -> Result<Self> { Self::new(lr,OptimizerKind::Adagrad {epsilon: 1e-10,lr_decay: 0.0,weight_decay: 0.0,initial_accumulator: 0.0}) }
    pub fn adadelta(lr: T) -> Result<Self> { Self::new(lr,OptimizerKind::Adadelta {rho: 0.9,epsilon: 1e-6}) }

    pub fn new(lr: T, kind: OptimizerKind) -> Result<Self> {
        if !lr.to_f64().is_finite() || lr <= T::zero() { return Err(invalid("Lr must be finite and positive")); }
        let valid = match kind {
            OptimizerKind::Sgd => true,
            OptimizerKind::Momentum { momentum } | OptimizerKind::Nesterov { momentum } => { valid_unit(momentum) }
            OptimizerKind::RmsProp { rho, epsilon } | OptimizerKind::Adadelta { rho, epsilon } => { valid_unit(rho) && valid_positive(epsilon) }
            OptimizerKind::Adam {beta1,beta2,epsilon} => valid_unit(beta1) && valid_unit(beta2) && valid_positive(epsilon),
            OptimizerKind::AdamW {beta1,beta2,epsilon,weight_decay} => {valid_unit(beta1) && valid_unit(beta2) && valid_positive(epsilon) && valid_nonnegative(weight_decay)} 
            OptimizerKind::Adagrad {epsilon,lr_decay,weight_decay,initial_accumulator,} => { valid_positive(epsilon) && valid_nonnegative(lr_decay) && valid_nonnegative(weight_decay) && valid_nonnegative(initial_accumulator) }
        };
        if !valid { return Err(invalid("optimizer coeffs must be in [0,1) and epsilon must be positive")); }
        Ok(Self {lr,kind,max_grad_norm: None,dx: Vec::new(),dx2: Vec::new(),step: 0})
    }

    pub fn reset(&mut self) {
        self.dx.clear();
        self.dx2.clear();
        self.step = 0;
    }
    
    pub fn step_count(&self) -> usize { self.step}
    
    pub fn set_lr(&mut self, lr: T) -> Result<()> {
        if !lr.to_f64().is_finite() || lr <= T::zero() { return Err(invalid("Lr must be finite and positive")); }
        self.lr = lr;
        Ok(())
    }

    pub fn with_grad_clip(mut self, max_norm: T) -> Result<Self> {
        if !max_norm.to_f64().is_finite() || max_norm <= T::zero() { return Err(invalid("Grad clip norm must be positive and finite")); }
        self.max_grad_norm = Some(max_norm);
        Ok(self)
    }

    pub fn update(&mut self, params: &mut [Tensor<T>], grads: &[Tensor<T>]) -> Result<()> {
        if params.len() != grads.len() { return Err(invalid("Diff no of param and grads recieved")); }
        for (p, g) in params.iter().zip(grads) {
            if p.shape() != g.shape() { return Err(invalid(format!("Grad shape {:?} does not match param shape {:?}",g.shape(),p.shape()))); }
            p.same_device(g)?;
        }

        let grads = if let Some(max_norm) = self.max_grad_norm {
            let t = grads.iter().map(Tensor::flatten).collect::<std::result::Result<Vec<Tensor<T>>, _>>()?;
            let refs: Vec<&Tensor<T>> = t.iter().collect();
            let norm = if refs.is_empty() { T::zero() } else { Tensor::cat(&refs, 0)?.square()?.sum_all()?.sqrt() };
            // Scale down the vecs to max of max_norm
            if norm > max_norm { grads.iter().map(|g| g.mul_scalar(max_norm / norm)).collect::<std::result::Result<Vec<_>, _>>()?} 
            else { grads.to_vec() }
        } else {
            grads.to_vec()
        };
        if self.dx.len() != params.len() || self.dx2.len() != params.len() || self.dx.iter().zip(params.iter()).any(|(m, p)| m.shape() != p.shape()) || self.dx2.iter().zip(params.iter()).any(|(v, p)| v.shape() != p.shape()) {
            self.dx = params.iter().map(Tensor::zeros_like).collect();
            self.dx2 = params.iter().map(|p| match self.kind {
                    OptimizerKind::Adagrad {initial_accumulator,..} => p.fill_like(T::from_f64(initial_accumulator)),
                    _ => p.zeros_like(),
                }).collect();
            self.step = 0;
        }
        
        self.step += 1;
        let lr = self.lr;
        for i in 0..params.len() {
            let update = match self.kind {
                // grad = grad
                OptimizerKind::Sgd => grads[i].clone(),
                // acc_grad = gamma * acc_grad+ cur_grad
                // update = acc_grad
                OptimizerKind::Momentum { momentum } => {
                    self.dx[i] = self.dx[i].mul_scalar(T::from_f64(momentum))?.add(&grads[i])?;
                    self.dx[i].clone()
                },
                // acc_grad = acc_grad * gamma + cur_grad
                // update = acc_grad * gamma + grad
                OptimizerKind::Nesterov { momentum } => {
                    self.dx[i] = self.dx[i].mul_scalar(T::from_f64(momentum))?.add(&grads[i])?;
                    grads[i].add(&self.dx[i].mul_scalar(T::from_f64(momentum))?)?
                },
                // acc_momentum = acc_momentum * rho + grad^2 * (1 - rho)\
                // update = grad / (sqrt(acc_momentum) + eps)
                OptimizerKind::RmsProp { rho, epsilon } => {
                    let rho = T::from_f64(rho);
                    self.dx2[i] = self.dx2[i].mul_scalar(rho)?.add(&grads[i].square()?.mul_scalar(T::one() - rho)?)?;
                    grads[i].div(&self.dx2[i].sqrt()?.add_scalar(T::from_f64(epsilon))?)?
                },
                // acc_grad = acc_grad * beta1 + grad * (1 - beta1)
                // acc_momentum = acc_momentum * beta2 + grad^2 * (1 - beta2)
                // Zero init bias during earlys timesteps
                // acc_grad = acc_grad / (1 - beta1^t)
                // acc_momentum = acc_momentum / (1 - beta2^t)
                // update = acc_momentum / (sqrt(acc_grad) + eps)
                OptimizerKind::Adam {beta1,beta2,epsilon} => {
                    let (b1, b2) = (T::from_f64(beta1), T::from_f64(beta2));
                    self.dx[i] = self.dx[i].mul_scalar(b1)?.add(&grads[i].mul_scalar(T::one() - b1)?)?;
                    self.dx2[i] = self.dx2[i].mul_scalar(b2)?.add(&grads[i].square()?.mul_scalar(T::one() - b2)?)?;
                    let m = self.dx[i].div_scalar(T::from_f64(1.0 - beta1.powf(self.step as f64)))?;
                    let v = self.dx2[i].div_scalar(T::from_f64(1.0 - beta2.powf(self.step as f64)))?;
                    m.div(&v.sqrt()?.add_scalar(T::from_f64(epsilon))?)?
                },
                // acc_grad = acc_grad * beta1 + grad * (1 - beta1)
                // acc_momentum = acc_momentum * beta2 + grad^2 * (1 - beta2)
                // Zero init bias during earlys timesteps
                // acc_grad = acc_grad / (1 - beta1^t)
                // acc_momentum = acc_momentum / (1 - beta2^t)
                // update = acc_momentum / (sqrt(acc_grad) + eps)
                // param = param - param * lr * decay - update * lr
                // param = param(1 - lr*decay) - update*lr
                OptimizerKind::AdamW {beta1,beta2,epsilon,..} => {
                    let (b1, b2) = (T::from_f64(beta1), T::from_f64(beta2));
                    self.dx[i] = self.dx[i].mul_scalar(b1)?.add(&grads[i].mul_scalar(T::one() - b1)?)?;
                    self.dx2[i] = self.dx2[i].mul_scalar(b2)?.add(&grads[i].square()?.mul_scalar(T::one() - b2)?)?;
                    let m = self.dx[i].div_scalar(T::from_f64(1.0 - beta1.powf(self.step as f64)))?;
                    let v = self.dx2[i].div_scalar(T::from_f64(1.0 - beta2.powf(self.step as f64)))?;
                    m.div(&v.sqrt()?.add_scalar(T::from_f64(epsilon))?)?
                },
                // Used AI to make adagrad sicne a bigt confused on formula
                OptimizerKind::Adagrad {epsilon,lr_decay,weight_decay,..} => {
                    let grad = if weight_decay != 0.0 {grads[i].add(&params[i].mul_scalar(T::from_f64(weight_decay))?)?} else {grads[i].clone()};
                    self.dx2[i] = self.dx2[i].add(&grad.square()?)?;
                    grad.div(&self.dx2[i].sqrt()?.add_scalar(T::from_f64(epsilon))?)?.mul_scalar(T::from_f64(1.0 / (1.0 + lr_decay * (self.step - 1) as f64)))?
                },
                // acc_grad = acc_grad * rho + (1 - rho) * grad^2
                // update = sqrt(acc_momentum + eps)/ sqrt(acc_grad + eps) * grad
                // acc_momentum = rho * acc_momentum + (1 - rho) * update^2
                OptimizerKind::Adadelta { rho, epsilon } => {
                    let rho = T::from_f64(rho);
                    self.dx[i] = self.dx[i].mul_scalar(rho)?.add(&grads[i].square()?.mul_scalar(T::one() - rho)?)?;
                    let update = self.dx2[i].add_scalar(T::from_f64(epsilon))?.sqrt()?.div(&self.dx[i].add_scalar(T::from_f64(epsilon))?.sqrt()?)?.mul(&grads[i])?;
                    self.dx2[i] = self.dx2[i].mul_scalar(rho)?.add(&update.square()?.mul_scalar(T::one() - rho)?)?;
                    update
                }
            };

            match self.kind {
                OptimizerKind::AdamW { weight_decay, .. } if weight_decay != 0.0 => { params[i] = params[i].mul_scalar(T::one() - lr * T::from_f64(weight_decay))?.sub(&update.mul_scalar(lr)?)?; }
                _ => params[i] = params[i].sub(&update.mul_scalar(lr)?)?,
            }
        }
        Ok(())
    }
}


```

### `src/crates/Optimisers/Cargo.toml`

- 81 bytes; 6 lines; SHA-256 `1d40a90bcc91171a962c5948885475c644fc088a3c04d57862e9c8efa8bb10bd`.

```toml
[package]
name = "Optimisers"
version = "0.1.0"
edition = "2024"

[dependencies]
```

### `src/crates/Optimisers/src/lib.rs`

- 0 bytes; 0 lines; SHA-256 `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.

```rust

```

### `src/crates/Serving/Cargo.toml`

- 113 bytes; 7 lines; SHA-256 `ead1812e5d1f06b8153db676f8e60e0357ce3e56504bab40d0e44a0b98ab5551`.

```toml
[package]
name = "Serving"
version = "0.1.0"
edition = "2024"

[dependencies]
Utilities = {path = "../Utilities"}
```

### `src/crates/Serving/src/lib.rs`

- 611 bytes; 41 lines; SHA-256 `adb8506a1b55ea73458d8974ed422d0c76326d3a9ccf40ebcde448e421963140`.

```rust
pub mod Serving{
    use Utilities::logger::Logger;


    pub struct RequestPolicy<T,R>{
        f: Box<dyn FnOnce(T) -> R>
    }

    impl <T,R> RequestPolicy<T,R>{
        pub fn new(f: Box<dyn FnOnce(T) -> R>) -> Self{
            Self { f:f }
        }

        pub fn apply_policy(self,data:T) -> R{
            (self.f)(data)
        }
    }


    pub trait Servable<X> {
        fn train(&mut self,input:X);
        fn predict(&self,input:X) -> X;
    }


//    pub struct Server<X,M:Servable<X>,T,R>{
//        model: M,
//        policy: RequestPolicy<T,R>,
//        logger: Logger
//    }










}
```

### `src/crates/Tensors/Cargo.toml`

- 437 bytes; 14 lines; SHA-256 `b546f7059c332db6a69d5065263f8a23cd373ffb82a6739f40e3a3b97ff793f5`.

```toml
[package]
name = "Tensors"
version = "0.1.0"
edition = "2024"

[features]
default = ["parallel","cuda"]
parallel = ["dep:rayon"]
cuda = ["dep:cudarc"]

[dependencies]
Utilities = { path = "../Utilities" }
rayon = { version = "1.8", optional = true }
cudarc = { version = "0.19.10", optional = true, default-features = false, features = [ "std", "driver", "nvrtc", "dynamic-loading", "cuda-version-from-build-system", "fallback-latest"] }
```

### `src/crates/Tensors/src/autograd.rs`

- 47,025 bytes; 1,095 lines; SHA-256 `5d6064899f80cf640dacf092c8fe3c32ffdb9883539cf398959c12708ce54182`.

```rust
use std::{cell::Cell, collections::{HashMap, HashSet}, fmt, sync::{Arc, Mutex, RwLock, atomic::{AtomicUsize, Ordering}}};

use Utilities::{Utilities::Quartile, device::Device::Device};

use crate::{dtype::Float, error::{Result, TensorError}, layout::{normalize_dim, normalize_dim_inclusive}, par, tensor::Tensor};

#[cfg(feature = "parallel")]
fn join<A: Send, B: Send>(a: impl FnOnce() -> A + Send, b: impl FnOnce() -> B + Send) -> (A, B) { rayon::join(a, b) }
#[cfg(not(feature = "parallel"))]
fn join<A, B>(a: impl FnOnce() -> A, b: impl FnOnce() -> B) -> (A, B) { (a(), b()) }

static NEXT_ID: AtomicUsize = AtomicUsize::new(0);
thread_local! { static GRAD_ON: Cell<bool> = Cell::new(true); }

struct GradGuard(bool);

impl Drop for GradGuard { 
    fn drop(&mut self) {
        GRAD_ON.with(|g| g.set(self.0)); 
    } 
}

/// Is computational graph building is on in curr thread
pub fn is_grad_enabled() -> bool { GRAD_ON.with(|g| g.get()) }

/// Run fxn without building computational graph
pub fn no_grad<R>(f: impl FnOnce() -> R) -> R {
    let _ = GradGuard(GRAD_ON.with(|g| g.replace(false))); // Drop to trigger change
    f()
}

pub fn with_grad<R>(f: impl FnOnce() -> R) -> R {
    let _guard = GradGuard(GRAD_ON.with(|g| g.replace(true)));
    f()
}


/// Backward pass fxn closure type
/// Takes grad of output and returns grad to parent
/// If no parent no need to autograd them (Doesnt grad on the starting input to the comp graph)
type BackFn<T> = Box<dyn Fn(&Tensor<T>) -> Result<Vec<Option<Tensor<T>>>> + Send + Sync>;


/// Node in computational graph
pub struct Node<T: Float> {
    pub id: usize,
    pub data: RwLock<Tensor<T>>,
    pub grad: Mutex<Option<Tensor<T>>>,
    pub requires_grad: bool,
    pub parents: Vec<Comp<T>>,
    pub back: Option<BackFn<T>>, // BackFn dependency injection
}

/// Convert to shape by summing along the extra dim until we reach tgt shape
pub fn unbroadcast<T: Float>(mut g: Tensor<T>, shape: &[usize]) -> Result<Tensor<T>> {
    if g.shape() == shape { return Ok(g); }
    while g.ndim() > shape.len() { g = g.sum(0, false)?; }
    for (d, &s) in shape.iter().enumerate() { if s == 1 && g.shape()[d] != 1 { g = g.sum(d as isize, true)?; } }
    Ok(g)
}

/// Convert to shape
pub fn expand_to<T: Float>(g: &Tensor<T>, shape: &[usize]) -> Result<Tensor<T>> { g.broadcast_to(shape)?.compact() }


/// Add a dim back
pub fn keep<T: Float>(g: &Tensor<T>, d: usize, keepdim: bool) -> Result<Tensor<T>> {  if keepdim { Ok(g.clone()) } else { g.unsqueeze(d as isize) } }


/// Moves dim to the last 
pub fn rows_to_tensor<T: Float>(data: Vec<T>, shape: &[usize], d: usize) -> Result<Tensor<T>> {
    let nd = shape.len();
    // Get all dims apart from the d
    let mut x: Vec<usize> = shape.iter().enumerate().filter(|(i, _)| *i != d).map(|(_, &s)| s).collect();
    x.push(shape[d]);
    let back: Vec<usize> = (0..nd).map(|i| if i < d { i } else if i == d { nd - 1 } else { i - 1 }).collect();
    Tensor::from_vec(data, &x)?.permute(&back)?.compact()
}

/// Even split of grad update taht use min/max btwn 2 vects 
pub fn split_ratio<T: Float>(a: &Tensor<T>, b: &Tensor<T>, greater: bool) -> Result<Tensor<T>> {
    let h = a.eq_t(b)?.mul_scalar(T::from_f64(0.5))?;
    (if greater { a.gt(b)? } else { a.lt(b)? }).add(&h)
}

/// Ref Counted node handle for a tensor
#[derive(Clone)]
pub struct Comp<T: Float>(Arc<Node<T>>);

impl<T: Float> fmt::Debug for Comp<T> {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        write!(f, "Comp(data={}, requires_grad={}, has_grad={}, leaf={})", self.data(), self.requires_grad(), self.grad().is_some(), self.is_leaf())
    }
}


impl<T: Float> Comp<T> {

    /// Init a new component from tensor for autograd
    pub fn new(data: Tensor<T>, requires_grad: bool) -> Self {
        Comp(Arc::new(Node { id: NEXT_ID.fetch_add(1, Ordering::Relaxed), data: RwLock::new(data), grad: Mutex::new(None), requires_grad, parents: vec![], back: None }))
    }

    /// Init a new leaf node component from tensor for autograd
    pub fn leaf(data: Tensor<T>) -> Self { Self::new(data, true) }

    /// Init a new component from tensor, that wont autograd
    pub fn constant(data: Tensor<T>) -> Self { Self::new(data, false) }
    pub fn non_leaf(data: Tensor<T>) -> Self { Self::new(data, false) }


    /// Make a comp from op,if no grad then const comp
    pub fn from_op(y: Tensor<T>, parents: Vec<Comp<T>>, back: impl Fn(&Tensor<T>) -> Result<Vec<Option<Tensor<T>>>> + Send + Sync + 'static) -> Self {
        if !is_grad_enabled() || !parents.iter().any(|p| p.0.requires_grad) { return Self::constant(y); }
        Comp(Arc::new(Node { id: NEXT_ID.fetch_add(1, Ordering::Relaxed), data: RwLock::new(y), grad: Mutex::new(None), requires_grad: true, parents, back: Some(Box::new(back)) }))
    }

    /// Comp for single parent ops
    pub fn un(&self, y: Tensor<T>, bw: impl Fn(&Tensor<T>) -> Result<Tensor<T>> + Send + Sync + 'static) -> Self {
        Self::from_op(y, vec![self.clone()], move |g| Ok(vec![Some(bw(g)?)]))
    }

    /// Comp for two parent ops
    fn bin(&self, other: &Comp<T>, y: Tensor<T>, op_a: impl Fn(&Tensor<T>) -> Result<Tensor<T>> + Send + Sync + 'static, op_b: impl Fn(&Tensor<T>) -> Result<Tensor<T>> + Send + Sync + 'static) -> Self {
        let (a_is_grad, b_is_grad, shape_a, shape_b) = (self.requires_grad(), other.requires_grad(), self.shape(), other.shape());
        Self::from_op(y, vec![self.clone(), other.clone()], move |g| {
            let (a, b) = match (a_is_grad,b_is_grad) {
                (true, true) => {let (a, b) = join(|| {op_a(g)}, || {op_b(g)}); (Some(a?), Some(b?)) }
                (true, false) => (Some(op_a(g)?), None),
                (false, true) => (None, Some(op_b(g)?)),
                _ => (None, None),
            };
            Ok(vec![a.map(|x| unbroadcast(x, &shape_a)).transpose()?, b.map(|x| unbroadcast(x, &shape_b)).transpose()?])
        })
    }

    /// Accumulated grad of comp 
    pub fn grad(&self) -> Option<Tensor<T>> { self.0.grad.lock().unwrap().clone() }

    /// Clear grad 
    pub fn zero_grad(&self) { *self.0.grad.lock().unwrap() = None; }

    // Checks if autograd comp
    pub fn requires_grad(&self) -> bool { self.0.requires_grad }

    // Check if comp is leaf
    pub fn is_leaf(&self) -> bool { self.0.back.is_none() }

    /// Get const comp from self
    pub fn detach(&self) -> Self { Self::constant(self.data()) }

    /// Get shape
    pub fn shape(&self) -> Vec<usize> { self.0.data.read().unwrap().shape().to_vec() }

    /// Get ndim
    pub fn ndim(&self) -> usize { self.0.data.read().unwrap().ndim() }

    /// Get numel
    pub fn numel(&self) -> usize { self.0.data.read().unwrap().numel() }

    /// Get device
    pub fn device(&self) -> Device { self.0.data.read().unwrap().device() }

    /// Get data
    pub fn data(&self) -> Tensor<T> { self.0.data.read().unwrap().clone() }

    // Set data
    pub fn set_data(&self, t: Tensor<T>) -> Result<()> {
        if t.shape() != &self.shape()[..] { return Err(TensorError::ShapeMismatch { op: "set_data", lhs: self.shape(), rhs: t.shape().to_vec() }); }
        *self.0.data.write().unwrap() = t;
        Ok(())
    }

    /// Get item
    pub fn item(&self) -> Result<T> { self.data().item() }

    /// Get vec of data
    pub fn to_vec(&self) -> Result<Vec<T>> { self.data().to_vec() }

    /// y=f(x) autograd if f is similar in both directions i.e y = f(x) and x' = f(y')
    pub fn lin(&self, f: impl Fn(&Tensor<T>) -> Result<Tensor<T>> + Send + Sync + 'static) -> Result<Self> { Ok(self.un(f(&self.data())?, move |g| f(g))) }

    /// Move to device,return the grad back to og device
    pub fn to_device(&self, dev: Device) -> Result<Self> {
        let (x, src) = (self.data(), self.device());
        let y = x.to_device(dev)?;
        Ok(self.un(y, move |g| g.to_device(src)))
    }

    /// SGD: w -= lr * grad
    pub fn sgd(&self, lr: T) -> Result<()> {
        if let Some(g) = self.grad() { self.set_data(self.data().sub(&g.mul_scalar(lr)?)?)?; }
        Ok(())
    }

    /// Topo sort comp graph
    // Used ai to make
    pub fn topo_sort(&self) -> Vec<Comp<T>> {
        let mut ret = Vec::new();
        let mut seen= HashSet::new();
        let mut stack= vec![(self.clone(), 0)];
        seen.insert(self.0.id);
        while let Some((v, i)) = stack.pop() {
            if i < v.0.parents.len() {
                let p = v.0.parents[i].clone();
                stack.push((v,i+1));
                if p.0.requires_grad && seen.insert(p.0.id) { stack.push((p, 0)); }
            } else {
                ret.push(v);     
            }
        }
        ret
    } 

    /// Accumulate grad bhetween slef and another tensor
    pub fn acc_grad(&self, g: Tensor<T>) -> Result<()> {
        let mut s = self.0.grad.lock().unwrap();
        let ret = match s.take() { Some(old) => old.add(&g)?, None => g };
        *s = Some(ret);
        Ok(())
    }

    /// Backprop
    pub fn backward(&self) -> Result<()> {
        if self.numel() != 1 { return Err(TensorError::InvalidShape(format!("backward() needs a single element Comp, got {:?}, use backward_with", self.shape()))); }
        self.backward_with(self.data().ones_like())
    }

    /// Backward pass using a init as b
    pub fn backward_with(&self, b: Tensor<T>) -> Result<()> {
        if !self.0.requires_grad { return Err(TensorError::Custom("Cannot backprop a comp without requires_grad".into())); }
        if b.shape() != self.shape().as_slice() { return Err(TensorError::ShapeMismatch { op: "backward_with", lhs: self.shape(), rhs: b.shape().to_vec() }); }
        let mut grads = HashMap::new();
        grads.insert(self.0.id, b);
        for v in self.topo_sort().into_iter().rev() {
            let Some(g) = grads.remove(&v.0.id) else { continue };
            match &v.0.back {
                None => v.acc_grad(g)?, // If no bakprop fn simply acc_grad
                Some(back) => {
                    let gs = back(&g)?;
                    for (p, pg) in v.0.parents.iter().zip(gs) {
                        // Accumulate the grads into parents
                        let Some(pg) = pg else { continue };
                        if !p.0.requires_grad { continue; }
                        if pg.shape() != &p.shape()[..] { return Err(TensorError::ShapeMismatch { op: "backward_with", lhs: p.shape(), rhs: pg.shape().to_vec() }); }
                        let merged = match grads.remove(&p.0.id) { Some(old) => old.add(&pg)?, None => pg };
                        grads.insert(p.0.id, merged);
                    }
                }
            }
        }
        Ok(())
    }

    /// Custom univariable op with supplied fn and derivative
    pub fn apply(&self, f: impl Fn(T) -> T + Sync + Send, df: impl Fn(T) -> T + Sync + Send + 'static) -> Result<Self> {
        let x = self.data();
        Ok(self.un(x.map(f)?, move |g| g.mul(&x.map(&df)?)))
    }

    /// Make a add comp 
    /// y=a+b
    /// dy/da = 1
    /// dy/db = 1
    pub fn add(&self, o: &Comp<T>) -> Result<Self> {
        Ok(self.bin(o, self.data().add(&o.data())?, |g| Ok(g.clone()), |g| Ok(g.clone()))) 
    }

    /// Make a sub comp 
    /// y=a-b
    /// dy/da = 1
    /// dy/db = -1
    pub fn sub(&self, o: &Comp<T>) -> Result<Self> { 
        Ok(self.bin(o, self.data().sub(&o.data())?, |g| Ok(g.clone()), |g| g.neg())) 
    }

    /// Make a mul comp 
    /// y=a*b
    /// dy/da = b
    /// dy/db = a
    pub fn mul(&self, o: &Comp<T>) -> Result<Self> {
        let (a, b) = (self.data(), o.data());
        Ok(self.bin(o,  a.mul(&b)?, move |g| g.mul(&b), move |g| g.mul(&a)))
    }
    
    /// Make a div comp 
    /// y=a/b
    /// dy/da = 1/b 
    /// dy/db = -a/b^2
    pub fn div(&self, o: &Comp<T>) -> Result<Self> {
        let (a, b) = (self.data(), o.data());
        let y = a.div(&b)?;
        let b2 = b.clone();
        Ok(self.bin(o, y, move |g| g.div(&b), move |g| g.mul(&a)?.div(&b2.square()?)?.neg()))
    }

    /// Element wise max, share the grad equally
    pub fn maximum(&self, o: &Comp<T>) -> Result<Self> {
        let (a, b) = (self.data(), o.data());
        let y = a.maximum(&b)?;
        let (a2, b2) = (a.clone(), b.clone());
        Ok(self.bin(o, y, move |g| g.mul(&split_ratio(&a, &b, true)?), move |g| g.mul(&split_ratio(&b2, &a2, true)?)))
    }

    /// Element wise min, share the grad equally
    pub fn minimum(&self, o: &Comp<T>) -> Result<Self> {
        let (a, b) = (self.data(), o.data());
        let y = a.minimum(&b)?;
        let (a2, b2) = (a.clone(), b.clone());
        Ok(self.bin(o, y, move |g| g.mul(&split_ratio(&a, &b, false)?), move |g| g.mul(&split_ratio(&b2, &a2, false)?)))
    }

    /// Make a pow comp
    /// y = a ^ b
    /// dy/da = b * a ^ (b-1)
    /// dy/db = a^b * ln(a)
    pub fn pow(&self, e: &Comp<T>) -> Result<Self> {
        let (x, p) = (self.data(), e.data());
        let y = x.pow(&p)?;
        let (x2, y2) = (x.clone(), y.clone());
        Ok(self.bin(e, y, move |g| g.mul(&p)?.mul(&x.pow(&p.sub_scalar(T::one())?)?), move |g| g.mul(&y2)?.mul(&x2.ln()?)))
    }

    /// Make a powf comp(constant expo)
    /// y = a ^ c
    /// dy/da = c * a ^ (c-1)
    pub fn powf(&self, e: T) -> Result<Self> {
        let x = self.data();
        let y = x.powf(e)?;
        Ok(self.un(y, move |g| if e == T::zero() { Ok(g.zeros_like()) } else { g.mul(&x.powf(e - T::one())?.mul_scalar(e)?) }))
    }

    pub fn powi32(&self, n: i32) -> Result<Self> { self.powf(T::from_f64(n as f64)) }
    pub fn powi64(&self, n: i64) -> Result<Self> { self.powf(T::from_f64(n as f64)) }   

    /// cond != 0 ? a : b each backfn is a cond mask 
    pub fn where_cond(cond: &Tensor<T>, a: &Comp<T>, b: &Comp<T>) -> Result<Self> {
        let y = cond.where_cond(&a.data(), &b.data())?;
        let (c1, c2) = (cond.clone(), cond.clone());
        Ok(a.bin(b, y, move |g| c1.where_cond(g, &g.zeros_like()), move |g| c2.where_cond(&g.zeros_like(), g)))
    }

    /// Comparisons are const leaf comp 
    pub fn eq_t(&self, o: &Comp<T>) -> Result<Self> { Ok(Self::constant(self.data().eq_t(&o.data())?)) }
    pub fn neq_t(&self, o: &Comp<T>) -> Result<Self> { Ok(Self::constant(self.data().neq_t(&o.data())?)) }
    pub fn gt(&self, o: &Comp<T>) -> Result<Self> { Ok(Self::constant(self.data().gt(&o.data())?)) }
    pub fn lt(&self, o: &Comp<T>) -> Result<Self> { Ok(Self::constant(self.data().lt(&o.data())?)) }
    pub fn ge(&self, o: &Comp<T>) -> Result<Self> { Ok(Self::constant(self.data().ge(&o.data())?)) }
    pub fn le(&self, o: &Comp<T>) -> Result<Self> { Ok(Self::constant(self.data().le(&o.data())?)) }
    pub fn thresh_eq_t(&self, o: &Comp<T>, thresh: Option<T>) -> Result<Self> { Ok(Self::constant(self.data().thresh_eq_t(&o.data(), thresh)?)) }
    pub fn thresh_neq_t(&self, o: &Comp<T>, thresh: Option<T>) -> Result<Self> { Ok(Self::constant(self.data().thresh_neq_t(&o.data(), thresh)?)) }

    /// Make a scalar add comp
    /// y = a+c
    /// dy/da = 1
    pub fn add_scalar(&self, v: T) -> Result<Self> { Ok(self.un(self.data().add_scalar(v)?, |g| Ok(g.clone()))) }

    /// Make a scalar sub comp
    /// y = a-c
    /// dy/da = 1
    pub fn sub_scalar(&self, v: T) -> Result<Self> { Ok(self.un(self.data().sub_scalar(v)?, |g| Ok(g.clone()))) }

    /// Make a scalar mul comp
    /// y = a*c
    /// dy/da = c
    pub fn mul_scalar(&self, v: T) -> Result<Self> { Ok(self.un(self.data().mul_scalar(v)?, move |g| g.mul_scalar(v))) }
    
    /// Make a scalar div comp
    /// y = a/c
    /// dy/da = 1/c   
    pub fn div_scalar(&self, v: T) -> Result<Self> { Ok(self.un(self.data().div_scalar(v)?, move |g| g.div_scalar(v))) }

    /// Make neg comp
    /// y = -a
    /// dy/da = -1
    pub fn neg(&self) -> Result<Self> { let y = self.data().neg()?; Ok(self.un(y, |g| g.neg())) }

    /// Make abs comp
    /// y = |a|
    /// dy/da = {a < 0 -> -1  ,a > 0 -> 1} 
    pub fn abs(&self) -> Result<Self> {
        let x = self.data();
        Ok(self.un( x.abs()?, move |g| { let z = x.zeros_like(); g.mul(&x.gt(&z)?.sub(&x.lt(&z)?)?) }))
    }

    /// Make square comp
    /// y = a ^ 2
    /// dy/da = 2 * a
    pub fn square(&self) -> Result<Self> {
        let x = self.data();
        Ok(self.un( x.square()?, move |g| g.mul(&x.mul_scalar(T::from_f64(2.0))?)))
    }

    /// Make clamp comp
    /// y = a ^ 2
    /// dy/da = {a < mn && x > mx -> 0 ,else -> 1}
    pub fn clamp(&self, lo: T, hi: T) -> Result<Self> {
        let x = self.data();
        let y = x.clamp(lo, hi)?;
        Ok(self.un(y, move |g| g.mul(&x.ge(&x.fill_like(lo))?.mul(&x.le(&x.fill_like(hi))?)?)))
    }

    /// Make exp comp
    /// y = e ^ a
    /// dy/da = e ^ a
    pub fn exp(&self) -> Result<Self> {
        let y = self.data().exp()?;
        let yc = y.clone(); 
        Ok(self.un(y, move |g| g.mul(&yc))) 
    }

    /// Make ln comp
    /// y = ln(a)
    /// dy/da = 1/a
    pub fn ln(&self) -> Result<Self> { 
        let x = self.data(); 
        let y = x.ln()?; 
        Ok(self.un(y, move |g| g.div(&x))) 
    }

    /// make sqrt comp
    /// y = a ^ 0.5
    /// dy/da = 0.5 / a 
    pub fn sqrt(&self) -> Result<Self> { 
        let y = self.data().sqrt()?; 
        let yc = y.clone(); 
        Ok(self.un(y, move |g| g.div(&yc.mul_scalar(T::from_f64(2.0))?))) 
    }

    /// make sin comp
    /// y = sin(a)
    /// dy/da = cos(a)
    pub fn sin(&self) -> Result<Self> { 
        let x = self.data(); 
        let y = x.sin()?; 
        Ok(self.un(y, move |g| g.mul(&x.cos()?))) 
    }

    /// make cos comp
    /// y = cos(a)
    /// dy/da = -sin(a)   
    pub fn cos(&self) -> Result<Self> { 
        let x = self.data(); 
        let y = x.cos()?; 
        Ok(self.un(y, move |g| g.mul(&x.sin()?)?.neg())) 
    }

    /// make tan comp
    /// y = tanh(a)
    /// dy/da = 1 - tanh^2(a)
    pub fn tanh(&self) -> Result<Self> { 
        let y = self.data().tanh()?; 
        let yc = y.clone(); 
        Ok(self.un(y, move |g| g.mul(&yc.square()?.neg()?.add_scalar(T::one())?))) 
    }

    /// make recip comp
    /// y = 1/a
    /// dy/da = -1 / a ^ 2
    pub fn recip(&self) -> Result<Self> { 
        let y = self.data().recip()?; 
        let yc = y.clone(); 
        Ok(self.un(y, move |g| g.mul(&yc.square()?)?.neg())) 
    }

    /// Zero grad
    pub fn floor(&self) -> Result<Self> { let y = self.data().floor()?; Ok(self.un(y, |g| Ok(g.zeros_like()))) }
    pub fn ceil(&self) -> Result<Self> { let y = self.data().ceil()?; Ok(self.un(y, |g| Ok(g.zeros_like()))) }

    
    // ======================Activation fxn=============================


    /// make sigmoid comp
    /// y = 1 / (1 + e ^ -a)
    /// dy/da = y * (1 - y)
    pub fn sigmoid(&self) -> Result<Self> { 
        let y = self.data().sigmoid()?; 
        let yc = y.clone(); 
        Ok(self.un(y, move |g| g.mul(&yc.mul(&yc.neg()?.add_scalar(T::one())?)?))) 
    }

    
    /// make relu comp
    /// y = {a > 0 -> a, else -> 0}
    /// dy/da = {a > 0 -> 1,else -> 0}
    pub fn relu(&self) -> Result<Self> {
        let x = self.data();
        let y = x.relu()?;
        Ok(self.un(y, move |g| g.mul(&x.gt(&x.zeros_like())?)))
    }

    /// make leaky relu comp
    /// y = {a > 0 -> a, else -> a * alpha}
    /// dy/da = {a > 0 -> 1,else -> alpha}
    pub fn lrelu(&self, alpha: T) -> Result<Self> {
        let x = self.data();
        let y = x.lrelu(alpha)?;
        Ok(self.un(y, move |g| g.mul(&x.gt(&x.zeros_like())?.mul_scalar(T::one() - alpha)?.add_scalar(alpha)?)))
    }

    /// make random relu comp
    /// y = {a > 0 -> a, else -> a * alpha}
    /// dy/da = {a > 0 -> 1,else -> alpha}
    pub fn rrelu(&self, alpha: T) -> Result<Self> {
        let x = self.data();
        let y = x.lrelu(alpha)?;
        Ok(self.un(y, move |g| g.mul(&x.gt(&x.zeros_like())?.mul_scalar(T::one() - alpha)?.add_scalar(alpha)?)))
    }

    /// make prelu comp
    /// y = {x > 0 -> x, else -> alpha * x}
    /// dy/dx = {x > 0 -> 1, else -> alpha}
    /// dy/dalpha = {x > 0 -> 0, else -> x}
    pub fn prelu(&self, alpha: &Comp<T>) -> Result<Self> {
        let x = self.data();
        let x_clone = x.clone();
        let a = alpha.data();
        let (shape_x, shape_a) = (x.shape().to_vec(), a.shape().to_vec());
        let a_broadcasted = a.broadcast_to(&shape_x)?;
        let y = x.where_cond(&x.mul(&a_broadcasted)?, &x)?;
        Ok(self.bin(alpha, y, move |g| {
            g.mul(& x.ones_like().where_cond(&a_broadcasted, &x.zeros_like())?)
        }, move |g| {
            unbroadcast(g.mul(&x_clone.zeros_like().where_cond(&x_clone, &&x_clone.zeros_like())?)?, &shape_a)
        }))
    }

    /// make gelu comp
    // made using ai
    pub fn gelu(&self) -> Result<Self> {
        let x = self.data();
        let y = x.gelu()?;
        Ok(self.un(y, move |g| {
            let (c, a, one, half) = (T::from_f64(0.7978845608028654), T::from_f64(0.044715), T::one(), T::from_f64(0.5));
            let x2 = x.square()?;
            let t = x.add(&x.mul(&x2)?.mul_scalar(a)?)?.mul_scalar(c)?.tanh()?;
            let sech2 = t.square()?.neg()?.add_scalar(one)?;
            let du = x2.mul_scalar(T::from_f64(3.0) * a)?.add_scalar(one)?.mul_scalar(c)?;
            g.mul(&t.add_scalar(one)?.mul_scalar(half)?.add(&x.mul(&sech2)?.mul(&du)?.mul_scalar(half)?)?)
        }))
    }

    /// Make selu comp
    /// y = {a > 0 -> lambda * a, else -> lambda * alpha * (e^a - 1 ) }
    /// dy/da = {a > o -> lambda,else -> lambda * alpha * e^a}
    // Tricky eqn so used ai to build
    pub fn selu(&self, lambda: T, alpha: T) -> Result<Self> {
        let x = self.data();
        let y = x.selu(lambda, alpha)?;
        Ok(self.un(y, move |g| {
            let m = x.gt(&x.zeros_like())?;
            let neg = m.neg()?.add_scalar(T::one())?.mul(&x.exp()?.mul_scalar(lambda * alpha)?)?;
            g.mul(&m.mul_scalar(lambda)?.add(&neg)?)
        }))
    }

    /// Make heavside comp
    /// y = {a >= 0 -> 1, else -> 1 }
    /// dy/da = {a > o -> lambda,else -> lambda * alpha * e^a}
    pub fn heavside(&self) -> Result<Self>{
        let x = self.data();
        let y = x.heavside()?;
        let x_clone = x.clone();
        Ok(self.un(y, move |g|{ g.mul(&Tensor::zeros(x_clone.shape())) }))
    }


    /// Make elu comp
    /// y = {a > 0 -> a, else ->  alpha * (e^a - 1 ) }
    /// dy/da = {a > 0 -> 1 ,else ->  alpha * e^a}
    pub fn elu(&self, alpha: T) -> Result<Self> {
        let x = self.data();
        let y = x.elu(alpha)?;
        Ok(self.un(y, move |g| {
            let m = x.gt(&x.zeros_like())?;
            let neg = m.neg()?.add_scalar(T::one())?.mul(&x.exp()?.mul_scalar(alpha)?)?;
            g.mul(&m.add(&neg)?)
        }))
    }

    /// make softplus comp
    /// y = ln(1 + e^a)
    /// dy/da = 1 / ( 1 + e^-a) 
    pub fn softplus(&self) -> Result<Self> { 
        let x = self.data(); 
        let y = x.softplus()?; 
        Ok(self.un(y, move |g| g.mul(&x.sigmoid()?))) 
    }

    /// Make hardshrink comp
    /// y = {a < -lambda || a > lambda -> a, else -> 0 }
    /// dy/da = {a < -lambda || a > lambda -> 1, else -> 0 }
    pub fn hardshrink(&self, lambda: T) -> Result<Self> {
        let x = self.data();
        let y = x.hardshrink(lambda)?;
        Ok(self.un(y, move |g| g.mul(&x.abs()?.gt(&x.fill_like(lambda))?)))
    }

    /// Make hardtanh comp
    /// y = {a > mx -> mx,a < mn -> mn,else -> a}
    pub fn hardtanh(&self, min: T, max: T) -> Result<Self> { 
        self.clamp(min, max) // This is autograd clamp
    }

    /// Make hardsigmoid comp
    /// y = {a > mx -> mx,a < mn -> mn,else -> (a + 3) / 6, mx = 1,mn = 0}
    pub fn hardsigmoid(&self) -> Result<Self> { 
        self.add_scalar(T::one().mul(T::from_f64(3.0)))?.div_scalar(T::from_f64(6.0))?.clamp(T::zero(), T::one()) 
    }

    /// Make tanshrink comp
    /// y = a - tanh(a)
    pub fn tanhshrink(&self) -> Result<Self> { 
        self.sub(&self.tanh()?) 
    }

    /// make silu/swish comp
    /// y = a * sigmoid(a)
    pub fn silu(&self) -> Result<Self> { self.mul(&self.sigmoid()?) }
    pub fn swish(&self) -> Result<Self> { self.silu() }

    /// make softsign comp
    /// y = a / (1 + |a|)
    pub fn softsign(&self) -> Result<Self> { 
        self.div(&self.abs()?.add_scalar(T::one())?) 
    }

    /// make mish comp
    /// y = a * tanh(softplus(a))
    pub fn mish(&self) -> Result<Self> { 
        self.mul(&self.softplus()?.tanh()?) 
    }


    // Naive prop impls simply to handle such fxn in comp graph
    // Since these ops will be indirectly a part of the comp graph so we need rules for forawrd andf backward pass
    // i,e x -> reshape -> y then whne going from y -> reshape -> x hence we need comps for such non differntial comps
    // Used ai assistance to quickly add 

    pub fn tril(&self, diagonal: isize) -> Result<Self> { self.lin(move |t| t.tril(diagonal)) }
    pub fn triu(&self, diagonal: isize) -> Result<Self> { self.lin(move |t| t.triu(diagonal)) }
    pub fn lower_triangle(&self) -> Result<Self> { self.tril(0) }
    pub fn upper_triangle(&self) -> Result<Self> { self.triu(0) }
    pub fn alt_tril(&self, diagonal: isize) -> Result<Self> { self.lin(move |t| t.alt_tril(diagonal)) }
    pub fn alt_triu(&self, diagonal: isize) -> Result<Self> { self.lin(move |t| t.alt_triu(diagonal)) }
    pub fn alt_lower_triangle(&self) -> Result<Self> { self.alt_tril(0) }
    pub fn alt_upper_triangle(&self) -> Result<Self> { self.alt_triu(0) }

    pub fn reshape(&self, shape: &[isize]) -> Result<Self> {
        let x = self.data();
        let y = x.reshape(shape)?;
        // Same reshape op applied in both directions
        Ok(self.un(y, move |g| g.reshape(&x.shape().iter().map(|&s| s as isize).collect::<Vec<isize>>())))
    }

    pub fn flatten(&self) -> Result<Self> { 
        self.reshape(&[self.numel() as isize]) 
    }

    pub fn transpose(&self, d0: isize, d1: isize) -> Result<Self> { 
        Ok(self.un(self.data().transpose(d0, d1)?, move |g| g.transpose(d0, d1))) 
    }

    pub fn t(&self) -> Result<Self> { 
        self.transpose(-2, -1) 
    }

    pub fn permute(&self, dims: &[usize]) -> Result<Self> {
        let y = self.data().permute(dims)?;
        // Revert the permutation
        let mut inv = vec![0usize; dims.len()];
        for (i, &d) in dims.iter().enumerate() { inv[d] = i; }
        Ok(self.un(y, move |g| g.permute(&inv)))
    }

    pub fn unsqueeze(&self, dim: isize) -> Result<Self> {
        let x = self.data();
        let d = normalize_dim_inclusive(dim, x.ndim())?;
        let y = x.unsqueeze(dim)?;
        Ok(self.un(y, move |g| g.squeeze(d as isize)))
    }

    pub fn squeeze(&self, dim: isize) -> Result<Self> {
        let x = self.data();
        let d = normalize_dim(dim, x.ndim())?;
        let y = x.squeeze(dim)?;
        Ok(self.un(y, move |g| g.unsqueeze(d as isize)))
    }

    pub fn squeeze_all(&self) -> Result<Self> {
        self.reshape(& self.shape().iter().copied().filter(|&s| s != 1).map(|s| s as isize).collect::<Vec<isize>>())
    }

    pub fn broadcast_to(&self, shape: &[usize]) -> Result<Self> {
        let x = self.data();
        Ok(self.un(x.broadcast_to(shape)?, move |g| unbroadcast(g.clone(), &x.shape().to_vec())))
    }
    pub fn expand(&self, shape: &[usize]) -> Result<Self> {  self.broadcast_to(shape) }


    pub fn flip(&self, dim: isize) -> Result<Self> { 
        Ok(self.un(self.data().flip(dim)?, move |g| g.flip(dim))) 
    }

    pub fn narrow(&self, dim: isize, start: usize, len: usize) -> Result<Self> {
        let x = self.data();
        let y = x.narrow(dim, start, len)?;
        let d = normalize_dim(dim, x.ndim())?;
        let sh = x.shape().to_vec();
        Ok(self.un(y, move |g| {
            let mk = |l: usize| { let mut s = sh.clone(); s[d] = l; Tensor::<T>::zeros(&s).on(g.device()) };
            let mut parts: Vec<Tensor<T>> = Vec::new();
            if start > 0 { parts.push(mk(start)?); }
            parts.push(g.clone());
            if sh[d] - start - len > 0 { parts.push(mk(sh[d] - start - len)?); }
            Tensor::cat(& parts.iter().collect::<Vec<&Tensor<T>>>(), d as isize)
        }))
    }

    pub fn select(&self, dim: isize, index: usize) -> Result<Self> { 
        self.narrow(dim, index, 1)?.squeeze(dim) 
    }

    pub fn split(&self, dim: isize, size: usize) -> Result<Vec<Self>> {
        let d = normalize_dim(dim, self.ndim())?;
        let n = self.shape()[d];
        (0..n).step_by(size.max(1)).map(|s| self.narrow(d as isize, s, size.min(n - s))).collect()
    }

    pub fn cat(vars: &[&Comp<T>], dim: isize) -> Result<Self> {
        let ts: Vec<Tensor<T>> = vars.iter().map(|v| v.data()).collect();
        let refs: Vec<&Tensor<T>> = ts.iter().collect();
        let y = Tensor::cat(&refs, dim)?;
        let d = normalize_dim(dim, y.ndim())?;
        let sizes: Vec<usize> = ts.iter().map(|t| t.shape()[d]).collect();
        Ok(Self::from_op(y, vars.iter().map(|v| (*v).clone()).collect(), move |g| {
            let (mut off, mut out) = (0, Vec::with_capacity(sizes.len()));
            for &s in &sizes { out.push(Some(g.narrow(d as isize, off, s)?.compact()?)); off += s; }
            Ok(out)
        }))
    }

    pub fn cat_with(&self,vars:&[&Comp<T>],dim:isize) -> Result<Self>{
        let mut vars = vars.to_vec();
        let c = self.clone();
        vars.insert(0, &c);
        Comp::<T>::cat(&vars, dim)
    }

    pub fn stack(vars: &[&Comp<T>], dim: isize) -> Result<Self> {
        let first = *vars.first().ok_or_else(|| TensorError::InvalidShape("No Comps provided to stack".into()))?;
        let d = normalize_dim_inclusive(dim, first.ndim())? as isize;
        let ex: Vec<Comp<T>> = vars.iter().map(|v| v.unsqueeze(d)).collect::<Result<_>>()?;
        let refs: Vec<&Comp<T>> = ex.iter().collect();
        Self::cat(&refs, d)
    }

    pub fn stack_with(&self,vars:&[&Comp<T>],dim:isize) -> Result<Self>{
        let mut vars = vars.to_vec();
        let c = self.clone();
        vars.insert(0, &c);
        Comp::<T>::stack(&vars, dim)
    }

    /// Gather slices along dim in forward, idx accumulate in backward
    pub fn index_select(&self, dim: isize, indices: &[usize]) -> Result<Self> {
        let x = self.data();
        let d = normalize_dim(dim, x.ndim())?;
        let y = x.index_select(dim, indices)?;
        let (sh, idx) = (x.shape().to_vec(), indices.to_vec());
        Ok(self.un(y, move |g| {
            let (outer, inner, n, k) = (sh[..d].iter().product::<usize>(), sh[d + 1..].iter().product::<usize>(), sh[d], idx.len());
            let gv = g.to_vec()?;
            let mut out = vec![T::zero(); outer * n * inner];
            par::for_each_row(&mut out, n * inner, k * inner, |o, row| {
                for (j, &i) in idx.iter().enumerate() {
                    let src = &gv[(o * k + j) * inner..(o * k + j + 1) * inner];
                    for q in 0..inner { row[i * inner + q] += src[q]; }
                }});
            Tensor::from_vec(out, &sh)?.to_device(g.device())
        }))
    }

    
    pub fn sum(&self, dim: isize, keepdim: bool) -> Result<Self> {
        let x = self.data();
        let d = normalize_dim(dim, x.ndim())?;
        Ok(self.un(x.sum(dim, keepdim)?, move |g| expand_to(&keep(g, d, keepdim)?, &x.shape().to_vec())))
    }

    pub fn mean(&self, dim: isize, keepdim: bool) -> Result<Self> {
        self.sum(dim, keepdim)?.div_scalar(T::from_f64( self.shape()[normalize_dim(dim, self.ndim())?] as f64))
    }

    pub fn extreme(&self, dim: isize, keepdim: bool, is_max: bool) -> Result<Self> {
        let x = self.data();
        let d = normalize_dim(dim, x.ndim())?;
        let y = if is_max { x.max(dim, keepdim)? } else { x.min(dim, keepdim)? };
        let yk = keep(&y, d, keepdim)?;
        Ok(self.un(y, move |g| { let m = x.eq_t(&yk)?; let n = m.sum(d as isize, true)?; m.mul(&keep(g, d, keepdim)?)?.div(&n) }))
    }

    /// Max over dim, ties share the grad equally
    pub fn max(&self, dim: isize, keepdim: bool) -> Result<Self> { self.extreme(dim, keepdim, true) }

    /// Min over dim, ties share the grad equally
    pub fn min(&self, dim: isize, keepdim: bool) -> Result<Self> { self.extreme(dim, keepdim, false) }

    /// Product over dim
    pub fn prod(&self, dim: isize, keepdim: bool) -> Result<Self> {
        let x = self.data();
        let d = normalize_dim(dim, x.ndim())?;
        let y = x.prod(dim, keepdim)?;
        let sh = x.shape().to_vec();
        Ok(self.un(y, move |g| {
            let n = sh[d];
            let xm = x.movedim_last(d)?.host_data()?.into_owned();
            let gv = g.to_vec()?;
            let mut out = vec![T::zero(); xm.len()];
            par::for_each_row(&mut out, n, n, |i, row| {
                let xs = &xm[i * n..(i + 1) * n];
                let mut pre = T::one();
                for j in 0..n { row[j] = pre; pre = pre * xs[j]; }
                let mut suf = T::one();
                for j in (0..n).rev() { row[j] = row[j] * suf * gv[i]; suf = suf * xs[j]; }
            });
            rows_to_tensor(out, &sh, d)?.to_device(g.device())
        }))
    }

    pub fn sum_all(&self) -> Result<Self> { self.flatten()?.sum(0, false) }
    pub fn mean_all(&self) -> Result<Self> { self.flatten()?.mean(0, false) }
    pub fn max_all(&self) -> Result<Self> { self.flatten()?.max(0, false) }
    pub fn min_all(&self) -> Result<Self> { self.flatten()?.min(0, false) }
    pub fn prod_all(&self) -> Result<Self> { self.flatten()?.prod(0, false) }
    pub fn range(&self, dim: isize) -> Result<Self> { self.max(dim, true)?.sub(&self.min(dim, true)?) }
    pub fn range_all(&self) -> Result<Self> { self.max_all()?.sub(&self.min_all()?) }


    pub fn percentile(&self, p: f64, dim: isize, keepdim: bool) -> Result<Self> {
        let x = self.data();
        let d = normalize_dim(dim, x.ndim())?;
        let y = x.percentile(p, dim, keepdim)?;
        let sh = x.shape().to_vec();
        Ok(self.un(y, move |g| {
            let n = sh[d];
            let xm = x.movedim_last(d)?.host_data()?.into_owned();
            let gv = g.to_vec()?;
            let mut out = vec![T::zero(); xm.len()];
            let rank = (p / 100.0).clamp(0.0, 1.0) * (n.max(1) - 1) as f64;
            let (lo, hi) = (rank.floor() as usize, rank.ceil() as usize);
            let fr = rank - lo as f64;
            par::for_each_row(&mut out, n, n, |i, row| {
                let xs = &xm[i * n..(i + 1) * n];
                let mut idx: Vec<usize> = (0..n).collect();
                idx.sort_by(|&a, &b| xs[a].partial_cmp(&xs[b]).unwrap_or(std::cmp::Ordering::Equal));
                row[idx[lo]] += gv[i] * T::from_f64(1.0 - fr);
                row[idx[hi]] += gv[i] * T::from_f64(fr);
            });
            rows_to_tensor(out, &sh, d)?.to_device(g.device())
        }))
    }

    pub fn p99(&self) -> Result<Self> { self.percentile(99.0, 0, true) }
    pub fn p95(&self) -> Result<Self> { self.percentile(99.0, 0, true) }
    pub fn p90(&self) -> Result<Self> { self.percentile(99.0, 0, true) }

    pub fn p99_all(&self) -> Result<Self> { self.flatten()?.percentile(99.0, 0, false) }
    pub fn p95_all(&self) -> Result<Self> { self.flatten()?.percentile(95.0, 0, false) }
    pub fn p90_all(&self) -> Result<Self> { self.flatten()?.percentile(90.0, 0, false) }


    pub fn median(&self, dim: isize, keepdim: bool) -> Result<Self> { self.percentile(50.0, dim, keepdim) }

    pub fn percentile_all(&self, p: f64) -> Result<Self> { self.flatten()?.percentile(p, 0, false) }

    pub fn median_all(&self) -> Result<Self> { self.percentile_all(50.0) }

    pub fn quartile(&self, dim: isize, qtile: Quartile) -> Result<Self> {
        let pct = match qtile { Quartile::Q1 => 25, Quartile::Q2 => 50, Quartile::Q3 => 75, Quartile::Q(x) => x.clamp(0, 100) } as f64;
        self.percentile(pct, dim, true)
    }

    pub fn quartile_all(&self, qtile: Quartile) -> Result<Self> { self.flatten()?.quartile(0, qtile)?.reshape(&[]) }

    pub fn iqr(&self, dim: isize) -> Result<Self> { self.quartile(dim, Quartile::Q3)?.sub(&self.quartile(dim, Quartile::Q1)?) }

    pub fn iqr_all(&self) -> Result<Self> { self.quartile_all(Quartile::Q3)?.sub(&self.quartile_all(Quartile::Q1)?) }

    pub fn var(&self, dim: isize, keepdim: bool, is_sample: bool) -> Result<Self> {
        let n = self.shape()[normalize_dim(dim, self.ndim())?];
        let denom = if is_sample { n.saturating_sub(1) } else { n }.max(1);
        self.sub(&self.mean(dim, true)?)?.square()?.sum(dim, keepdim)?.div_scalar(T::from_f64(denom as f64))
    }

    pub fn std(&self, dim: isize, keepdim: bool, is_sample: bool) -> Result<Self> { self.var(dim, keepdim, is_sample)?.sqrt() }

    pub fn var_all(&self, is_sample: bool) -> Result<Self> { self.flatten()?.var(0, false, is_sample) }

    pub fn std_all(&self, is_sample: bool) -> Result<Self> { self.var_all(is_sample)?.sqrt() }

    pub fn coeff_of_var(&self, dim: isize, is_sample: bool) -> Result<Self> { self.std(dim, true, is_sample)?.div(&self.mean(dim, true)?)?.mul_scalar(T::from_f64(100.0)) }

    pub fn coeff_of_var_all(&self, is_sample: bool) -> Result<Self> { self.std_all(is_sample)?.div(&self.mean_all()?)?.mul_scalar(T::from_f64(100.0)) }

    pub fn mag(&self) -> Result<Self> { self.square()?.sum_all()?.sqrt() }

    pub fn cov(&self, other: &Self) -> Result<Self> {
        if self.numel() != other.numel() { return Err(TensorError::ShapeMismatch { op: "cov", lhs: self.shape(), rhs: other.shape() }); }
        let (a, b) = (self.flatten()?, other.flatten()?);
        let prod = a.sub(&a.mean_all()?)?.mul(&b.sub(&b.mean_all()?)?)?;
        prod.sum_all()?.div_scalar(T::from_f64((a.numel().max(2) - 1) as f64))
    }

    pub fn pearson(&self, other: &Self) -> Result<Self> { self.cov(other)?.div(&self.std_all(true)?.mul(&other.std_all(true)?)?) }

    pub fn corr(&self, other: &Self) -> Result<Self> { self.pearson(other) }

    pub fn cov_matrix(&self) -> Result<Self> {
        if self.ndim() != 2 { return Err(TensorError::InvalidShape("Covariance matrix works for only 2D tensors ".into())); }
        let n = self.shape()[0];
        let c = self.sub(&self.mean(0, true)?)?;
        c.t()?.matmul(&c)?.div_scalar(T::from_f64((n.max(2) - 1) as f64))
    }

    pub fn corrcoef(&self) -> Result<Self> {
        let c = self.cov_matrix()?;
        let d = c.diag()?.sqrt()?;
        c.div(&d.unsqueeze(1)?.mul(&d.unsqueeze(0)?)?)
    }

    pub fn corr_mat(&self) -> Result<Self> { self.corrcoef() }

    pub fn skewness(&self) -> Result<Self> { self.sub(&self.mean_all()?)?.div(&self.std_all(true)?)?.powi32(3)?.mean_all() }

    pub fn kurtosis(&self) -> Result<Self> { self.sub(&self.mean_all()?)?.div(&self.std_all(true)?)?.powi32(4)?.mean_all() }

    pub fn skewness_all(&self, is_sample: bool, dim: isize) -> Result<Self> { self.sub(&self.mean(dim, true)?)?.div(&self.std(dim, true, is_sample)?)?.powi32(3)?.mean(dim, false) }

    pub fn kurtosis_all(&self, is_sample: bool, dim: isize) -> Result<Self> { self.sub(&self.mean(dim, true)?)?.div(&self.std(dim, true, is_sample)?)?.powi32(4)?.mean(dim, false) }

    pub fn matmul_nd(&self, o: &Comp<T>) -> Result<Self> {
        let (a, b) = (self.data(), o.data());
        let y = a.matmul(&b)?;
        Ok(self.bin(o, y, move |g| g.matmul(&b.t()?), move |g| a.t()?.matmul(g)))
    }

    pub fn matmul(&self, o: &Comp<T>) -> Result<Self> {
        let (sa, sb) = (self.ndim() == 1, o.ndim() == 1);
        let a = if sa { self.unsqueeze(0)? } else { self.clone() };
        let b = if sb { o.unsqueeze(1)? } else { o.clone() };
        let r = a.matmul_nd(&b)?;
        if sa && sb { r.reshape(&[]) } else if sa { r.squeeze(-2) } else if sb { r.squeeze(-1) } else { Ok(r) }
    }

    pub fn dot(&self, o: &Comp<T>) -> Result<Self> {
        if self.shape().last() != o.shape().last() || self.ndim() == 0 { return Err(TensorError::ShapeMismatch { op: "Dot", lhs: self.shape(), rhs: o.shape() }); }
        self.mul(o)?.sum(-1, false)
    }

    pub fn cross(&self, o: &Comp<T>) -> Result<Self> {
        if self.shape().last() != Some(&3) || o.shape().last() != Some(&3) { return Err(TensorError::ShapeMismatch { op: "Cross", lhs: self.shape(), rhs: o.shape() }); }
        let (a0, a1, a2) = (self.select(-1, 0)?, self.select(-1, 1)?, self.select(-1, 2)?);
        let (b0, b1, b2) = (o.select(-1, 0)?, o.select(-1, 1)?, o.select(-1, 2)?);
        let c0 = a1.mul(&b2)?.sub(&a2.mul(&b1)?)?;
        let c1 = a2.mul(&b0)?.sub(&a0.mul(&b2)?)?;
        let c2 = a0.mul(&b1)?.sub(&a1.mul(&b0)?)?;
        Self::stack(&[&c0, &c1, &c2], -1)
    }

    pub fn outer(&self, o: &Comp<T>) -> Result<Self> {
        if self.ndim() != 1 || o.ndim() != 1 { return Err(TensorError::InvalidShape("Outer expects 1D tensors".into())); }
        self.unsqueeze(1)?.mul(&o.unsqueeze(0)?)
    }

    pub fn diag(&self) -> Result<Self> {
        let x = self.data();
        let y = x.diag()?;
        let sh = x.shape().to_vec();
        Ok(self.un(y, move |g| {
            if sh.len() == 1 { g.diag() } else { let gv = g.to_vec()?; Tensor::from_fn(&sh, |ix| if ix[0] == ix[1] { gv[ix[0]] } else { T::zero() }).to_device(g.device()) }
        }))
    }
    
    pub fn trace(&self) -> Result<Self> {
        if self.ndim() != 2 { return Err(TensorError::InvalidShape("Trace expects a 2D tensor".into())); }
        self.diag()?.sum(0, false)
    }
    
    pub fn inv(&self) -> Result<Self> {
        let y = self.data().inv()?;
        let yc = y.clone();
        Ok(self.un(y, move |g| { let yt = yc.t()?; yt.matmul(g)?.matmul(&yt)?.neg() }))
    }
    
    pub fn det(&self) -> Result<Self> {
        let x = self.data();
        let d = x.det()?;
        let y = Tensor::scalar(d).on(x.device())?;
        Ok(self.un(y, move |g| x.inv()?.t()?.mul_scalar(d)?.mul(g)))
    }
    
    pub fn solve(&self, b: &Comp<T>) -> Result<Self> {
        let (a, bt) = (self.data(), b.data());
        let x = a.solve(&bt)?;
        let xc = x.clone();
        let (a2, vec_rhs) = (a.clone(), bt.ndim() == 1);
        Ok(self.bin(b, x, move |g| {
            let gb = a.t()?.solve(g)?;
            let (gb2, x2) = if vec_rhs { (gb.unsqueeze(1)?, xc.unsqueeze(1)?) } else { (gb, xc.clone()) };
            gb2.matmul(&x2.t()?)?.neg()
        }, move |g| a2.t()?.solve(g)))
    }


    pub fn norm(&self, p: f64, dim: isize, keepdim: bool) -> Result<Self> {
        if p.abs() <= 0.01 { return Err(TensorError::Custom(format!("Norm of {} is too close to zero and wil lead to unstable exponentiation", p))); }
        let a = self.abs()?;
        if p.is_infinite() { a.max(dim, keepdim) }
        else if p == 1.0 { a.sum(dim, keepdim) }
        else if p == 2.0 { self.square()?.sum(dim, keepdim)?.sqrt() }
        else { a.powf(T::from_f64(p))?.sum(dim, keepdim)?.powf(T::from_f64(1.0 / p)) }
    }

    pub fn normalize(&self, dim: isize) -> Result<Self> { let n = self.norm(2.0, dim, true)?.add_scalar(T::from_f64(1e-12))?; self.div(&n) }

    pub fn cosine_similarity(&self, o: &Comp<T>, dim: isize) -> Result<Self> { self.normalize(dim)?.mul(&o.normalize(dim)?)?.sum(dim, false) }

    pub fn pdim_dist(&self, o: &Comp<T>, p: f64, dim: isize, keepdim: bool) -> Result<Self> { self.sub(o)?.norm(p, dim, keepdim) }

    pub fn manhatten(&self, o: &Comp<T>, dim: isize) -> Result<Self> { self.sub(o)?.norm(1.0, dim, true) }

    pub fn euclidean(&self, o: &Comp<T>, dim: isize) -> Result<Self> { self.sub(o)?.norm(2.0, dim, true) }

    pub fn softmax(&self, dim: isize) -> Result<Self> {
        let y = self.data().softmax(dim)?;
        let yc = y.clone();
        Ok(self.un(y, move |g| { let s = g.mul(&yc)?.sum(dim, true)?; yc.mul(&g.sub(&s)?) }))
    }

    pub fn logsumexp(&self, dim: isize, keepdim: bool) -> Result<Self> {
        let x = self.data();
        let d = normalize_dim(dim, x.ndim())?;
        let y = x.logsumexp(dim, keepdim)?;
        Ok(self.un(y, move |g| keep(g, d, keepdim)?.mul(&x.softmax(dim)?)))
    }
    
    pub fn log_softmax(&self, dim: isize) -> Result<Self> { self.sub(&self.logsumexp(dim, true)?) }
    
    pub fn layer_norm(&self, eps: T) -> Result<Self> {
        let x = self.data();
        let y = x.layer_norm(eps)?;
        let yc = y.clone();
        Ok(self.un(y, move |g| {
            let sigma = x.var(-1, true, false)?.add_scalar(eps)?.sqrt()?;
            let (mg, mgy) = (g.mean(-1, true)?, g.mul(&yc)?.mean(-1, true)?);
            g.sub(&mg)?.sub(&yc.mul(&mgy)?)?.div(&sigma)
        }))
    }

}
// So no need to explicilty do a.add(b) instead we can do a + b

impl<T: Float> std::ops::Neg for &Comp<T> { type Output = Comp<T>; fn neg(self) -> Comp<T> { Comp::neg(self).expect("Comp neg failed") } }
impl<T: Float> std::ops::Neg for Comp<T> { type Output = Comp<T>; fn neg(self) -> Comp<T> { Comp::neg(&self).expect("Comp neg failed") } }

macro_rules! impl_bin_ops_comp {
    ($tr:ident, $m:ident) => {
        impl<T: Float> std::ops::$tr<&Comp<T>> for &Comp<T> { type Output = Comp<T>; fn $m(self, rhs: &Comp<T>) -> Comp<T> { Comp::$m(self, rhs).expect(concat!("Comp ", stringify!($m), " failed")) } }
        impl<T: Float> std::ops::$tr<Comp<T>> for Comp<T> { type Output = Comp<T>; fn $m(self, rhs: Comp<T>) -> Comp<T> { Comp::$m(&self, &rhs).expect(concat!("Comp ", stringify!($m), " failed")) } }
        impl<T: Float> std::ops::$tr<&Comp<T>> for Comp<T> { type Output = Comp<T>; fn $m(self, rhs: &Comp<T>) -> Comp<T> { Comp::$m(&self, rhs).expect(concat!("Comp ", stringify!($m), " failed")) } }
        impl<T: Float> std::ops::$tr<Comp<T>> for &Comp<T> { type Output = Comp<T>; fn $m(self, rhs: Comp<T>) -> Comp<T> { Comp::$m(self, &rhs).expect(concat!("Comp ", stringify!($m), " failed")) } }
    };
}
impl_bin_ops_comp!(Add, add);
impl_bin_ops_comp!(Sub, sub);
impl_bin_ops_comp!(Mul, mul);
impl_bin_ops_comp!(Div, div);

macro_rules! impl_scalar_ops_comp {
    ($t:ty) => {
        impl std::ops::Add<$t> for &Comp<$t> { type Output = Comp<$t>; fn add(self, v: $t) -> Comp<$t> { self.add_scalar(v).unwrap() } }
        impl std::ops::Sub<$t> for &Comp<$t> { type Output = Comp<$t>; fn sub(self, v: $t) -> Comp<$t> { self.sub_scalar(v).unwrap() } }
        impl std::ops::Mul<$t> for &Comp<$t> { type Output = Comp<$t>; fn mul(self, v: $t) -> Comp<$t> { self.mul_scalar(v).unwrap() } }
        impl std::ops::Div<$t> for &Comp<$t> { type Output = Comp<$t>; fn div(self, v: $t) -> Comp<$t> { self.div_scalar(v).unwrap() } }
        impl std::ops::Add<$t> for Comp<$t> { type Output = Comp<$t>; fn add(self, v: $t) -> Comp<$t> { self.add_scalar(v).unwrap() } }
        impl std::ops::Sub<$t> for Comp<$t> { type Output = Comp<$t>; fn sub(self, v: $t) -> Comp<$t> { self.sub_scalar(v).unwrap() } }
        impl std::ops::Mul<$t> for Comp<$t> { type Output = Comp<$t>; fn mul(self, v: $t) -> Comp<$t> { self.mul_scalar(v).unwrap() } }
        impl std::ops::Div<$t> for Comp<$t> { type Output = Comp<$t>; fn div(self, v: $t) -> Comp<$t> { self.div_scalar(v).unwrap() } }
    };
}

impl_scalar_ops_comp!(f32);
impl_scalar_ops_comp!(f64);
```

### `src/crates/Tensors/src/cuda/kernels.rs`

- 25,210 bytes; 670 lines; SHA-256 `f848986a955a3e67e0ba95b0acbb85c6e042895e16df76ba008af593908902de`.

```rust
//! CUDA C source, compiled at runtime with NVRTC once per (device, dtype).

const SRC: &str = r#"
typedef {T} T;

// Apply a element Op -> Sum = 0, Max = 1, Min = 0
__device__ __forceinline__ T comb(T a, T b, int op) { return op == 0 ? a + b : (op == 1 ? (a > b ? a : b) : (a < b ? a : b)); }

// Strided multi-thread iter into a dense matrix 
extern "C" __global__ void strided_copy(T* out, const T* inp, size_t n, size_t ndim,const long long* shape, const long long* strides, size_t offset) {
    size_t i = blockIdx.x * (size_t)blockDim.x + threadIdx.x;
    if (i >= n) return;
    size_t rem = i;
    long long off = (long long)offset;
    // Iterate from last dim to first dim
    for (int d = (int)ndim - 1; d >= 0; --d) {
        size_t s = (size_t)shape[d]; // Dim len
        off += (long long)(rem % s) * strides[d];
        rem /= s;
    }
    out[i] = inp[off];
}

// Parallel Clamping(Used for clipping and exploding gradients)
extern "C" __global__ void clamp_k(T* out, const T* a, size_t n, T lo, T hi) {
    size_t i = blockIdx.x * (size_t)blockDim.x + threadIdx.x;
    if (i >= n) return;
    T x = a[i];
    out[i] = x < lo ? lo : (x > hi ? hi : x);
}

// Parallel where_cond
extern "C" __global__ void where_k(T* out, const T* cond, const T* a, const T* b, size_t n) {
    size_t i = blockIdx.x * (size_t)blockDim.x + threadIdx.x;
    if (i >= n) return;
    out[i] = cond[i] != (T)0 ? a[i] : b[i];
}

//  opcode=>
//  0  => negation
//  1  => abs
//  2  => exp
//  3  => log
//  4  => sqrt 
//  5  => sin 
//  6  => cos
//  7  => tanh 
//  8  => sigmoid 
//  9  => relu
//  10 => inv 
//  11 => square 
//  12 => gelu 
//  13 => floor 
//  other => ceil 
extern "C" __global__ void unary_k(T* out, const T* a, size_t n, int op) {
    size_t i = blockIdx.x * (size_t)blockDim.x + threadIdx.x;
    if (i >= n) return;
    T x = a[i];
    switch (op) {
        case 0:  out[i] = -x; break;
        case 1:  out[i] = fabs{S}(x); break;
        case 2:  out[i] = exp{S}(x); break;
        case 3:  out[i] = log{S}(x); break;
        case 4:  out[i] = sqrt{S}(x); break;
        case 5:  out[i] = sin{S}(x); break;
        case 6:  out[i] = cos{S}(x); break;
        case 7:  out[i] = tanh{S}(x); break;
        case 8:  out[i] = (T)1 / ((T)1 + exp{S}(-x)); break;
        case 9:  out[i] = x > (T)0 ? x : (T)0; break;
        case 10: out[i] = (T)1 / x; break;
        case 11: out[i] = x * x; break;
        case 12: out[i] = (T)0.5 * x * ((T)1 + tanh{S}((T)0.7978845608028654 * (x + (T)0.044715 * x * x * x))); break;
        case 13: out[i] = floor{S}(x); break;
        default: out[i] = ceil{S}(x); break;
    }
}

//  opcode=>
//  0  => add 
//  1  => sub
//  2  => mul 
//  3  => div 
//  4  => max 
//  5  => min 
//  6  => eq
//  7  => neq 
//  8  => gt 
//  9  => lt 
//  10 => ge 
//  11 => le 
//  other => pow 
extern "C" __global__ void binary_k(T* out, const T* a, const T* b, size_t n, int op) {
    size_t i = blockIdx.x * (size_t)blockDim.x + threadIdx.x;
    if (i >= n) return;
    T x = a[i], y = b[i], r;
    switch (op) {
        case 0:  r = x + y; break;
        case 1:  r = x - y; break;
        case 2:  r = x * y; break;
        case 3:  r = x / y; break;
        case 4:  r = x > y ? x : y; break;
        case 5:  r = x < y ? x : y; break;
        case 6:  r = x == y ? (T)1 : (T)0; break;
        case 7:  r = x != y ? (T)1 : (T)0; break;
        case 8:  r = x > y ? (T)1 : (T)0; break;
        case 9:  r = x < y ? (T)1 : (T)0; break;
        case 10:  r = x >= y ? (T)1 : (T)0; break;
        case 11: r = x <= y ? (T)1 : (T)0; break;
        default: r = pow{S}(x, y); break;
    }
    out[i] = r;
}

// Batched [m,k] x [k,n] with 16x16 shared-memory tiles. blockIdx.z = batch index.
// Matrix_mul
#define TILE 16
extern "C" __global__ void matmul_k(T* out, const T* a, const T* b, size_t m, size_t k, size_t n) {
    size_t bz = blockIdx.z;
    const T* A = a + bz * m * k;
    const T* B = b + bz * k * n;
    T* C = out + bz * m * n;
    __shared__ T As[TILE][TILE];
    __shared__ T Bs[TILE][TILE];
    size_t row = blockIdx.y * TILE + threadIdx.y;
    size_t col = blockIdx.x * TILE + threadIdx.x;
    T acc = (T)0;
    for (size_t t = 0; t < (k + TILE - 1) / TILE; ++t) {
        size_t ac = t * TILE + threadIdx.x;
        size_t br = t * TILE + threadIdx.y;
        As[threadIdx.y][threadIdx.x] = (row < m && ac < k) ? A[row * k + ac] : (T)0;
        Bs[threadIdx.y][threadIdx.x] = (br < k && col < n) ? B[br * n + col] : (T)0;
        // Ensure batch buffer filled 
        __syncthreads();
        // Aggrgating multip between elem of the row of buffa and col of buffb
        for (int i = 0; i < TILE; ++i) acc += As[threadIdx.y][i] * Bs[i][threadIdx.x];
        __syncthreads();
    }
    if (row < m && col < n) C[row * n + col] = acc;
}

// One block per row; reduces `cols` contiguous elements (sum / max / min).
// Suggested by AI
extern "C" __global__ void reduce_k(T* out, const T* a, size_t cols, int op, T init) {
    extern __shared__ __align__(8) unsigned char smem_raw[];
    T* sh = (T*)smem_raw;
    const T* p = a + (size_t)blockIdx.x * cols;
    T v = init;
    for (size_t j = threadIdx.x; j < cols; j += blockDim.x) v = comb(v, p[j], op);
    sh[threadIdx.x] = v;
    __syncthreads();
    for (unsigned s = blockDim.x / 2; s > 0; s >>= 1) {
        if (threadIdx.x < s) sh[threadIdx.x] = comb(sh[threadIdx.x], sh[threadIdx.x + s], op);
        __syncthreads();
    }
    if (threadIdx.x == 0) out[blockIdx.x] = sh[0];
}

// Parallel ScalarOp
extern "C" __global__ void scalar_k(T* out, const T* a, size_t n, T scalar, int op) {
    size_t i = blockIdx.x * (size_t)blockDim.x + threadIdx.x;
    if (i >= n) return;
    T x = a[i];
    switch (op) {
        case 0:  out[i] = x + scalar; break;
        case 1:  out[i] = x - scalar; break;
        case 2:  out[i] = x * scalar; break;
        case 3:  out[i] = x / scalar; break;
        default: out[i] = pow{S}(x, scalar); break;
    }
}

// NCHW input, OIHW kernel. One thread computes one output element.
extern "C" __global__ void conv2d_forward_k(
    T* out, const T* inp, const T* weights, const T* bias,
    size_t n, size_t c, size_t h, size_t w, size_t oc,
    size_t kh, size_t kw, size_t oh, size_t ow,
    size_t sh, size_t sw, size_t ph, size_t pw
) {
    size_t q = blockIdx.x * (size_t)blockDim.x + threadIdx.x;
    size_t total = n * oc * oh * ow;
    if (q >= total) return;
    size_t ox = q % ow;
    size_t oy = (q / ow) % oh;
    size_t out_c = (q / (ow * oh)) % oc;
    size_t batch = q / (ow * oh * oc);
    T sum = bias[out_c];
    for (size_t in_c = 0; in_c < c; ++in_c) {
        for (size_t ky = 0; ky < kh; ++ky) {
            long long iy = (long long)(oy * sh + ky) - (long long)ph;
            if (iy < 0 || iy >= (long long)h) continue;
            for (size_t kx = 0; kx < kw; ++kx) {
                long long ix = (long long)(ox * sw + kx) - (long long)pw;
                if (ix < 0 || ix >= (long long)w) continue;
                size_t xi = ((batch * c + in_c) * h + (size_t)iy) * w + (size_t)ix;
                size_t wi = ((out_c * c + in_c) * kh + ky) * kw + kx;
                sum += inp[xi] * weights[wi];
            }
        }
    }
    out[q] = sum;
}

extern "C" __global__ void conv2d_dx_k(
    T* dx, const T* weights, const T* grad,
    size_t n, size_t c, size_t h, size_t w, size_t oc,
    size_t kh, size_t kw, size_t oh, size_t ow,
    size_t sh, size_t sw, size_t ph, size_t pw
) {
    size_t q = blockIdx.x * (size_t)blockDim.x + threadIdx.x;
    size_t total = n * c * h * w;
    if (q >= total) return;
    size_t ix = q % w;
    size_t iy = (q / w) % h;
    size_t in_c = (q / (w * h)) % c;
    size_t batch = q / (w * h * c);
    T sum = (T)0;
    for (size_t out_c = 0; out_c < oc; ++out_c) {
        for (size_t ky = 0; ky < kh; ++ky) {
            long long oy_num = (long long)iy + (long long)ph - (long long)ky;
            if (oy_num < 0 || oy_num % (long long)sh != 0) continue;
            size_t oy = (size_t)(oy_num / (long long)sh);
            if (oy >= oh) continue;
            for (size_t kx = 0; kx < kw; ++kx) {
                long long ox_num = (long long)ix + (long long)pw - (long long)kx;
                if (ox_num < 0 || ox_num % (long long)sw != 0) continue;
                size_t ox = (size_t)(ox_num / (long long)sw);
                if (ox >= ow) continue;
                size_t gi = ((batch * oc + out_c) * oh + oy) * ow + ox;
                size_t wi = ((out_c * c + in_c) * kh + ky) * kw + kx;
                sum += grad[gi] * weights[wi];
            }
        }
    }
    dx[q] = sum;
}

extern "C" __global__ void conv2d_dw_k(
    T* dw, const T* inp, const T* grad,
    size_t n, size_t c, size_t h, size_t w, size_t oc,
    size_t kh, size_t kw, size_t oh, size_t ow,
    size_t sh, size_t sw, size_t ph, size_t pw
) {
    size_t q = blockIdx.x * (size_t)blockDim.x + threadIdx.x;
    size_t total = oc * c * kh * kw;
    if (q >= total) return;
    size_t kx = q % kw;
    size_t ky = (q / kw) % kh;
    size_t in_c = (q / (kw * kh)) % c;
    size_t out_c = q / (kw * kh * c);
    T sum = (T)0;
    for (size_t batch = 0; batch < n; ++batch) {
        for (size_t oy = 0; oy < oh; ++oy) {
            long long iy = (long long)(oy * sh + ky) - (long long)ph;
            if (iy < 0 || iy >= (long long)h) continue;
            for (size_t ox = 0; ox < ow; ++ox) {
                long long ix = (long long)(ox * sw + kx) - (long long)pw;
                if (ix < 0 || ix >= (long long)w) continue;
                size_t xi = ((batch * c + in_c) * h + (size_t)iy) * w + (size_t)ix;
                size_t gi = ((batch * oc + out_c) * oh + oy) * ow + ox;
                sum += inp[xi] * grad[gi];
            }
        }
    }
    dw[q] = sum;
}

extern "C" __global__ void conv2d_db_k(T* db, const T* grad, size_t n, size_t oc, size_t oh, size_t ow) {
    size_t out_c = blockIdx.x * (size_t)blockDim.x + threadIdx.x;
    if (out_c >= oc) return;
    T sum = (T)0;
    for (size_t batch = 0; batch < n; ++batch)
        for (size_t oy = 0; oy < oh; ++oy)
            for (size_t ox = 0; ox < ow; ++ox)
                sum += grad[((batch * oc + out_c) * oh + oy) * ow + ox];
    db[out_c] = sum;
}

// Transposed convolution with IOHW weights, matching Tensor::conv_transpose2d.
extern "C" __global__ void conv_transpose2d_forward_k(
    T* out, const T* inp, const T* weights,
    size_t n, size_t ic, size_t h, size_t w, size_t oc,
    size_t kh, size_t kw, size_t oh, size_t ow,
    size_t sh, size_t sw, size_t ph, size_t pw
) {
    size_t q = blockIdx.x * (size_t)blockDim.x + threadIdx.x;
    size_t total = n * oc * oh * ow;
    if (q >= total) return;
    size_t ox = q % ow;
    size_t oy = (q / ow) % oh;
    size_t out_c = (q / (ow * oh)) % oc;
    size_t batch = q / (ow * oh * oc);
    T sum = (T)0;
    for (size_t in_c = 0; in_c < ic; ++in_c) {
        for (size_t ky = 0; ky < kh; ++ky) {
            long long iy_num = (long long)oy + (long long)ph - (long long)ky;
            if (iy_num < 0 || iy_num % (long long)sh != 0) continue;
            size_t iy = (size_t)(iy_num / (long long)sh);
            if (iy >= h) continue;
            for (size_t kx = 0; kx < kw; ++kx) {
                long long ix_num = (long long)ox + (long long)pw - (long long)kx;
                if (ix_num < 0 || ix_num % (long long)sw != 0) continue;
                size_t ix = (size_t)(ix_num / (long long)sw);
                if (ix >= w) continue;
                size_t xi = ((batch * ic + in_c) * h + iy) * w + ix;
                size_t wi = ((in_c * oc + out_c) * kh + ky) * kw + kx;
                sum += inp[xi] * weights[wi];
            }
        }
    }
    out[q] = sum;
}

extern "C" __global__ void conv_transpose2d_dx_k(
    T* dx, const T* weights, const T* grad,
    size_t n, size_t ic, size_t h, size_t w, size_t oc,
    size_t kh, size_t kw, size_t oh, size_t ow,
    size_t sh, size_t sw, size_t ph, size_t pw
) {
    size_t q = blockIdx.x * (size_t)blockDim.x + threadIdx.x;
    size_t total = n * ic * h * w;
    if (q >= total) return;
    size_t ix = q % w;
    size_t iy = (q / w) % h;
    size_t in_c = (q / (w * h)) % ic;
    size_t batch = q / (w * h * ic);
    T sum = (T)0;
    for (size_t out_c = 0; out_c < oc; ++out_c) {
        for (size_t ky = 0; ky < kh; ++ky) {
            long long oy = (long long)(iy * sh) - (long long)ph + (long long)ky;
            if (oy < 0 || oy >= (long long)oh) continue;
            for (size_t kx = 0; kx < kw; ++kx) {
                long long ox = (long long)(ix * sw) - (long long)pw + (long long)kx;
                if (ox < 0 || ox >= (long long)ow) continue;
                size_t gi = ((batch * oc + out_c) * oh + (size_t)oy) * ow + (size_t)ox;
                size_t wi = ((in_c * oc + out_c) * kh + ky) * kw + kx;
                sum += grad[gi] * weights[wi];
            }
        }
    }
    dx[q] = sum;
}

extern "C" __global__ void conv_transpose2d_dw_k(
    T* dw, const T* inp, const T* grad,
    size_t n, size_t ic, size_t h, size_t w, size_t oc,
    size_t kh, size_t kw, size_t oh, size_t ow,
    size_t sh, size_t sw, size_t ph, size_t pw
) {
    size_t q = blockIdx.x * (size_t)blockDim.x + threadIdx.x;
    size_t total = ic * oc * kh * kw;
    if (q >= total) return;
    size_t kx = q % kw;
    size_t ky = (q / kw) % kh;
    size_t out_c = (q / (kw * kh)) % oc;
    size_t in_c = q / (kw * kh * oc);
    T sum = (T)0;
    for (size_t batch = 0; batch < n; ++batch) {
        for (size_t iy = 0; iy < h; ++iy) {
            long long oy = (long long)(iy * sh) - (long long)ph + (long long)ky;
            if (oy < 0 || oy >= (long long)oh) continue;
            for (size_t ix = 0; ix < w; ++ix) {
                long long ox = (long long)(ix * sw) - (long long)pw + (long long)kx;
                if (ox < 0 || ox >= (long long)ow) continue;
                size_t xi = ((batch * ic + in_c) * h + iy) * w + ix;
                size_t gi = ((batch * oc + out_c) * oh + (size_t)oy) * ow + (size_t)ox;
                sum += inp[xi] * grad[gi];
            }
        }
    }
    dw[q] = sum;
}

extern "C" __global__ void conv_transpose2d_db_k(T* db, const T* grad, size_t n, size_t oc, size_t oh, size_t ow) {
    size_t out_c = blockIdx.x * (size_t)blockDim.x + threadIdx.x;
    if (out_c >= oc) return;
    T sum = (T)0;
    for (size_t batch = 0; batch < n; ++batch)
        for (size_t oy = 0; oy < oh; ++oy)
            for (size_t ox = 0; ox < ow; ++ox)
                sum += grad[((batch * oc + out_c) * oh + oy) * ow + ox];
    db[out_c] = sum;
}

// Parallel Fill
extern "C" __global__ void fill_k(T* out, size_t n, T value) {
    size_t i = blockIdx.x * (size_t)blockDim.x + threadIdx.x;
    if (i >= n) return;
    out[i] = value;
}

// Parallel Scatter
extern "C" __global__ void scatter_k(T* out, const T* values, const size_t* indices, size_t n) {
    size_t i = blockIdx.x * (size_t)blockDim.x + threadIdx.x;
    if (i >= n) return;
    out[indices[i]] = values[i];
}

// Parallel Gather
extern "C" __global__ void gather_k(T* out, const T* inp, const size_t* indices, size_t n) {
    size_t i = blockIdx.x * (size_t)blockDim.x + threadIdx.x;
    if (i >= n) return;
    out[i] = inp[indices[i]];
}

// Gather selected slices along one dimension from a dense logical input.
extern "C" __global__ void index_select_k(T* out, const T* inp, const size_t* indices,size_t n, size_t dim_size, size_t index_count,size_t inner) {
    size_t i = blockIdx.x * (size_t)blockDim.x + threadIdx.x;
    if (i >= n) return;
    size_t width = index_count * inner;
    size_t outer_i = i / width;
    size_t in_block_i = i % width;
    size_t selected_i = in_block_i / inner;
    size_t inner_i = in_block_i % inner;
    size_t src_i = outer_i * dim_size * inner + indices[selected_i] * inner + inner_i;
    out[i] = inp[src_i];
}

// Gather with one potentially different index for each output slice position.
extern "C" __global__ void gather_axis_k(T* out, const T* inp, const size_t* indices,size_t n, size_t dim_size, size_t index_dim,size_t inner) {
    size_t i = blockIdx.x * (size_t)blockDim.x + threadIdx.x;
    if (i >= n) return;
    size_t width = index_dim * inner;
    size_t outer_i = i / width;
    size_t in_block_i = i % width;
    size_t inner_i = in_block_i % inner;
    size_t src_i = outer_i * dim_size * inner + indices[i] * inner + inner_i;
    out[i] = inp[src_i];
}

__device__ __forceinline__ bool sort_less(T a, T b) {
    bool an = isnan(a), bn = isnan(b);
    if (an) return false;
    if (bn) return true;
    return a < b;
}

__device__ __forceinline__ bool sort_greater(T a, T b) {
    bool an = isnan(a), bn = isnan(b);
    if (an) return true;
    if (bn) return false;
    return a > b;
}


// One parallel merge pass over sorted runs of `run` elements. NaNs sort last.
extern "C" __global__ void merge_sort_pass_k(T* out, const T* inp, size_t n, size_t run) {
    size_t pos = blockIdx.x * (size_t)blockDim.x + threadIdx.x;
    if (pos >= n) return;
    size_t group = run * 2;
    size_t base = (pos / group) * group;
    size_t len_a = n - base < run ? n - base : run;
    size_t remain = n - base - len_a;
    size_t len_b = remain < run ? remain : run;
    size_t k = pos - base;
    size_t low = k > len_b ? k - len_b : 0;
    size_t high = k < len_a ? k : len_a;
    size_t take_a = 0;
    while (low <= high) {
        size_t i = low + (high - low) / 2;
        size_t j = k - i;
        if (i > 0 && j < len_b && sort_less(inp[base + len_a + j], inp[base + i - 1])) {
            high = i - 1;
        } else if (j > 0 && i < len_a && !sort_less(inp[base + len_a + j - 1], inp[base + i])) {
            low = i + 1;
        } else {
            take_a = i;
            break;
        }
    }
    size_t take_b = k - take_a;
    if (take_a < len_a && (take_b >= len_b || !sort_less(inp[base + len_a + take_b], inp[base + take_a])))
        out[pos] = inp[base + take_a];
    else
        out[pos] = inp[base + len_a + take_b];
}

extern "C" __global__ void merge_sort_pass_compare_k(T* out, const T* inp, size_t n, size_t run, int cmp_op) {
    size_t pos = blockIdx.x * (size_t)blockDim.x + threadIdx.x;
    if (pos >= n) return;
    size_t group = run * 2;
    size_t base = (pos / group) * group;
    size_t len_a = n - base < run ? n - base : run;
    size_t remain = n - base - len_a;
    size_t len_b = remain < run ? remain : run;
    size_t k = pos - base;
    size_t low = k > len_b ? k - len_b : 0;
    size_t high = k < len_a ? k : len_a;
    size_t take_a = 0;
    while (low <= high) {
        size_t i = low + (high - low) / 2;
        size_t j = k - i;
        bool should_swap = false;
        if (cmp_op == 0) {
            // Ascending
            should_swap = i > 0 && j < len_b && sort_less(inp[base + len_a + j], inp[base + i - 1]);
        } else {
            // Descending
            should_swap = i > 0 && j < len_b && sort_greater(inp[base + len_a + j], inp[base + i - 1]);
        }
        if (should_swap) {
            high = i - 1;
        } else {
            bool should_inc = false;
            if (cmp_op == 0) {
                should_inc = j > 0 && i < len_a && !sort_less(inp[base + len_a + j - 1], inp[base + i]);
            } else {
                should_inc = j > 0 && i < len_a && !sort_greater(inp[base + len_a + j - 1], inp[base + i]);
            }
            if (should_inc) {
                low = i + 1;
            } else {
                take_a = i;
                break;
            }
        }
    }
    size_t take_b = k - take_a;
    bool should_take_a = false;
    if (cmp_op == 0) {
        should_take_a = take_a < len_a && (take_b >= len_b || !sort_less(inp[base + len_a + take_b], inp[base + take_a]));
    } else {
        should_take_a = take_a < len_a && (take_b >= len_b || !sort_greater(inp[base + len_a + take_b], inp[base + take_a]));
    }
    if (should_take_a)
        out[pos] = inp[base + take_a];
    else
        out[pos] = inp[base + len_a + take_b];
}

extern "C" __global__ void merge_sort_desc_pass_k(T* out, const T* inp, size_t n, size_t run) {
    size_t pos = blockIdx.x * (size_t)blockDim.x + threadIdx.x;
    if (pos >= n) return;
    size_t group = run * 2;
    size_t base = (pos / group) * group;
    size_t len_a = n - base < run ? n - base : run;
    size_t remain = n - base - len_a;
    size_t len_b = remain < run ? remain : run;
    size_t k = pos - base;
    size_t low = k > len_b ? k - len_b : 0;
    size_t high = k < len_a ? k : len_a;
    size_t take_a = 0;
    while (low <= high) {
        size_t i = low + (high - low) / 2;
        size_t j = k - i;
        if (i > 0 && j < len_b && sort_greater(inp[base + len_a + j], inp[base + i - 1])) {
            high = i - 1;
        } else if (j > 0 && i < len_a && !sort_greater(inp[base + len_a + j - 1], inp[base + i])) {
            low = i + 1;
        } else {
            take_a = i;
            break;
        }
    }
    size_t take_b = k - take_a;
    if (take_a < len_a && (take_b >= len_b || !sort_greater(inp[base + len_a + take_b], inp[base + take_a])))
        out[pos] = inp[base + take_a];
    else
        out[pos] = inp[base + len_a + take_b];
}

// Parallel Arange 
extern "C" __global__ void arange_k(T* out, size_t n, T start, T step) {
    size_t i = blockIdx.x * (size_t)blockDim.x + threadIdx.x;
    if (i >= n) return;
    out[i] = start + ((T)i * step);
}

// Parallel Transpose 
extern "C" __global__ void transpose_2d_k(T* out, const T* inp, size_t m, size_t n) {
    size_t i = blockIdx.x * (size_t)blockDim.x + threadIdx.x,j = blockIdx.y * (size_t)blockDim.y + threadIdx.y;
    if (i >= m || j >= n) return;
    out[j * m + i] = inp[i * n + j];
}

// Parallel Concat
extern "C" __global__ void concat_k(T* out, const T* const* inputs, const size_t* offsets, const size_t* sizes, size_t num_inputs, size_t total_elems) {
    size_t i = blockIdx.x * (size_t)blockDim.x + threadIdx.x, input_idx = 0;
    if (i >= total_elems) return;
    while (i >= offsets[input_idx + 1] && input_idx < num_inputs - 1) input_idx++;
    size_t local_idx = i - offsets[input_idx];
    out[i] = inputs[input_idx][local_idx];
}

// Parallel Softmax
extern "C" __global__ void softmax_k(T* out, const T* inp, size_t rows, size_t cols) {
    size_t row = blockIdx.y * (size_t)blockDim.y + threadIdx.y;
    size_t col = blockIdx.x * (size_t)blockDim.x + threadIdx.x;
    if (row >= rows || col >= cols) return;
    
    extern __shared__ __align__(8) unsigned char smem_raw[];
    extern __shared__ __align__(8) unsigned char smem_raw2[];
    T* smax = (T*)smem_raw;
    T* ssum = (T*)smem_raw2;
    
    if (threadIdx.x == 0) {
        T max_val = inp[row * cols];
        for (size_t i = 1; i < cols; i++) {
            if (inp[row * cols + i] > max_val) max_val = inp[row * cols + i];
        }
        smax[0] = max_val;
    }
    __syncthreads();
    
    T exp_val = exp{S}(inp[row * cols + col] - smax[0]);
    if (threadIdx.x == 0) ssum[0] = (T)0;
    __syncthreads();
    
    atomicAdd(&ssum[0], exp_val);
    __syncthreads();
    
    out[row * cols + col] = exp_val / ssum[0];
}

// Parallel masked select: select elements where mask is non-zero
extern "C" __global__ void masked_select_k(T* out, const T* inp, const T* mask, size_t n, size_t* count) {
    size_t i = blockIdx.x * (size_t)blockDim.x + threadIdx.x;
    if (i >= n) return;
    if (mask[i] != (T)0) {
        size_t idx = atomicAdd((unsigned long long*)count, 1);
        out[idx] = inp[i];
    }
}

// Parallel scatter with dim_size and inner: write src values at indices
extern "C" __global__ void scatter_dim_k(T* out, const T* src, const size_t* indices, size_t n, size_t dim_size, size_t inner) {
    size_t i = blockIdx.x * (size_t)blockDim.x + threadIdx.x;
    if (i >= n) return;
    size_t outer_i = i / (dim_size * inner);
    size_t in_block_i = i % (dim_size * inner);
    size_t selected_i = in_block_i / inner;
    size_t inner_i = in_block_i % inner;
    size_t idx = indices[i];
    if (idx < dim_size) {
        size_t out_i = outer_i * dim_size * inner + idx * inner + inner_i;
        out[out_i] = src[i];
    }
}

// Parallel Z normalisation (x - mean) / std_dev
extern "C" __global__ void layer_norm_k(T* out, const T* inp, size_t rows, size_t cols, T eps) {
    size_t row = blockIdx.y * (size_t)blockDim.y + threadIdx.y;
    size_t col = blockIdx.x * (size_t)blockDim.x + threadIdx.x;
    if (row >= rows || col >= cols) return;
    
    extern __shared__ __align__(8) unsigned char smem_raw[];
    T* smean = (T*)smem_raw;
    T* svar = (T*)(smem_raw + sizeof(T));
    
    if (threadIdx.x == 0) {
        T sum = (T)0,var = (T)0;
        for (size_t i = 0; i< cols;i++) sum += inp[row * cols + i];
        smean[0] = sum / (T)cols;

        for (size_t i = 0; i < cols;++i ) {
            T x = inp[row * cols + i] - smean[0];
            var += x*x;
        }
        svar[0] = var /(T)cols;
    }
    __syncthreads();
    
    out[row * cols + col] = (inp[row * cols + col] - smean[0]) / sqrt{S}(svar[0] + eps);
}

"#;

pub fn source(ctype: &str) -> String {
    let suffix = if ctype == "float" { "f" } else { "" };
    SRC.replace("{T}", ctype).replace("{S}", suffix)
}
```

### `src/crates/Tensors/src/cuda/mod.rs`

- 27,627 bytes; 672 lines; SHA-256 `c961d1107aaa350c072eaa044ad30efb8eadbafe293607bc31e6a65f762576f3`.

```rust
// CUDA backend using cudarc, kernels are compiled at runtime with NVRTC.
// Mostly generated by AI

mod kernels;
use Utilities::device::Device::Device;
use crate::dtype::{Element, Float};
use crate::error::{Result, TensorError};
use crate::layout::Layout;
use crate::ops_elementwise::{BinaryOp, UnaryOp};
use crate::ops_stats::ReduceOp;
use crate::storage::Storage;
use crate::tensor::Tensor;
use cudarc::driver::{CudaContext, CudaFunction, CudaModule, CudaSlice, CudaStream, LaunchConfig, PushKernelArg};
use cudarc::nvrtc::compile_ptx;
use std::cmp::Ordering;
use std::collections::HashMap;
use std::fmt;
use std::sync::{Arc, Mutex, OnceLock};

pub fn cu<E: fmt::Display>(e: E) -> TensorError {
    TensorError::Cuda(e.to_string())
}

/// Each GPU with its kernel module
pub struct Gpu {
    pub ctx: Arc<CudaContext>,
    pub stream: Arc<CudaStream>,
    modules: Mutex<HashMap<String, Arc<CudaModule>>>,
}

/// Returns the Gpu if exist else adds to map and returns
fn device(ordinal: usize) -> Result<Arc<Gpu>> {
    static DEVICES: OnceLock<Mutex<HashMap<usize, Arc<Gpu>>>> = OnceLock::new();
    let mut g = DEVICES.get_or_init(Default::default).lock().unwrap();
    if let Some(d) = g.get(&ordinal) {
        return Ok(d.clone());
    }
    let ctx = CudaContext::new(ordinal).map_err(cu)?;
    let stream = ctx.default_stream();
    let d = Arc::new(Gpu { ctx, stream, modules: Mutex::new(HashMap::new()) });
    g.insert(ordinal, d.clone());
    Ok(d)
}

/// Cuda memory
pub struct CudaStorage<T: Element> {
    pub data: CudaSlice<T>,
    pub dev: Arc<Gpu>,
    pub ordinal: usize,
}

impl<T: Element> fmt::Debug for CudaStorage<T> {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        write!(f, "CudaStorage<{}>(len={}, device={})", T::NAME, self.len(), self.ordinal)
    }
}

impl<T: Element> CudaStorage<T> {
    /// Len of data
    pub fn len(&self) -> usize { 
        self.data.len() 
    }

    /// Move host data to Gpu device
    pub fn from_host(host: &[T], ordinal: usize) -> Result<Self> {
        if T::CUDA_TYPE.is_none() { return Err(TensorError::Unsupported(format!("Type {} is not supported on CUDA", T::NAME)));}
        let dev = device(ordinal)?;
        let data = if host.is_empty() {
            dev.stream.alloc_zeros::<T>(1).map_err(cu)?
        } else {
            dev.stream.clone_htod(host).map_err(cu)?
        };
        Ok(CudaStorage { data, dev, ordinal })
    }

    /// Move data to Cpu
    pub fn to_host(&self) -> Result<Vec<T>> {
        self.dev.stream.clone_dtoh(&self.data).map_err(cu)
    }
}

/// Make a cuda kernel module and return a reference to CudaFunction by name
pub fn func<T: Element>(dev: &Arc<Gpu>, name: &str) -> Result<CudaFunction> {
    let key = format!("TsoR_{}", T::NAME); // Module name
    let module = {
        let mut g = dev.modules.lock().unwrap();
        if let Some(m) = g.get(&key) {
            m.clone()
        } else {
            let ctype = T::CUDA_TYPE.ok_or_else(|| TensorError::Unsupported(format!("{} on CUDA", T::NAME)))?;
            let ptx = compile_ptx(kernels::source(ctype)).map_err(cu)?;
            let m = dev.ctx.load_module(ptx).map_err(cu)?;
            g.insert(key, m.clone());
            m
        }
    };
    module.load_function(name).map_err(|e| cu(format!("Function `{name}` not found in kernel: {e}")))
}

/// Returns the CudaStorage of Tensor if on Gpu
pub fn cstore<T: Element>(t: &Tensor<T>) -> Result<&CudaStorage<T>> {
    match &*t.storage {
        Storage::Cuda(c) => Ok(c),
        _ => Err(TensorError::DeviceMismatch { lhs: t.device(), rhs: Device::Cuda(0) }),
    }
}

/// Builds Tensor of shape on the device of Cudastorage
pub fn wrap<T: Element>(data: CudaSlice<T>, like: &CudaStorage<T>, shape: &[usize]) -> Tensor<T> {
    let s = CudaStorage { data, dev: like.dev.clone(), ordinal: like.ordinal };
    Tensor::from_comp(Storage::Cuda(s), Layout::contiguous(shape))
}

/// Make a Zeroed out Gpu Storage slice of size n
fn alloc<T: Element>(c: &CudaStorage<T>, n: usize) -> Result<CudaSlice<T>> { c.dev.stream.alloc_zeros::<T>(n.max(1)).map_err(cu) }

/// Materialize any strided/broadcast/offset view into a dense buffer on the device
// Generated using AI
pub fn compact<T: Element>(t: &Tensor<T>) -> Result<Tensor<T>> {
    let c = cstore(t)?;
    let (n, nd) = (t.numel(), t.ndim());
    let mut out = alloc(c, n)?;
    if n > 0 {
        let shape: Vec<i64> = if nd == 0 { vec![1] } else { t.shape().iter().map(|&s| s as i64).collect() };
        let strides: Vec<i64> = if nd == 0 { vec![0] } else { t.strides().iter().map(|&s| s as i64).collect() };
        let shape_d = c.dev.stream.clone_htod(&shape).map_err(cu)?;
        let strides_d = c.dev.stream.clone_htod(&strides).map_err(cu)?;
        let off = t.offset();
        let f = func::<T>(&c.dev, "strided_copy")?;
        let mut b = c.dev.stream.launch_builder(&f);
        b.arg(&mut out).arg(&c.data).arg(&n).arg(&nd).arg(&shape_d).arg(&strides_d).arg(&off);
        unsafe { b.launch(LaunchConfig::for_num_elems(n as u32)) }.map_err(cu)?;
    }
    Ok(wrap(out, c, t.shape()))
}

/// Parallel indexed slice gather. The input is compacted on device, then one
/// thread copies each output element from its selected source slice.
pub fn index_select<T: Element>(t: &Tensor<T>, dim: usize, indices: &[usize], out_shape: &[usize]) -> Result<Tensor<T>> {
    let t = t.compact()?;
    let c = cstore(&t)?;
    let inner: usize = t.shape()[dim + 1..].iter().product();
    let n = out_shape.iter().product::<usize>();
    let mut out = alloc(c, n)?;
    if n > 0 {
        let indices_d = c.dev.stream.clone_htod(indices).map_err(cu)?;
        let dim_size = t.shape()[dim];
        let index_count = indices.len();
        let f = func::<T>(&c.dev, "index_select_k")?;
        let mut b = c.dev.stream.launch_builder(&f);
        b.arg(&mut out).arg(&c.data).arg(&indices_d).arg(&n)
            .arg(&dim_size).arg(&index_count).arg(&inner);
        unsafe { b.launch(LaunchConfig::for_num_elems(n as u32)) }.map_err(cu)?;
    }
    Ok(wrap(out, c, out_shape))
}

/// Gather from a dense input using one index per output element.
pub fn gather<T: Element>(t: &Tensor<T>, dim: usize, indices: &[usize], out_shape: &[usize]) -> Result<Tensor<T>> {
    let t = t.compact()?;
    let c = cstore(&t)?;
    let inner: usize = t.shape()[dim + 1..].iter().product();
    let index_dim = out_shape[dim];
    let n = out_shape.iter().product::<usize>();
    let mut out = alloc(c, n)?;
    if n > 0 {
        let indices_d = c.dev.stream.clone_htod(indices).map_err(cu)?;
        let dim_size = t.shape()[dim];
        let f = func::<T>(&c.dev, "gather_axis_k")?;
        let mut b = c.dev.stream.launch_builder(&f);
        b.arg(&mut out).arg(&c.data).arg(&indices_d).arg(&n)
            .arg(&dim_size).arg(&index_dim).arg(&inner);
        unsafe { b.launch(LaunchConfig::for_num_elems(n as u32)) }.map_err(cu)?;
    }
    Ok(wrap(out, c, out_shape))
}

fn launch_merge_sort_pass<T: Element>(c: &CudaStorage<T>, input: &CudaSlice<T>, output: &mut CudaSlice<T>, n: usize, run: usize) -> Result<()> {
    let f = func::<T>(&c.dev, "merge_sort_pass_k")?;
    let mut b = c.dev.stream.launch_builder(&f);
    b.arg(output).arg(input).arg(&n).arg(&run);
    unsafe { b.launch(LaunchConfig::for_num_elems(n as u32)) }.map(|_| ()).map_err(cu)
}

fn launch_desc_merge_sort_pass<T: Element>(c: &CudaStorage<T>, input: &CudaSlice<T>, output: &mut CudaSlice<T>, n: usize, run: usize) -> Result<()> {
    let f = func::<T>(&c.dev, "merge_sort_desc_pass_k")?;
    let mut b = c.dev.stream.launch_builder(&f);
    b.arg(output).arg(input).arg(&n).arg(&run);
    unsafe { b.launch(LaunchConfig::for_num_elems(n as u32)) }.map(|_| ()).map_err(cu)
}

fn launch_cmp_merge_sort_pass<T: Element>(c: &CudaStorage<T>, input: &CudaSlice<T>, output: &mut CudaSlice<T>, n: usize, run: usize, cmp_op: i32) -> Result<()> {
    let f = func::<T>(&c.dev, "merge_sort_pass_compare_k")?;
    let mut b = c.dev.stream.launch_builder(&f);
    b.arg(output).arg(input).arg(&n).arg(&run).arg(&cmp_op);
    unsafe { b.launch(LaunchConfig::for_num_elems(n as u32)) }.map(|_| ()).map_err(cu)
}

/// Parallel device merge sort for floating point tensor
pub fn sort<T: Float>(t: &Tensor<T>) -> Result<Tensor<T>> {
    let t = t.flatten()?.compact()?;
    let c = cstore(&t)?;
    let n = t.numel();
    if n < 2 { return Ok(t); }
    let mut a = alloc(c, n)?;
    let mut b = alloc(c, n)?;
    launch_merge_sort_pass(c, &c.data, &mut a, n, 1)?;
    let mut last_in_a = true;
    let mut run = 2usize;
    while run < n {
        if last_in_a {
            launch_merge_sort_pass(c, &a, &mut b, n, run)?;
        } else {
            launch_merge_sort_pass(c, &b, &mut a, n, run)?;
        }
        last_in_a = !last_in_a;
        run = run.saturating_mul(2);
    }
    let sorted = if last_in_a { a } else { b };
    Ok(wrap(sorted, c, &[n]))
}

pub fn sort_by<T: Float>(t: &Tensor<T>, compare: fn(&T, &T) -> Ordering) -> Result<Tensor<T>> {
    // For custom comparisons, fall back to CPU since CUDA can't handle arbitrary function pointers
    t.via_host(|h| {
        let mut data = h.to_vec()?;
        data.sort_by(compare);
        Tensor::from_vec(data, h.shape())
    })
}

pub fn sort_desc<T: Float>(t: &Tensor<T>) -> Result<Tensor<T>> {
    let t = t.flatten()?.compact()?;
    let c = cstore(&t)?;
    let n = t.numel();
    if n < 2 { return Ok(t); }
    let mut a = alloc(c, n)?;
    let mut b = alloc(c, n)?;
    launch_desc_merge_sort_pass(c, &c.data, &mut a, n, 1)?;
    let mut last_in_a = true;
    let mut run = 2usize;
    while run < n {
        if last_in_a {
            launch_desc_merge_sort_pass(c, &a, &mut b, n, run)?;
        } else {
            launch_desc_merge_sort_pass(c, &b, &mut a, n, run)?;
        }
        last_in_a = !last_in_a;
        run = run.saturating_mul(2);
    }
    let sorted = if last_in_a { a } else { b };
    Ok(wrap(sorted, c, &[n]))
}

/// Apply UnaryOp on tensor on Gpu
pub fn unary<T: Element>(t: &Tensor<T>, op: UnaryOp) -> Result<Tensor<T>> {
    let t = t.compact()?;
    let c = cstore(&t)?;
    let n = t.numel();
    let mut out = alloc(c, n)?;
    if n > 0 {
        let opi = op as i32;
        let f = func::<T>(&c.dev, "unary_k")?;
        let mut b = c.dev.stream.launch_builder(&f);
        b.arg(&mut out).arg(&c.data).arg(&n).arg(&opi);
        unsafe { b.launch(LaunchConfig::for_num_elems(n as u32)) }.map_err(cu)?;
    }
    Ok(wrap(out, c, t.shape()))
}

/// Apply BinaryOp on tensor on Gpu
pub fn binary<T: Element>(a: &Tensor<T>, b: &Tensor<T>, op: BinaryOp, out_shape: &[usize]) -> Result<Tensor<T>> {
    let a = a.broadcast_to(out_shape)?.compact()?;
    let b = b.broadcast_to(out_shape)?.compact()?;
    let (ca, cb) = (cstore(&a)?, cstore(&b)?);
    let n = a.numel();
    let mut out = alloc(ca, n)?;
    if n > 0 {
        let opi = op as i32;
        let f = func::<T>(&ca.dev, "binary_k")?;
        let mut bl = ca.dev.stream.launch_builder(&f);
        bl.arg(&mut out).arg(&ca.data).arg(&cb.data).arg(&n).arg(&opi);
        unsafe { bl.launch(LaunchConfig::for_num_elems(n as u32)) }.map_err(cu)?;
    }
    Ok(wrap(out, ca, out_shape))
}
/// Matrix mult on Gpu
// Generated by AI
pub fn matmul<T: Element>(a: &Tensor<T>, b: &Tensor<T>, batch: &[usize], m: usize, k: usize, n: usize) -> Result<Tensor<T>> {
    let mut sa = batch.to_vec();
    sa.extend([m, k]);
    let mut sb = batch.to_vec();
    sb.extend([k, n]);
    let a = a.broadcast_to(&sa)?.compact()?;
    let b = b.broadcast_to(&sb)?.compact()?;
    let (ca, cb) = (cstore(&a)?, cstore(&b)?);
    let nb: usize = batch.iter().product();
    let mut out = alloc(ca, nb * m * n)?;
    if nb * m * n > 0 {
        let f = func::<T>(&ca.dev, "matmul_k")?;
        let cfg = LaunchConfig {
            grid_dim: (((n + 15) / 16) as u32, ((m + 15) / 16) as u32, nb as u32),
            block_dim: (16, 16, 1),
            shared_mem_bytes: 0,
        };
        let mut bl = ca.dev.stream.launch_builder(&f);
        bl.arg(&mut out).arg(&ca.data).arg(&cb.data).arg(&m).arg(&k).arg(&n);
        unsafe { bl.launch(cfg) }.map_err(cu)?;
    }
    let mut shape = batch.to_vec();
    shape.extend([m, n]);
    Ok(wrap(out, ca, &shape))
}

pub fn reduce<T: Element>(t: &Tensor<T>, dim: usize, op: ReduceOp, keepdim: bool) -> Result<Tensor<T>> {
    let cols = t.shape()[dim];
    if cols == 0 || t.numel() == 0 {
        return t.via_host(|h| match op {
            ReduceOp::Sum => h.sum(dim as isize, keepdim),
            ReduceOp::Max => h.max(dim as isize, keepdim),
            ReduceOp::Min => h.min(dim as isize, keepdim),
        });
    }
    let moved = t.movedim_last(dim)?.compact()?;
    let c = cstore(&moved)?;
    let rows = moved.numel() / cols;
    let mut out_shape = t.shape().to_vec();
    out_shape.remove(dim);
    let mut out = alloc(c, rows)?;
    const BLOCK: u32 = 256;
    let cfg = LaunchConfig {
        grid_dim: (rows as u32, 1, 1),
        block_dim: (BLOCK, 1, 1),
        shared_mem_bytes: BLOCK * std::mem::size_of::<T>() as u32,
    };
    let init = match op { ReduceOp::Sum => T::zero(), ReduceOp::Max => T::lowest(), ReduceOp::Min => T::highest() };
    let opi = op as i32;
    let f = func::<T>(&c.dev, "reduce_k")?;
    let mut b = c.dev.stream.launch_builder(&f);
    b.arg(&mut out).arg(&c.data).arg(&cols).arg(&opi).arg(&init);
    unsafe { b.launch(cfg) }.map_err(cu)?;
    let r = wrap(out, c, &out_shape);
    if keepdim { r.unsqueeze(dim as isize) } else { Ok(r) }
}

pub fn clamp<T: Element>(t: &Tensor<T>, lo: T, hi: T) -> Result<Tensor<T>> {
    let t = t.compact()?;
    let c = cstore(&t)?;
    let n = t.numel();
    let mut out = alloc(c, n)?;
    if n > 0 {
        let f = func::<T>(&c.dev, "clamp_k")?;
        let mut b = c.dev.stream.launch_builder(&f);
        b.arg(&mut out).arg(&c.data).arg(&n).arg(&lo).arg(&hi);
        unsafe { b.launch(LaunchConfig::for_num_elems(n as u32)) }.map_err(cu)?;
    }
    Ok(wrap(out, c, t.shape()))
}


pub fn where_cond<T: Element>(cond: &Tensor<T>, a: &Tensor<T>, b: &Tensor<T>, out_shape: &[usize]) -> Result<Tensor<T>> {
    let cond = cond.broadcast_to(out_shape)?.compact()?;
    let a = a.broadcast_to(out_shape)?.compact()?;
    let b = b.broadcast_to(out_shape)?.compact()?;
    let (cc, ca, cb) = (cstore(&cond)?, cstore(&a)?, cstore(&b)?);
    let n = cond.numel();
    let mut out = alloc(cc, n)?;
    if n > 0 {
        let f = func::<T>(&cc.dev, "where_k")?;
        let mut bl = cc.dev.stream.launch_builder(&f);
        bl.arg(&mut out).arg(&cc.data).arg(&ca.data).arg(&cb.data).arg(&n);
        unsafe { bl.launch(LaunchConfig::for_num_elems(n as u32)) }.map_err(cu)?;
    }
    Ok(wrap(out, cc, out_shape))
}

/// CUDA NCHW/OIHW convolution forward pass.
pub fn conv2d<T: Element>(
    input: &Tensor<T>, weights: &Tensor<T>, bias: Option<&Tensor<T>>,
    stride: (usize, usize), padding: (usize, usize),
) -> Result<Tensor<T>> {
    let x = input.compact()?;
    let w = weights.compact()?;
    let b = match bias {
        Some(bias) => bias.compact()?,
        None => Tensor::from_vec(vec![T::zero(); weights.shape()[0]], &[weights.shape()[0]])?.to_device(input.device())?,
    };
    let (n, c, h, width) = (x.shape()[0], x.shape()[1], x.shape()[2], x.shape()[3]);
    let (oc, kh, kw) = (w.shape()[0], w.shape()[2], w.shape()[3]);
    let (oh, ow) = ((h + 2 * padding.0 - kh) / stride.0 + 1, (width + 2 * padding.1 - kw) / stride.1 + 1);
    let (cx, cw, cb) = (cstore(&x)?, cstore(&w)?, cstore(&b)?);
    let total = n * oc * oh * ow;
    let mut out = alloc(cx, total)?;
    if total > 0 {
        let f = func::<T>(&cx.dev, "conv2d_forward_k")?;
        let mut launch = cx.dev.stream.launch_builder(&f);
        launch.arg(&mut out).arg(&cx.data).arg(&cw.data).arg(&cb.data)
            .arg(&n).arg(&c).arg(&h).arg(&width).arg(&oc).arg(&kh).arg(&kw)
            .arg(&oh).arg(&ow).arg(&stride.0).arg(&stride.1).arg(&padding.0).arg(&padding.1);
        unsafe { launch.launch(LaunchConfig::for_num_elems(total as u32)) }.map_err(cu)?;
    }
    Ok(wrap(out, cx, &[n, oc, oh, ow]))
}

/// CUDA gradients for NCHW/OIHW convolution: input, weight, and bias gradients.
pub fn conv2d_backward<T: Element>(
    input: &Tensor<T>, weights: &Tensor<T>, grad: &Tensor<T>,
    stride: (usize, usize), padding: (usize, usize),
) -> Result<(Tensor<T>, Tensor<T>, Tensor<T>)> {
    let x = input.compact()?;
    let w = weights.compact()?;
    let g = grad.compact()?;
    let (n, c, h, width) = (x.shape()[0], x.shape()[1], x.shape()[2], x.shape()[3]);
    let (oc, kh, kw) = (w.shape()[0], w.shape()[2], w.shape()[3]);
    let (oh, ow) = (g.shape()[2], g.shape()[3]);
    let (cx, cw, cg) = (cstore(&x)?, cstore(&w)?, cstore(&g)?);

    let dx_count = n * c * h * width;
    let mut dx = alloc(cx, dx_count)?;
    if dx_count > 0 {
        let f = func::<T>(&cx.dev, "conv2d_dx_k")?;
        let mut launch = cx.dev.stream.launch_builder(&f);
        launch.arg(&mut dx).arg(&cw.data).arg(&cg.data)
            .arg(&n).arg(&c).arg(&h).arg(&width).arg(&oc).arg(&kh).arg(&kw)
            .arg(&oh).arg(&ow).arg(&stride.0).arg(&stride.1).arg(&padding.0).arg(&padding.1);
        unsafe { launch.launch(LaunchConfig::for_num_elems(dx_count as u32)) }.map_err(cu)?;
    }

    let dw_count = oc * c * kh * kw;
    let mut dw = alloc(cx, dw_count)?;
    if dw_count > 0 {
        let f = func::<T>(&cx.dev, "conv2d_dw_k")?;
        let mut launch = cx.dev.stream.launch_builder(&f);
        launch.arg(&mut dw).arg(&cx.data).arg(&cg.data)
            .arg(&n).arg(&c).arg(&h).arg(&width).arg(&oc).arg(&kh).arg(&kw)
            .arg(&oh).arg(&ow).arg(&stride.0).arg(&stride.1).arg(&padding.0).arg(&padding.1);
        unsafe { launch.launch(LaunchConfig::for_num_elems(dw_count as u32)) }.map_err(cu)?;
    }

    let mut db = alloc(cx, oc)?;
    if oc > 0 {
        let f = func::<T>(&cx.dev, "conv2d_db_k")?;
        let mut launch = cx.dev.stream.launch_builder(&f);
        launch.arg(&mut db).arg(&cg.data).arg(&n).arg(&oc).arg(&oh).arg(&ow);
        unsafe { launch.launch(LaunchConfig::for_num_elems(oc as u32)) }.map_err(cu)?;
    }
    Ok((wrap(dx, cx, &[n, c, h, width]), wrap(dw, cw, w.shape()), wrap(db, cw, &[1, oc, 1, 1])))
}

/// CUDA transposed convolution forward pass with IOHW weights.
pub fn conv_transpose2d<T: Element>(
    input: &Tensor<T>, weights: &Tensor<T>, stride: (usize, usize), padding: (usize, usize),
) -> Result<Tensor<T>> {
    let x = input.compact()?;
    let w = weights.compact()?;
    let (n, ic, h, width) = (x.shape()[0], x.shape()[1], x.shape()[2], x.shape()[3]);
    let (oc, kh, kw) = (w.shape()[1], w.shape()[2], w.shape()[3]);
    let (oh, ow) = ((h - 1) * stride.0 + kh - 2 * padding.0, (width - 1) * stride.1 + kw - 2 * padding.1);
    let (cx, cw) = (cstore(&x)?, cstore(&w)?);
    let total = n * oc * oh * ow;
    let mut out = alloc(cx, total)?;
    if total > 0 {
        let f = func::<T>(&cx.dev, "conv_transpose2d_forward_k")?;
        let mut launch = cx.dev.stream.launch_builder(&f);
        launch.arg(&mut out).arg(&cx.data).arg(&cw.data)
            .arg(&n).arg(&ic).arg(&h).arg(&width).arg(&oc).arg(&kh).arg(&kw)
            .arg(&oh).arg(&ow).arg(&stride.0).arg(&stride.1).arg(&padding.0).arg(&padding.1);
        unsafe { launch.launch(LaunchConfig::for_num_elems(total as u32)) }.map_err(cu)?;
    }
    Ok(wrap(out, cx, &[n, oc, oh, ow]))
}

/// CUDA gradients for transposed convolution: input, weight, and output-bias gradients.
pub fn conv_transpose2d_backward<T: Element>(
    input: &Tensor<T>, weights: &Tensor<T>, grad: &Tensor<T>,
    stride: (usize, usize), padding: (usize, usize),
) -> Result<(Tensor<T>, Tensor<T>, Tensor<T>)> {
    let x = input.compact()?;
    let w = weights.compact()?;
    let g = grad.compact()?;
    let (n, ic, h, width) = (x.shape()[0], x.shape()[1], x.shape()[2], x.shape()[3]);
    let (oc, kh, kw) = (w.shape()[1], w.shape()[2], w.shape()[3]);
    let (oh, ow) = (g.shape()[2], g.shape()[3]);
    let (cx, cw, cg) = (cstore(&x)?, cstore(&w)?, cstore(&g)?);

    let dx_count = n * ic * h * width;
    let mut dx = alloc(cx, dx_count)?;
    if dx_count > 0 {
        let f = func::<T>(&cx.dev, "conv_transpose2d_dx_k")?;
        let mut launch = cx.dev.stream.launch_builder(&f);
        launch.arg(&mut dx).arg(&cw.data).arg(&cg.data)
            .arg(&n).arg(&ic).arg(&h).arg(&width).arg(&oc).arg(&kh).arg(&kw)
            .arg(&oh).arg(&ow).arg(&stride.0).arg(&stride.1).arg(&padding.0).arg(&padding.1);
        unsafe { launch.launch(LaunchConfig::for_num_elems(dx_count as u32)) }.map_err(cu)?;
    }

    let dw_count = ic * oc * kh * kw;
    let mut dw = alloc(cx, dw_count)?;
    if dw_count > 0 {
        let f = func::<T>(&cx.dev, "conv_transpose2d_dw_k")?;
        let mut launch = cx.dev.stream.launch_builder(&f);
        launch.arg(&mut dw).arg(&cx.data).arg(&cg.data)
            .arg(&n).arg(&ic).arg(&h).arg(&width).arg(&oc).arg(&kh).arg(&kw)
            .arg(&oh).arg(&ow).arg(&stride.0).arg(&stride.1).arg(&padding.0).arg(&padding.1);
        unsafe { launch.launch(LaunchConfig::for_num_elems(dw_count as u32)) }.map_err(cu)?;
    }

    let mut db = alloc(cx, oc)?;
    if oc > 0 {
        let f = func::<T>(&cx.dev, "conv_transpose2d_db_k")?;
        let mut launch = cx.dev.stream.launch_builder(&f);
        launch.arg(&mut db).arg(&cg.data).arg(&n).arg(&oc).arg(&oh).arg(&ow);
        unsafe { launch.launch(LaunchConfig::for_num_elems(oc as u32)) }.map_err(cu)?;
    }
    Ok((wrap(dx, cx, &[n, ic, h, width]), wrap(dw, cw, w.shape()), wrap(db, cw, &[1, oc, 1, 1])))
}

pub fn scalar_op<T: Element>(t: &Tensor<T>, scalar: T, op: i32) -> Result<Tensor<T>> {
    let t = t.compact()?;
    let c = cstore(&t)?;
    let n = t.numel();
    let mut out = alloc(c, n)?;
    if n > 0 {
        let f = func::<T>(&c.dev, "scalar_k")?;
        let mut b = c.dev.stream.launch_builder(&f);
        b.arg(&mut out).arg(&c.data).arg(&n).arg(&scalar).arg(&op);
        unsafe { b.launch(LaunchConfig::for_num_elems(n as u32)) }.map_err(cu)?;
    }
    Ok(wrap(out, c, t.shape()))
}

pub fn fill<T: Element>(shape: &[usize], v: T, ordinal: usize) -> Result<Tensor<T>> {
    let dev = device(ordinal)?;
    let n = shape.iter().product::<usize>();
    let mut out = if n > 0 {
        unsafe {dev.stream.alloc::<T>(n).map_err(cu)?}
    } else {
        dev.stream.alloc_zeros::<T>(1).map_err(cu)?
    };
    if n > 0 {
        let f = func::<T>(&dev, "fill_k")?;
        let mut b = dev.stream.launch_builder(&f);
        b.arg(&mut out).arg(&n).arg(&v);
        unsafe { b.launch(LaunchConfig::for_num_elems(n as u32)) }.map_err(cu)?;
    }
    let c = CudaStorage { data: out, dev: dev.clone(), ordinal };
    Ok(Tensor::from_comp(Storage::Cuda(c), Layout::contiguous(shape)))
}

pub fn arange<T: Element>(start: T, end: T, step: T, ordinal: usize) -> Result<Tensor<T>> {
    let dev = device(ordinal)?;
    let mut v = Vec::new();
    let mut x = start;
    while (step > T::zero() && x < end) || (step < T::zero() && x > end) {
        v.push(x);
        x += step;
    }
    let n = v.len();
    let mut out = unsafe {dev.stream.alloc::<T>(n).map_err(cu)?};
    if n > 0 {
        let f = func::<T>(&dev, "arange_k")?;
        let mut b = dev.stream.launch_builder(&f);
        b.arg(&mut out).arg(&n).arg(&start).arg(&step);
        unsafe { b.launch(LaunchConfig::for_num_elems(n as u32)) }.map_err(cu)?;
    }
    let c = CudaStorage { data: out, dev, ordinal };
    Ok(Tensor::from_comp(Storage::Cuda(c), Layout::contiguous(&[n])))
}

pub fn softmax<T: Float>(t: &Tensor<T>, dim: usize) -> Result<Tensor<T>> {
    let cols = t.shape()[dim];
    if cols == 0 || t.numel() == 0 {
        return t.via_host(|h| h.softmax(dim as isize));
    }
    let moved = t.movedim_last(dim)?.compact()?;
    let c = cstore(&moved)?;
    let rows = moved.numel() / cols;
    let mut out = alloc(c, rows * cols)?;
    const BLOCK: usize = 256;
    let cfg = LaunchConfig {
        grid_dim: (((cols + BLOCK - 1) / BLOCK) as u32, rows as u32, 1),
        block_dim: (BLOCK as u32, 1, 1),
        shared_mem_bytes: BLOCK as u32 * std::mem::size_of::<T>() as u32 * 2,
    };
    let f = func::<T>(&c.dev, "softmax_k")?;
    let mut b = c.dev.stream.launch_builder(&f);
    b.arg(&mut out).arg(&c.data).arg(&rows).arg(&cols);
    unsafe { b.launch(cfg) }.map_err(cu)?;
    let r = wrap(out, c, moved.shape());
    r.movedim_last(dim)
}

pub fn layer_norm<T: Float>(t: &Tensor<T>, eps: T) -> Result<Tensor<T>> {
    let cols = t.shape()[t.ndim() - 1];
    if cols == 0 || t.numel() == 0 {
        return t.via_host(|h| h.layer_norm(eps));
    }
    let c = cstore(&t)?;
    let rows = t.numel() / cols;
    let mut out = alloc(c, rows * cols)?;
    const BLOCK: usize = 256;
    let cfg = LaunchConfig {
        grid_dim: (((cols + BLOCK - 1) / BLOCK) as u32, rows as u32, 1),
        block_dim: (BLOCK as u32, 1, 1),
        shared_mem_bytes: BLOCK as u32 * std::mem::size_of::<T>() as u32 * 2,
    };
    let f = func::<T>(&c.dev, "layer_norm_k")?;
    let mut b = c.dev.stream.launch_builder(&f);
    b.arg(&mut out).arg(&c.data).arg(&rows).arg(&cols).arg(&eps);
    unsafe { b.launch(cfg) }.map_err(cu)?;
    Ok(wrap(out, c, t.shape()))
}

pub fn masked_select<T: Element>(t: &Tensor<T>, mask: &Tensor<T>) -> Result<Tensor<T>> {
    let t = t.compact()?;
    let mask = mask.compact()?;
    let (ct, cm) = (cstore(&t)?, cstore(&mask)?);
    let n = t.numel();
    
    // First pass: count true elements
    let count_d = ct.dev.stream.alloc_zeros::<usize>(1).map_err(cu)?;
    let f = func::<T>(&ct.dev, "masked_select_k")?;
    let cfg = LaunchConfig::for_num_elems(n as u32);
    let mut temp = alloc(ct, 1)?;
    let mut b = ct.dev.stream.launch_builder(&f);
    b.arg(&mut temp).arg(&ct.data).arg(&cm.data).arg(&n).arg(&count_d);
    unsafe { b.launch(cfg) }.map_err(cu)?;
    
    let count_vec = ct.dev.stream.clone_dtoh(&count_d).map_err(cu)?;
    let count = count_vec[0];
    
    if count == 0 {
        return Ok(wrap(alloc(ct, 1)?, ct, &[1]));
    }
    
    // Second pass: actually select
    let mut out = alloc(ct, count)?;
    let count_d = ct.dev.stream.alloc_zeros::<usize>(1).map_err(cu)?;
    let mut b = ct.dev.stream.launch_builder(&f);
    b.arg(&mut out).arg(&ct.data).arg(&cm.data).arg(&n).arg(&count_d);
    unsafe { b.launch(cfg) }.map_err(cu)?;
    
    Ok(wrap(out, ct, &[count]))
}

pub fn scatter<T: Element>(t: &Tensor<T>, dim: usize, index: &Tensor<i32>, src: &Tensor<T>) -> Result<Tensor<T>> {
    let t = t.compact()?;
    let src = src.compact()?;
    let ct = cstore(&t)?;
    let csrc = cstore(&src)?;
    let n = src.numel();
    let mut out = alloc(ct, t.numel())?;
    let f_copy = func::<T>(&ct.dev, "fill_k")?;
    let numel = t.numel();
    let zero = T::zero();
    let mut b_copy = ct.dev.stream.launch_builder(&f_copy);
    b_copy.arg(&mut out).arg(&numel).arg(&zero);
    unsafe { b_copy.launch(LaunchConfig::for_num_elems(numel as u32)) }.map_err(cu)?;
    
    // Scatter
    let index_data = index.host_data()?;
    let index_d = ct.dev.stream.clone_htod(&index_data.iter().map(|&i| i as usize).collect::<Vec<_>>()).map_err(cu)?;
    let dim_size = t.shape()[dim];
    let inner: usize = t.shape()[dim + 1..].iter().product();
    
    let f = func::<T>(&ct.dev, "scatter_dim_k")?;
    let mut b = ct.dev.stream.launch_builder(&f);
    b.arg(&mut out).arg(&csrc.data).arg(&index_d).arg(&n).arg(&dim_size).arg(&inner);
    unsafe { b.launch(LaunchConfig::for_num_elems(n as u32)) }.map_err(cu)?;
    
    Ok(wrap(out, ct, t.shape()))
}
```

### `src/crates/Tensors/src/display.rs`

- 2,636 bytes; 73 lines; SHA-256 `815d6bcf4e98609eea67ce4f610e36b71d5493deac2b859df61d3a1828da87dd`.

```rust
use crate::dtype::Element;
use crate::tensor::Tensor;
use std::{error::Error, fmt::{self, Display}};

const EDGE: usize = 3;

// Write the nested tensor data in proper fmt to the formatter
// Made using AI 
fn _fmt_helper<T: Element>(f: &mut fmt::Formatter<'_>, data: &[T], shape: &[usize], depth: usize) -> fmt::Result {
    if shape.is_empty() {
        return write!(f, "{}", data[0]);
    }
    let n = shape[0];
    let inner: usize = shape[1..].iter().product();
    let sep = if shape.len() > 1 { format!(",\n{}", " ".repeat(depth + 8)) } else { ", ".to_string() };
    write!(f, "[")?;
    let show = |f: &mut fmt::Formatter<'_>, i: usize| _fmt_helper(f, &data[i * inner..(i + 1) * inner], &shape[1..], depth + 1);
    if n > 2 * EDGE {
        for i in 0..EDGE { show(f, i)?; write!(f, "{sep}")?; }
        write!(f, "...{sep}")?;
        for i in n - EDGE..n { show(f, i)?; if i + 1 < n { write!(f, "{sep}")?; } }
    } else {
        for i in 0..n { show(f, i)?; if i + 1 < n { write!(f, "{sep}")?; } }
    }
    write!(f, "]")
}

impl<T: Element> Display for Tensor<T> {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self.to_vec() {
            Ok(data) => {
                write!(f, "Tensor(")?;
                // Pastes the nested tensor here
                if data.is_empty() {
                    write!(f, "[]")?; 
                } else {
                    _fmt_helper(f, &data, self.shape(), 0)?; 
                }
                write!(f, ", shape={:?}, dtype={}, device={})", self.shape(), T::NAME, self.device())
            }
            Err(e) => write!(f, "Tensor(Corrupt: {e})"),
        }
    }
}

impl <T:Element> Tensor<T>{

    /// Raw print of tensor no trunctation
    pub fn rprint(t: &Tensor<T>) -> Result<(),Box<dyn Error>>{
        let (data,shape) = (&*t.host_data()?,t.shape());
        _raw_fmt_helper(data, shape, 0)
    }
    
}

fn _raw_fmt_helper<T: Element>(data: &[T], shape: &[usize], depth: usize) -> Result<(), Box<dyn Error>> {
    if shape.is_empty() { println!("{}", data[0]);return Ok(()) }
    let n = shape[0];
    let inner: usize = shape[1..].iter().product();
    let sep = if shape.len() > 1 { format!(",\n{}", " ".repeat(depth + 8)) } else { ", ".to_string() };
    println!("[");
    let show = |i: usize| _raw_fmt_helper(&data[i * inner..(i + 1) * inner], &shape[1..], depth + 1);
    for i in 0..n { show(i)?; if i + 1 < n { println!("{sep}"); } }
    println!("]");
    return Ok(())
}


impl<T: Element> fmt::Debug for Tensor<T> {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result { 
        Display::fmt(self, f) 
    }
}
```

### `src/crates/Tensors/src/dtype.rs`

- 5,325 bytes; 172 lines; SHA-256 `731079c17d920f7728e33c3f6d680b4f26e157e29299b2fe2eed09f31353ee8d`.

```rust
use std::fmt::{Debug, Display};
use std::ops::{Add, AddAssign, Div, DivAssign, Mul, MulAssign, Neg, Sub, SubAssign};

/// Extra bounds an element needs to live in CUDA memory. Empty without the `cuda` feature.
#[cfg(feature = "cuda")]
pub trait DeviceElem: cudarc::driver::DeviceRepr + cudarc::driver::ValidAsZeroBits + Unpin {}
#[cfg(feature = "cuda")]
impl<T: cudarc::driver::DeviceRepr + cudarc::driver::ValidAsZeroBits + Unpin> DeviceElem for T {}

#[cfg(not(feature = "cuda"))]
pub trait DeviceElem {}
#[cfg(not(feature = "cuda"))]
impl<T> DeviceElem for T {}
// Done to support uint
pub trait _Element: Copy + Send + Sync + 'static + PartialOrd + Debug + Display + Add<Output = Self> + Sub<Output = Self> + Mul<Output = Self> + Div<Output = Self> + DeviceElem + AddAssign<Self> + SubAssign<Self> + MulAssign<Self> + DivAssign<Self> {
    const NAME: &'static str;
    const CUDA_TYPE: Option<&'static str>;
    fn zero() -> Self;
    fn one() -> Self;
    fn lowest() -> Self;
    fn highest() -> Self;
    fn from_f64(v: f64) -> Self;
    fn to_f64(self) -> f64;
    fn from_f32(v: f32) -> Self;
    fn to_f32(self) -> f32;
    fn max(self,other: Self) -> Self{
        if self.ge(&other){
            self
        }else{
            other
        }
    }
    fn min(self,other: Self) -> Self{
        if self.le(&other){
            self
        }else{
            other
        }
    }
    fn clamp(self,lb: Self,ub:Self) -> Self{
        lb.max(self.min(ub))
    }

    fn map(self,f: impl Fn(Self) -> Self ) -> Self{
        f(self)
    }

}

pub trait Element: _Element + Neg<Output = Self>{
    fn abs(self) -> Self {
        if self < Self::zero() { -self } else { self }
    }

    fn sign(self) -> Self{
        if self < Self::zero() { -Self::one()}else{Self::one()}
    }
}


pub trait Float: Element {
    fn epsilon() -> Self;
    fn exp(self) -> Self;
    fn ln(self) -> Self;
    fn log(self,base:Self) -> Self;
    fn sqrt(self) -> Self;
    fn sin(self) -> Self;
    fn cos(self) -> Self;
    fn tanh(self) -> Self;
    fn powf(self, e: Self) -> Self;
    fn square(self) -> Self;
    fn cube(self) -> Self;
    fn floor(self) -> Self;
    fn ceil(self) -> Self;
    fn is_nan(self) -> bool;
}

macro_rules! impl_float {
    ($t:ty, $name:expr, $cuda:expr) => {
        impl _Element for $t{
            const NAME: &'static str = $name;
            const CUDA_TYPE: Option<&'static str> = Some($cuda);
            fn zero() -> Self { 0.0 }
            fn one() -> Self { 1.0 }
            fn lowest() -> Self { <$t>::NEG_INFINITY }
            fn highest() -> Self { <$t>::INFINITY }
            fn from_f64(v: f64) -> Self { v as $t }
            fn to_f64(self) -> f64 { self as f64 }
            fn from_f32(v: f32) -> Self{v as $t}
            fn to_f32(self) -> f32{self as f32}
        }

        impl Element for $t {}

        impl Float for $t {
            fn exp(self) -> Self { <$t>::exp(self) }
            fn ln(self) -> Self { <$t>::ln(self) }
            fn sqrt(self) -> Self { <$t>::sqrt(self) }
            fn sin(self) -> Self { <$t>::sin(self) }
            fn cos(self) -> Self { <$t>::cos(self) }
            fn tanh(self) -> Self { <$t>::tanh(self) }
            fn powf(self, e: Self) -> Self { <$t>::powf(self, e) }
            fn log(self, base:Self) -> Self { <$t>::log(self,base) }
            fn square(self) -> Self { <$t>::powf(self, 2.0) }
            fn cube(self) -> Self { <$t>::powf(self, 3.0) }
            fn floor(self) -> Self { <$t>::floor(self) }
            fn ceil(self) -> Self { <$t>::ceil(self) }
            fn is_nan(self) -> bool { <$t>::is_nan(self) }
            fn epsilon() -> Self { <$t>::EPSILON }
        }
    };
}

macro_rules! impl_int {
    ($t:ty, $name:expr) => {
        impl _Element for $t{
            const NAME: &'static str = $name;
            const CUDA_TYPE: Option<&'static str> = None;
            fn zero() -> Self { 0 }
            fn one() -> Self { 1 }
            fn lowest() -> Self { <$t>::MIN }
            fn highest() -> Self { <$t>::MAX }
            fn from_f64(v: f64) -> Self { v as $t }
            fn to_f64(self) -> f64 { self as f64 }
            fn from_f32(v: f32) -> Self{v as $t}
            fn to_f32(self) -> f32{self as f32}
        }

        impl Element for $t {}
    };
}


macro_rules! impl_uint {
    ($t:ty, $name:expr) => {
        impl _Element for $t {
            const NAME: &'static str = $name;
            const CUDA_TYPE: Option<&'static str> = None;
            fn zero() -> Self { 0 }
            fn one() -> Self { 1 }
            fn lowest() -> Self { <$t>::MIN }
            fn highest() -> Self { <$t>::MAX }
            fn from_f64(v: f64) -> Self { v as $t }
            fn to_f64(self) -> f64 { self as f64 }
            fn from_f32(v: f32) -> Self{v as $t}
            fn to_f32(self) -> f32{self as f32}
        }
    };
}

// Generative macro calls to finihs the impl of the traits for rust types 

impl_float!(f32, "f32", "float"); 
impl_float!(f64, "f64", "double");

impl_uint!(u8,"u8");
impl_uint!(u16,"u16");
impl_uint!(u32,"u32");
impl_uint!(u64,"u64");
impl_uint!(usize,"usize");

impl_int!(i8, "i8");
impl_int!(i16, "i16");
impl_int!(i32, "i32");
impl_int!(i64, "i64");
impl_int!(isize, "isize");

pub enum Dtype<T>{
    dim1(T),
    dim2(T,T),
    dim3(T,T,T)
}
```

### `src/crates/Tensors/src/error.rs`

- 1,282 bytes; 33 lines; SHA-256 `d2a8ae2ca7f4185dde5d3de12319a691cd9edcf1e50e4b0694622f61bd478f27`.

```rust
use std::{error::Error, fmt};
use Utilities::device::Device::Device;

#[derive(Debug)]
pub enum TensorError {
    ShapeMismatch { op: &'static str, lhs: Vec<usize>, rhs: Vec<usize> },
    InvalidShape(String),
    InvalidDim { dim: isize, ndim: usize },
    DeviceMismatch { lhs: Device, rhs: Device },
    Unsupported(String),
    Cuda(String),
    Custom(String)
}

pub type TensorResult<T> = std::result::Result<T, TensorError>;
pub type Result<T> = std::result::Result<T, TensorError>;

impl Error for TensorError {}

impl fmt::Display for TensorError {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            TensorError::ShapeMismatch { op, lhs, rhs } => {write!(f, "Shape mismatch for `{op}`, {lhs:?} != {rhs:?}")}
            TensorError::InvalidShape(s) => write!(f, "Invalid shape: {s}"),
            TensorError::InvalidDim { dim, ndim } => {write!(f, "Dim {dim} not present for tensor with {ndim} dims")}
            TensorError::DeviceMismatch { lhs, rhs } => {write!(f, "Device mismatch: {lhs} != {rhs}")}
            TensorError::Unsupported(s) => write!(f, "Unsupported: {s}"),
            TensorError::Cuda(s) => write!(f, "Cuda error: {s}"),
            TensorError::Custom(s) => write!(f, "Error: {s}"),
        }
    }
}

```

### `src/crates/Tensors/src/layout.rs`

- 9,846 bytes; 264 lines; SHA-256 `f4bdbd68024786cf1ca8b147d2d3855f78d3efbfeb19f9d2330ba094f77f14f1`.

```rust
use crate::error::{TensorResult, TensorError};

#[derive(Clone, Debug, PartialEq, Eq)]
pub struct Layout {
    shape: Vec<usize>,
    strides: Vec<isize>,
    offset: usize,
}

/// Get strides array from shape for contigious block 
// eg : [3,4] -> [4,1] i.e to move in 1st dim we need to move by 4 mem blocks and to move in 2nd dim we need to move 1 mem block
pub fn contiguous_strides(shape: &[usize]) -> Vec<isize> {
    let mut strides = vec![0isize; shape.len()];
    let mut acc = 1isize;
    for i in (0..shape.len()).rev() {
        strides[i] = acc;
        acc *= shape[i].max(1) as isize;
    }
    strides
}

/// Handle the -tve indexing in dims
pub fn normalize_dim(dim: isize, ndim: usize) -> TensorResult<usize> {
    let n = ndim as isize;
    if dim >= -n && dim < n {
        Ok(if dim < 0 { (dim + n) as usize } else { dim as usize })
    } else {
        Err(TensorError::InvalidDim { dim, ndim })
    }
}

/// Like normalize_dim but allows dim = ndim for unsqueeze op
pub fn normalize_dim_inclusive(dim: isize, ndim: usize) -> TensorResult<usize> {
    let n = ndim as isize + 1;
    if dim >= -n && dim < n {
        Ok(if dim < 0 { (dim + n) as usize } else { dim as usize })
    } else {
        Err(TensorError::InvalidDim { dim, ndim })
    }
}

/// Tensor broadcasting during any ops 
pub fn broadcast_shapes(a: &[usize], b: &[usize]) -> TensorResult<Vec<usize>> {
    let n = a.len().max(b.len());
    let mut out = vec![0; n];
    let (la,lb) = (a.len(),b.len());
    for i in 0..n {
        // The extra dims are init to 1
        let da = if i < n - la { 1 } else { a[i - (n - la)] };
        let db = if i < n - lb { 1 } else { b[i - (n - lb)] };
        out[i] = if da == db || db == 1 {da} else if da == 1 {db} else {return Err(TensorError::ShapeMismatch {op: "Tensor broadcats",lhs: a.to_vec(),rhs: b.to_vec()});};
    }
    Ok(out)
}

impl Layout {
    
    /// Make a contigious layout
    pub fn contiguous(shape: &[usize]) -> Self {
        Layout { shape: shape.to_vec(), strides: contiguous_strides(shape), offset: 0 }
    }

    /// Make a Arbitrary layout
    pub fn new(shape: Vec<usize>, strides: Vec<isize>, offset: usize) -> TensorResult<Self> {
        if shape.len() != strides.len() {
            return Err(TensorError::InvalidShape(format!("Shape {:?} and Strides {:?} of diff dim",shape, strides)));
        }
        Ok(Layout { shape, strides, offset })
    }
    /// Get layout shape
    pub fn shape(&self) -> &[usize] { &self.shape }
    /// Get layout strides 
    pub fn strides(&self) -> &[isize] { &self.strides }
    /// Get layout offset 
    pub fn offset(&self) -> usize { self.offset }
    /// Get layout ndim 
    pub fn ndim(&self) -> usize { self.shape.len() }
    /// Get no of elem in a layout  
    pub fn numel(&self) -> usize { self.shape.iter().product() }

    /// Check if a layout is contigious
    pub fn is_contiguous(&self) -> bool {
        let mut expected = 1isize;
        for (&s, &st) in self.shape.iter().zip(&self.strides).rev() {
            if s != 1 && st != expected {
                return false;
            }
            expected *= s as isize;
        }
        true
    }

    /// Reshape a layout
    pub fn reshape(&self, new_shape: &[usize]) -> TensorResult<Layout> {
        if new_shape.iter().product::<usize>() != self.numel() {
            return Err(TensorError::InvalidShape(format!("Inconsistent layout {:?} cannot reshape into {:?}",self.shape, new_shape)));
        }
        if !self.is_contiguous() {
            return Err(TensorError::InvalidShape("Non-Contigious layout, for reshape continous is required".into()));
        }
        Ok(Layout { shape: new_shape.to_vec(), strides: contiguous_strides(new_shape), offset: self.offset })
    }


    /// Takes a 0 indexed array containing all elems till n-1
    /// And then based on the value at that idx convertes the shape[idx] and layout[idx] to shape[dims[idx]] and layout[dims[idx]]
    /// Reorders layout shape and strides based on dims provided
    pub fn permute(&self, dims: &[usize]) -> TensorResult<Layout> {
        let n = self.ndim();
        let mut seen = vec![false; n];
        if dims.len() != n || dims.iter().any(|&d| d >= n || std::mem::replace(&mut seen[d], true)) {
            return Err(TensorError::InvalidShape(format!("{:?} is not a permutation of 0..{}", dims, n)));
        }
        Ok(Layout {shape: dims.iter().map(|&d| self.shape[d]).collect(),strides: dims.iter().map(|&d| self.strides[d]).collect(),offset: self.offset})
    }

    /// Transpose along d0  and d1
    pub fn transpose(&self, d0: usize, d1: usize) -> TensorResult<Layout> {
        let mut dims: Vec<usize> = (0..self.ndim()).collect();
        if d0 >= dims.len() || d1 >= dims.len() {
            return Err(TensorError::InvalidDim { dim: d0.max(d1) as isize, ndim: self.ndim() });
        }
        dims.swap(d0, d1);
        self.permute(&dims)
    }

    /// Creates a new reshaped Layout according to target shape
    pub fn broadcast_to(&self, target: &[usize]) -> TensorResult<Layout> {
        let (n,nd) = (target.len(),self.ndim());
        if n < nd { return Err(TensorError::ShapeMismatch { op: "Broadcast to", lhs: self.shape.clone(), rhs: target.to_vec() });}
        let extra = n - nd;
        let mut strides = vec![0isize; n];
        for i in 0..n {
            if i < extra {
                strides[i] = 0;
            }else{
                let (s, st) = (self.shape[i - extra], self.strides[i - extra]);
                if s == target[i] {
                    strides[i] = st;
                } else if s == 1 {
                    strides[i] = 0; // shape == 1 means no stride
                } else {
                    return Err(TensorError::ShapeMismatch { op: "Broadcast to", lhs: self.shape.clone(), rhs: target.to_vec() });
                }
            }
        }
        Ok(Layout { shape: target.to_vec(), strides, offset: self.offset })
    }

    /// Slice along dim, from st to st+l
    pub fn narrow(&self, dim: usize, st: usize, l: usize) -> TensorResult<Layout> {
        if dim >= self.ndim() || st > self.shape[dim] || l > self.shape[dim] - st { return Err(TensorError::InvalidShape(format!("Narrow(dim={dim}, start={st}, len={l}) out of bounds for {:?}",self.shape))); }
        let mut out = self.clone();
        out.shape[dim] = l;
        if l > 0 {
            out.offset = (self.offset as isize + st as isize * self.strides[dim]) as usize;
        }
        Ok(out)
    }

    /// From the selected dim take the index th elem and remove that dim 
    /// eg : dim= 3 x 2 x 4  we so select(2,1) we are doing is selecting 2nd dim i.e [,,4] and from this array remove the 1st elem in the dim i.e 4th dim willl have 0,2,3 since 1th elem from that dim is removed
    pub fn select(&self, dim: usize, index: usize) -> TensorResult<Layout> {
        let mut l = self.narrow(dim, index, 1)?;
        l.shape.remove(dim);
        l.strides.remove(dim);
        Ok(l)
    }

    /// Adds a new dim with size 1
    pub fn unsqueeze(&self, dim: usize) -> Layout {
        let mut out = self.clone();
        let st = if dim < out.ndim() { out.strides[dim] * out.shape[dim] as isize } else { 1 };
        out.shape.insert(dim, 1);
        out.strides.insert(dim, st);
        out
    }

    /// Removes the dim if dim have a singular elem
    pub fn squeeze(&self, dim: usize) -> TensorResult<Layout> {
        if dim >= self.ndim() || self.shape[dim] != 1 { return Err(TensorError::InvalidShape(format!("Cannot squeeze dim:{dim} of {:?}", self.shape)));}
        let mut out = self.clone();
        out.shape.remove(dim);
        out.strides.remove(dim);
        Ok(out)
    }

    /// Reverse iteration view of dim by altering strides in retunred layout
    pub fn flip(&self, dim: usize) -> TensorResult<Layout> {
        if dim >= self.ndim() { return Err(TensorError::InvalidDim { dim: dim as isize, ndim: self.ndim() });}
        let mut out = self.clone();
        // Offset is last elem of the dim
        if self.shape[dim] > 0 {
            out.offset = (self.offset as isize + (self.shape[dim] as isize - 1) * self.strides[dim]) as usize;
        }
        // negative stride to iter along dim in rev
        out.strides[dim] = -self.strides[dim];
        Ok(out)
    }
    
    pub fn offsets(&self) -> StridedIter {
        StridedIter {shape: self.shape.clone(),strides: self.strides.clone(),idx: vec![0; self.shape.len()],cur: self.offset as isize,rem: self.numel()}
    }
}

pub struct StridedIter {
    shape: Vec<usize>,
    strides: Vec<isize>,
    idx: Vec<usize>,
    cur: isize,
    rem: usize,
}

impl Iterator for StridedIter {
    type Item = usize;
    // Multi dimension iterator logic made using AI
    fn next(&mut self) -> Option<usize> {
        if self.rem == 0 {
            return None;
        }
        let out = self.cur as usize;
        self.rem -= 1;
        for d in (0..self.shape.len()).rev() {
            self.idx[d] += 1;
            self.cur += self.strides[d];
            if self.idx[d] < self.shape[d] {
                break;
            }
            self.cur -= self.strides[d] * self.shape[d] as isize;
            self.idx[d] = 0;
        }
        Some(out)
    }

    fn all<F>(&mut self,mut f: F) -> bool
    where
        Self: Sized,
        F: FnMut(Self::Item) -> bool,
    {
        while let Some(z) = self.next(){
            if !f(z){
                return false
            }
        }
        return true
    }

    fn any<F>(&mut self,mut f: F) -> bool
    where
        Self: Sized,
        F: FnMut(Self::Item) -> bool,
    {
        while let Some(z) = self.next(){
            if f(z){
                return true 
            }
        }
        return false 
    }

    fn size_hint(&self) -> (usize, Option<usize>) {
        (self.rem, Some(self.rem))
    }
}
```

### `src/crates/Tensors/src/lib.rs`

- 230 bytes; 13 lines; SHA-256 `32b35a9852af4f41189c8ccc13945d192824811ded14f9d5a3c71a548314c676`.

```rust
pub mod display;
pub mod dtype;
pub mod error;
pub mod tensor;
pub mod storage;
pub mod layout;
pub mod par;
pub mod ops_elementwise;
pub mod ops_linalg;
pub mod ops_stats;
#[cfg(feature = "cuda")]
pub mod cuda;
pub mod autograd;
```

### `src/crates/Tensors/src/ops_elementwise.rs`

- 17,924 bytes; 450 lines; SHA-256 `18563f2335aa4d6b008fd249a41a976e51d4bd3a1a34b2e50d086b1876d6cea8`.

```rust
use crate::dtype::{Element, Float};
use crate::error::{TensorResult, TensorError};
use crate::layout::broadcast_shapes;
use crate::par;
use crate::storage::Storage;
use crate::tensor::Tensor;
use std::ops::{Add, Div, Mul, Neg, Sub};

/// OP codes in CUDA kernels
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum UnaryOp { Neg, Abs, Exp, Ln, Sqrt, Sin, Cos, Tanh, Sigmoid, Relu, Recip, Square, Gelu, Floor, Ceil }

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum BinaryOp { Add, Sub, Mul, Div, Max, Min, Eq, Neq, Gt, Lt, Ge, Le, Pow }

impl<T: Element> Tensor<T> {

    /// Apply Unary op on tensors
    pub fn unary_with(&self, _op: UnaryOp, f: impl Fn(T) -> T + Sync + Send) -> TensorResult<Self> {
        match &*self.storage {
            Storage::Cpu(_) => self.map(f),
            #[cfg(feature = "cuda")]
            Storage::Cuda(_) => crate::cuda::unary(self, _op),
        }
    }

    /// Apply binary op using zipped tensors
    pub fn zip_with(&self, rhs: &Self, _op: BinaryOp, f: impl Fn(T, T) -> T + Sync + Send) -> TensorResult<Self> {
        self.same_device(rhs)?;
        let out_shape = broadcast_shapes(self.shape(), rhs.shape())?;
        match (&*self.storage, &*rhs.storage) {
            (Storage::Cpu(a), Storage::Cpu(b)) => {
                let data: Vec<T> = if self.shape() == rhs.shape() && self.is_contiguous() && rhs.is_contiguous() {
                    let (n, oa, ob) = (self.numel(), self.offset(), rhs.offset());
                    par::zip_slices(&a[oa..oa + n], &b[ob..ob + n], |&x, &y| f(x, y))
                } else {
                    let la = self.layout.broadcast_to(&out_shape)?;
                    let lb = rhs.layout.broadcast_to(&out_shape)?;
                    la.offsets().zip(lb.offsets()).map(|(i, j)| f(a[i], b[j])).collect()
                };
                Tensor::from_vec(data, &out_shape)
            }
            #[cfg(feature = "cuda")]
            (Storage::Cuda(_), Storage::Cuda(_)) => crate::cuda::binary(self, rhs, _op, &out_shape),
            #[cfg(feature = "cuda")]
            _ => Err(TensorError::DeviceMismatch { lhs: self.device(), rhs: rhs.device() }),
        }
    }

    /// Apply binary Scalar Op
    pub fn scalar_op(&self, v: T, op: BinaryOp, f: impl Fn(T, T) -> T + Sync + Send) -> TensorResult<Self> {
        match &*self.storage {
            Storage::Cpu(_) => self.map(move |x| f(x, v)),
            #[cfg(feature = "cuda")]
            Storage::Cuda(_) => crate::cuda::scalar_op(self, v, op as i32),
        }
    }
    

    /// No of elems
    pub fn count(&self) -> usize{ self.numel()}

    /// Element wise Negation 
    pub fn neg(&self) -> TensorResult<Self> { 
        self.unary_with(UnaryOp::Neg, |x| -x) 
    }

    /// Element wise Absolute
    pub fn abs(&self) -> TensorResult<Self> { self.unary_with(
        UnaryOp::Abs, |x| Element::abs(x)) 
    }

    /// Element wise Square 
    pub fn square(&self) -> TensorResult<Self> { 
        self.unary_with(UnaryOp::Square, |x| x * x) 
    }

    /// Element wise clamping 
    pub fn clamp(&self, lo: T, hi: T) -> TensorResult<Self> {
        match &*self.storage {
            Storage::Cpu(_) => self.map(|t| t.map(|x| if x < lo { lo } else if x > hi { hi } else { x })),
            #[cfg(feature = "cuda")]
            Storage::Cuda(_) => crate::cuda::clamp(self, lo, hi),
        }
    }

    /// Element wise Addition 
    pub fn add(&self, rhs: &Self) -> TensorResult<Self> { 
        self.zip_with(rhs, BinaryOp::Add, |a, b| a + b) 
    }

    /// Element wise Subtraction 
    pub fn sub(&self, rhs: &Self) -> TensorResult<Self> { 
        self.zip_with(rhs, BinaryOp::Sub, |a, b| a - b) 
    }

    /// Element wise multiplication 
    pub fn mul(&self, rhs: &Self) -> TensorResult<Self> { 
        self.zip_with(rhs, BinaryOp::Mul, |a, b| a * b) 
    }

    /// Element wise division
    pub fn div(&self, rhs: &Self) -> TensorResult<Self> { 
        self.zip_with(rhs, BinaryOp::Div, |a, b| a / b) 
    }

    /// Element wise max
    pub fn maximum(&self, rhs: &Self) -> TensorResult<Self> {
        self.zip_with(rhs, BinaryOp::Max, |a, b| if a > b { a } else { b })
    }

    /// Element wise min
    pub fn minimum(&self, rhs: &Self) -> TensorResult<Self> {
        self.zip_with(rhs, BinaryOp::Min, |a, b| if a < b { a } else { b })
    }

    /// Element wise relu 
    pub fn relu(&self) -> TensorResult<Self> {
        self.unary_with(UnaryOp::Relu, |x| if x > T::zero() { x } else { T::zero() })
    }

    /// Thresholding for floating point eq comparisons
    pub fn thresh_eq_t(&self,rhs: &Self,thresh: Option<T>) -> TensorResult<Self>{
        self.zip_with(rhs, BinaryOp::Eq, |a, b| if (a-b).abs() <= thresh.unwrap_or(T::from_f64(0.01)) { T::one() } else { T::zero() })
    }

    /// Thresholding for floating point neq comparisons
    pub fn thresh_neq_t(&self,rhs: &Self,thresh: Option<T>) -> TensorResult<Self>{
        self.zip_with(rhs, BinaryOp::Neq, |a, b| if (a-b).abs() > thresh.unwrap_or(T::from_f64(0.01)) { T::one() } else { T::zero() })
    }

    /// Equals to 
    pub fn eq_t(&self, rhs: &Self) -> TensorResult<Self> {
        self.zip_with(rhs, BinaryOp::Eq, |a, b| if a == b { T::one() } else { T::zero() })
    }

    /// Not Equals to 
    pub fn neq_t(&self, rhs: &Self) -> TensorResult<Self> {
        self.zip_with(rhs, BinaryOp::Neq, |a, b| if a != b { T::one() } else { T::zero() })
    }

    /// Greater than 
    pub fn gt(&self, rhs: &Self) -> TensorResult<Self> {
        self.zip_with(rhs, BinaryOp::Gt, |a, b| if a > b { T::one() } else { T::zero() })
    }
    
    /// Less than 
    pub fn lt(&self, rhs: &Self) -> TensorResult<Self> {
        self.zip_with(rhs, BinaryOp::Lt, |a, b| if a < b { T::one() } else { T::zero() })
    }

    /// Greater than equal to  
    pub fn ge(&self, rhs: &Self) -> TensorResult<Self> {
        self.zip_with(rhs, BinaryOp::Ge, |a, b| if a >= b { T::one() } else { T::zero() })
    }

    /// Less than equal to 
    pub fn le(&self, rhs: &Self) -> TensorResult<Self> {
        self.zip_with(rhs, BinaryOp::Le, |a, b| if a <= b { T::one() } else { T::zero() })
    }

    /// Scaler Addition 
    pub fn add_scalar(&self, v: T) -> TensorResult<Self> {
        self.scalar_op(v, BinaryOp::Add, |a, b| a + b) 
    }

    /// Scaler Subtraction 
    pub fn sub_scalar(&self, v: T) -> TensorResult<Self> {
        self.scalar_op(v, BinaryOp::Sub, |a, b| a - b) 
    }

    /// Scaler Multiplication 
    pub fn mul_scalar(&self, v: T) -> TensorResult<Self> {
        self.scalar_op(v, BinaryOp::Mul, |a, b| a * b) 
    }

    /// Scaler division
    pub fn div_scalar(&self, v: T) -> TensorResult<Self> {
        self.scalar_op(v, BinaryOp::Div, |a, b| a / b) 
    }
    
    /// Map a and b to same shape and based on elem of self if not like zero use elem from z,else elem from y
    pub fn where_cond(&self, a: &Self, b: &Self) -> TensorResult<Self> {
        self.same_device(a)?;
        self.same_device(b)?;
        let shape = broadcast_shapes(&broadcast_shapes(self.shape(), a.shape())?, b.shape())?;
        match (&*self.storage, &*a.storage, &*b.storage) {
            (Storage::Cpu(_), Storage::Cpu(_), Storage::Cpu(_)) => {
                let m = self.broadcast_to(&shape)?.to_vec()?;
                let x = a.broadcast_to(&shape)?.to_vec()?;
                let y = b.broadcast_to(&shape)?.to_vec()?;
                let out: Vec<T> = (0..m.len()).map(|i| if m[i] != T::zero() { x[i] } else { y[i] }).collect();
                Tensor::from_vec(out, &shape)?.to_device(self.device())
            }
            #[cfg(feature = "cuda")]
            (Storage::Cuda(_), Storage::Cuda(_), Storage::Cuda(_)) => crate::cuda::where_cond(self, a, b, &shape),
            #[cfg(feature = "cuda")]
            _ => Err(TensorError::DeviceMismatch { lhs: self.device(), rhs: a.device() }),
        }
    }

    fn _tri(&self, diagonal: isize, lower: bool) -> TensorResult<Self> {
        let l = self.ndim();
        if l < 2 { return Err(TensorError::InvalidShape("Tri need atleast 2 dims".into()));}
        let (r, c) = (self.shape()[l - 2], self.shape()[l - 1]);
        let mask = Tensor::from_fn(&[r, c], |ix| {
            let (i, j) = (ix[0] as isize, ix[1] as isize);
            if (lower && j - i <= diagonal) || (!lower && j - i >= diagonal) { T::one() } else { T::zero() }
        }).to_device(self.device())?;
        mask.where_cond(self, &self.zeros_like())
    }

    /// Lower triangle below shifted diagonal [0 to get normal]
    pub fn tril(&self, diagonal: isize) -> TensorResult<Self> { self._tri(diagonal, true) }

    /// Lower trinagle below diagonal
    pub fn lower_triangle(&self) -> TensorResult<Self> { self._tri(0, true) }

    /// Upper triangle above shifted diagonal [0 to get normal]
    pub fn triu(&self, diagonal: isize) -> TensorResult<Self> { self._tri(diagonal, false) }

    /// Upper trinagle above diagonal
    pub fn upper_triangle(&self) -> TensorResult<Self> { self._tri(0, false) }

    fn _tri_alt(&self, diagonal: isize, lower: bool) -> TensorResult<Self> {
        let l = self.ndim();
        if l < 2 { return Err(TensorError::InvalidShape("Tri need atleast 2 dims".into()));}
        let (r, c) = (self.shape()[l - 2], self.shape()[l - 1]);
        let mask = Tensor::from_fn(&[r, c], |ix| {
            let (i, j) = (ix[0] as isize, ix[1] as isize);
            let j_mask = (c as isize - 1) + diagonal - i;
            if (lower && j >= j_mask) || (!lower && j <= j_mask) {T::one()} else {T::zero()}
        }).to_device(self.device())?;
        mask.where_cond(self, &self.zeros_like())
    }

    /// Internal helper
    fn logic_reduce(&self,f: impl FnMut(T) -> bool,all:bool) -> TensorResult<bool>{
        let k = self.to_vec()?;
        if all{
            Ok(k.into_iter().all(f))
        }else{
            Ok(k.into_iter().any(f))
        }
    }

    /// Applies All on Tensor
    pub fn all(&self,f: impl FnMut(T) -> bool) -> TensorResult<bool>{self.logic_reduce(f, true)}

    /// Applies Any on Tensor
    pub fn any(&self,f: impl FnMut(T) -> bool) -> TensorResult<bool>{self.logic_reduce(f, false)}


    /// Lower triangle below shifted alternate diagonal [0 to get normal]
    pub fn alt_tril(&self, diagonal: isize) -> TensorResult<Self> { self._tri_alt(diagonal, true) }

    /// Lower triangle below alternate diagonal
    pub fn alt_lower_triangle(&self) -> TensorResult<Self> { self._tri_alt(0, true) }

    /// Upper triangle above shifted alternate diagonal [0 to get normal]
    pub fn alt_triu(&self, diagonal: isize) -> TensorResult<Self> { self._tri_alt(diagonal, false) }

    /// Upper triangle above alternate diagonal
    pub fn alt_upper_triangle(&self) -> TensorResult<Self> { self._tri_alt(0, false) }

}

impl<T: Float> Tensor<T> {

    /// Element wise exponential (e ^ elem)
    pub fn exp(&self) -> TensorResult<Self> { 
        self.unary_with(UnaryOp::Exp, |x| x.exp()) 
    }

    /// Element wise natural log (ln(elem))
    pub fn ln(&self) -> TensorResult<Self> { 
        self.unary_with(UnaryOp::Ln, |x| x.ln()) 
    }

    /// Element wise square root (sqrt(elem))
    pub fn sqrt(&self) -> TensorResult<Self> { 
        self.unary_with(UnaryOp::Sqrt, |x| x.sqrt()) 
    }

    /// Element wise sin (sin(elem))
    pub fn sin(&self) -> TensorResult<Self> {
        self.unary_with(UnaryOp::Sin, |x| x.sin()) 
    }

    /// Element wise cos (cos(elem))
    pub fn cos(&self) -> TensorResult<Self> {
        self.unary_with(UnaryOp::Cos, |x| x.cos()) 
    }

    /// Element wise tanh (tanh(elem))
    pub fn tanh(&self) -> TensorResult<Self> {
        self.unary_with(UnaryOp::Tanh, |x| x.tanh()) 
    }

    /// Element wise floor
    pub fn floor(&self) -> TensorResult<Self> {
        self.unary_with(UnaryOp::Floor, |x| x.floor()) 
    }

    /// Element wise ceil
    pub fn ceil(&self) -> TensorResult<Self> {
        self.unary_with(UnaryOp::Ceil, |x| x.ceil()) 
    }
    
    /// Element wise reciprocal
    pub fn recip(&self) -> TensorResult<Self> {
        self.unary_with(UnaryOp::Recip, |x| T::one() / x) 
    }

    /// Element wise sigmoid 
    pub fn sigmoid(&self) -> TensorResult<Self> {
        self.unary_with(UnaryOp::Sigmoid, |x| T::one() / (T::one() + (-x).exp()))
    }

    /// GELU using fast Tanh approximation
    pub fn gelu(&self) -> TensorResult<Self> {
        self.unary_with(UnaryOp::Gelu, |x| {
            let c = T::from_f64(0.7978845608028654);
            T::from_f64(0.5) * x * (T::one() + (c * (x + (T::from_f64(0.044715) * x * x * x))).tanh())
        })
    }

    /// Tanhshrink
    /// x - tanh(x)
    pub fn tanhshrink(&self) -> TensorResult<Self> { self.sub(&self.tanh()?)}


    /// Hardsigmoid
    /// clamp((x + 1)/2, 0, 1)
    pub fn hardsigmoid(&self) -> TensorResult<Self> { self.add(&self.ones_like().mul_scalar(T::from_f64(3.0))?)?.div_scalar(T::from_f64(6.0))?.clamp(T::zero(), T::one())}

    /// Hardtanh
    /// clamp(x,min,max)
    pub fn hardtanh(&self,min:T,max:T) -> TensorResult<Self>{self.clamp(min,max)}


    /// Hardshrink
    /// x < -lambda ? x :(x > lambda ? x: 0) 
    pub fn hardshrink(&self,lambda:T) -> TensorResult<Self> { 
       self.map(|x| if x.abs() > lambda { x }else{T::zero()}) 
    }

    /// Silu/Swish     
    /// x * sigmoid(x)
    pub fn silu(&self) -> TensorResult<Self> {self.mul(&self.sigmoid()?)}
    pub fn swish(&self) -> TensorResult<Self> {self.silu()}

    /// SELU
    /// λ * (x > 0 ? x : α(exp(x)-1))
    pub fn selu(&self,lambda:T,alpha:T) -> TensorResult<Self>{
        self.map(|x| if x > T::zero() { lambda * x } else { lambda * alpha * (x.exp() - T::one()) })
    }

    /// Softplus
    /// ln(1 + e^x)
    pub fn softplus(&self) -> TensorResult<Self>{Ok(self.ones_like().add(&self.exp()?).ln()?)}

    /// Softsign
    /// ln(1 + e^x)
    pub fn softsign(&self) -> TensorResult<Self>{ self.div(&self.ones_like().add(&self.abs()?)) }   

    /// Mish
    /// x * tanh(softplus(x))
    pub fn mish(&self) -> TensorResult<Self> { self.mul(&self.softplus()?.tanh()?)}

    /// Elu
    /// if x > 0 ? x : alpha * (e^x - 1)
    pub fn elu(&self,alpha:T) -> TensorResult<Self>{ self.map(|x| if x > T::zero() { x } else { alpha * (x.exp() - T::one()) })}

    /// Heavside
    /// if x >= 0 ? 1 : 0
    pub fn heavside(&self) -> TensorResult<Self>{ self.map(|x| if x >= T::zero() { T::one() } else { T::zero() })}

    /// Leaky Relu
    pub fn lrelu(&self, alpha: T) -> TensorResult<Self> { self.unary_with(UnaryOp::Relu, |x| if x > T::zero() { x } else { alpha * x })}

    /// Element wise power using two arrays A(a1,a2,..an) and B(b1,b2,..bn)  -> C(a1^b1,a2^b2,..an^bn)
    pub fn pow(&self, rhs: &Self) -> TensorResult<Self> { self.zip_with(rhs, BinaryOp::Pow, |a, b| a.powf(b)) }

    /// Element wise power using floating point exponent
    pub fn powf(&self, e: T) -> TensorResult<Self> { self.scalar_op(e, BinaryOp::Pow, |a, b| a.powf(b)) }

    /// Element wise power using integer exponent
    pub fn powi32(&self, n: i32) -> TensorResult<Self> { self.powf(T::from_f64(n as f64)) }
    pub fn powi64(&self, n: i64) -> TensorResult<Self> { self.powf(T::from_f64(n as f64)) }

    /// Element wise sign of each comp in vector
    pub fn sign(&self) -> TensorResult<Self> { self.map(T::sign) }
    



}

macro_rules! impl_bin_ops {
    ($tr:ident, $m:ident) => {
        impl<T: Element> $tr<&Tensor<T>> for &Tensor<T> {
            type Output = Tensor<T>;
            fn $m(self, rhs: &Tensor<T>) -> Tensor<T> { Tensor::$m(self, rhs).expect(concat!("Tensor ", stringify!($m), " failed")) }
        }
        impl<T: Element> $tr<Tensor<T>> for Tensor<T> {
            type Output = Tensor<T>;
            fn $m(self, rhs: Tensor<T>) -> Tensor<T> { Tensor::$m(&self, &rhs).expect(concat!("Tensor ", stringify!($m), " failed")) }
        }
        impl<T: Element> $tr<&Tensor<T>> for Tensor<T> {
            type Output = Tensor<T>;
            fn $m(self, rhs: &Tensor<T>) -> Tensor<T> { Tensor::$m(&self, rhs).expect(concat!("Tensor ", stringify!($m), " failed")) }
        }
        impl<T: Element> $tr<Tensor<T>> for &Tensor<T> {
            type Output = Tensor<T>;
            fn $m(self, rhs: Tensor<T>) -> Tensor<T> { Tensor::$m(self, &rhs).expect(concat!("Tensor ", stringify!($m), " failed")) }
        }
    };
}
impl_bin_ops!(Add, add);
impl_bin_ops!(Sub, sub);
impl_bin_ops!(Mul, mul);
impl_bin_ops!(Div, div);

macro_rules! impl_scalar_ops {
    ($t:ty) => {
        impl Add<$t> for &Tensor<$t> { type Output = Tensor<$t>; fn add(self, v: $t) -> Tensor<$t> { self.add_scalar(v).unwrap() } }
        impl Sub<$t> for &Tensor<$t> { type Output = Tensor<$t>; fn sub(self, v: $t) -> Tensor<$t> { self.sub_scalar(v).unwrap() } }
        impl Mul<$t> for &Tensor<$t> { type Output = Tensor<$t>; fn mul(self, v: $t) -> Tensor<$t> { self.mul_scalar(v).unwrap() } }
        impl Div<$t> for &Tensor<$t> { type Output = Tensor<$t>; fn div(self, v: $t) -> Tensor<$t> { self.div_scalar(v).unwrap() } }
        impl Add<$t> for Tensor<$t> { type Output = Tensor<$t>; fn add(self, v: $t) -> Tensor<$t> { self.add_scalar(v).unwrap() } }
        impl Sub<$t> for Tensor<$t> { type Output = Tensor<$t>; fn sub(self, v: $t) -> Tensor<$t> { self.sub_scalar(v).unwrap() } }
        impl Mul<$t> for Tensor<$t> { type Output = Tensor<$t>; fn mul(self, v: $t) -> Tensor<$t> { self.mul_scalar(v).unwrap() } }
        impl Div<$t> for Tensor<$t> { type Output = Tensor<$t>; fn div(self, v: $t) -> Tensor<$t> { self.div_scalar(v).unwrap() } }
    };
}
impl_scalar_ops!(f32);
impl_scalar_ops!(f64);
impl_scalar_ops!(i32);
impl_scalar_ops!(i64);

impl<T: Element> Neg for &Tensor<T> {
    type Output = Tensor<T>;
    fn neg(self) -> Tensor<T> { Tensor::neg(self).expect("Tensor neg failed") }
}

impl<T: Element> Neg for Tensor<T> {
    type Output = Tensor<T>;
    fn neg(self) -> Tensor<T> { Tensor::neg(&self).expect("Tensor neg failed") }
}
```

### `src/crates/Tensors/src/ops_linalg.rs`

- 33,357 bytes; 616 lines; SHA-256 `0919a3c9d4e7cf8ff8b67cce1ab955613a78c666772944f46198db399b94b320`.

```rust
use std::f32;

#[allow(non_snake_case,non_camel_case_types,dead_code)]
use crate::dtype::{Element, Float};
use crate::error::{TensorResult, TensorError};
#[cfg(feature = "cuda")]
use crate::layout::normalize_dim;
use crate::layout::{broadcast_shapes, Layout};
use crate::par;
use crate::storage::Storage;
use crate::tensor::Tensor;

impl<T: Element> Tensor<T> {

    /// Convolve NCHW input with OIHW kernel
    pub fn conv2d(&self, weight: &Self, bias: Option<&Self>, stride: (usize, usize), padding: (usize, usize)) -> TensorResult<Self> {
        self.same_device(weight)?;
        if let Some(b) = bias { self.same_device(b)?; }
        if self.ndim() != 4 || weight.ndim() != 4 || stride.0 == 0 || stride.1 == 0 { return Err(TensorError::InvalidShape("Conv2d expects NCHW input, OIHW weights, and positive strides".into())); }
        let (n, c, h, w) = (self.shape()[0], self.shape()[1], self.shape()[2], self.shape()[3]);
        let (oc, wc, kh, kw) = (weight.shape()[0], weight.shape()[1], weight.shape()[2], weight.shape()[3]);
        if c != wc { return Err(TensorError::ShapeMismatch { op: "Conv2d channels", lhs: self.shape().to_vec(), rhs: weight.shape().to_vec() }); }
        if kh == 0 || kw == 0 || h + 2 * padding.0 < kh || w + 2 * padding.1 < kw { return Err(TensorError::InvalidShape("Conv2d kernel doesnt fit padded input".into())); }
        if let Some(b) = bias { if b.numel() != oc { return Err(TensorError::ShapeMismatch { op: "conv2d bias", lhs: vec![oc], rhs: b.shape().to_vec() }); } }
        let (oh, ow) = ((h + 2 * padding.0 - kh) / stride.0 + 1, (w + 2 * padding.1 - kw) / stride.1 + 1);
        #[cfg(feature = "cuda")]
        if matches!(&*self.storage, Storage::Cuda(_)) {
            return crate::cuda::conv2d(self, weight, bias, stride, padding);
        }
        self.via_host(|x| {
            let xv = x.compact()?.to_vec()?;
            let wv = weight.cpu()?.compact()?.to_vec()?;
            let bv = bias.map(|b| b.cpu()?.compact()?.to_vec()).transpose()?;
            let out = par::map_range(n * oc * oh * ow, |q| {
                let (ox,oy) = (q % ow,q / ow % oh);
                let out_c = (q / (ow * oh)) % oc;
                let btch = q / (ow * oh * oc);
                let mut sum = bv.as_ref().map_or(T::zero(), |b| b[out_c]);
                for in_c in 0..c { 
                    for ky in 0..kh {
                        let iy = oy as isize * stride.0 as isize + ky as isize - padding.0 as isize;
                        if iy < 0 || iy >= h as isize { continue; }
                        for kx in 0..kw {
                            let ix = ox as isize * stride.1 as isize + kx as isize - padding.1 as isize;
                            if ix < 0 || ix >= w as isize { continue; }
                            sum += xv[((btch * c + in_c) * h + iy as usize) * w + ix as usize] * wv[((out_c * c + in_c) * kh + ky) * kw + kx];
                        }
                    }
                }
                sum
            });
            Tensor::from_vec(out, &[n, oc, oh, ow])
        })
    }

    // Used AI to generate
    pub fn conv_transpose2d(&self,weight: &Self,stride: (usize, usize),padding: (usize, usize)) -> TensorResult<Self> {
        self.same_device(weight)?;
        if self.ndim() != 4 || weight.ndim() != 4 || stride.0 == 0 || stride.1 == 0 { return Err(TensorError::InvalidShape("ConvTranspose2d expects NCHW input, IOHW weights, and positive strides".into())); }
        let (n,ic,h,w) = (self.shape()[0],self.shape()[1],self.shape()[2],self.shape()[3]);
        let (wc,oc,kh,kw) = (weight.shape()[0],weight.shape()[1],weight.shape()[2],weight.shape()[3]);
        if ic != wc || h == 0 || w == 0 || kh == 0 || kw == 0 { return Err(TensorError::ShapeMismatch {op: "ConvTranspose2d channels",lhs: self.shape().to_vec(),rhs: weight.shape().to_vec()}); }
        let oh = (h - 1) * stride.0 + kh;
        let ow = (w - 1) * stride.1 + kw;
        if 2 * padding.0 >= oh || 2 * padding.1 >= ow { return Err(TensorError::InvalidShape("ConvTranspose2d padding removes the output".into())); }
        let (oh,ow) = (oh - 2 * padding.0,ow - 2 * padding.1);
        #[cfg(feature = "cuda")]
        if matches!(&*self.storage, Storage::Cuda(_)) {
            return crate::cuda::conv_transpose2d(self, weight, stride, padding);
        }
        self.via_host(|x| {
            let xv = x.compact()?.to_vec()?;
            let wv = weight.cpu()?.compact()?.to_vec()?;
            let out = par::map_range(n * oc * oh * ow, |q| {
                let ox = q % ow;
                let oy = q / ow % oh;
                let out_c = q / (ow * oh) % oc;
                let batch = q / (ow * oh * oc);
                let mut sum = T::zero();
                for in_c in 0..ic { for ky in 0..kh {
                    let iy_num = oy as isize + padding.0 as isize - ky as isize;
                    if iy_num < 0 || iy_num as usize % stride.0 != 0 { continue; }
                    let iy = iy_num as usize / stride.0;
                    if iy >= h { continue; }
                    for kx in 0..kw {
                        let ix_num = ox as isize + padding.1 as isize - kx as isize;
                        if ix_num < 0 || ix_num as usize % stride.1 != 0 { continue; }
                        let ix = ix_num as usize / stride.1;
                        if ix < w { sum += xv[((batch * ic + in_c) * h + iy) * w + ix] * wv[((in_c * oc + out_c) * kh + ky) * kw + kx]; }
                    }
                }}
                sum
            });
            Tensor::from_vec(out,&[n,oc,oh,ow])
        })
    }

    // Used AI to generate
    pub fn conv_transpose2d_backward(&self,weight: &Self,output_gradient: &Self,stride: (usize, usize),padding: (usize, usize)) -> TensorResult<(Self,Self,Self)> {
        self.same_device(weight)?;
        self.same_device(output_gradient)?;
        if self.ndim() != 4 || weight.ndim() != 4 || output_gradient.ndim() != 4 || stride.0 == 0 || stride.1 == 0 { return Err(TensorError::InvalidShape("ConvTranspose2d backward expects rank 4 tensors and positive strides".into())); }
        let (n,ic,h,w) = (self.shape()[0],self.shape()[1],self.shape()[2],self.shape()[3]);
        let (wc,oc,kh,kw) = (weight.shape()[0],weight.shape()[1],weight.shape()[2],weight.shape()[3]);
        if h == 0 || w == 0 || kh == 0 || kw == 0 { return Err(TensorError::InvalidShape("ConvTranspose2d backward expects nonempty spatial dimensions".into())); }
        let (oh,ow) = ((h - 1) * stride.0 + kh - 2 * padding.0,(w - 1) * stride.1 + kw - 2 * padding.1);
        if ic != wc || output_gradient.shape() != [n,oc,oh,ow] { return Err(TensorError::ShapeMismatch {op: "ConvTranspose2d backward gradient",lhs: vec![n,oc,oh,ow],rhs: output_gradient.shape().to_vec()}); }
        #[cfg(feature = "cuda")]
        if matches!(&*self.storage, Storage::Cuda(_)) {
            return crate::cuda::conv_transpose2d_backward(self, weight, output_gradient, stride, padding);
        }
        let xv = self.cpu()?.compact()?.to_vec()?;
        let wv = weight.cpu()?.compact()?.to_vec()?;
        let gv = output_gradient.cpu()?.compact()?.to_vec()?;
        let dx = par::map_range(n * ic * h * w, |flat| {
            let ix = flat % w;
            let iy = flat / w % h;
            let in_c = flat / (w * h) % ic;
            let batch = flat / (w * h * ic);
            let mut sum = T::zero();
            for out_c in 0..oc { for ky in 0..kh {
                let oy = iy as isize * stride.0 as isize - padding.0 as isize + ky as isize;
                if oy < 0 || oy >= oh as isize { continue; }
                for kx in 0..kw {
                    let ox = ix as isize * stride.1 as isize - padding.1 as isize + kx as isize;
                    if ox >= 0 && ox < ow as isize { sum += gv[((batch * oc + out_c) * oh + oy as usize) * ow + ox as usize] * wv[((in_c * oc + out_c) * kh + ky) * kw + kx]; }
                }
            }}
            sum
        });
        let dw = par::map_range(ic * oc * kh * kw, |flat| {
            let kx = flat % kw;
            let ky = flat / kw % kh;
            let out_c = flat / (kw * kh) % oc;
            let in_c = flat / (kw * kh * oc);
            let mut sum = T::zero();
            for batch in 0..n { for iy in 0..h {
                let oy = iy as isize * stride.0 as isize - padding.0 as isize + ky as isize;
                if oy < 0 || oy >= oh as isize { continue; }
                for ix in 0..w {
                    let ox = ix as isize * stride.1 as isize - padding.1 as isize + kx as isize;
                    if ox >= 0 && ox < ow as isize { sum += xv[((batch * ic + in_c) * h + iy) * w + ix] * gv[((batch * oc + out_c) * oh + oy as usize) * ow + ox as usize]; }
                }
            }}
            sum
        });
        let db = par::map_range(oc, |out_c| {
            let mut sum = T::zero();
            for batch in 0..n { for oy in 0..oh { for ox in 0..ow { sum += gv[((batch * oc + out_c) * oh + oy) * ow + ox]; }}}
            sum
        });
        Ok((Self::from_vec(dx,&[n,ic,h,w])?.to_device(self.device())?,Self::from_vec(dw,&[ic,oc,kh,kw])?.to_device(self.device())?,Self::from_vec(db,&[1,oc,1,1])?.to_device(self.device())?))
    }

    /// Return grads for input, OIHW filters
    // Completely generated by AI
    pub fn conv2d_backward(&self, weight: &Self, output_gradient: &Self, stride: (usize, usize), padding: (usize, usize)) -> TensorResult<(Self, Self, Self)> {
        self.same_device(weight)?;
        self.same_device(output_gradient)?;
        if self.ndim() != 4 || weight.ndim() != 4 || output_gradient.ndim() != 4 || stride.0 == 0 || stride.1 == 0 { return Err(TensorError::InvalidShape("Conv2d_backward expects rank 4 tensors and positive strides".into())); }
        let (n, c, h, w) = (self.shape()[0], self.shape()[1], self.shape()[2], self.shape()[3]);
        let (oc, wc, kh, kw) = (weight.shape()[0], weight.shape()[1], weight.shape()[2], weight.shape()[3]);
        if c != wc || h + 2 * padding.0 < kh || w + 2 * padding.1 < kw { return Err(TensorError::ShapeMismatch { op: "Conv2d_backward", lhs: self.shape().to_vec(), rhs: weight.shape().to_vec() }); }
        let (oh, ow) = ((h + 2 * padding.0 - kh) / stride.0 + 1, (w + 2 * padding.1 - kw) / stride.1 + 1);
        if output_gradient.shape() != [n, oc, oh, ow] { return Err(TensorError::ShapeMismatch { op: "Conv2d_backward gradient", lhs: vec![n, oc, oh, ow], rhs: output_gradient.shape().to_vec() }); }
        #[cfg(feature = "cuda")]
        if matches!(&*self.storage, Storage::Cuda(_)) {
            return crate::cuda::conv2d_backward(self, weight, output_gradient, stride, padding);
        }
        let xv = self.cpu()?.compact()?.to_vec()?;
        let wv = weight.cpu()?.compact()?.to_vec()?;
        let gv = output_gradient.cpu()?.compact()?.to_vec()?;
        let dx = par::map_range(n * c * h * w, |flat| {
            let ix = flat % w;
            let iy = flat / w % h;
            let in_c = flat / (w * h) % c;
            let batch = flat / (w * h * c);
            let mut sum = T::zero();
            for out_c in 0..oc { for ky in 0..kh {
                let oy_num = iy as isize + padding.0 as isize - ky as isize;
                if oy_num < 0 || oy_num as usize % stride.0 != 0 { continue; }
                let oy = oy_num as usize / stride.0;
                if oy >= oh { continue; }
                for kx in 0..kw {
                    let ox_num = ix as isize + padding.1 as isize - kx as isize;
                    if ox_num < 0 || ox_num as usize % stride.1 != 0 { continue; }
                    let ox = ox_num as usize / stride.1;
                    if ox < ow { sum += gv[((batch * oc + out_c) * oh + oy) * ow + ox] * wv[((out_c * c + in_c) * kh + ky) * kw + kx]; }
                }
            }}
            sum
        });
        let dw = par::map_range(oc * c * kh * kw, |flat| {
            let kx = flat % kw;
            let ky = flat / kw % kh;
            let in_c = flat / (kw * kh) % c;
            let out_c = flat / (kw * kh * c);
            let mut sum = T::zero();
            for batch in 0..n { for oy in 0..oh {
                let iy = oy as isize * stride.0 as isize + ky as isize - padding.0 as isize;
                if iy < 0 || iy >= h as isize { continue; }
                for ox in 0..ow {
                    let ix = ox as isize * stride.1 as isize + kx as isize - padding.1 as isize;
                    if ix >= 0 && ix < w as isize {
                        sum += xv[((batch * c + in_c) * h + iy as usize) * w + ix as usize] * gv[((batch * oc + out_c) * oh + oy) * ow + ox];
                    }
                }
            }}
            sum
        });
        let db = par::map_range(oc, |out_c| {
            let mut sum = T::zero();
            for batch in 0..n { for oy in 0..oh { for ox in 0..ow { sum += gv[((batch * oc + out_c) * oh + oy) * ow + ox]; }}}
            sum
        });
        Ok((Tensor::from_vec(dx, &[n, c, h, w])?.to_device(self.device())?,Tensor::from_vec(dw, &[oc, c, kh, kw])?.to_device(self.device())?,Tensor::from_vec(db, &[1, oc, 1, 1])?.to_device(self.device())?))
    }

    /// Max pool, returns abs idx
    pub fn max_pool2d_with_indices(&self, kernel: (usize, usize), stride: (usize, usize), padding: (usize, usize)) -> TensorResult<(Self, Tensor<i64>)> {
        let (n, c, h, w, oh, ow) = pool2d_shape(self.shape(), kernel, stride, padding)?;
        let x = self.cpu()?.compact()?.to_vec()?;
        let pairs = par::map_range(n * c * oh * ow, |flat| {
            let (ox, oy, ch, batch) = (flat % ow, flat / ow % oh, flat / (ow * oh) % c, flat / (ow * oh * c));
            let (mut max, mut mx_idx) = (T::lowest(), -1i64);
            for ky in 0..kernel.0 { for kx in 0..kernel.1 {
                let (iy, ix) = (oy as isize * stride.0 as isize + ky as isize - padding.0 as isize, ox as isize * stride.1 as isize + kx as isize - padding.1 as isize);
                if iy < 0 || iy >= h as isize || ix < 0 || ix >= w as isize { continue; }
                let i = ((batch * c + ch) * h + iy as usize) * w + ix as usize;
                if mx_idx < 0 || x[i] > max { max = x[i]; mx_idx = i as i64; }
            }}
            (max, mx_idx)
        });
        let vals = pairs.iter().map(|x| x.0).collect();
        let idxes = pairs.into_iter().map(|x| x.1).collect();
        // Pool indices are i64, which this CUDA backend does not support as a device tensor.
        // Keep indices on CPU; max_pool2d_backward copies them to host before using them.
        Ok((
            Tensor::from_vec(vals, &[n, c, oh, ow])?.to_device(self.device())?,
            Tensor::from_vec(idxes, &[n, c, oh, ow])?,
        ))
    }

    /// Build sparce_mat with the only the idxs with max in kernel superimposed mat be set to the max
    pub fn max_pool2d_backward(&self, indices: &Tensor<i64>, output_gradient: &Self, kernel: (usize, usize), stride: (usize, usize), padding: (usize, usize)) -> TensorResult<Self> {
        self.same_device(output_gradient)?;
        let (n, c, h, w, oh, ow) = pool2d_shape(self.shape(), kernel, stride, padding)?;
        if indices.shape() != [n, c, oh, ow] || output_gradient.shape() != [n, c, oh, ow] { return Err(TensorError::ShapeMismatch { op: "max_pool2d_backward", lhs: vec![n, c, oh, ow], rhs: output_gradient.shape().to_vec() }); }
        let mx_idxs = indices.cpu()?.to_vec()?;
        let grads = output_gradient.cpu()?.compact()?.to_vec()?;
        // Scatter each pooled gradient to its winning input. The previous implementation
        // searched every winner for every input element, which made backward quadratic.
        let mut dx = vec![T::zero(); n * c * h * w];
        for (&winner, &gradient) in mx_idxs.iter().zip(&grads) {
            if winner >= 0 {
                let winner = winner as usize;
                if winner < dx.len() {
                    dx[winner] += gradient;
                }
            }
        }
        Tensor::from_vec(dx, &[n, c, h, w])?.to_device(self.device())
    }

    /// Average pool over NCHW spatial dimensions.
    pub fn avg_pool2d(&self, kernel: (usize, usize), stride: (usize, usize), padding: (usize, usize), count_include_pad: bool) -> TensorResult<Self> where T: Float {
        let (n, c, h, w, oh, ow) = pool2d_shape(self.shape(), kernel, stride, padding)?;
        let x = self.cpu()?.compact()?.to_vec()?;
        let out = par::map_range(n * c * oh * ow, |flat| {
            let (ox, oy, ch, batch) = (flat % ow, flat / ow % oh, flat / (ow * oh) % c, flat / (ow * oh * c));
            let (mut sum, mut count) = (T::zero(), 0usize);
            for ky in 0..kernel.0 { for kx in 0..kernel.1 {
                let (iy, ix) = (oy as isize * stride.0 as isize + ky as isize - padding.0 as isize, ox as isize * stride.1 as isize + kx as isize - padding.1 as isize);
                if iy < 0 || iy >= h as isize || ix < 0 || ix >= w as isize { continue; }
                sum += x[((batch * c + ch) * h + iy as usize) * w + ix as usize];
                count += 1;
            }}
            let divisor = if count_include_pad { kernel.0 * kernel.1 } else { count.max(1) };
            sum / T::from_f64(divisor as f64)
        });
        Tensor::from_vec(out, &[n, c, oh, ow])?.to_device(self.device())
    }

    // Grad shared over the entire kernel superimosed mat
    pub fn avg_pool2d_backward(&self, output_gradient: &Self, kernel: (usize, usize), stride: (usize, usize), padding: (usize, usize), count_include_pad: bool) -> TensorResult<Self> where T: Float {
        self.same_device(output_gradient)?;
        let (n, c, h, w, oh, ow) = pool2d_shape(self.shape(), kernel, stride, padding)?;
        if output_gradient.shape() != [n, c, oh, ow] { return Err(TensorError::ShapeMismatch { op: "avg_pool2d_backward", lhs: vec![n, c, oh, ow], rhs: output_gradient.shape().to_vec() }); }
        let grads = output_gradient.cpu()?.compact()?.to_vec()?;
        let dx = par::map_range(n * c * h * w, |flat| {
            let ix = flat % w;
            let iy = flat / w % h;
            let ch = flat / (w * h) % c;
            let batch = flat / (w * h * c);
            let mut sum = T::zero();
            for oy in 0..oh { for ox in 0..ow {
                let y0 = oy as isize * stride.0 as isize - padding.0 as isize;
                let x0 = ox as isize * stride.1 as isize - padding.1 as isize;
                if (iy as isize) < y0 || iy as isize >= y0 + kernel.0 as isize || (ix as isize) < x0 || ix as isize >= x0 + kernel.1 as isize { continue; }
                let valid_h = (0..kernel.0).filter(|&ky| y0 + (ky as isize) >= 0 && y0 + (ky as isize) < h as isize).count();
                let valid_w = (0..kernel.1).filter(|&kx| x0 + (kx as isize) >= 0 && x0 + (kx as isize) < w as isize).count();
                let divisor = if count_include_pad { kernel.0 * kernel.1 } else { (valid_h * valid_w).max(1) };
                sum += grads[((batch * c + ch) * oh + oy) * ow + ox] / T::from_f64(divisor as f64);
            }}
            sum
        });
        Tensor::from_vec(dx, &[n, c, h, w])?.to_device(self.device())
    }

    /// Matrix multiplication 
    pub fn matmul(&self, rhs: &Self) -> TensorResult<Self> {
        self.same_device(rhs)?;
        if self.ndim() == 0 || rhs.ndim() == 0 { return Err(TensorError::InvalidShape("Matrix multiplication requires atleast 1D operands".into()));}
        let (sa, sb) = (self.ndim() == 1, rhs.ndim() == 1);
        // Since A(p,) B(p,) so to get output as 1x1 we unsqueeze them at diff dims so A(1,p) and B(p,1)  -> C(1,1)
        let a = if sa { self.unsqueeze(0)? } else { self.clone() };
        let b = if sb { rhs.unsqueeze(1)? } else { rhs.clone() };
        let (na, nb) = (a.ndim(), b.ndim());
        let (shape_a,shape_b) = (a.shape(),b.shape());
        let (m, k1) = (shape_a[na - 2], shape_a[na - 1]);
        let (k2, n) = (shape_b[nb - 2], shape_b[nb - 1]);
        if k1 != k2 { return Err(TensorError::ShapeMismatch { op: "Matmul", lhs: self.shape().to_vec(), rhs: rhs.shape().to_vec() });}
        let ret_shape = broadcast_shapes(&a.shape()[..na - 2], &b.shape()[..nb - 2])?; // Allocate a larger dim tensor exclusive of the two dims involved in matmul
        let out = match (&*a.storage, &*b.storage) {
            (Storage::Cpu(_), Storage::Cpu(_)) => cpu_matmul(&a, &b, &ret_shape, m, k1, n)?,
            #[cfg(feature = "cuda")]
            _ => crate::cuda::matmul(&a, &b, &ret_shape, m, k1, n)?,
        };
        let mut final_shape = ret_shape;
        if !sa { final_shape.push(m); }
        if !sb { final_shape.push(n); }
        out.reshape(&final_shape.iter().map(|x| *x as isize).collect::<Vec<isize>>())
    }
    
    pub fn dot(&self, rhs: &Self) -> TensorResult<Self> {
        if self.shape().last() != rhs.shape().last() || self.ndim() == 0 { return Err(TensorError::ShapeMismatch { op: "Dot", lhs: self.shape().to_vec(), rhs: rhs.shape().to_vec() });}
        self.mul(rhs)?.sum(-1, false)
    }

    /// Cross product of 3 vectors along the last dim (batch dims broadcast).
    /// Here the 3 vectors mean the last dim needs to have 3 elems
    // Generated by AI
    pub fn cross(&self, rhs: &Self) -> TensorResult<Self> {
        if self.shape().last() != Some(&3) || rhs.shape().last() != Some(&3) { return Err(TensorError::ShapeMismatch { op: "Cross", lhs: self.shape().to_vec(), rhs: rhs.shape().to_vec() });}
        let (a0, a1, a2) = (self.select(-1, 0)?, self.select(-1, 1)?, self.select(-1, 2)?);
        let (b0, b1, b2) = (rhs.select(-1, 0)?, rhs.select(-1, 1)?, rhs.select(-1, 2)?);
        let c0 = a1.mul(&b2)?.sub(&a2.mul(&b1)?)?;
        let c1 = a2.mul(&b0)?.sub(&a0.mul(&b2)?)?;
        let c2 = a0.mul(&b1)?.sub(&a1.mul(&b0)?)?;
        Tensor::stack(&[&c0, &c1, &c2], -1)
    }

    pub fn outer(&self, rhs: &Self) -> TensorResult<Self> {
        if self.ndim() != 1 || rhs.ndim() != 1 { return Err(TensorError::InvalidShape("Outer expects 1D tensors".into()));}
        self.unsqueeze(1)?.mul(&rhs.unsqueeze(0)?)
    }

    /// Used to convert 1D Tensor to 2D diagonal Tensor. eg: [1,2,4,5] -> [[1,0,0,0],[0,2,0,0],[0,0,4,0],[0,0,0,5]]
    /// Used to convert 2D Tensor to 1D Tensor by taking diagonal elems and converting them into single 1D. eg:  [[1,4,5,2],[9,2,20,13],[0,0,4,0],[9,4,5,5]] -> [1,2,4,5]
    pub fn diag(&self) -> TensorResult<Self> {
        self.via_host(|t| match t.ndim() {
            1 => {
                let n = t.numel();
                let v = t.to_vec()?;
                Ok(Tensor::from_fn(&[n, n], |ix| if ix[0] == ix[1] { v[ix[0]] } else { T::zero() }))
            }
            2 => {
                let n = t.shape()[0].min(t.shape()[1]);
                let d: Vec<T> = (0..n).map(|i| t.get(&[i, i])).collect::<TensorResult<_>>()?;
                Tensor::from_vec(d, &[n])
            }
            _ => Err(TensorError::InvalidShape("Diag expects 1D or 2D".into())),
        })
    }
    /// Get trace of a vector
    pub fn trace(&self) -> TensorResult<T> { 
        self.diag()?.sum_all() 
    }
}

pub fn pool2d_shape(shape: &[usize], kernel: (usize, usize), stride: (usize, usize), padding: (usize, usize)) -> TensorResult<(usize, usize, usize, usize, usize, usize)> {
    if shape.len() != 4 || kernel.0 == 0 || kernel.1 == 0 || stride.0 == 0 || stride.1 == 0 { return Err(TensorError::InvalidShape("Pool2d expects NCHW input and positive kernel/stride".into())); }
    let (n, c, h, w) = (shape[0], shape[1], shape[2], shape[3]);
    if h + 2 * padding.0 < kernel.0 || w + 2 * padding.1 < kernel.1 { return Err(TensorError::InvalidShape("Pool2d kernel does not fit padded input".into())); }
    let oh = (h + 2 * padding.0 - kernel.0) / stride.0 + 1;
    let ow = (w + 2 * padding.1 - kernel.1) / stride.1 + 1;
    Ok((n, c, h, w, oh, ow))
}

fn cpu_matmul<T: Element>(a: &Tensor<T>, b: &Tensor<T>, batch: &[usize], m: usize, k: usize, n: usize) -> TensorResult<Tensor<T>> {
    let (na, nb) = (a.ndim(), b.ndim());
    
    let b = if b.strides()[nb - 1] != 1 && n > 1 { b.compact()? } else { b.clone() };
    let nb = b.ndim();

    let batch_offsets = |t: &Tensor<T>, nd: usize| -> TensorResult<Vec<usize>> {
        let l = Layout::new(t.shape()[..nd - 2].to_vec(), t.strides()[..nd - 2].to_vec(), t.offset())?;
        Ok(l.broadcast_to(batch)?.offsets().collect())
    };
    let a_offs = batch_offsets(a, na)?;
    let b_offs = batch_offsets(&b, nb)?;
    let (a_rs, a_cs) = (a.strides()[na - 2], a.strides()[na - 1]);
    let b_rs = b.strides()[nb - 2];
    let (sa, sb) = (a.storage.as_cpu().unwrap(), b.storage.as_cpu().unwrap());

    let total_batch: usize = batch.iter().product();
    let mut out = vec![T::zero(); total_batch * m * n];
    par::for_each_row(&mut out, n, k * n, |r, row| {
        let (bi, i) = (r / m, r % m);
        let (ao, bo) = (a_offs[bi] as isize, b_offs[bi] as isize);
        for p in 0..k {
            let aip = sa[(ao + i as isize * a_rs + p as isize * a_cs) as usize];
            let start = (bo + p as isize * b_rs) as usize;
            let brow = &sb[start..start + n];
            for j in 0..n {
                row[j] = row[j] + aip * brow[j];
            }
        }
    });
    let mut shape = batch.to_vec();
    shape.extend([m, n]);
    Tensor::from_vec(out, &shape)
}


/// Solve linear eqns using gauss jordan with resultant soln written to rhs and returns a determinant is soln is feasible
// Generated by AI
pub fn gauss_jordan<T: Float>(lhs: &mut [T], l_lhs: usize, rhs: &mut [T], l_rhs: usize) -> Option<T> {
    let mut det = T::one();
    let mut mx = T::zero();
    for v in lhs.iter() { let a = v.abs(); if a > mx { mx = a; } }
    let EPS = T::epsilon() * T::from_f64(l_lhs as f64) * mx;
    for c in 0..l_lhs {
        let mut p = c;
        for r in c + 1..l_lhs {
            if lhs[r * l_lhs + c].abs() > lhs[p * l_lhs + c].abs() { p = r; }
        }
        if lhs[p * l_lhs + c].abs() <= EPS { return None; }
        if p != c {
            for j in 0..l_lhs { lhs.swap(c * l_lhs + j, p * l_lhs + j); }
            for j in 0..l_rhs { rhs.swap(c * l_rhs + j, p * l_rhs + j); }
            det = -det;
        }
        let piv = lhs[c * l_lhs + c];
        det = det * piv;
        for j in 0..l_lhs { lhs[c * l_lhs + j] = lhs[c * l_lhs + j] / piv; }
        for j in 0..l_rhs { rhs[c * l_rhs + j] = rhs[c * l_rhs + j] / piv; }
        for r in 0..l_lhs {
            if r == c { continue; }
            let f = lhs[r * l_lhs + c];
            if f == T::zero() { continue; }
            for j in 0..l_lhs { lhs[r * l_lhs + j] = lhs[r * l_lhs + j] - f * lhs[c * l_lhs + j]; }
            for j in 0..l_rhs { rhs[r * l_rhs + j] = rhs[r * l_rhs + j] - f * rhs[c * l_rhs + j]; }
        }
    }
    Some(det)
}

impl<T: Float> Tensor<T> {

    /// Check if tensor is linear 
    pub fn is_linear_check(&self) -> TensorResult<usize> {
        if self.ndim() != 2 || self.shape()[1] != 1 { return Err(TensorError::InvalidShape(format!("Expected a linear Tensor, got {:?}", self.shape())));}
        Ok(self.shape()[0])
    }

    /// Check if tensor is square matrix
    pub fn is_square_check(&self) -> TensorResult<usize> {
        if self.ndim() != 2 || self.shape()[0] != self.shape()[1] { return Err(TensorError::InvalidShape(format!("Expected a square matrix, got {:?}", self.shape())));}
        Ok(self.shape()[0])
    }

    /// Check if tensor is cubic
    pub fn is_cubic_check(&self) -> TensorResult<usize>{
        if self.ndim() != 3 || (self.shape()[0] != self.shape()[1] || self.shape()[1] != self.shape()[2]) { return Err(TensorError::InvalidShape(format!("Expected a cubic matrix, got {:?}", self.shape())));}
        Ok(self.shape()[0])
    }

    /// Check if tensor is nthbic (Same size accross all n dims) 
    pub fn is_nthbic_check(&self) -> TensorResult<usize>{
        let shp = self.shape();
        if shp.windows(2).any(|x| {x[0] != x[1]}) { return Err(TensorError::InvalidShape(format!("Expected a nthbic Tensor, got {:?}", shp)));}
        Ok(shp[0])
    }

    /// Is tensor linear?
    pub fn is_linear(&self) -> bool {
        self.ndim() == 2 && self.shape()[1] == 1
    }

    /// Is tensor square?
    pub fn is_square(&self) -> bool{
        self.ndim() == 2 && self.shape()[0] == self.shape()[1]
    }

    /// Is tensor cubic?
    pub fn is_cubic(&self) -> bool{
        self.ndim() == 3 && (self.shape()[0] == self.shape()[1] && self.shape()[1] == self.shape()[2])
    }

    /// Is tensor nthbic?
    pub fn is_nthbic(&self) -> bool{
        self.shape().windows(2).all(|x| {x[0] == x[1]})
    }

    /// Solve for X in AX = B using gauss_jordan 
    pub fn solve(&self, b: &Self) -> TensorResult<Self> {
        self.same_device(b)?;
        let n = self.is_square_check()?;
        let vec_rhs = b.ndim() == 1;
        let b2 = if vec_rhs { b.unsqueeze(1)? } else { b.clone() };
        if b2.ndim() != 2 || b2.shape()[0] != n { return Err(TensorError::ShapeMismatch { op: "solve", lhs: self.shape().to_vec(), rhs: b.shape().to_vec() });}
        let m = b2.shape()[1];
        let mut av = self.to_vec()?;
        let mut bv = b2.to_vec()?;
        gauss_jordan(&mut av, n, &mut bv, m).ok_or_else(|| TensorError::Unsupported("Matrix is singular".into()))?;
        let x = Tensor::from_vec(bv, &[n, m])?.to_device(self.device())?;
        if vec_rhs { x.squeeze(1) } else { Ok(x) }
    }

    /// Computes the inverse of Tensor using [A|I] -> [I|A^-1]
    pub fn inv(&self) -> TensorResult<Self> {
        let n = self.is_square_check()?;
        self.solve(&Tensor::<T>::eye(n).to_device(self.device())?)
    }

    /// Compute determinant of the matrix
    pub fn det(&self) -> TensorResult<T> {
        let n = self.is_square_check()?;
        let mut av = self.to_vec()?;
        Ok(gauss_jordan(&mut av, n, &mut vec![], 0).unwrap_or_else(T::zero))
    }
    
    /// Computes nth degree normal of Tensor
    /// 1st degree -> sum(|xi|) 
    /// 2nd degree -> (sum(|xi|^2))^1/2
    /// nth degree -> (sum(|xi|^n))^1/n
    /// inf degree -> max(|xi|)
    // Inf degree, support for p to be f64,and optimisation branch p = 1 and 2 suggested by AI
    pub fn norm(&self, p: f64, dim: isize, keepdim: bool) -> TensorResult<Self> {
        let a = self.abs()?;
        if p.abs() <= 0.01{ return Err(TensorError::Custom(format!("Norm of {} is too close to zero and wil lead to unstable exponentiation",p)))}
        if p.is_infinite() { a.max(dim, keepdim) }
        else if p == 1.0 { a.sum(dim, keepdim) }
        else if p == 2.0 { self.square()?.sum(dim, keepdim)?.sqrt() }
        else { a.powf(T::from_f64(p))?.sum(dim, keepdim)?.powf(T::from_f64(1.0 / p)) }
    }

    /// L2 norm along dim
    pub fn normalize(&self, dim: isize) -> TensorResult<Self> {
        let n = self.norm(2.0, dim, true)?.add_scalar(T::from_f64(1e-12))?;
        self.div(&n)
    }

    /// Cosine Similarity between two vectors
    pub fn cosine_similarity(&self, rhs: &Self, dim: isize) -> TensorResult<Self> {
        self.normalize(dim)?.mul(&rhs.normalize(dim)?)?.sum(dim, false)
    }

    /// Softmax of Tensor
    pub fn softmax(&self, dim: isize) -> TensorResult<Self> {
        match &*self.storage {
            Storage::Cpu(_) => {
                let e = self.sub(&self.max(dim, true)?)?.exp()?;
                e.div(&e.sum(dim, true)?)
            }
            #[cfg(feature = "cuda")]
            Storage::Cuda(_) => crate::cuda::softmax(self, normalize_dim(dim, self.ndim())?),
        }
    }

    /// Log of sum of base e exponentials stabily 
    // Find the largest elem and then sub all the elems by this max and use it for so we avoid exponential growth
    pub fn logsumexp(&self, dim: isize, keepdim: bool) -> TensorResult<Self> {
        let m = self.max(dim, true)?;
        // Convert log(e^n-1 + e^n + e^n+1) -> n + log(e^-1+ e^0 + e^1)
        let lse = self.sub(&m)?.exp()?.sum(dim, true)?.ln()?.add(&m)?;
        if keepdim { Ok(lse) } else { lse.squeeze(dim) }
    }

    /// Logsoftmax of Tensor
    pub fn log_softmax(&self, dim: isize) -> TensorResult<Self> {
        self.sub(&self.logsumexp(dim, true)?)
    }

    /// Normalize over the last dim(mean = 0,var = 1)
    pub fn layer_norm(&self, eps: T) -> TensorResult<Self> {
        match &*self.storage {
            Storage::Cpu(_) => {
                let (mean,var) = (self.mean(-1, true)?,self.var(-1, true, false)?);
                self.sub(&mean)?.div(&var.add_scalar(eps)?.sqrt()?)
            }
            #[cfg(feature = "cuda")]
            Storage::Cuda(_) => crate::cuda::layer_norm(self, eps),
        }
    }
    
    /// Calculate the distance between two Tensors using p dim normalised distance
    pub fn pdim_dist(&self,other: Tensor<T>,p:f64,dim:isize,keepdim: bool) -> TensorResult<Self>{
        self.same_device(&other)?;
        self.sub(&other)?.norm(p, dim, keepdim)
    }

    /// Calculate the manhatten distance between two tensors
    pub fn manhatten(&self,other: Tensor<T>,dim:isize) -> TensorResult<Self>{
        self.same_device(&other)?;
        self.sub(&other)?.norm(1.0, dim, true)   
    }

    /// Calculate the euclidean distance between two tensors
    pub fn euclidean(&self,other: Tensor<T>,dim:isize) -> TensorResult<Self>{
        self.same_device(&other)?;
        self.sub(&other)?.norm(2.0, dim, true)   
    }

}
```

### `src/crates/Tensors/src/ops_stats.rs`

- 14,052 bytes; 296 lines; SHA-256 `68d1f7c404d5704765a0cab601d0d18a7a12853694ba9a4cfdc1813ba547123b`.

```rust
use Utilities::Utilities::Quartile;

use crate::dtype::{Element, Float};
use crate::error::{TensorResult, TensorError};
use crate::layout::normalize_dim;
use crate::par;
use crate::storage::Storage;
use crate::tensor::Tensor;

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum ReduceOp { Sum, Max, Min }

/// Sort a Element array
fn sorted<T: Element + PartialOrd>(s: &[T]) -> Vec<T> {
    let mut v = s.to_vec();
    v.sort_by(|a, b| a.partial_cmp(b).unwrap_or(std::cmp::Ordering::Equal));
    v
}

/// Normal percentile calculation
fn percentile_of<T: Element + PartialOrd>(s: &[T], p: f64) -> T {
    if s.is_empty() { return T::zero(); }
    let v = sorted(s);
    let rank = (p / 100.0).clamp(0.0, 1.0) * (v.len() - 1) as f64;
    let (lo, hi) = (rank.floor() as usize, rank.ceil() as usize);
    let frac = rank - lo as f64;
    T::from_f64(v[lo].to_f64() * (1.0 - frac) + v[hi].to_f64() * frac)
}

/// Calculate mode
fn mode_of<T: Element + PartialOrd>(s: &[T]) -> T {
    let v = sorted(s);
    if v.is_empty() { return T::zero(); }
    let (mut best, mut best_n, mut cur_n) = (v[0], 1_usize,1_usize);
    for i in 1..v.len() {
        cur_n = if v[i].partial_cmp(&v[i - 1]) == Some(std::cmp::Ordering::Equal) { cur_n + 1 } else { 1 };
        if cur_n > best_n { best_n = cur_n; best = v[i]; }
    }
    best
}

impl<T: Element + PartialOrd> Tensor<T> {

    /// Median along a dim
    pub fn median(&self, dim: isize, keepdim: bool) -> TensorResult<Self> { self.via_host(|t| t.reduce_with(dim, keepdim, |s| percentile_of(s, 50.0))) }
    /// Median of all elems
    pub fn median_all(&self) -> TensorResult<T> { Ok(percentile_of(&self.host_data()?, 50.0)) }
    /// Quartile of elems across dim
    pub fn quartile(&self,dim:isize,qtile: Quartile) -> TensorResult<Tensor<T>>{
        let pct = match qtile{
            Quartile::Q1 => 25,
            Quartile::Q2 => 50,
            Quartile::Q3 => 75,
            Quartile::Q(x) => x.clamp(0, 100)
        } as f64;
        self.percentile(pct, dim, true)
    }
    /// Quartile of all elems
    pub fn quartile_all(&self,qtile: Quartile) -> TensorResult<T>{
        let pct = match qtile{
            Quartile::Q1 => 25,
            Quartile::Q2 => 50,
            Quartile::Q3 => 75,
            Quartile::Q(x) => x.clamp(0, 100)
        } as f64;
        self.percentile_all(pct)
    }


    /// 99% confidence interval across a dim
    pub fn p99(&self,  dim: isize, keepdim: bool) -> TensorResult<Self> { self.via_host(|t| t.reduce_with(dim, keepdim, |s| percentile_of(s, 99.0))) }
    /// 95% confidence interval across a dim
    pub fn p95(&self,  dim: isize, keepdim: bool) -> TensorResult<Self> { self.via_host(|t| t.reduce_with(dim, keepdim, |s| percentile_of(s, 95.0))) }
    /// 90% confidence interval across a dim
    pub fn p90(&self,  dim: isize, keepdim: bool) -> TensorResult<Self> { self.via_host(|t| t.reduce_with(dim, keepdim, |s| percentile_of(s, 90.0))) }


    /// 99% confidence interval of all elems
    pub fn p99_all(&self) -> TensorResult<T> { Ok(percentile_of(&self.host_data()?, 99.0)) }
    /// 95% confidence interval of all elems
    pub fn p95_all(&self) -> TensorResult<T> { Ok(percentile_of(&self.host_data()?, 95.0)) }
    /// 90% confidence interval of all elems
    pub fn p90_all(&self) -> TensorResult<T> { Ok(percentile_of(&self.host_data()?, 90.0)) }

    /// Percentile along a dim
    pub fn percentile(&self, p: f64, dim: isize, keepdim: bool) -> TensorResult<Self> { self.via_host(|t| t.reduce_with(dim, keepdim, |s| percentile_of(s, p))) }
    /// Percentile of all elems
    pub fn percentile_all(&self, p: f64) -> TensorResult<T> { Ok(percentile_of(&self.host_data()?, p)) }
    /// Mode along a dim
    pub fn mode(&self, dim: isize, keepdim: bool) -> TensorResult<Self> {self.via_host(|t| t.reduce_with(dim, keepdim, mode_of))}
    /// Mode of all elems
    pub fn mode_all(&self) -> TensorResult<T> { Ok(mode_of(&self.host_data()?)) }
}


impl<T: Element> Tensor<T> {
    /// Reduction over dim with an arbitrary slice → value function
    // Generated by AI
    pub fn reduce_with<R: Element>(&self, dim: isize, keepdim: bool, f: impl Fn(&[T]) -> R + Sync + Send) -> TensorResult<Tensor<R>> {
        let d = normalize_dim(dim, self.ndim())?;
        let n = self.shape()[d];
        let data = self.movedim_last(d)?.host_data()?.into_owned();
        let mut out_shape = self.shape().to_vec();
        out_shape.remove(d);
        let outer: usize = out_shape.iter().product();
        let mut out = vec![R::zero(); outer];
        if n == 0 {
            out.iter_mut().for_each(|o| *o = f(&[]));
        } else {
            par::for_each_row(&mut out, 1, n, |i, r| r[0] = f(&data[i * n..(i + 1) * n]));
        }
        let t = Tensor::from_vec(out, &out_shape)?;
        let t = if R::CUDA_TYPE.is_some() { t.to_device(self.device())? } else { t };
        if keepdim { t.unsqueeze(d as isize) } else { Ok(t) }
    }

    /// Internal fn to apply sum,max and min
    fn reduce_op(&self, dim: isize, keepdim: bool, op: ReduceOp) -> TensorResult<Self> {

        match &*self.storage {
            Storage::Cpu(_) => {
                match op {
                    ReduceOp::Sum => self.reduce_with(dim, keepdim, |s| s.iter().fold(T::zero(), |a, &b| a + b)),
                    ReduceOp::Max => self.reduce_with(dim, keepdim, |s| s.iter().fold(T::lowest(), |a, &b| if b > a { b } else { a })),
                    ReduceOp::Min => self.reduce_with(dim, keepdim, |s| s.iter().fold(T::highest(), |a, &b| if b < a { b } else { a })),
                }
            },
            #[cfg(feature = "cuda")]
            Storage::Cuda(_) => {
                let d = normalize_dim(dim, self.ndim())?;
                crate::cuda::reduce(self, d, op, keepdim)
            }
        }
    }

    /// Sum over all elems over a dim
    /// The keepdim flag should be set to true for proper broadcasting(i.e set flag true if the resultant tensor will have ops done on it)
    pub fn sum(&self, dim: isize, keepdim: bool) -> TensorResult<Self> { self.reduce_op(dim, keepdim, ReduceOp::Sum) }

    /// Max elem over a dim in a Tensor
    /// The keepdim flag should be set to true for proper broadcasting(i.e set flag true if the resultant tensor will have ops done on it)
    pub fn max(&self, dim: isize, keepdim: bool) -> TensorResult<Self> { self.reduce_op(dim, keepdim, ReduceOp::Max) }

    /// Min elem over a dim in a Tensor
    /// The keepdim flag should be set to true for proper broadcasting(i.e set flag true if the resultant tensor will have ops done on it)
    pub fn min(&self, dim: isize, keepdim: bool) -> TensorResult<Self> { self.reduce_op(dim, keepdim, ReduceOp::Min) }

    /// Product over all elems over a dim
    /// The keepdim flag should be set to true for proper broadcasting(i.e set flag true if the resultant tensor will have ops done on it)
    pub fn prod(&self, dim: isize, keepdim: bool) -> TensorResult<Self> { self.via_host(|t| t.reduce_with(dim, keepdim, |s| s.iter().fold(T::one(), |a, &b| a * b))) }

    /// Sum over all elems
    pub fn sum_all(&self) -> TensorResult<T> { self.flatten()?.sum(0, false)?.item() }

    /// Max elem in all elems 
    pub fn max_all(&self) -> TensorResult<T> { self.flatten()?.max(0, false)?.item() }

    /// Min elem in all elems 
    pub fn min_all(&self) -> TensorResult<T> { self.flatten()?.min(0, false)?.item() }

    /// Product over all elems
    pub fn prod_all(&self) -> TensorResult<T> { self.flatten()?.prod(0, false)?.item() }

    /// Index of the max elem along dim
    pub fn argmax(&self, dim: isize, keepdim: bool) -> TensorResult<Tensor<i32>> {
        self.reduce_with(dim, keepdim, |s| crate::par::argmax(s) as i32)
    }
    
    /// Index of the min elem along dim
    pub fn argmin(&self, dim: isize, keepdim: bool) -> TensorResult<Tensor<i32>> {
        self.reduce_with(dim, keepdim, |s| crate::par::argmin(s) as i32)
    }

    /// Mean of elems along dim
    pub fn mean(&self, dim: isize, keepdim: bool) -> TensorResult<Self> {
        let n = self.shape()[normalize_dim(dim, self.ndim())?];
        self.sum(dim, keepdim)?.div_scalar(T::from_f64(n as f64))
    }

    /// Mean of all elems
    pub fn mean_all(&self) -> TensorResult<T> { Ok(T::from_f64(self.sum_all()?.to_f64() / self.numel() as f64)) }

    /// Calculate range over dim 
    pub fn range(&self,dim:isize) -> TensorResult<Tensor<T>>{
        self.reduce_with(dim, true, |x| {
            let (mut mn,mut mx) = (T::highest(),T::lowest());
            x.iter().for_each(|k| {
                if *k > mx{ mx = *k; }
                if *k < mn{ mn = *k; }
            });
            mx - mn
        })
    }
    
    /// Calculate range over entire Tensor
    pub fn range_all(&self) -> TensorResult<T>{ 
        let (mut mn,mut mx) = (T::highest(),T::lowest());
        self.to_vec()?.iter().for_each(|x| {if x < &mn{ mn = *x;}if x > &mx{mx = *x;}});
        Ok(mx-mn)
    }

    /// Calculates IQR along a dim
    pub fn iqr(&self,dim: isize) -> TensorResult<Tensor<T>>{ self.quartile(dim, Quartile::Q3)?.sub(&self.quartile(dim, Quartile::Q1)?)}

    /// Calculates IQR across whole tensor
    pub fn iqr_all(&self) -> TensorResult<T>{Ok(self.quartile_all(Quartile::Q3)? - self.quartile_all(Quartile::Q1)?)}

}


impl<T: Float> Tensor<T> {

    /// Variance along dim
    /// is_sample flag to choose if data is sample or population
    /// Population = N, Sample = N - 1 for counts
    pub fn var(&self, dim: isize, keepdim: bool, is_sample: bool) -> TensorResult<Self> {
        let n = self.shape()[normalize_dim(dim, self.ndim())?];
        let denom = if is_sample { n.saturating_sub(1) } else { n }.max(1);
        let centered = self.sub(&self.mean(dim, true)?)?;
        centered.square()?.sum(dim, keepdim)?.div_scalar(T::from_f64(denom as f64))
    }

    /// Std Deviation along dim
    /// is_sample flag to choose if data is sample or population
    /// Population = N, Sample = N - 1 for counts
    pub fn std(&self, dim: isize, keepdim: bool, is_sample: bool) -> TensorResult<Self> { self.var(dim, keepdim, is_sample)?.sqrt() }

    /// Variance taken across Tensor
    /// is_sample flag to choose if data is sample or population
    /// Population = N, Sample = N - 1 for counts
    pub fn var_all(&self, is_sample: bool) -> TensorResult<T> { self.flatten()?.var(0, false, is_sample)?.item() }

    /// Std Deviation taken across Tensor
    /// is_sample flag to choose if data is sample or population
    /// Population = N, Sample = N - 1 for counts
    pub fn std_all(&self, is_sample: bool) -> TensorResult<T> { Ok(self.var_all(is_sample)?.sqrt()) }

    /// Coeff of variation along dim
    /// is_sample flag to choose if data is sample or population
    /// Population = N, Sample = N - 1 for counts
    pub fn coeff_of_var(&self,dim:isize,is_sample:bool) -> TensorResult<Tensor<T>>{ self.std(dim, true, is_sample)?.div(&self.mean(dim, true)?)?.mul_scalar(T::from_f64(100.0)) }

    /// Coeff of variation across Tensor
    /// is_sample flag to choose if data is sample or population
    /// Population = N, Sample = N - 1 for counts
    pub fn coeff_of_var_all(&self,is_sample:bool) -> TensorResult<T>{ Ok(self.std_all(is_sample)?.div(self.mean_all()?).mul(T::from_f64(100.0))) }

    /// Magnitude of Tensor
    pub fn mag(&self) -> TensorResult<T> { Ok(self.square()?.sum_all()?.sqrt()) }

    /// Covariance of two equally sized tensors
    /// COV(x,y) = sum((xi - X)(yi - Y)) / N - 1
    pub fn cov(&self, other: &Self) -> TensorResult<T> {
        if self.numel() != other.numel() { return Err(TensorError::ShapeMismatch { op: "cov", lhs: self.shape().to_vec(), rhs: other.shape().to_vec() });}
        let (a, b) = (self.flatten()?, other.flatten()?);
        let (ma, mb) = (a.mean_all()?, b.mean_all()?);
        let prod = a.sub_scalar(ma)?.mul(&b.sub_scalar(mb)?)?;
        Ok(T::from_f64(prod.sum_all()?.to_f64() / (a.numel().max(2) - 1) as f64))
    }

    /// Correlation coefficient
    /// r = COV(X,Y) / std(X).std(Y)
    pub fn pearson(&self, other: &Self) -> TensorResult<T> { Ok(T::from_f64(self.cov(other)?.to_f64() / (self.std_all(true)?.to_f64() * other.std_all(true)?.to_f64()))) }
    pub fn corr(&self, other: &Self) -> TensorResult<T> { self.pearson(other) }

    /// Create Covariance Matrix for 2D tensor
    /// COV_MATRIX = C^T . C / N - 1
    /// C is centered tensor along dim 0
    pub fn cov_matrix(&self) -> TensorResult<Self> {
        if self.ndim() != 2 { return Err(TensorError::InvalidShape("Covariance matrix works for only 2D tensors ".into()));}
        let n = self.shape()[0];
        let centered = self.sub(&self.mean(0, true)?)?;
        centered.t()?.matmul(&centered)?.div_scalar(T::from_f64((n.max(2) - 1) as f64))
    }
    /// Create Correlation Matrix for 2D tensor
    /// CORR_MATRIX = C^T . C / N - 1
    pub fn corrcoef(&self) -> TensorResult<Self> {
        let c = self.cov_matrix()?;
        let d_mod = c.diag()?.sqrt()?;
        c.div(&d_mod.unsqueeze(1)?.mul(&d_mod.unsqueeze(0)?)?)
    }
    pub fn corr_mat(&self) -> TensorResult<Self> { self.corrcoef()}
    
    /// Calculate skewness of Tensor
    pub fn skewness(&self) -> TensorResult<T>{ Ok(self.sub_scalar(self.mean_all()?)?.div_scalar(self.std_all(true)?)?.powi32(3)?.sum_all()?.div(T::from_f64(self.numel() as f64))) }

    /// Calculate skewness of Tensor along dim
    pub fn skewness_all(&self,is_sample: bool,dim:isize) -> TensorResult<Tensor<T>>{ self.sub(&self.mean(dim, true)?)?.div(&self.std(dim, true, is_sample)?)?.powi32(3)?.mean(dim, false) }

    /// Calculate kurtosis of Tensor along dim
    pub fn kurtosis_all(&self,is_sample: bool,dim:isize) -> TensorResult<Tensor<T>>{ self.sub(&self.mean(dim, true)?)?.div(&self.std(dim, true, is_sample)?)?.powi32(4)?.mean(dim, false) }
    
    /// Calculate kurtosis of Tensor
    pub fn kurtosis(&self) -> TensorResult<T>{ Ok(self.sub_scalar(self.mean_all()?)?.div_scalar(self.std_all(true)?)?.powi32(4)?.sum_all()?.div(T::from_f64(self.numel() as f64))) }

}
```

### `src/crates/Tensors/src/par.rs`

- 3,514 bytes; 97 lines; SHA-256 `7c36043d2e5b0c3a56e232027cf479cf0407b71953634a04268598ea63369f44`.

```rust
// File made using AI for faster tensor ops using rayon for parallel iterables
#[cfg(feature = "parallel")]
use rayon::prelude::*;

const MX_PARALLEL: usize = 1 << 15;

pub fn map_slice<A: Sync, R: Send>(src: &[A], f: impl Fn(&A) -> R + Sync + Send) -> Vec<R> {
    #[cfg(feature = "parallel")]
    if src.len() >= MX_PARALLEL {
        return src.par_iter().map(f).collect();
    }
    src.iter().map(f).collect()
}

/// Map integer positions without allocating a temporary index vector.
pub fn map_range<R: Send>(len: usize, f: impl Fn(usize) -> R + Sync + Send) -> Vec<R> {
    #[cfg(feature = "parallel")]
    if len >= MX_PARALLEL {
        return (0..len).into_par_iter().map(f).collect();
    }
    (0..len).map(f).collect()
}

pub fn zip_slices<A: Sync, B: Sync, R: Send>(a: &[A], b: &[B], f: impl Fn(&A, &B) -> R + Sync + Send) -> Vec<R> {
    #[cfg(feature = "parallel")]
    if a.len() >= MX_PARALLEL {
        return a.par_iter().zip(b.par_iter()).map(|(x, y)| f(x, y)).collect();
    }
    a.iter().zip(b.iter()).map(|(x, y)| f(x, y)).collect()
}

/// Run `f(row_index, row)` over `out.chunks_mut(row_len)`.
pub fn for_each_row<R: Send>(out: &mut [R], row_len: usize, work_per_row: usize, f: impl Fn(usize, &mut [R]) + Sync + Send) {
    if row_len == 0 {
        return;
    }
    #[cfg(feature = "parallel")]
    if (out.len() / row_len) * work_per_row >= MX_PARALLEL {
        out.par_chunks_mut(row_len).enumerate().for_each(|(i, r)| f(i, r));
        return;
    }
    out.chunks_mut(row_len).enumerate().for_each(|(i,r)| f(i, r));
}

pub fn reduce<T: Sync + Send + Copy, R: Send + Copy>(data: &[T], init: R, f: impl Fn(R, T) -> R + Sync + Send) -> R {
    data.iter().fold(init, |acc, &x| f(acc, x))
}

pub fn sort<T: Send + Ord>(data: &mut [T]) {
    #[cfg(feature = "parallel")]
    if data.len() >= MX_PARALLEL {
        data.par_sort();
        return;
    }
    data.sort();
}

pub fn reverse<T: Send>(data: &mut [T]) {
    #[cfg(feature = "parallel")]
    if data.len() >= MX_PARALLEL {
        data.reverse();
        return;
    }
    data.reverse();
}

pub fn sort_by<T: Send>(data: &mut [T], compare: impl Fn(&T, &T) -> std::cmp::Ordering + Sync + Send) {
    #[cfg(feature = "parallel")]
    if data.len() >= MX_PARALLEL {
        data.par_sort_by(compare);
        return;
    }
    data.sort_by(compare);
}


pub fn argmin<T: Sync + Send + Copy + PartialOrd>(data: &[T]) -> usize {
    #[cfg(feature = "parallel")]
    if data.len() >= MX_PARALLEL {
        return data.par_chunks(MX_PARALLEL).enumerate().map(|(chunk_idx, chunk)| {
                let (local_min_idx, _) = chunk.iter().enumerate().min_by(|(_, a), (_, b)| a.partial_cmp(b).unwrap()).unwrap();
                chunk_idx * MX_PARALLEL + local_min_idx
            }).min_by(|&a, &b| data[a].partial_cmp(&data[b]).unwrap()).unwrap();
    }
    data.iter().enumerate().min_by(|(_, a), (_, b)| a.partial_cmp(b).unwrap()).unwrap().0
}

pub fn argmax<T: Sync + Send + Copy + PartialOrd>(data: &[T]) -> usize {
    #[cfg(feature = "parallel")]
    if data.len() >= MX_PARALLEL {
        return data.par_chunks(MX_PARALLEL).enumerate().map(|(chunk_idx, chunk)| {
                let (local_max_idx, _) = chunk.iter().enumerate().max_by(|(_, a), (_, b)| a.partial_cmp(b).unwrap()).unwrap();
                chunk_idx * MX_PARALLEL + local_max_idx
            }).max_by(|&a, &b| data[a].partial_cmp(&data[b]).unwrap()).unwrap();
    }
    data.iter().enumerate().max_by(|(_, a), (_, b)| a.partial_cmp(b).unwrap()).unwrap().0
}
```

### `src/crates/Tensors/src/storage.rs`

- 1,071 bytes; 51 lines; SHA-256 `b83497b9bb4b0a7551c5e61b7b1a10c3a6aea37722fdf36e62ed20c003cffd23`.

```rust
use Utilities::device::Device::Device;
use crate::dtype::Element;

#[derive(Debug)]
pub enum Storage<T: Element> {
    Cpu(Vec<T>),
    #[cfg(feature = "cuda")]
    Cuda(crate::cuda::CudaStorage<T>),
}

impl<T: Element> Storage<T> {
    pub fn len(&self) -> usize {
        match self {
            Storage::Cpu(v) => v.len(),
            #[cfg(feature = "cuda")]
            Storage::Cuda(c) => c.len(),
        }
    }

    pub fn is_empty(&self) -> bool { self.len() == 0 }

    pub fn device(&self) -> Device {
        match self {
            Storage::Cpu(_) => Device::Cpu,
            #[cfg(feature = "cuda")]
            Storage::Cuda(c) => Device::Cuda(c.ordinal),
        }
    }

    pub fn as_cpu(&self) -> Option<&[T]> {
        match self {
            Storage::Cpu(v) => Some(v),
            #[cfg(feature = "cuda")]
            _ => None,
        }
    }

    pub fn as_ptr(&self) -> *const T {
        match self {
            Storage::Cpu(v) => v.as_ptr(),
            #[cfg(feature = "cuda")]
            _ => std::ptr::null(),
        }
    }





}

```

### `src/crates/Tensors/src/tensor.rs`

- 34,818 bytes; 806 lines; SHA-256 `e4ed46a36cca98191aa9192c22043df18248be2dae70219e5403f3b8870f412f`.

```rust
use Utilities::device::Device::Device;
#[cfg(feature = "cuda")]
use crate::cuda::sort;
use crate::dtype::{Element, Float};
use crate::error::{Result, TensorError};
use crate::layout::{normalize_dim, normalize_dim_inclusive, Layout};
use crate::par;
use Utilities::random::Random::Rng;
use crate::storage::Storage;
use std::borrow::Cow;
use std::cmp::Ordering;
use std::sync::Arc;

#[derive(Clone)]
pub struct Tensor<T: Element> {
    pub storage: Arc<Storage<T>>,
    pub layout: Layout,
}

impl<T: Element> Tensor<T> {
    /// Build from own handled and created memeory and layout
    /// Warning! User needs to guarentee valid memory and layout is provided
    pub fn from_comp(storage: Storage<T>, layout: Layout) -> Self {
        Tensor { storage: Arc::new(storage), layout }
    }


    /// Build a Tensor from 1d Vec
    pub fn from_1d(data: Vec<T>) -> Result<Self>{
        let l = data.len();
        Ok(Self::from_comp(Storage::Cpu(data), Layout::contiguous(&[l])))
    }

    /// Makes a NULL tensor
    /// !Warning: This tensor isnt safe to do operations on
    pub fn NULL() -> Result<Self>{
        Ok(Self::from_comp(Storage::Cpu(vec![]), Layout::contiguous(&[0])))        
    }


    /// Build a Tensor from 2d Vec
    pub fn from_2d(data: Vec<Vec<T>>) -> Result<Self>{
        let m = data.len();
        if m == 0 {
            return Err(TensorError::InvalidShape("Cannot build Tensor from empty array".to_string()))
        }
        let n = data[0].len();
        if data.iter().any(|r| r.len() != n) { return Err(TensorError::InvalidShape("Rows have diff lens".to_string())) }
        let data = data.into_iter().flatten().collect::<Vec<T>>();
        Ok(Self::from_comp(Storage::Cpu(data), Layout::contiguous(&[m,n])))
    }

    /// Build a Tensor from 3d Vec
    pub fn from_3d(data: Vec<Vec<Vec<T>>>) -> Result<Self>{
        let x = data.len();
        if x == 0 {
            return Err(TensorError::InvalidShape("Cannot build Tensor from empty array".to_string()))
        }
        let y = data[0].len();
        if y == 0 {
            return Err(TensorError::InvalidShape("Cannot build Tensor from empty array".to_string()))
        }
        let z = data[0][0].len();
        if data.iter().any(|a| a.len() != y || a.iter().any(|b| b.len() != z)) { return Err(TensorError::InvalidShape("Inconsistent nested lens".to_string())) }
        let data = data.into_iter().flatten().collect::<Vec<Vec<T>>>().into_iter().flatten().collect::<Vec<T>>();
        Ok(Self::from_comp(Storage::Cpu(data), Layout::contiguous(&[x,y,z])))
    }


    /// Build a Tensor from vec and shape
    pub fn from_vec(data: Vec<T>, shape: &[usize]) -> Result<Self> {
        let n: usize = shape.iter().product();
        if data.len() != n {
            return Err(TensorError::InvalidShape(format!("Insufficient elems: {} can't fill shape {:?}",data.len(), shape)));
        }
        Ok(Self::from_comp(Storage::Cpu(data), Layout::contiguous(shape)))
    }

    /// Create a scalar Tensor on Cpu
    pub fn scalar(v: T) -> Self {
        Self::from_comp(Storage::Cpu(vec![v]), Layout::contiguous(&[]))
    }

    pub fn downcast_f64(&self) -> Result<Vec<f64>>{
        Ok(self.to_vec()?.into_iter().map(T::to_f64).collect())
    }

    pub fn downcast_f32(&self) -> Result<Vec<f32>>{
        Ok(self.to_vec()?.into_iter().map(|x| x.to_f64() as f32).collect())
    }

    /// Create a new array filled with same elem on Cpu 
    pub fn fill(shape: &[usize], v: T) -> Self {
        let n = shape.iter().product();
        #[cfg(feature = "cuda")]
        if T::CUDA_TYPE.is_some() {
            use crate::cuda::CudaStorage;
 
            return Self::from_comp(
                Storage::Cuda(CudaStorage::from_host(&crate::cuda::fill(shape, v, 0).unwrap().to_vec().unwrap(),0).unwrap()),
                Layout::contiguous(shape)
            );
        }
        Self::from_comp(Storage::Cpu(vec![v; n]), Layout::contiguous(shape))
    }

    /// Create a new array filled with 0/0.0 on Cpu 
    pub fn zeros(shape: &[usize]) -> Self {Self::fill(shape, T::zero())}

    /// Create a new array filled with 1/1.0 on Cpu 
    pub fn ones(shape: &[usize]) -> Self { Self::fill(shape, T::one()) }

    /// Create a new array filled with 0/0.0 on the current tensor's device
    pub fn zeros_like(&self) -> Self { Self::zeros(self.shape()).on_device_unchecked(self.device()) }

    /// Create a new array filled with 1/1.0 on the current tensor's device
    pub fn ones_like(&self) -> Self { Self::ones(self.shape()).on_device_unchecked(self.device()) }

    /// Create a new array filled with same elem on the current tensor's device
    pub fn fill_like(&self, v: T) -> Self { Self::fill(self.shape(), v).on_device_unchecked(self.device()) }

    /// Program panics on failure, use only when guarenteed valid
    pub fn on_device_unchecked(self, dev: Device) -> Self { self.on(dev).expect(&format!("Failed to move tensor to {}",dev))}

    /// Create a Tensor from a range
    pub fn arange(start: T, end: T, step: T) -> Result<Self> {
        if step == T::zero() { return Err(TensorError::InvalidShape("Step canot be 0".into()));}
        #[cfg(feature = "cuda")]
        if T::CUDA_TYPE.is_some() { return crate::cuda::arange(start, end, step, 0);}
        let mut v = Vec::new();
        let mut x = start;
        while (step > T::zero() && x < end) || (step < T::zero() && x > end) {
            v.push(x);
            x += step;
        }
        let l = v.len();
        Self::from_vec(v, &[l])
    }

    /// Identity matrix
    pub fn eye(n: usize) -> Self {
        let mut v = vec![T::zero(); n * n];
        for i in 0..n { v[i * n + i] = T::one(); }
        Self::from_vec(v, &[n, n]).unwrap()
    }

    /// Build a tensor by calling fn on every multi-index
    // Made using AI
    pub fn from_fn(shape: &[usize], mut f: impl FnMut(&[usize]) -> T) -> Self {
        let n: usize = shape.iter().product();
        let mut idx = vec![0usize; shape.len()];
        let mut v = Vec::with_capacity(n);
        for _ in 0..n {
            v.push(f(&idx));
            for d in (0..shape.len()).rev() {
                idx[d] += 1;
                if idx[d] < shape[d] { break; }
                idx[d] = 0;
            }
        }
        Self::from_vec(v, shape).unwrap()
    }
}

impl<T: Float> Tensor<T> {

    /// Sort a tensor
    pub fn sort(&self) -> Result<Self> {
        let compare = |a: &T, b: &T| match (a.to_f64().is_nan(), b.to_f64().is_nan()) {
            (true, true) => std::cmp::Ordering::Equal,
            (true, false) => std::cmp::Ordering::Greater,
            (false, true) => std::cmp::Ordering::Less,
            (false, false) => a.partial_cmp(b).unwrap_or(std::cmp::Ordering::Equal),
        };
        match &*self.storage {
            Storage::Cpu(_) => {
                let mut values = self.to_vec()?;
                par::sort_by(&mut values, compare);
                Self::from_vec(values, &[self.numel()])
            }
            #[cfg(feature = "cuda")]
            Storage::Cuda(_) => crate::cuda::sort(self),
        }
    }

    /// Sort a tensor
    pub fn reverse(&self) -> Result<Self> {
        match &*self.storage {
            Storage::Cpu(_) => {
                let mut values = self.to_vec()?;
                par::reverse(&mut values);
                Self::from_vec(values, &[self.numel()])
            }
            #[cfg(feature = "cuda")]
            Storage::Cuda(_) => {
                let mut values = self.to_vec()?;
                par::reverse(&mut values);
                Self::from_vec(values, &[self.numel()])?.to_device(Device::Cuda(0))
            }
        }
    }


    /// Sort a tensor in descending
    pub fn sort_desc(&self) -> Result<Self> {
        let compare = |a: &T, b: &T| match (a.to_f64().is_nan(), b.to_f64().is_nan()) {
            (true, true) => std::cmp::Ordering::Equal,
            (true, false) => std::cmp::Ordering::Less,
            (false, true) => std::cmp::Ordering::Greater,
            (false, false) => b.partial_cmp(a).unwrap_or(std::cmp::Ordering::Equal),
        };
        match &*self.storage {
            Storage::Cpu(_) => {
                let mut values = self.to_vec()?;
                par::sort_by(&mut values, compare);
                Self::from_vec(values, &[self.numel()])
            }
            #[cfg(feature = "cuda")]
            Storage::Cuda(_) => crate::cuda::sort_desc(self),
        }
    }

    /// Sort using comparison fn
    pub fn sort_by(&self,compare: &fn(&T,&T) -> Ordering) -> Result<Self> {
        match &*self.storage {
            Storage::Cpu(_) => {
                let mut values = self.to_vec()?;
                par::sort_by(&mut values, compare);
                Self::from_vec(values, &[self.numel()])
            }
            #[cfg(feature = "cuda")]
            Storage::Cuda(_) => crate::cuda::sort_by(self, *compare),
        }
    }


    /// Create a n elem tensor on a range
    pub fn linspace(start: T, end: T, steps: usize) -> Self {
        let step = if steps > 1 { (end - start) / T::from_f64((steps - 1) as f64) } else { T::zero() };
        #[cfg(feature = "cuda")]
        if T::CUDA_TYPE.is_some() {
            return crate::cuda::arange(start, end + step, step, 0).unwrap();
        }
        let (st, ed) = (start.to_f64(), end.to_f64());
        let v: Vec<T> = (0..steps).map(|i| T::from_f64(st + (ed - st) *  if steps > 1 { i as f64 / (steps - 1) as f64 } else { 0.0 })).collect();
        Self::from_vec(v, &[steps]).unwrap()
    }
    
    /// Create a tensor sampled from unit Uniform distrib
    pub fn rand(shape: &[usize], rng: &mut Rng) -> Self {
        Self::from_vec((0..shape.iter().product()).map(|_| T::from_f64(rng.uniform())).collect(), shape).unwrap()
    }

    /// Create a tensor sampled from normal distrib
    pub fn randn(shape: &[usize], rng: &mut Rng) -> Self {
        Self::from_vec((0..shape.iter().product()).map(|_| T::from_f64(rng.normal())).collect(), shape).unwrap()
    }    
}

impl<T: Element> Tensor<T> {
    /// Get device
    pub fn device(&self) -> Device { self.storage.device() }
    /// Get device str
    pub fn device_str(&self) -> Option<&'static str> { T::CUDA_TYPE }
    /// Get dtype of elem the Tensor is holding
    pub fn dtype(&self) -> &'static str { T::NAME }
    /// Get shape of Tensor
    pub fn shape(&self) -> &[usize] { self.layout.shape() }
    /// Get strides of iterating over Tensor
    pub fn strides(&self) -> &[isize] { self.layout.strides() }
    /// Get memory offset of where Tensor is storred
    pub fn offset(&self) -> usize { self.layout.offset() }
    /// No of dimension of Tensor
    pub fn ndim(&self) -> usize { self.layout.ndim() }
    /// No of elems of Tensor
    pub fn numel(&self) -> usize { self.layout.numel() }
    /// Is tensor contigious
    pub fn is_contiguous(&self) -> bool { self.layout.is_contiguous() }
    /// Get layout of Tensor
    pub fn layout(&self) -> &Layout { &self.layout }
    /// Get layout of Storage 
    pub fn storage(&self) -> &Storage<T> { &self.storage }
    
    /// Get data on a host
    pub fn host_data(&self) -> Result<Cow<'_, [T]>> {
        match &*self.storage {
            Storage::Cpu(v) => {
                if self.layout.is_contiguous() {
                    let o = self.layout.offset();
                    Ok(Cow::Borrowed(&v[o..o + self.numel()]))
                } else {
                    Ok(Cow::Owned(self.layout.offsets().map(|o| v[o]).collect()))
                }
            }
            #[cfg(feature = "cuda")]
            Storage::Cuda(c) => {
                let v = c.to_host()?;
                Ok(Cow::Owned(self.layout.offsets().map(|o| v[o]).collect()))
            }
        }
    }

    /// Get vector of the data
    pub fn to_vec(&self) -> Result<Vec<T>> { 
        Ok(self.host_data()?.to_vec()) 
    }

    /// Returns the item in a Scalar or unit Tensor
    pub fn item(&self) -> Result<T> {
        if self.numel() != 1 { return Err(TensorError::InvalidShape(format!("Item needs 1 elem, tensor has {:?}", self.shape())));}
        Ok(self.host_data()?[0])
    }

    /// Index on an elem
    pub fn get(&self, index: &[usize]) -> Result<T> {
        if index.len() != self.ndim() || index.iter().zip(self.shape()).any(|(i, s)| i >= s) { return Err(TensorError::InvalidShape(format!("Index {:?} out of bounds for {:?}", index, self.shape())));}
        let mut t = self.clone();
        for (d, &i) in index.iter().enumerate().rev() {
            t = Tensor { storage: t.storage.clone(), layout: t.layout.select(d, i)? }; 
        }
        t.item()
    }

    /// Move Tensor to a device
    pub fn to_device(&self, dev: Device) -> Result<Self> {
        if self.device() == dev { return Ok(self.clone()); }
        let host = self.host_data()?.into_owned();
        match dev {
            Device::Cpu => Self::from_vec(host, self.shape()),
            Device::Cuda(_ordinal) => {
                #[cfg(feature = "cuda")]
                {
                    let c = crate::cuda::CudaStorage::from_host(&host, _ordinal)?;
                    Ok(Self::from_comp(Storage::Cuda(c), Layout::contiguous(self.shape())))
                }
                #[cfg(not(feature = "cuda"))]
                { Err(TensorError::Unsupported("Please enable cuda feature to move Tensor to Cuda device".into())) }
            }
        }
    }

    /// Same as to_device, moves Tensor to specified device
    pub fn on(&self,dev: Device) -> Result<Self>{
        self.to_device(dev)
    }
    
    /// Move Tensor to CPU
    pub fn cpu(&self) -> Result<Self> { 
        self.to_device(Device::Cpu) 
    }
    
    /// Move Tensor to a Cuda device
    pub fn cuda(&self, ordinal: usize) -> Result<Self> { 
        self.to_device(Device::Cuda(ordinal)) 
    }

    /// Create a scalar Tensor on the Tensor's device
    pub fn scalar_like(&self, v: T) -> Result<Self> {
        Tensor::scalar(v).on(self.device())
    } 

    /// Create a scalar Tensor on provided Device
    pub fn scalar_on(v:T,dev: Device) -> Result<Self>{
        Tensor::scalar(v).on(dev)
    }

    /// Check if two tensors are on same device
    pub fn same_device(&self, other: &Self) -> Result<()> {
        if self.device() != other.device() {
            Err(TensorError::DeviceMismatch { lhs: self.device(), rhs: other.device() })
        } else { Ok(()) }
    }

    /// Do a TensorOp on self in CPU and return
    pub fn via_host<R: Element>(&self, f: impl FnOnce(&Tensor<T>) -> Result<Tensor<R>>) -> Result<Tensor<R>> {
        if self.device().is_cpu() { return f(self); }
        let out = f(&self.cpu()?)?;
        if R::CUDA_TYPE.is_some() { out.to_device(self.device()) } else { Ok(out) }
    }

    /// Compact a tensor
    pub fn compact(&self) -> Result<Self> {
        if self.layout.is_contiguous() && self.layout.offset() == 0 && self.storage.len() == self.numel() {
            return Ok(self.clone());
        }
        match &*self.storage {
            Storage::Cpu(_) => Self::from_vec(self.host_data()?.into_owned(), self.shape()),
            #[cfg(feature = "cuda")]
            Storage::Cuda(_) => crate::cuda::compact(self),
        }
    }

    /// Return a Contigous tensor
    pub fn to_contiguous(&self) -> Result<Self> {
        if self.layout.is_contiguous() { Ok(self.clone()) } else { self.compact() }
    }

    /// Get the Tensor according to layout view provided
    pub fn view_as(&self, layout: Layout) -> Self { Tensor { storage: self.storage.clone(), layout } }
    
    /// Reshape tensor, supporting one unknown dim
    pub fn reshape(&self, shape: &[isize]) -> Result<Self> {
        // Handle the -1 shape if present
        let known: usize = shape.iter().filter_map(|s| if *s >= 0 {Some(*s as usize)} else {None}).product();
        let n_neg = shape.iter().filter(|&&s| s < 0).count();
        if n_neg > 1 || (n_neg == 1 && (known == 0 || self.numel() % known != 0 /* This is since unknown dim is a whole num multiple cant be fractional */)) {
            return Err(TensorError::InvalidShape(format!("Cannot infer shape {:?}", shape)));
        }
        // Updated shape conisisting of no negatives
        let shape: Vec<usize> = shape.iter().map(|&s| if s < 0 { self.numel() / known } else { s as usize }).collect();
        if shape.iter().product::<usize>() != self.numel() { return Err(TensorError::InvalidShape(format!("Can't reshape {:?} into {:?}", self.shape(), shape)));}
        let base = self.to_contiguous()?;
        Ok(base.view_as(base.layout.reshape(&shape)?))
    }


    /// Reshape to a flat 1D tensor
    pub fn flatten(&self) -> Result<Self> { self.reshape(&[self.numel() as isize]) }

    /// Transpose along two dims
    pub fn transpose(&self, d0: isize, d1: isize) -> Result<Self> {
        let (a, b) = (normalize_dim(d0, self.ndim())?, normalize_dim(d1, self.ndim())?);
        Ok(self.view_as(self.layout.transpose(a, b)?))
    }

    /// Transpose along last two dims    
    pub fn t(&self) -> Result<Self> { self.transpose(-2, -1) }

    /// Takes a 0 indexed array containing all elems till len-1
    /// And then based on the value at that idx reorders the Tensor
    /// Eg: Convert a tensor like 6,7,8,9,10 -> 10,9,7,8,6 using dim=[4,3,1,2,0] 
    pub fn permute(&self, dims: &[usize]) -> Result<Self> { Ok(self.view_as(self.layout.permute(dims)?)) }

    /// Append a new dimension of 1 element
    pub fn unsqueeze(&self, dim: isize) -> Result<Self> { Ok(self.view_as(self.layout.unsqueeze(normalize_dim_inclusive(dim, self.ndim())?)))}

    /// Remove a 1 element dimension
    pub fn squeeze(&self, dim: isize) -> Result<Self> { Ok(self.view_as(self.layout.squeeze(normalize_dim(dim, self.ndim())?)?))}

    /// Remove all 1 element dims
    pub fn squeeze_all(&self) -> Result<Self> {
        let shape: Vec<isize> = self.shape().iter().copied().filter_map(|s| if s != 1{Some(s as isize)}else{None}).collect();
        self.reshape(&shape)
    }

    /// No copy layout broadcast
    pub fn broadcast_to(&self, shape: &[usize]) -> Result<Self> { Ok(self.view_as(self.layout.broadcast_to(shape)?)) }   
    pub fn expand(&self, shape: &[usize]) -> Result<Self> { self.broadcast_to(shape) }

    /// Pick a dim and get a slice from that dim
    pub fn narrow(&self, dim: isize, start: usize, len: usize) -> Result<Self> { Ok(self.view_as(self.layout.narrow(normalize_dim(dim, self.ndim())?, start, len)?))}

    /// Pick a dim  return the tensor along that entire dim
    pub fn select(&self, dim: isize, index: usize) -> Result<Self> { Ok(self.view_as(self.layout.select(normalize_dim(dim, self.ndim())?, index)?))}

    /// Similar to indexing operation
    pub fn index(self,index: &[isize]) -> Result<Self>{
        if self.ndim() < index.len() {return Err(TensorError::InvalidShape("Index provided is longer then tensor ndim".into()))}
        let sel_clone= self.clone();
        let shape = sel_clone.shape();
        let mut cur = self;
        for ((i,v),ndim) in index.iter().enumerate().zip(shape){
            cur = cur.select(i as isize, normalize_dim(*v, *ndim)?)?;
        }
        Ok(cur.clone())
    }


    /// Slice consecutive dimensions using [start, end, ...]
    pub fn slice(self,index: &[usize]) -> Result<Self>{
        if index.len() & 1 != 0{return Err(TensorError::InvalidShape("The index array has to be an even length array".into()));}
        if self.ndim() < index.len()/2 {return Err(TensorError::InvalidShape("The index array has more constraints than dimensions on tensor".into()));}

        let mut out = self;
        for (dim, range) in index.chunks_exact(2).enumerate() {
            let (start, end) = (range[0], range[1]);
            let dim_size = out.shape()[dim];
            if start > end || end > dim_size { return Err(TensorError::InvalidShape(format!( "Slice range {start}..{end} out of bounds for dimension {dim} with length {dim_size}"))); } 
            out = out.narrow(dim as isize, start, end - start)?;
        }
        Ok(out)
    }


    /// Reverse elem orderign along a dim
    pub fn flip(&self, dim: isize) -> Result<Self> { Ok(self.view_as(self.layout.flip(normalize_dim(dim, self.ndim())?)?))}

    /// Move dim to the last position suggested and made by AI for reductions
    pub fn movedim_last(&self, dim: usize) -> Result<Self> {
        let mut perm: Vec<usize> = (0..self.ndim()).filter(|&d| d != dim).collect();
        perm.push(dim);
        self.permute(&perm)
    }

    /// Parallelised Rayon Map function
    pub fn map<R: Element>(&self, f: impl Fn(T) -> R + Sync + Send) -> Result<Tensor<R>> {
        let data = self.host_data()?;
        let out = par::map_slice(&data, |&x| f(x));
        let t = Tensor::from_vec(out, self.shape())?;
        if R::CUDA_TYPE.is_some() { t.to_device(self.device()) } else { Ok(t) }
    }

    pub fn cast<U: Element>(&self) -> Result<Tensor<U>> { self.map(|x| U::from_f64(x.to_f64())) }

    /// Check if two tensors are equal using absolute and relative tolerance formula
    // To deal with FP
    pub fn allclose(&self, other: &Self, rtol: f64, atol: f64) -> bool {
        if self.shape() != other.shape() { return false; }
        match (self.host_data(), other.host_data()) {
            (Ok(a), Ok(b)) => a.iter().zip(b.iter()).all(|(x, y)| {
                let (x, y) = (x.to_f64(), y.to_f64());
                (x - y).abs() <= atol + rtol * y.abs()
            }),
            _ => false,
        }
    }

    /// Concats Tensors across an existing dim
    // Used AI to make this funcion
    pub fn cat(tensors: &[&Tensor<T>], dim: isize) -> Result<Self> {
        let first = *tensors.first().ok_or_else(|| TensorError::InvalidShape("No tensors provided to Concat".into()))?;
        let d = normalize_dim(dim, first.ndim())?;
        let mut out_shape = first.shape().to_vec();
        out_shape[d] = 0;
        for t in tensors {
            first.same_device(t)?;
            let ok = t.ndim() == first.ndim() && (0..t.ndim()).all(|i| i == d || t.shape()[i] == first.shape()[i]);
            if !ok { return Err(TensorError::ShapeMismatch { op: "Concat", lhs: first.shape().to_vec(), rhs: t.shape().to_vec() });}
            out_shape[d] += t.shape()[d];
        }
        let outer: usize = first.shape()[..d].iter().product();
        let inner: usize = first.shape()[d + 1..].iter().product();
        let datas: Vec<Cow<[T]>> = tensors.iter().map(|t| t.host_data()).collect::<Result<_>>()?;
        let mut out = Vec::with_capacity(out_shape.iter().product());
        for o in 0..outer {
            for (t, data) in tensors.iter().zip(&datas) {
                let chunk = t.shape()[d] * inner;
                out.extend_from_slice(&data[o * chunk..(o + 1) * chunk]);
            }
        }
        Tensor::from_vec(out, &out_shape)?.to_device(first.device())
    }

    // Create new Tensor by concatting with self
    pub fn cat_with(&self,tensors: &[&Tensor<T>], dim: isize) -> Result<Self>{
        let cl = self.clone();
        let mut tensors = tensors.to_vec();
        tensors.insert(0, &cl);
        Tensor::<T>::cat(&tensors, dim)
    } 

    /// Stacks tensor along a dim new dim
    pub fn stack(tensors: &[&Tensor<T>], dim: isize) -> Result<Self> {
        let first = *tensors.first().ok_or_else(|| TensorError::InvalidShape("No Tensors provided to stack".into()))?;
        let d = normalize_dim_inclusive(dim, first.ndim())? as isize;
        let expanded: Vec<Tensor<T>> = tensors.iter().map(|t| t.unsqueeze(d)).collect::<Result<_>>()?; // new dim created for each tensor , dim [d0,d1,...dn+1]
        let refs: Vec<&Tensor<T>> = expanded.iter().collect();
        Self::cat(&refs, d) // Cat across th new dim
    }

    // Create new Tensor by stackign with self
    pub fn stack_with(&self,tensors: &[&Tensor<T>], dim: isize) -> Result<Self>{
        let cl = self.clone();
        let mut tensors = tensors.to_vec();
        tensors.insert(0, &cl);
        Tensor::<T>::stack(&tensors, dim)
    } 

    /// Slice of indexes along dims
    /// i.e dim=0,indices:[1,4,5] it selects the 1st ,4th and 5th row
    pub fn index_select(&self, dim: isize, indices: &[usize]) -> Result<Self> {
        let d = normalize_dim(dim, self.ndim())?;
        if let Some(&bad) = indices.iter().find(|&&i| i >= self.shape()[d]) { return Err(TensorError::InvalidShape(format!("Index {bad} out of bounds for dimension {d} with length {}",self.shape()[d]))); }
        let mut out_shape = self.shape().to_vec();
        out_shape[d] = indices.len();
        match &*self.storage {
            Storage::Cpu(_) => {
                let src = self.compact()?;
                let src_data = src.storage.as_cpu().expect("CPU compact stays on CPU");
                let inner: usize = self.shape()[d + 1..].iter().product();
                let outer: usize = self.shape()[..d].iter().product();
                let width = indices.len() * inner;
                let out_len = outer * width;
                let out = par::map_range(out_len, |i| {
                    let outer_i = i / width;
                    let in_block_i = i % width;
                    let selected_i = in_block_i / inner;
                    let inner_i = in_block_i % inner;
                    let src_i = outer_i * self.shape()[d] * inner + indices[selected_i] * inner + inner_i;
                    src_data[src_i]
                });
                Self::from_vec(out, &out_shape)
            }
            #[cfg(feature = "cuda")]
            Storage::Cuda(_) => crate::cuda::index_select(self, d, indices, &out_shape),
        }
    }


    /// Select elements from flattened tensor using zero-based indices into 1d tensor
    /// Takes values at indices in ther flat repr of tensor
    pub fn take(&self, indices: &[usize]) -> Result<Self> {
        let flat = self.flatten()?;
        flat.index_select(0, indices)
    }

    /// Select elements from the flattened logical tensor using zero-based indices
    /// Same as Tensor::take
    pub fn gather_flat(&self, indices: &[usize]) -> Result<Self> {
        self.take(indices)
    }

    /// Gather values along `dim` using an integer index tensor. 
    /// Simular to permute wheere indices have elems 0..n where n is the number of elemenst across that dim
    pub fn gather(&self, dim: isize, indices: &Tensor<i64>) -> Result<Self> {
        let d = normalize_dim(dim, self.ndim())?;
        if indices.ndim() != self.ndim() || (0..self.ndim()).any(|axis| axis != d && indices.shape()[axis] != self.shape()[axis]){ return Err(TensorError::ShapeMismatch {op: "Gather",lhs: self.shape().to_vec(),rhs: indices.shape().to_vec()}); }
        let raw_indices = indices.host_data()?;
        if let Some(&bad) = raw_indices.iter().find(|&&i| i < 0 || i as u128 >= self.shape()[d] as u128) { return Err(TensorError::InvalidShape(format!("Gather index {bad} out of bounds for dimension {d} with length {}",self.shape()[d]))); }
        let index_data: Vec<usize> = raw_indices.iter().map(|&i| i as usize).collect();
        let out_shape = indices.shape().to_vec();
        match &*self.storage {
            Storage::Cpu(_) => {
                let src = self.compact()?;
                let src_data = src.storage.as_cpu().expect("CPU compact stays on CPU");
                let inner: usize = self.shape()[d + 1..].iter().product();
                let index_dim = indices.shape()[d];
                let width = index_dim * inner;
                let out = par::map_range(indices.numel(), |i| {
                    let outer_i = i / width;
                    let in_block_i = i % width;
                    let inner_i = in_block_i % inner;
                    let src_i = outer_i * self.shape()[d] * inner + index_data[i] * inner + inner_i;
                    src_data[src_i]
                });
                Self::from_vec(out, &out_shape)
            }
            #[cfg(feature = "cuda")]
            Storage::Cuda(_) => crate::cuda::gather(self, d, &index_data, &out_shape),
        }
    }

    /// Split into 'size' chunks along dim
    pub fn split(&self, dim: isize, size: usize) -> Result<Vec<Self>> {
        let d = normalize_dim(dim, self.ndim())?;
        let n = self.shape()[d];
        (0..n).step_by(size.max(1)).map(|s| self.narrow(d as isize, s, size.min(n - s))).collect()
    }

    /// Split into n chunks along dim
    pub fn chunk(&self, dim: isize, chunks: usize) -> Result<Vec<Self>> {
        let d = normalize_dim(dim, self.ndim())?;
        let n = self.shape()[d];
        let chunk_sz = (n + chunks - 1) / chunks;
        (0..chunks).map(|i| {
            let st = i * chunk_sz;
            self.narrow(d as isize, st,chunk_sz.min(n - st))
        }).collect()
    }

    /// Select elements using bool mask
    pub fn masked_select(&self, mask: &Tensor<T>) -> Result<Self> {
        if self.shape() != mask.shape() { return Err(TensorError::ShapeMismatch { op: "masked_select", lhs: self.shape().to_vec(), rhs: mask.shape().to_vec() });}
        match &*self.storage {
            Storage::Cpu(_) => {
                let data = self.host_data()?;
                let mask_data = mask.host_data()?;
                let selected: Vec<T> = data.iter().zip(mask_data.iter()).filter(|&(_, m)| *m != T::zero()).map(|(&v, _)| v).collect();
                Self::from_vec(selected.clone(), &[selected.len()])
            }
            #[cfg(feature = "cuda")]
            Storage::Cuda(_) => crate::cuda::masked_select(self, mask),
        }
    }

    /// Scatter values at indices along dim
    pub fn scatter(&self, dim: isize, index: &Tensor<i32>, src: &Tensor<T>) -> Result<Self> {
        let d = normalize_dim(dim, self.ndim())?;
        if index.shape() != src.shape() { return Err(TensorError::ShapeMismatch { op: "scatter", lhs: index.shape().to_vec(), rhs: src.shape().to_vec() }); }
        match &*self.storage {
            Storage::Cpu(_) => {
                let mut out = self.to_vec()?;
                let index_data = index.host_data()?;
                let src_data = src.host_data()?;
                let inner: usize = self.shape()[d + 1..].iter().product();
                for i in 0..src.numel() {
                    let outer_i = i / (src.shape()[d] * inner);
                    let in_block_i = i % (src.shape()[d] * inner);
                    let inner_i = in_block_i % inner;
                    let idx = index_data[i] as usize;
                    if idx < self.shape()[d] {
                        let out_i = outer_i * self.shape()[d] * inner + idx * inner + inner_i;
                        out[out_i] = src_data[i];
                    }
                }
                Self::from_vec(out, self.shape())
            }
            #[cfg(feature = "cuda")]
            Storage::Cuda(_) => crate::cuda::scatter(self, d, index, src),
        }
    }

    /// Indices that would sort the tensor
    pub fn argsort(&self) -> Result<Tensor<i64>> {
        match &*self.storage {
            Storage::Cpu(_) => {
                let data = self.host_data()?;
                let mut indexed: Vec<(T, usize)> = data.iter().enumerate().map(|(i, &v)| (v, i)).collect();
                indexed.sort_by(|a, b| {
                    match (a.0.to_f64().is_nan(), b.0.to_f64().is_nan()) {
                        (true, true) => std::cmp::Ordering::Equal,
                        (true, false) => std::cmp::Ordering::Greater,
                        (false, true) => std::cmp::Ordering::Less,
                        (false, false) => a.0.partial_cmp(&b.0).unwrap_or(std::cmp::Ordering::Equal),
                    }
                });
                Tensor::from_vec(indexed.iter().map(|(_, i)| *i as i64).collect(), self.shape())
            }
            #[cfg(feature = "cuda")]
            Storage::Cuda(_) => {
                let cpu_self = self.cpu()?;
                let result = cpu_self.argsort()?;
                result.to_device(self.device())
            }
        }
    }

    /// Return unique elements in tensor
    pub fn unique(&self) -> Result<Self> {
        match &*self.storage {
            Storage::Cpu(_) => {
                let data = self.host_data()?;
                let mut sorted: Vec<T> = data.to_vec();
                sorted.sort_by(|a, b| a.partial_cmp(b).unwrap_or(std::cmp::Ordering::Equal));
                sorted.dedup();
                let l = sorted.len();
                Self::from_vec(sorted, &[l])
            }
            #[cfg(feature = "cuda")]
            Storage::Cuda(_) => {
                let cpu_self = self.cpu()?;
                let result = cpu_self.unique()?;
                result.to_device(self.device())
            }
        }
    }

    /// Return top k elements and their indices
    pub fn topk(&self, k: usize) -> Result<(Self, Tensor<i64>)> {
        let argsorted = self.argsort()?;
        let top_indices = argsorted.flatten()?.narrow(0, 0, k)?;
        let top_values = self.take(&top_indices.host_data()?.iter().map(|&i| i as usize).collect::<Vec<_>>())?;
        Ok((top_values, top_indices))
    }

    /// Repeat tensor along dims
    pub fn repeat(&self, dim: isize, repeats: usize) -> Result<Self> {
        let d = normalize_dim(dim, self.ndim())?;
        let mut out_shape = self.shape().to_vec();
        out_shape[d] *= repeats;
        match &*self.storage {
            Storage::Cpu(_) => {
                let data = self.host_data()?;
                let inner: usize = self.shape()[d + 1..].iter().product();
                let dim_size = self.shape()[d];
                let out_len = out_shape.iter().product();
                let out = par::map_range(out_len, |i| {
                    let outer_i = i / (repeats * dim_size * inner);
                    let dim_i = (i / inner) % dim_size;
                    let inner_i = i % inner;
                    let src_i = outer_i * dim_size * inner + dim_i * inner + inner_i;
                    data[src_i]
                });
                Self::from_vec(out, &out_shape)
            }
            #[cfg(feature = "cuda")]
            Storage::Cuda(_) => {
                let cpu_self = self.cpu()?;
                let result = cpu_self.repeat(0, repeats)?;
                result.to_device(self.device())
            }
        }
    }

    /// Len of tensor along a dim
    pub fn len(&self,dim:isize) -> Result<usize>{
        Ok(self.select(dim, 0)?.to_vec()?.len())
    }

    pub fn deref_as_f64(&self) -> Result<Vec<f64>>{
        Ok(self.to_vec()?.iter().map(|x| x.to_f64()).collect())
    }

    pub fn deref_as_f32(&self) -> Result<Vec<f32>>{
        Ok(self.to_vec()?.iter().map(|x| x.to_f32()).collect())
    }

}

pub fn deref_as_f64<T:Float>(v:&Vec<T>) -> Vec<f64>{
    v.iter().map(|x| x.to_f64()).collect()
}

pub fn deref_as_f32<T:Float>(v:&Vec<T>) -> Vec<f32>{
    v.iter().map(|x| x.to_f32()).collect()
}
```

### `src/crates/Transforms/Cargo.toml`

- 239 bytes; 10 lines; SHA-256 `6e1072bd142b84ede6e47cd09bc648318d96e7bdcf93d61254ac20a217913490`.

```toml
[package]
name = "Transforms"
version = "0.1.0"
edition = "2024"

[dependencies]
Tensors = { path = "../Tensors" }
MachineLearnModels = { path = "../MachineLearnModels" }
rand = "0.8"
image = { version = "0.25", default-features = false }
```

### `src/crates/Transforms/src/image.rs`

- 4,451 bytes; 103 lines; SHA-256 `a150c4415ddeca1ec1ef9acc0f97daa33a08b0d7af8e803d8fc6bc7060e4a3dd`.

```rust
use image::imageops::GaussianBlurParameters;
use ::image::{DynamicImage, GenericImageView, imageops::FilterType};
#[derive(Clone, Copy, Debug, PartialEq)]
pub enum ImageTransform {
    Resize {width: u32,height: u32,filter: ResizeFilter},
    CenterCrop {width: u32,height: u32},
    Crop {x: u32,y: u32,width: u32,height: u32},
    Rotate90,
    Rotate180,
    Rotate270,
    FlipHorizontal,
    FlipVertical,
    Grayscale,
    HueRotate{degree: i32},
    Invert,
    Unsharpen{sigma:f32,threshold:i32},
    Blur {sigma: f32},
    Brightness {amount: i32},
    Contrast {amount: f32},
}

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum ResizeFilter {
    Nearest,
    Triangle,
    CatmullRom,
    Gaussian,
    Lanczos3,
}

impl From<ResizeFilter> for FilterType {
    fn from(filter: ResizeFilter) -> Self {
        match filter {
            ResizeFilter::Nearest => FilterType::Nearest,
            ResizeFilter::Triangle => FilterType::Triangle,
            ResizeFilter::CatmullRom => FilterType::CatmullRom,
            ResizeFilter::Gaussian => FilterType::Gaussian,
            ResizeFilter::Lanczos3 => FilterType::Lanczos3,
        }
    }
}

pub fn apply(image: &DynamicImage, transform: &ImageTransform) -> Result<DynamicImage, String> {
    let (width, height) = image.dimensions();
    match *transform {
        ImageTransform::Resize {width,height,filter} => {
            if width == 0 || height == 0 { return Err("Resize dims must be non zero".into()); }
            Ok(image.resize_exact(width, height, filter.into()))
        },
        ImageTransform::Unsharpen { sigma, threshold } => Ok(image.unsharpen(sigma, threshold)),
        ImageTransform::Crop {x,y,width: crop_width,height: crop_height} => {
            validate_crop(x, y, crop_width, crop_height, width, height)?;
            Ok(image.crop_imm(x, y, crop_width, crop_height))
        }
        ImageTransform::CenterCrop {width: crop_width,height: crop_height} => {
            validate_crop(0, 0, crop_width, crop_height, width, height)?;
            let x = (width - crop_width) / 2;
            let y = (height - crop_height) / 2;
            Ok(image.crop_imm(x, y, crop_width, crop_height))
        },
        ImageTransform::HueRotate { degree } => Ok(image.huerotate(degree)),

        ImageTransform::Rotate90 => Ok(image.rotate90()),
        ImageTransform::Rotate180 => Ok(image.rotate180()),
        ImageTransform::Rotate270 => Ok(image.rotate270()),
        ImageTransform::FlipHorizontal => Ok(image.fliph()),
        ImageTransform::FlipVertical => Ok(image.flipv()),
        ImageTransform::Grayscale => Ok(image.grayscale()),
        ImageTransform::Invert => {
            let mut result = image.clone();
            result.invert();
            Ok(result)
        }
        ImageTransform::Blur { sigma } => {
            if !sigma.is_finite() || sigma < 0.0 { return Err("Blur sigma must be finite and non-negative".into()); }
            Ok(image.blur(sigma))
        }
        ImageTransform::Brightness { amount } => Ok(image.brighten(amount)),
        ImageTransform::Contrast { amount } => { 
            if !amount.is_finite() { return Err("Contrast amount must be finite".into()); }
            Ok(image.adjust_contrast(amount))
        }
    }
}

fn validate_crop(x: u32,y: u32,crop_width: u32,crop_height: u32,width: u32,height: u32) -> Result<(), String> {
    if crop_width == 0 || crop_height == 0 { return Err("Crop dims must be non zero".into());}
    if x > width || y > height || crop_width > width.saturating_sub(x) || crop_height > height.saturating_sub(y){ return Err(format!("Crop ({x}, {y}, {crop_width}, {crop_height}) exceeds image bounds ({width}, {height})")); }
    Ok(())
}

#[derive(Clone, Debug, Default)]
pub struct TransformPipeline {
    transforms: Vec<ImageTransform>,
}

impl TransformPipeline {
    pub fn new(transforms: Vec<ImageTransform>) -> Self { Self { transforms } }
    pub fn push(&mut self, transform: ImageTransform) { self.transforms.push(transform); }
    pub fn transforms(&self) -> &[ImageTransform] { &self.transforms }
    pub fn apply(&self, image: &DynamicImage) -> Result<DynamicImage, String> { self.transforms.iter().try_fold(image.clone(), |current, transform| {apply(&current, transform)}) }
    pub fn finalize(&self, image: &DynamicImage) -> Result<DynamicImage, String> { self.transforms.iter().try_fold(image.clone(), |current, transform| {apply(&current, transform)}) }
}
```

### `src/crates/Transforms/src/lib.rs`

- 13,959 bytes; 341 lines; SHA-256 `4ed00450970e02632f27ab3b8363cebdc387b048fe33395f1a05f04c7636dc25`.

```rust
pub mod image;

pub mod dimensionality_reduction {
    use MachineLearnModels::errors::ModelError;
    use Tensors::{dtype::Float, tensor::Tensor};

    #[derive(Debug, Clone)]
    pub struct PCA<T: Float> {
        n_components: usize,
        components: Option<Vec<Vec<T>>>,
        mean: Option<Vec<T>>,
        explained_variance: Option<Vec<T>>,
    }

    #[derive(Debug, Clone)]
    pub struct PCAConfig {
        pub n_components: usize,
    }

    impl Default for PCAConfig {
        fn default() -> Self {
            Self { n_components: 2 }
        }
    }

    impl<T: Float + std::iter::Sum> PCA<T> {
        pub fn new(config: PCAConfig) -> Self {
            Self {n_components: config.n_components,components: None,mean: None,explained_variance: None}
        }

        pub fn fit(&mut self, x: &Tensor<T>) -> Result<(),ModelError> {
            if x.ndim() != 2 { return Err(ModelError::InvalidData("X must be 2-dimensional".into()));}
            let n = x.shape()[0];
            let p = x.shape()[1];
            let data = x.to_vec()?;
            let rows: Vec<Vec<T>> = (0..n).map(|i| data[i * p..(i + 1) * p].to_vec()).collect();
            let mean = self.compute_mean(&rows);
            let centered = self.center_data(&rows, &mean);
            let cov = self.compute_covariance(&centered);
            let components = self.compute_eigenvectors(&cov, self.n_components);

            // Compute explained variance
            let explained_variance = self.compute_explained_variance(&centered, &components);

            self.components = Some(components);
            self.mean = Some(mean);
            self.explained_variance = Some(explained_variance);
            Ok(())
        }

        pub fn transform(&self, x: &Tensor<T>) -> Result<Tensor<T>, ModelError> {
            let components = self.components.as_ref().ok_or("Model not fitted").map_err(|x| ModelError::ConceptError(x.into()))?;
            let mean = self.mean.as_ref().ok_or("Model not fitted").map_err(|x| ModelError::ConceptError(x.into()))?;
            let n = x.shape()[0];
            let p = x.shape()[1];
            let data = x.to_vec()?;
            let rows: Vec<Vec<T>> = (0..n).map(|i| data[i * p..(i + 1) * p].to_vec()).collect();
            let centered = self.center_data(&rows, mean);
            let transformed = self.project(&centered, components);
            let mut result = Vec::with_capacity(n * self.n_components);
            for row in &transformed { result.extend(row); }
            Ok(Tensor::from_vec(result, &[n, self.n_components])?)
        }

        pub fn fit_transform(&mut self, x: &Tensor<T>) -> Result<Tensor<T>,ModelError> {
            self.fit(x)?;
            self.transform(x)
        }

        pub fn components(&self) -> Option<&Vec<Vec<T>>> { self.components.as_ref() }

        pub fn explained_variance(&self) -> Option<&Vec<T>> { self.explained_variance.as_ref() }

        fn compute_mean(&self, rows: &[Vec<T>]) -> Vec<T> {
            let n_features = rows[0].len();
            let mut mean = vec![T::zero(); n_features];
            for row in rows {
                for (i, &val) in row.iter().enumerate() { mean[i] += val; }
            }
            for i in 0..n_features { mean[i] /= T::from_f64(rows.len() as f64);}
            mean
        }

        fn center_data(&self, rows: &[Vec<T>], mean: &[T]) -> Vec<Vec<T>> { rows.iter().map(|row| {row.iter().zip(mean.iter()).map(|(&x, &m)| x - m).collect()}).collect() }

        fn compute_covariance(&self, centered: &[Vec<T>]) -> Vec<Vec<T>> {
            let n = centered[0].len();
            let p = centered.len();
            let mut cov = vec![vec![T::zero(); n]; n];
            for i in 0..n {
                for j in i..n {
                    let mut sum = T::zero();
                    for row in centered { sum += row[i] * row[j]; }
                    cov[i][j] = sum / T::from_f64((p - 1) as f64);
                    cov[j][i] = cov[i][j];
                }
            }
            cov
        }

        // Made using AI
        fn compute_eigenvectors(&self,cov: &[Vec<T>],n_components: usize) -> Vec<Vec<T>> {
            let n = cov.len();
            let mut components = Vec::with_capacity(n_components.min(n));
            let mut matrix = cov.to_vec();
            for _ in 0..n_components.min(n) {
                let mut eigenvector = vec![T::one(); n];
                let norm: T = eigenvector.iter().map(|&x| x * x).sum::<T>().sqrt();
                for v in eigenvector.iter_mut() { *v /= norm;}
                for _ in 0..100 {
                    let mut new_vec = vec![T::zero(); n];
                    for i in 0..n {
                        for j in 0..n {
                            new_vec[i] += matrix[i][j] * eigenvector[j];
                        }
                    }

                    let norm: T = new_vec.iter().map(|&x| x * x).sum::<T>().sqrt();
                    if norm < T::from_f64(1e-10) { break; }
                    for v in new_vec.iter_mut() { *v /= norm; }
                    let diff: T = eigenvector.iter().zip(new_vec.iter()).map(|(&a, &b)| (a - b).abs()).sum();
                    eigenvector = new_vec;
                    if diff < T::from_f64(1e-6) { break; }
                }

                let mut eigenvalue = T::zero();
                for i in 0..n {
                    for j in 0..n {
                        eigenvalue += eigenvector[i] * matrix[i][j] * eigenvector[j];
                    }
                }

                // Deflation: C = C - lambda * v * v^T
                for i in 0..n {
                    for j in 0..n {
                        matrix[i][j] -= eigenvalue * eigenvector[i] * eigenvector[j];
                    }
                }
                components.push(eigenvector);
            }
            components
        }

        fn compute_explained_variance(&self, centered: &[Vec<T>], components: &[Vec<T>]) -> Vec<T> {
            let n = centered.len() as f64;
            let mut variance = Vec::with_capacity(components.len());
            for component in components {
                let mut sum = T::zero();
                for row in centered {
                    let proj:T = row.iter().zip(component.iter()).map(|(&x, &c)| x * c).sum();
                    sum += proj * proj;
                }
                variance.push(sum / T::from_f64(n));
            }
            variance
        }

        fn project(&self, data: &[Vec<T>], components: &[Vec<T>]) -> Vec<Vec<T>> {
            data.iter().map(|row| {components.iter().map(|comp| row.iter().zip(comp.iter()).map(|(&x, &c)| x * c).sum()).collect()}).collect()
        }
    }

    // t-SNE (t-Distributed Stochastic Neighbor Embedding)
    #[derive(Debug, Clone)]
    pub struct TSNE<T: Float> {
        n_components: usize,
        learning_rate: T,
        n_iter: usize,
        perplexity:f64,
        embedding: Option<Vec<Vec<T>>>,
    }

    #[derive(Debug, Clone)]
    pub struct TSNEConfig<T: Float> {
        pub n_components: usize,
        pub perplexity: f64,
        pub learning_rate: T,
        pub n_iter: usize,
    }

    impl<T: Float> Default for TSNEConfig<T> {
        fn default() -> Self { Self {n_components: 2,perplexity: 30.0,learning_rate: T::from_f64(200.0),n_iter: 1000} }
    }

    impl<T: Float + std::iter::Sum> TSNE<T> {
        pub fn new(config: TSNEConfig<T>) -> Self { Self {n_components: config.n_components,learning_rate: config.learning_rate,n_iter: config.n_iter,embedding: None,perplexity:30.0} }

        pub fn fit_transform(&mut self, x: &Tensor<T>) -> Result<Tensor<T>, ModelError> {
            if x.ndim() != 2 { return Err(ModelError::InvalidData("X must be 2-dimensional".into())); }
            let n_samples = x.shape()[0];
            let n_features = x.shape()[1];
            let data = x.to_vec()?;
            let rows: Vec<Vec<T>> = (0..n_samples).map(|i| data[i * n_features..(i + 1) * n_features].to_vec()).collect();

            // random init
            let _rng = rand::thread_rng();
            let mut embedding: Vec<Vec<T>> = (0..n_samples).map(|_| {(0..self.n_components).map(|_| T::from_f64(rand::random::<f64>() * 0.0001)).collect()}).collect();

            let p = self.p_affine(&rows)?;

            // Gradient descent optimization
            for _ in 0..self.n_iter {
                let q = self.q_affine(&embedding)?;
                let gradient = self.compute_gradient(&p, &q, &embedding);

                for (i, grad) in gradient.iter().enumerate() {
                    for (j, &g) in grad.iter().enumerate() {
                        embedding[i][j] -= self.learning_rate * g;
                    }
                }
            }
            self.embedding = Some(embedding.clone());

            let mut result = Vec::with_capacity(n_samples * self.n_components);
            for row in &embedding { result.extend(row); }
            Ok(Tensor::from_vec(result, &[n_samples, self.n_components])?)
        }

        pub fn embedding(&self) -> Option<&Vec<Vec<T>>> { self.embedding.as_ref() }

        // Made using AI assistance
        fn p_affine(&self, rows: &[Vec<T>]) -> Result<Vec<Vec<T>>, ModelError> {
            let n_samples = rows.len();
            if n_samples < 2 { return Err(ModelError::InvalidData("t-SNE requires at least 2 samples".into())); }
            let n_features = rows[0].len();
            if n_features == 0 || rows.iter().any(|r| r.len() != n_features) { return Err(ModelError::InvalidData("Invalid or inconsistent feature dimensions".into())); }
            let zero = T::zero();
            let one = T::one();
            let two = T::from_f64(2.0);
            let tolerance = T::from_f64(1e-5);

            let mut dist = vec![vec![zero; n_samples]; n_samples];
            for i in 0..n_samples {
                for j in (i + 1)..n_samples {
                    let d: T = rows[i].iter().zip(rows[j].iter()).map(|(&a, &b)| {(a - b) * (a - b)}).sum();
                    dist[i][j] = d;
                    dist[j][i] = d;
                }
            }

            let mut p = vec![vec![zero; n_samples]; n_samples];
            let mut tgt_p = T::from_f64(self.perplexity);
            let mx_p = T::from_f64((n_samples - 1) as f64);
            if tgt_p < one { tgt_p = one; }
            if tgt_p > mx_p { tgt_p = mx_p; }
            let tgt_e = tgt_p.ln();
            for i in 0..n_samples {

                let mut beta = one;
                let mut beta_min = zero;
                let mut beta_max: Option<T> = None;
                for _ in 0..50 {
                    let mut sum = zero;
                    let mut w_dist = zero;
                    for j in 0..n_samples {
                        if i == j { continue;}
                        let v = (-beta * dist[i][j]).exp();
                        sum += v;
                        w_dist += dist[i][j] * v;
                    }
                    if sum <= zero { break; }

                    // H(P_i) = ln(sum) + beta * weighted_dist / sum
                    let entropy = sum.ln() + (beta * w_dist / sum);
                    let diff = entropy - tgt_e;
                    if diff.abs() < tolerance {break;}

                    if diff > zero {
                        beta_min = beta;
                        // Binary search to adj beta
                        beta = match beta_max {
                            Some(max) => (beta + max) / two,
                            None => beta * two,
                        };
                    } else {
                        beta_max = Some(beta);
                        beta = (beta_min + beta) / two;
                    }
                }

                // Final conditional probs
                let mut sum = zero;

                for j in 0..n_samples {
                    if i == j {continue;}
                    p[i][j] = (-beta * dist[i][j]).exp();
                    sum += p[i][j];
                }

                if sum > zero {
                    for j in 0..n_samples { p[i][j] /= sum; }
                }
            }

            let mut p_sym = vec![vec![zero; n_samples]; n_samples];
            let normalization = T::from_f64(2.0 * n_samples as f64);
            for i in 0..n_samples {
                for j in 0..n_samples {
                    if i != j { p_sym[i][j] = (p[i][j] + p[j][i]) / normalization; }
                }
            }
            Ok(p_sym)
        }

        fn q_affine(&self, embedding: &[Vec<T>]) -> Result<Vec<Vec<T>>, ModelError> {
            let n_samples = embedding.len();
            let mut q = vec![vec![T::zero(); n_samples]; n_samples];
            for i in 0..n_samples {
                for j in (i + 1)..n_samples {
                    let dist: T = embedding[i].iter().zip(embedding[j].iter()).map(|(&a, &b)| (a - b) * (a - b)).sum();
                    q[i][j] = (T::one() + dist).powf(T::from_f64(-1.0));
                    q[j][i] = q[i][j];
                }
            }
            let sum: T = q.iter().flat_map(|row| row.iter().copied()).sum();
            if sum > T::zero() {
                for i in 0..n_samples {
                    for j in 0..n_samples { q[i][j] /= sum; }
                }
            }
            Ok(q)
        }

        fn compute_gradient(&self, p: &[Vec<T>], q: &[Vec<T>], embedding: &[Vec<T>]) -> Vec<Vec<T>> {
            let n_samples = embedding.len();
            let mut gradient = vec![vec![T::zero(); self.n_components]; n_samples];
            for i in 0..n_samples {
                for j in 0..n_samples {
                    if i != j {
                        for k in 0..self.n_components {
                            gradient[i][k] += ((p[i][j] - q[i][j]) * (T::one() + q[i][j])) * (embedding[i][k] - embedding[j][k]);
                        }
                    }
                }
            }
            gradient
        }

    }

}
```

### `src/crates/Utilities/Cargo.toml`

- 214 bytes; 10 lines; SHA-256 `e92e1a9b31b538bd353a0f27e671b30b84baefce505933491ef4f1377e28b11a`.

```toml
[package]
name = "Utilities"
version = "0.1.0"
edition = "2024"

[dependencies]
chrono = { version = "0.4.40", features = ["serde"] }
serde = { version = "1.0" , features = ["derive"]}
serde_json = "1"
libc = "0.2"
```

### `src/crates/Utilities/src/device.rs`

- 1,160 bytes; 41 lines; SHA-256 `0918b89606b1b7d3e49cecbeaefb38de3d08cddbfc81ef575368aa822bc3a6b6`.

```rust
pub mod Device{
    #[allow(non_snake_case,non_camel_case_types,dead_code)]
    use std::fmt;

    #[derive(Debug, Clone, Copy, PartialEq, Eq, Hash)]
    pub enum Device {
        Cpu,
        Cuda(usize),
    }

    impl Device {
        pub fn is_cpu(&self) -> bool {
            matches!(self, Device::Cpu)
        }
        pub fn is_cuda(&self) -> bool {
            matches!(self, Device::Cuda(_))
        }

    }

    impl fmt::Display for Device {
        fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
            match self {
                Device::Cpu => write!(f, "cpu"),
                Device::Cuda(i) => write!(f, "cuda:{i}"),
            }
        }
    }

    impl From<&str> for Device{
        fn from(value: &str) -> Self {
            match value{
                "cpu" => return Device::Cpu,
                _ => {}
            }
            let k = value.strip_prefix("cuda:").and_then(|x| x.strip_prefix("dev:")).and_then(|x| x.strip_prefix("gpu:")).and_then(|x| x.strip_prefix(":")).unwrap();
            Self::Cuda(k.parse().expect("The device str has to be of the fmt cpu,cuda:x,dev:x,gpu:x or :x"))
        }
    }

}
```

### `src/crates/Utilities/src/lib.rs`

- 2,691 bytes; 96 lines; SHA-256 `97d45c3f314286b1e672b9767e854f85161cff2048ac7ad4346b1a980c922c11`.

```rust
pub mod random;
pub mod device;
pub mod misc;
pub mod logger;
pub mod pipelines;

#[allow(non_snake_case,non_camel_case_types,dead_code)]
pub mod Utilities{

    // Some trait definations for the numpy based impl of scalars,vectors and matrices
    
    use std::ops::{Add, Div, Mul, Sub};

use crate::device::Device::Device;

    pub trait Shape{
        fn shape(&self) -> &[usize]; // Shape

        // No of dims
        fn ndim(&self) -> usize{
            self.shape().len()
        }

        // No of elems
        fn numel(&self) -> usize{
            self.shape().iter().product()
        }  
    }

    pub trait Storage {
        type Elem;
        fn len(&self) -> usize;
        fn device(&self) -> &Device;
        fn as_ptr(&self) -> *const Self::Elem;
        fn as_mut_ptr(&mut self) -> *mut Self::Elem;
    }

    pub trait Layout {
        fn shape(&self) -> &[usize];
        // How much to move from onen dim to another,eg:  (2,3) so return = [3,1] i.e to mmove to next value in resp deim we need to move foerard by this many elem chunks
        fn strides(&self) -> &[isize];
        fn offset(&self) -> isize; // Offset in memory/storage
        fn is_contiguous(&self) -> bool; // Are the elems contigious in memory/storage
    }

    pub trait Tensor<T>: Shape + Layout + Storage + Sized + Add + Sub + Mul + Div + MinMathsContract<Self,T> + VectorOpsContract<Self,T>{
        fn unpack(self) -> dyn Iterator<Item = T>;
        fn reshape(&self,shape: &[usize]) -> Self; // Get a new reshaped Tensor
        fn view(&self,shape: &[usize],strides: &[isize]) -> Self; // Get a slice
        fn On(&mut self,dev: &Device ); // Move Tensor to a Device
    }
    

    // EG: Tensor<_Tensor,f32>
    pub trait MinMathsContract<M: Tensor<T>,T>{
        fn Min(&self) -> T;
        fn Max(&self) -> T;
        fn Count(&self) -> usize;
        fn Mag(&self) -> T;
        fn Percentile(&self,ptile: f64) -> f64;

        fn Mean(&self) -> f64;
        fn Median(&self) -> f64;
        fn Mode(&self) -> f64;

        fn SD(&self) -> f64;
        fn Var(&self) -> f64;

        fn Cov(&self,other: & impl MinMathsContract<M,T>) -> f64;
        fn Pearson_coeff(&self,other: &M) -> f64;
    }

    pub trait VectorOpsContract<M: Tensor<T>,T>{
        fn Dot(&self,other: &M) -> Self;
        fn Cross(&self,other: &M) -> Self;
        fn Norm(&self,other: &M) -> Self;
        fn Mag(&self,other: &M) -> Self;
        fn Empty(&self) -> Self;
        fn Eye(&self) -> Self;
        fn Arange(&self,range: (T,T,T)) -> Self;
        fn Random(&self,dim: &[usize],seed: u64) -> Self;
    }

    pub enum Quartile{
        Q1,
        Q2,
        Q3,
        Q(u8)
    }






}
```

### `src/crates/Utilities/src/logger.rs`

- 7,437 bytes; 192 lines; SHA-256 `61b7023f44c97cc704f8f415adb2b26b4a121733345e0fe6ce27a1e7a8b73671`.

```rust
use std::{collections::HashMap, error::Error, fs, hash::Hash, os::fd::RawFd, path::{Path, PathBuf}};

use chrono::Utc;

#[allow(non_snake_case,non_camel_case_types,dead_code,unreachable_code,unused)]
pub struct Logger{
    pub fflush: usize,
    pub curf: usize,
    pub sflush: usize,
    pub buff: Vec<u8>,
    pub metadata: HashMap<String,String>,
    pub output_stream: Option<OutputStream>,
    pub fmt: Option<String>
}

pub enum t_Logger{
    Frequency(usize),
    Size(usize),
    SizedFrequent(usize,usize)
}


pub enum LogType{
    Warn,
    Info,
    Error,
    Success,
    Debug,
    Trace,
    Log
}


pub enum OutputStream{
    File(String),
    Window(usize),
    FD(u16)
}


impl Logger{

    pub fn new(ty: t_Logger,op: Option<OutputStream>,meta:Option<HashMap<String,String>>) -> Self{
        let mut ret = Self{curf:0,fmt:None,fflush:0,sflush:0,buff:vec![],metadata:HashMap::new(),output_stream:None};
        match ty{
            t_Logger::Frequency(f) => {ret.fflush = f;}
            t_Logger::Size(s) => {ret.sflush = s;}
            t_Logger::SizedFrequent(s,f) => {ret.fflush = f;ret.sflush = s;}
        }
        ret.output_stream = op;
        if let Some(meta) = meta{
            ret.metadata = meta;
        }
        ret
    }

    fn flush(&mut self) {
    }

    pub fn LOG(&mut self,log_lvl:LogType,mssg: &str) -> Result<(),Box<dyn Error>>{
        let logstr = if let Some(fmt) = &self.fmt{
            fmt.replace("{LOG_CATEGORY}",stringify!(log_lvl)).replace("{LOG_LEVEL}", stringify!(log_lvl)).replace("{MSSG}", mssg).replace("{TIMESTAMP}",&Utc::now().to_string())
        }else{
            format!("[{}]{}: {}\n",stringify!(log_lvl),Utc::now().to_string(),mssg)
        };
        match (self.fflush,self.sflush) {
            (0,x) => {
              if self.buff.len() + logstr.len() <= x{
                self.buff.append(&mut logstr[..].as_bytes().to_vec());
              }else{
                if let Some(z) = &self.output_stream{
                        match z{
                            OutputStream::Window(id) => {
                                todo!();
                                //let window_handle = GetWindow(id);
                                //window_handle.write(logstr);

                            },
                            OutputStream::FD(fd) => {
                                let fd = RawFd::from(*fd);
                                let errcode = unsafe{ libc::write(fd, self.buff.as_ptr().cast(),self.buff.len())};
                                if errcode <= 0{return Err(Box::new(std::io::Error::from(std::io::ErrorKind::Other)))}
                                self.buff.append(&mut logstr.as_bytes().to_vec());
                            },
                            OutputStream::File(pth)  => {
                                let buff = self.buff.clone();
                                self.buff.clear();
                                fs::write(&pth,fs::read_to_string(pth)? + &String::from_utf8(buff)?)?;
                                self.buff.append(&mut logstr.as_bytes().to_vec());
                            }
                        }
                    }
                    else{
                        let buff = self.buff.clone();
                        self.buff.clear();
                        println!("{}",String::from_utf8(buff)?);
                        self.buff.append(&mut logstr.as_bytes().to_vec());
                    }
              }
            },
            (x,0) => {
            if self.curf <= x{
                self.buff.append(&mut logstr[..].as_bytes().to_vec());
                self.curf += 1;
              }else{
                if let Some(z) = &self.output_stream{
                        match z{
                            OutputStream::Window(id) => {
                                todo!();
                                //let window_handle = GetWindow(id);
                                //window_handle.write(logstr);
                                // self.curf = 1
                            },  
                            OutputStream::FD(fd) => {
                                let fd = RawFd::from(*fd);
                                let errcode = unsafe{ libc::write(fd, self.buff.as_ptr().cast(),self.buff.len())};
                                if errcode <= 0{return Err(Box::new(std::io::Error::from(std::io::ErrorKind::Other)))}
                                self.buff.append(&mut logstr.as_bytes().to_vec());
                                self.curf = 1;
                            },
                            OutputStream::File(pth)  => {
                                let buff = self.buff.clone();
                                self.buff.clear();
                                fs::write(&pth,fs::read_to_string(pth)? + &String::from_utf8(buff)?)?;
                                self.buff.append(&mut logstr.as_bytes().to_vec());
                                self.curf = 1;
                            }
                        }
                    }
                    else{
                        let buff = self.buff.clone();
                        self.buff.clear();
                        println!("{}",String::from_utf8(buff)?);
                        self.buff.append(&mut logstr.as_bytes().to_vec());
                        self.curf = 1;
                    }
              }

            }
            (x,y) => {
                // TODO: //FIXME:
                todo!();
            if self.curf <= x{
                self.buff.append(&mut logstr[..].as_bytes().to_vec());
                self.curf += 1;
              }else{
                if let Some(z) = &self.output_stream{
                        match z{
                            OutputStream::Window(id) => {
                                todo!();
                                //let window_handle = GetWindow(id);
                                //window_handle.write(logstr);
                                // self.curf = 1
                            },  
                            OutputStream::FD(fd) => {
                                let fd = RawFd::from(*fd);
                                let errcode = unsafe{ libc::write(fd, self.buff.as_ptr().cast(),self.buff.len())};
                                if errcode <= 0{return Err(Box::new(std::io::Error::from(std::io::ErrorKind::Other)))}
                                self.buff.append(&mut logstr.as_bytes().to_vec());
                                self.curf = 1;
                            },
                            OutputStream::File(pth)  => {
                                let buff = self.buff.clone();
                                self.buff.clear();
                                fs::write(&pth,fs::read_to_string(pth)? + &String::from_utf8(buff)?)?;
                                self.buff.append(&mut logstr.as_bytes().to_vec());
                                self.curf = 1;
                            }
                        }
                    }
                    else{
                        let buff = self.buff.clone();
                        self.buff.clear();
                        println!("{}",String::from_utf8(buff)?);
                        self.buff.append(&mut logstr.as_bytes().to_vec());
                        self.curf = 1;
                    }
              }

            }
        }

        Ok(())
    } 



}




```

### `src/crates/Utilities/src/misc.rs`

- 557 bytes; 25 lines; SHA-256 `033e26db101934e786f37b163cdf410fc3066044c5159a5c45ac9f6f22fa243e`.

```rust
pub trait IntLike{}
pub trait FloatLike{}
pub trait SignedIntLike{}

impl IntLike for i8{}
impl IntLike for i16{}
impl IntLike for i32{}
impl IntLike for i64{}
impl IntLike for isize{}
impl IntLike for u8{}
impl IntLike for u16{}
impl IntLike for u32{}
impl IntLike for u64{}
impl IntLike for usize{}

impl FloatLike for f32{}
impl FloatLike for f64{}

impl SignedIntLike for i8{}
impl SignedIntLike for i16{}
impl SignedIntLike for i32{}
impl SignedIntLike for i64{}
impl SignedIntLike for isize{}
impl SignedIntLike for f32{}
impl SignedIntLike for f64{}
```

### `src/crates/Utilities/src/pipelines.rs`

- 0 bytes; 0 lines; SHA-256 `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.

```rust

```

### `src/crates/Utilities/src/random.rs`

- 1,554 bytes; 49 lines; SHA-256 `7712d324f6f73a3a4111312ea4ee38043afccbc133c1cbc1359d33ef6e6f871e`.

```rust
pub mod Random{
// Xoshiro256** PRNG

    use std::f64::consts::PI;

    #[derive(Debug,Clone)]
    pub struct Rng {
        s: [u64; 4],
    }

    impl Rng {
        // Spreading seed over 4 xoshiro states 
        pub fn seed(seed: u64) -> Self {
            let mut z = seed;
            let mut next = || {
                z = z.wrapping_add(0x9E3779B97F4A7C15);
                let mut x = z;
                x = (x ^ (x >> 30)).wrapping_mul(0xBF58476D1CE4E5B9);
                x = (x ^ (x >> 27)).wrapping_mul(0x94D049BB133111EB);
                x ^ (x >> 31)
            };
            Rng { s: [next(), next(), next(), next()] }
        }

        pub fn next_u64(&mut self) -> u64 {
            let r = self.s[0].wrapping_add(self.s[3]).rotate_left(23).wrapping_add(self.s[0]);
            let t = self.s[1] << 17;
            self.s[2] ^= self.s[0];
            self.s[3] ^= self.s[1];
            self.s[1] ^= self.s[2];
            self.s[0] ^= self.s[3];
            self.s[2] ^= t;
            self.s[3] = self.s[3].rotate_left(45);
            r
        }

        // float ISO trick for uniform disrib btwn [0,1)
        pub fn uniform(&mut self) -> f64 {
            (self.next_u64() >> 11) as f64 / (1u64 << 53) as f64
        }

        // Normal distrib using box Muller approximation
        pub fn normal(&mut self) -> f64 {
            let u1 = self.uniform().max(f64::MIN_POSITIVE); // Avoid u1 becoming 0 for ln
            let u2 = self.uniform();
            (-2.0 * u1.ln()).sqrt() * (2.0 * PI * u2).cos()
        }
    }
}
```

### `src/crates/VectorDB/Cargo.toml`

- 79 bytes; 6 lines; SHA-256 `07a163849828f3ddf9427afc4b9b68b9a9d6d9ad34a599baf817472386fe891f`.

```toml
[package]
name = "VectorDB"
version = "0.1.0"
edition = "2024"

[dependencies]
```

### `src/crates/VectorDB/src/lib.rs`

- 210 bytes; 14 lines; SHA-256 `c04c976b49d9540ebad87db788a0887ce2806ffef3f1ea64736bb845e6c7568b`.

```rust
pub fn add(left: u64, right: u64) -> u64 {
    left + right
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn it_works() {
        let result = add(2, 2);
        assert_eq!(result, 4);
    }
}
```

### `src/main.rs`

- 4,026 bytes; 75 lines; SHA-256 `b124124763512be0bf3e37b56bf854b3dc10696d1a7f7baca34eed6c35e89b93`.

```rust
use std::{env, error::Error};
use NeuralNets::{Activation, Initializer, RotaryPositionalEncoding};
use NeuralNets::layers::{attention::TransformerEncoderLayer, basic::LayerNorm, spec::TokenEmbedding};
use Tensors::{autograd::Comp, dtype::Float, tensor::Tensor};
use Utilities::{device::Device::Device, random::Random::Rng};

#[derive(Clone, Debug)]
struct Gpt3Config {
    vocab_size: usize,
    max_seq_len: usize,
    layers: usize,
    heads: usize,
    width: usize,
}

impl Gpt3Config {
    fn std_gpt() -> Self {Self { vocab_size: 50_257, max_seq_len: 2_048, layers: 12, heads: 12, width: 768 }}

    fn validate(&self) -> Result<(), Box<dyn Error>> {
        if self.vocab_size == 0 || self.max_seq_len == 0 || self.layers == 0 || self.heads == 0 || self.width == 0 { return Err("GPT dimensions must all be positive".into()); }
        if self.width % self.heads != 0 || (self.width / self.heads) % 2 != 0 { return Err("width must divide evenly across heads, with an even head dimension for RoPE".into()); }
        Ok(())
    }
}

struct Gpt3<T: Float> {
    config: Gpt3Config,
    token_embedding: TokenEmbedding<T>,
    blocks: Vec<TransformerEncoderLayer<T>>,
    rope: RotaryPositionalEncoding,
    final_norm: LayerNorm<T>,
    device: Device,
}

impl<T: Float> Gpt3<T> {
    fn new(config: Gpt3Config, device: Device, rng: &mut Rng) -> Result<Self, Box<dyn Error>> {
        config.validate()?;
        let token_embedding = TokenEmbedding::new(config.vocab_size, config.width, Initializer::Normal, rng, device)?;
        let mut blocks = Vec::with_capacity(config.layers);
        for _ in 0..config.layers {
            let mut block = TransformerEncoderLayer::new(config.width,config.heads,config.width * 4,0.0,Initializer::XavierUniform,rng,device)?;
            block.ffn_in.activation = Activation::Gelu;
            block.attention.causal = true;
            blocks.push(block);
        }
        Ok(Self {config: config.clone(),token_embedding,blocks,rope: RotaryPositionalEncoding::new(),final_norm: LayerNorm::new(config.width, T::from_f64(1e-5), device)?,device})
    }

    /// Input: [batch, seq]
    /// Output: [batch, seq , vocab_size].
    fn forward(&self, token_ids: &Tensor<i32>) -> Result<Tensor<T>, Box<dyn Error>> {
        if token_ids.ndim() != 2 || token_ids.shape()[0] == 0 || token_ids.shape()[1] == 0 {return Err("GPT expects non-empty token IDs shaped [batch, sequence]".into());}
        if token_ids.shape()[1] > self.config.max_seq_len { return Err(format!("sequence length exceeds configured maximum {}", self.config.max_seq_len).into()); }
        if token_ids.device() != self.device { return Err("token IDs and model must be on the same device".into()); }
        let mut hidden = self.token_embedding.forward(token_ids)?;
        for block in &self.blocks {
            hidden = block.forward_graph_with_rope(&Comp::constant(hidden), false, &mut Rng::seed(0), Some(&self.rope))?.0.data();
        }
        let hidden = hidden.layer_norm(self.final_norm.epsilon)?.mul(&self.final_norm.weight)?.add(&self.final_norm.bias)?;
        // Tie the output projection to the token embedding matrix.
        Ok(hidden.matmul(&self.token_embedding.weights.transpose(0, 1)?)?)
    }

    fn param_count(&self) -> usize { self.token_embedding.weights.numel() + self.blocks.iter().map(TransformerEncoderLayer::param_count).sum::<usize>() + self.final_norm.param_count() }
}

fn main() -> Result<(), Box<dyn Error>> {
    let mut rng = Rng::seed(7);
    let model = Gpt3::<f32>::new( if env::args().any(|arg| arg == "--gpt3-125m") {Gpt3Config::std_gpt()} else {Gpt3Config { vocab_size: 256, max_seq_len: 128, layers: 2, heads: 4, width: 128 }}, Device::Cpu, &mut rng)?;
    let token_ids = Tensor::from_vec(vec![1_i32, 42, 17, 9], &[1, 4])?;
    let logits = model.forward(&token_ids)?;
    println!("GPT-style decoder: {} transformer blocks, {} parameters", model.blocks.len(), model.param_count());
    println!("Input shape: [1, 4]; logits shape: {:?}", logits.shape());
    Ok(())
}
```

### Dependency lockfiles

Exact dependency resolution files are included in full below.

#### `Cargo.lock`

- 58,421 bytes; 2,393 lines; SHA-256 `d718b43a3236c8fd614a9b78d5d52bf8d41fb527baa4e0273546e4b8f326ed3c`.

```text
# This file is automatically @generated by Cargo.
# It is not intended for manual editing.
version = 4

[[package]]
name = "AiuWlz"
version = "0.1.0"
dependencies = [
 "Dataloader",
 "MachineLearnModels",
 "Macro",
 "Metrics",
 "ModelSaveLoad",
 "NeuralNets",
 "Optimisers",
 "Serving",
 "Tensors",
 "Transforms",
 "Utilities",
 "VectorDB",
]

[[package]]
name = "Dataloader"
version = "0.1.0"
dependencies = [
 "Tensors",
 "calamine",
 "chrono",
 "image",
 "polars",
 "polars-core",
 "polars-io",
 "polars-time",
 "thiserror",
]

[[package]]
name = "MachineLearnModels"
version = "0.1.0"
dependencies = [
 "Dataloader",
 "Tensors",
 "rand",
]

[[package]]
name = "Macro"
version = "0.1.0"
dependencies = [
 "Tensors",
 "proc-macro2",
 "quote",
 "syn 2.0.119",
]

[[package]]
name = "Metrics"
version = "0.1.0"
dependencies = [
 "Tensors",
]

[[package]]
name = "ModelSaveLoad"
version = "0.1.0"

[[package]]
name = "NeuralNets"
version = "0.1.0"
dependencies = [
 "Metrics",
 "Tensors",
 "Utilities",
]

[[package]]
name = "Optimisers"
version = "0.1.0"

[[package]]
name = "Serving"
version = "0.1.0"
dependencies = [
 "Utilities",
]

[[package]]
name = "Tensors"
version = "0.1.0"
dependencies = [
 "Utilities",
 "cudarc",
 "rayon",
]

[[package]]
name = "Transforms"
version = "0.1.0"
dependencies = [
 "MachineLearnModels",
 "Tensors",
 "image",
 "rand",
]

[[package]]
name = "Utilities"
version = "0.1.0"
dependencies = [
 "chrono",
 "libc",
 "serde",
 "serde_json",
]

[[package]]
name = "VectorDB"
version = "0.1.0"

[[package]]
name = "adler2"
version = "2.0.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "320119579fcad9c21884f5c4861d16174d0e06250625266f50fe6898340abefa"

[[package]]
name = "ahash"
version = "0.8.12"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "5a15f179cd60c4584b8a8c596927aadc462e27f2ca70c04e0071964a73ba7a75"
dependencies = [
 "cfg-if",
 "getrandom 0.3.4",
 "once_cell",
 "version_check",
 "zerocopy",
]

[[package]]
name = "aho-corasick"
version = "1.1.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c982642fa9e8606056828ee9a8505737230110bb1099153c79efe865c59d12ba"
dependencies = [
 "memchr",
]

[[package]]
name = "allocator-api2"
version = "0.2.21"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "683d7910e743518b0e34f1186f92494becacb047c7b6bf616c96772180fef923"

[[package]]
name = "android_system_properties"
version = "0.1.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ae221649c9976a6f6c56ae1facf410f3ddb33cc661c4b7b61020a912d4237fbc"
dependencies = [
 "libc",
]

[[package]]
name = "ar_archive_writer"
version = "0.5.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "73cd58deff2140a0a8eae87e417bd01db68a33e148aa93d1e8cd837e55e312b6"
dependencies = [
 "object",
]

[[package]]
name = "argminmax"
version = "0.6.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "70f13d10a41ac8d2ec79ee34178d61e6f47a29c2edfe7ef1721c7383b0359e65"
dependencies = [
 "num-traits",
]

[[package]]
name = "array-init-cursor"
version = "0.2.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ed51fe0f224d1d4ea768be38c51f9f831dee9d05c163c11fba0b8c44387b1fc3"

[[package]]
name = "atoi"
version = "2.0.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f28d99ec8bfea296261ca1af174f24225171fea9664ba9003cbebee704810528"
dependencies = [
 "num-traits",
]

[[package]]
name = "atoi_simd"
version = "0.15.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9ae037714f313c1353189ead58ef9eec30a8e8dc101b2622d461418fd59e28a9"

[[package]]
name = "autocfg"
version = "1.5.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f2032f911046de80f0a198e0901378627c33f59ea0ac00e363d481118bd70a53"

[[package]]
name = "base64"
version = "0.22.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "72b3254f16251a8381aa12e40e3c4d2f0199f8c6508fbecb9d91f575e0fbb8c6"

[[package]]
name = "bitflags"
version = "2.13.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3ded4057c258ba199e2d26386d3af3780957ecaee6c4ef4041c6b4b8b97c0b06"

[[package]]
name = "bumpalo"
version = "3.20.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "72f5acc6cb2ba439de613abc23857ec3d78374d8ed5ac84e9d11336e87da8649"

[[package]]
name = "bytemuck"
version = "1.25.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "95832e849adfb21180ccb6826a99da14e5d266ae5c2e668e1602cf234f153797"
dependencies = [
 "bytemuck_derive",
]

[[package]]
name = "bytemuck_derive"
version = "1.12.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6a1f896587b6f2c069c73d2f0913e2d590c3990285cd2f0b6aa02b786b4c679c"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 3.0.7",
]

[[package]]
name = "byteorder"
version = "1.5.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1fd0f2584146f6f2ef48085050886acf353beff7305ebd1ae69500e27c67f64b"

[[package]]
name = "byteorder-lite"
version = "0.1.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8f1fe948ff07f4bd06c30984e69f5b4899c516a3ef74f34df92a2df2ab535495"

[[package]]
name = "bytes"
version = "1.12.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "fc652a48c352aef3ea3aed32080501cf3ef6ed5da78602a020c991775b0aff04"

[[package]]
name = "calamine"
version = "0.24.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8a3a315226fdc5b1c3e33521073e1712a05944bc0664d665ff1f6ff0396334da"
dependencies = [
 "byteorder",
 "codepage",
 "encoding_rs",
 "log",
 "quick-xml",
 "serde",
 "zip",
]

[[package]]
name = "cc"
version = "1.7.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "50a649af8a827553c29fb0cb4bd4a6f1a0dd695bd3232b9bc98bd9c8a3ffbb8b"
dependencies = [
 "find-msvc-tools",
 "jobserver",
 "libc",
 "shlex",
]

[[package]]
name = "cfg-if"
version = "1.0.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "4e7648175b45a9a48536d676f68d918270699102aa8dab5496df06904c914600"

[[package]]
name = "chrono"
version = "0.4.45"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1aa79e62e7697b8e29b513a68abacf485adcd1fe8284a4316c5ae868e6633327"
dependencies = [
 "iana-time-zone",
 "js-sys",
 "num-traits",
 "serde",
 "wasm-bindgen",
 "windows-link",
]

[[package]]
name = "chrono-tz"
version = "0.8.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d59ae0466b83e838b81a54256c39d5d7c20b9d7daa10510a242d9b75abd5936e"
dependencies = [
 "chrono",
 "chrono-tz-build",
 "phf",
]

[[package]]
name = "chrono-tz-build"
version = "0.2.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "433e39f13c9a060046954e0592a8d0a4bcb1040125cbf91cb8ee58964cfb350f"
dependencies = [
 "parse-zoneinfo",
 "phf",
 "phf_codegen",
]

[[package]]
name = "codepage"
version = "0.1.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "bdff162541cd8b79de82e2edcc7eff3a8c2a6dc3d75152636028f96d93de3b26"
dependencies = [
 "encoding_rs",
]

[[package]]
name = "color_quant"
version = "1.1.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3d7b894f5411737b7867f4827955924d7c254fc9f4d91a6aad6b097804b1018b"

[[package]]
name = "comfy-table"
version = "7.2.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "958c5d6ecf1f214b4c2bbbbf6ab9523a864bd136dcf71a7e8904799acfe1ad47"
dependencies = [
 "crossterm",
 "unicode-segmentation",
 "unicode-width",
]

[[package]]
name = "core-foundation-sys"
version = "0.8.7"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "773648b94d0e5d620f64f280777445740e61fe701025087ec8b57f45c791888b"

[[package]]
name = "core_detect"
version = "1.0.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7f8f80099a98041a3d1622845c271458a2d73e688351bf3cb999266764b81d48"

[[package]]
name = "crc32fast"
version = "1.5.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "01a7799fd6b852db0e61728dde9a204c423b44d689dbd432522543614b490e78"
dependencies = [
 "cfg-if",
]

[[package]]
name = "crossbeam-channel"
version = "0.5.17"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "98b0cc327b5bc766e7fda9c9260cc0fa81b43a8e240440422dff70788e3f9ef1"
dependencies = [
 "crossbeam-utils",
]

[[package]]
name = "crossbeam-deque"
version = "0.8.8"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "622f3fc73690be383c7214310406f28a90e6edeadc3cea882f9d71e495b9711a"
dependencies = [
 "crossbeam-epoch",
 "crossbeam-utils",
]

[[package]]
name = "crossbeam-epoch"
version = "0.9.21"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "dc74980687109a3b14c72fd458107bf0baa1da1a1a805e178d15501ba9b86d9d"
dependencies = [
 "crossbeam-utils",
]

[[package]]
name = "crossbeam-queue"
version = "0.3.14"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "03e8bd762f7479489c70ed6c768ddca99d7296857de437a68dcb2a94365b3fae"
dependencies = [
 "crossbeam-utils",
]

[[package]]
name = "crossbeam-utils"
version = "0.8.23"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a31eee39dddec8330830986fcd7625edb5a24ec90ea038215273bbc3adb08ac6"

[[package]]
name = "crossterm"
version = "0.29.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d8b9f2e4c67f833b660cdb0a3523065869fb35570177239812ed4c905aeff87b"
dependencies = [
 "bitflags",
 "crossterm_winapi",
 "document-features",
 "parking_lot",
 "rustix",
 "winapi",
]

[[package]]
name = "crossterm_winapi"
version = "0.9.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "acdd7c62a3665c7f6830a51635d9ac9b23ed385797f70a83bb8bafe9c572ab2b"
dependencies = [
 "winapi",
]

[[package]]
name = "crunchy"
version = "0.2.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "460fbee9c2c2f33933d720630a6a0bac33ba7053db5344fac858d4b8952d77d5"

[[package]]
name = "cudarc"
version = "0.19.10"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7359bf1de037ddada72729c3acec9b040f3468400c6e9e740b01ba0cd2e89562"
dependencies = [
 "libloading",
]

[[package]]
name = "document-features"
version = "0.2.12"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d4b8a88685455ed29a21542a33abd9cb6510b6b129abadabdcef0f4c55bc8f61"
dependencies = [
 "litrs",
]

[[package]]
name = "dyn-clone"
version = "1.0.20"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d0881ea181b1df73ff77ffaaf9c7544ecc11e82fba9b5f27b262a3c73a332555"

[[package]]
name = "either"
version = "1.18.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "252afb9ae5eaa683babdc6a068b3f5726eb19e05070c731f9b2a23a7c3e8ed34"

[[package]]
name = "encoding_rs"
version = "0.8.42"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8e985e0451871ad22fb8d2b6b076e2028a502a0d3950998c2c5c0a4f9b5d9679"
dependencies = [
 "cfg-if",
 "core_detect",
 "multiversion_no_op",
 "rustversion",
 "scopeguard",
 "simdutf8",
]

[[package]]
name = "enum_dispatch"
version = "0.3.13"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "aa18ce2bc66555b3218614519ac839ddb759a7d6720732f979ef8d13be147ecd"
dependencies = [
 "once_cell",
 "proc-macro2",
 "quote",
 "syn 2.0.119",
]

[[package]]
name = "equivalent"
version = "1.0.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "877a4ace8713b0bcf2a4e7eec82529c029f1d0619886d18145fea96c3ffe5c0f"

[[package]]
name = "errno"
version = "0.3.14"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "39cab71617ae0d63f51a36d69f866391735b51691dbda63cf6f96d042b63efeb"
dependencies = [
 "libc",
 "windows-sys",
]

[[package]]
name = "ethnum"
version = "1.5.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "40404c3f5f511ec4da6fe866ddf6a717c309fdbb69fbbad7b0f3edab8f2e835f"

[[package]]
name = "fallible-streaming-iterator"
version = "0.1.9"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7360491ce676a36bf9bb3c56c1aa791658183a54d2744120f27285738d90465a"

[[package]]
name = "fast-float"
version = "0.2.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "95765f67b4b18863968b4a1bd5bb576f732b29a4a28c7cd84c09fa3e2875f33c"

[[package]]
name = "fax"
version = "0.2.7"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "caf1079563223d5d59d83c85886a56e586cfd5c1a26292e971a0fa266531ac5a"

[[package]]
name = "fdeflate"
version = "0.3.7"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1e6853b52649d4ac5c0bd02320cddc5ba956bdb407c4b75a2c6b75bf51500f8c"
dependencies = [
 "simd-adler32",
]

[[package]]
name = "find-msvc-tools"
version = "0.1.14"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "aedcfb3409746eddb02b9e19ebda1c3394f759a152e48ee875a0844d1b955484"

[[package]]
name = "flate2"
version = "1.1.10"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6e634e2e0ebac1ee034020da1ca582e17ffe4e0f5e985823721e168928136dcb"
dependencies = [
 "crc32fast",
 "miniz_oxide 0.9.1",
 "zlib-rs",
]

[[package]]
name = "futures-core"
version = "0.3.34"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "92d699e522242e69e3003b94ecc1f960f3a5e015aa7c5d7486e65ad01dd94f5e"

[[package]]
name = "futures-task"
version = "0.3.34"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "cd417de3d1d015fc3bfd2b1ea46dfc7bab72ef86f1cc7cc9c78e728b34a6d1fd"

[[package]]
name = "futures-util"
version = "0.3.34"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0d50a92467f8ba5dd6e3ee5d4bd04d73ab2e4e1c44474a0674821dfce14b79bc"
dependencies = [
 "futures-core",
 "futures-task",
 "pin-project-lite",
 "slab",
]

[[package]]
name = "getrandom"
version = "0.2.17"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ff2abc00be7fca6ebc474524697ae276ad847ad0a6b3faa4bcb027e9a4614ad0"
dependencies = [
 "cfg-if",
 "js-sys",
 "libc",
 "wasi",
 "wasm-bindgen",
]

[[package]]
name = "getrandom"
version = "0.3.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "899def5c37c4fd7b2664648c28120ecec138e4d395b459e5ca34f9cce2dd77fd"
dependencies = [
 "cfg-if",
 "libc",
 "r-efi 5.3.0",
 "wasip2",
]

[[package]]
name = "getrandom"
version = "0.4.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "300e883d756b2e4ec94e02791f39b04b522276138852cfc41d9fb7e904106099"
dependencies = [
 "cfg-if",
 "libc",
 "r-efi 6.0.0",
]

[[package]]
name = "gif"
version = "0.14.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ee8cfcc411d9adbbaba82fb72661cc1bcca13e8bba98b364e62b2dba8f960159"
dependencies = [
 "color_quant",
 "weezl",
]

[[package]]
name = "glob"
version = "0.3.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e4eba85ea1d0a966a983acd07deee566e67395d2d96b6fb39e62b5a833f1eb0b"

[[package]]
name = "half"
version = "2.7.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6ea2d84b969582b4b1864a92dc5d27cd2b77b622a8d79306834f1be5ba20d84b"
dependencies = [
 "cfg-if",
 "crunchy",
 "zerocopy",
]

[[package]]
name = "hashbrown"
version = "0.14.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e5274423e17b7c9fc20b6e7e208532f9b19825d82dfd615708b70edd83df41f1"
dependencies = [
 "ahash",
 "allocator-api2",
 "rayon",
 "serde",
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
name = "hex"
version = "0.4.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7f24254aa9a54b5c858eaee2f5bccdb46aaf0e486a595ed5fd8f86ba55232a70"

[[package]]
name = "home"
version = "0.5.12"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "cc627f471c528ff0c4a49e1d5e60450c8f6461dd6d10ba9dcd3a61d3dff7728d"
dependencies = [
 "windows-sys",
]

[[package]]
name = "iana-time-zone"
version = "0.1.65"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e31bc9ad994ba00e440a8aa5c9ef0ec67d5cb5e5cb0cc7f8b744a35b389cc470"
dependencies = [
 "android_system_properties",
 "core-foundation-sys",
 "iana-time-zone-haiku",
 "js-sys",
 "log",
 "wasm-bindgen",
 "windows-core 0.62.2",
]

[[package]]
name = "iana-time-zone-haiku"
version = "0.1.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f31827a206f56af32e590ba56d5d2d085f558508192593743f16b2306495269f"
dependencies = [
 "cc",
]

[[package]]
name = "image"
version = "0.25.10"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "85ab80394333c02fe689eaf900ab500fbd0c2213da414687ebf995a65d5a6104"
dependencies = [
 "bytemuck",
 "byteorder-lite",
 "color_quant",
 "gif",
 "image-webp",
 "moxcms",
 "num-traits",
 "png",
 "qoi",
 "tiff",
 "zune-core",
 "zune-jpeg",
]

[[package]]
name = "image-webp"
version = "0.2.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "525e9ff3e1a4be2fbea1fdf0e98686a6d98b4d8f937e1bf7402245af1909e8c3"
dependencies = [
 "byteorder-lite",
 "quick-error",
]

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
name = "itoa"
version = "1.0.18"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8f42a60cbdf9a97f5d2305f08a87dc4e09308d1276d28c869c684d7777685682"

[[package]]
name = "itoap"
version = "1.0.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9028f49264629065d057f340a86acb84867925865f73bbf8d47b4d149a7e88b8"

[[package]]
name = "jobserver"
version = "0.1.35"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1c00acbd29eabad4a2392fa0e921c874934dbbf4194312ad20f04a0ed67a3cb3"
dependencies = [
 "getrandom 0.4.3",
 "libc",
]

[[package]]
name = "js-sys"
version = "0.3.104"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0e0c1080212aad755ea003d18543e8768dd432c48819efd73a7bf1e39b7a5a3a"
dependencies = [
 "cfg-if",
 "futures-util",
 "wasm-bindgen",
]

[[package]]
name = "libc"
version = "0.2.190"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ce5d3ddc6d3fa000eb1536d85e147bfe31aacaba692ed6a876f95cb7c855be78"

[[package]]
name = "libloading"
version = "0.9.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "754ca22de805bb5744484a5b151a9e1a8e837d5dc232c2d7d8c2e3492edc8b60"
dependencies = [
 "cfg-if",
 "windows-link",
]

[[package]]
name = "libm"
version = "0.2.16"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b6d2cec3eae94f9f509c767b45932f1ada8350c4bdb85af2fcab4a3c14807981"

[[package]]
name = "linux-raw-sys"
version = "0.12.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "32a66949e030da00e8c7d4434b251670a91556f4144941d37452769c25d58a53"

[[package]]
name = "litrs"
version = "1.0.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "11d3d7f243d5c5a8b9bb5d6dd2b1602c0cb0b9db1621bafc7ed66e35ff9fe092"

[[package]]
name = "lock_api"
version = "0.4.14"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "224399e74b87b5f3557511d98dff8b14089b3dadafcab6bb93eab67d3aace965"
dependencies = [
 "scopeguard",
]

[[package]]
name = "log"
version = "0.4.34"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f9f8bd3e56ce4dfc153cf470fffbfa98c7620958b312ca5c3a4b8d5181fd13c6"

[[package]]
name = "lz4"
version = "1.28.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a20b523e860d03443e98350ceaac5e71c6ba89aea7d960769ec3ce37f4de5af4"
dependencies = [
 "lz4-sys",
]

[[package]]
name = "lz4-sys"
version = "1.11.1+lz4-1.10.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6bd8c0d6c6ed0cd30b3652886bb8711dc4bb01d637a68105a3d5158039b418e6"
dependencies = [
 "cc",
 "libc",
]

[[package]]
name = "memchr"
version = "2.8.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "cf8baf1c55e62ffcace7a9f06f4bd9cd3f0c4beb022d3b367256b91b87513d98"

[[package]]
name = "memmap2"
version = "0.7.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f49388d20533534cd19360ad3d6a7dadc885944aa802ba3995040c5ec11288c6"
dependencies = [
 "libc",
]

[[package]]
name = "miniz_oxide"
version = "0.8.9"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1fa76a2c86f704bdb222d66965fb3d63269ce38518b83cb0575fca855ebb6316"
dependencies = [
 "adler2",
 "simd-adler32",
]

[[package]]
name = "miniz_oxide"
version = "0.9.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b63fbc4a50860e98e7b2aa7804ded1db5cbc3aff9193adaff57a6931bf7c4b4c"
dependencies = [
 "adler2",
 "simd-adler32",
]

[[package]]
name = "moxcms"
version = "0.8.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "bb85c154ba489f01b25c0d36ae69a87e4a1c73a72631fc6c0eb6dde34a73e44b"
dependencies = [
 "num-traits",
 "pxfm",
]

[[package]]
name = "multiversion"
version = "0.7.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c4851161a11d3ad0bf9402d90ffc3967bf231768bfd7aeb61755ad06dbf1a142"
dependencies = [
 "multiversion-macros",
 "target-features",
]

[[package]]
name = "multiversion-macros"
version = "0.7.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "79a74ddee9e0c27d2578323c13905793e91622148f138ba29738f9dddb835e90"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 1.0.109",
 "target-features",
]

[[package]]
name = "multiversion_no_op"
version = "1.0.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "743fb55ba31b18fb1ecef6bdc9aa2743314978ac084044301a7eee33fb99a20d"

[[package]]
name = "now"
version = "0.1.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6d89e9874397a1f0a52fc1f197a8effd9735223cb2390e9dcc83ac6cd02923d0"
dependencies = [
 "chrono",
]

[[package]]
name = "ntapi"
version = "0.4.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c3b335231dfd352ffb0f8017f3b6027a4917f7df785ea2143d8af2adc66980ae"
dependencies = [
 "winapi",
]

[[package]]
name = "num-traits"
version = "0.2.19"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "071dfc062690e90b734c0b2273ce72ad0ffa95f0c74596bc250dcfd960262841"
dependencies = [
 "autocfg",
 "libm",
]

[[package]]
name = "object"
version = "0.39.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "2e5a6c098c7a3b6547378093f5cc30bc54fd361ce711e05293a5cc589562739b"
dependencies = [
 "memchr",
]

[[package]]
name = "once_cell"
version = "1.21.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9f7c3e4beb33f85d45ae3e3a1792185706c8e16d043238c593331cc7cd313b50"

[[package]]
name = "parking_lot"
version = "0.12.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "93857453250e3077bd71ff98b6a65ea6621a19bb0f559a85248955ac12c45a1a"
dependencies = [
 "lock_api",
 "parking_lot_core",
]

[[package]]
name = "parking_lot_core"
version = "0.9.12"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "2621685985a2ebf1c516881c026032ac7deafcda1a2c9b7850dc81e3dfcb64c1"
dependencies = [
 "cfg-if",
 "libc",
 "redox_syscall",
 "smallvec",
 "windows-link",
]

[[package]]
name = "parquet-format-safe"
version = "0.2.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1131c54b167dd4e4799ce762e1ab01549ebb94d5bdd13e6ec1b467491c378e1f"

[[package]]
name = "parse-zoneinfo"
version = "0.3.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1f2a05b18d44e2957b88f96ba460715e295bc1d7510468a2f3d3b44535d26c24"
dependencies = [
 "regex",
]

[[package]]
name = "percent-encoding"
version = "2.3.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9b4f627cb1b25917193a259e49bdad08f671f8d9708acfd5fe0a8c1455d87220"

[[package]]
name = "phf"
version = "0.11.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1fd6780a80ae0c52cc120a26a1a42c1ae51b247a253e4e06113d23d2c2edd078"
dependencies = [
 "phf_shared",
]

[[package]]
name = "phf_codegen"
version = "0.11.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "aef8048c789fa5e851558d709946d6d79a8ff88c0440c587967f8e94bfb1216a"
dependencies = [
 "phf_generator",
 "phf_shared",
]

[[package]]
name = "phf_generator"
version = "0.11.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3c80231409c20246a13fddb31776fb942c38553c51e871f8cbd687a4cfb5843d"
dependencies = [
 "phf_shared",
 "rand",
]

[[package]]
name = "phf_shared"
version = "0.11.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "67eabc2ef2a60eb7faa00097bd1ffdb5bd28e62bf39990626a582201b7a754e5"
dependencies = [
 "siphasher",
]

[[package]]
name = "pin-project-lite"
version = "0.2.17"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a89322df9ebe1c1578d689c92318e070967d1042b512afbe49518723f4e6d5cd"

[[package]]
name = "pkg-config"
version = "0.3.34"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f6b464fbc74e149a392436b17d523f769e057cb6877f6a5c4618bc6f11800548"

[[package]]
name = "planus"
version = "0.3.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "fc1691dd09e82f428ce8d6310bd6d5da2557c82ff17694d2a32cad7242aea89f"
dependencies = [
 "array-init-cursor",
]

[[package]]
name = "png"
version = "0.18.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "60769b8b31b2a9f263dae2776c37b1b28ae246943cf719eb6946a1db05128a61"
dependencies = [
 "bitflags",
 "crc32fast",
 "fdeflate",
 "flate2",
 "miniz_oxide 0.8.9",
]

[[package]]
name = "polars"
version = "0.42.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ad002eb9c541b4f7e0c7c759cefe884a0350e15d241231ac4be31c5568c15070"
dependencies = [
 "getrandom 0.2.17",
 "polars-arrow",
 "polars-core",
 "polars-error",
 "polars-io",
 "polars-lazy",
 "polars-ops",
 "polars-parquet",
 "polars-sql",
 "polars-time",
 "polars-utils",
 "version_check",
]

[[package]]
name = "polars-arrow"
version = "0.42.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "32d19c6db79cb6a3c55af3b5a3976276edaab64cbf7f69b392617c2af30d7742"
dependencies = [
 "ahash",
 "atoi",
 "atoi_simd",
 "bytemuck",
 "chrono",
 "chrono-tz",
 "dyn-clone",
 "either",
 "ethnum",
 "fast-float",
 "getrandom 0.2.17",
 "hashbrown 0.14.5",
 "itoa",
 "itoap",
 "lz4",
 "multiversion",
 "num-traits",
 "parking_lot",
 "polars-arrow-format",
 "polars-error",
 "polars-utils",
 "ryu",
 "simdutf8",
 "streaming-iterator",
 "strength_reduce",
 "version_check",
 "zstd",
]

[[package]]
name = "polars-arrow-format"
version = "0.1.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "19b0ef2474af9396b19025b189d96e992311e6a47f90c53cd998b36c4c64b84c"
dependencies = [
 "planus",
 "serde",
]

[[package]]
name = "polars-compute"
version = "0.42.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "30194a5ff325f61d6fcb62dc215c9210f308fc4fc85a493ef777dbcd938cba24"
dependencies = [
 "bytemuck",
 "either",
 "num-traits",
 "polars-arrow",
 "polars-error",
 "polars-utils",
 "strength_reduce",
 "version_check",
]

[[package]]
name = "polars-core"
version = "0.42.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "2ba2a3b736d55b92a12889672d0197dc25ad321ab23eba4168a3b6316a6b6349"
dependencies = [
 "ahash",
 "bitflags",
 "bytemuck",
 "chrono",
 "chrono-tz",
 "comfy-table",
 "either",
 "hashbrown 0.14.5",
 "indexmap",
 "num-traits",
 "once_cell",
 "polars-arrow",
 "polars-compute",
 "polars-error",
 "polars-row",
 "polars-utils",
 "rand",
 "rand_distr",
 "rayon",
 "regex",
 "smartstring",
 "thiserror",
 "version_check",
 "xxhash-rust",
]

[[package]]
name = "polars-error"
version = "0.42.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "07101d1803ca2046cdb3a8adb1523ddcc879229860f0ac56a853034269dec1e1"
dependencies = [
 "polars-arrow-format",
 "regex",
 "simdutf8",
 "thiserror",
]

[[package]]
name = "polars-expr"
version = "0.42.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "dd5c69634ddbb0f44186cd1c42d166963fc756f9cc994438e941bc2703ddbbab"
dependencies = [
 "ahash",
 "bitflags",
 "once_cell",
 "polars-arrow",
 "polars-core",
 "polars-io",
 "polars-ops",
 "polars-plan",
 "polars-time",
 "polars-utils",
 "rayon",
 "smartstring",
]

[[package]]
name = "polars-io"
version = "0.42.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a48ddf416ae185336c3d7880d2e05b7e55686e3e0da1014e5e7325eff9c7d722"
dependencies = [
 "ahash",
 "atoi_simd",
 "bytes",
 "chrono",
 "fast-float",
 "flate2",
 "glob",
 "home",
 "itoa",
 "memchr",
 "memmap2",
 "num-traits",
 "once_cell",
 "percent-encoding",
 "polars-arrow",
 "polars-core",
 "polars-error",
 "polars-time",
 "polars-utils",
 "rayon",
 "regex",
 "ryu",
 "simdutf8",
 "smartstring",
 "zstd",
]

[[package]]
name = "polars-lazy"
version = "0.42.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a514a85df9e7d501c71c96f094861d0608b05a3f533447b1c0ea9cf714162fcb"
dependencies = [
 "ahash",
 "bitflags",
 "memchr",
 "once_cell",
 "polars-arrow",
 "polars-core",
 "polars-expr",
 "polars-io",
 "polars-mem-engine",
 "polars-ops",
 "polars-pipe",
 "polars-plan",
 "polars-time",
 "polars-utils",
 "rayon",
 "smartstring",
 "version_check",
]

[[package]]
name = "polars-mem-engine"
version = "0.42.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "2d057df81b17b4f0ea0e4424ee34f755e6b9ccfba432ecb2fe57dc4da6da2713"
dependencies = [
 "memmap2",
 "polars-arrow",
 "polars-core",
 "polars-error",
 "polars-expr",
 "polars-io",
 "polars-ops",
 "polars-plan",
 "polars-time",
 "polars-utils",
 "rayon",
]

[[package]]
name = "polars-ops"
version = "0.42.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "01ba44233249b7937491b5d2bdbf14e4ad534c0a65d06548c3bc418fc3e60791"
dependencies = [
 "ahash",
 "argminmax",
 "base64",
 "bytemuck",
 "chrono",
 "chrono-tz",
 "either",
 "hashbrown 0.14.5",
 "hex",
 "indexmap",
 "memchr",
 "num-traits",
 "polars-arrow",
 "polars-compute",
 "polars-core",
 "polars-error",
 "polars-utils",
 "rayon",
 "regex",
 "smartstring",
 "unicode-reverse",
 "version_check",
]

[[package]]
name = "polars-parquet"
version = "0.42.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "bb2993265079ffa07dd16277189444424f8d787b00b01c6f6e001f58bab543ce"
dependencies = [
 "ahash",
 "base64",
 "bytemuck",
 "ethnum",
 "num-traits",
 "parquet-format-safe",
 "polars-arrow",
 "polars-compute",
 "polars-error",
 "polars-utils",
 "simdutf8",
 "streaming-decompression",
]

[[package]]
name = "polars-pipe"
version = "0.42.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0ccba94c4fa9fded0f41730f7649574c72d6d938a840731c7e4eea4e7ed5cecf"
dependencies = [
 "crossbeam-channel",
 "crossbeam-queue",
 "enum_dispatch",
 "hashbrown 0.14.5",
 "num-traits",
 "polars-arrow",
 "polars-compute",
 "polars-core",
 "polars-expr",
 "polars-io",
 "polars-ops",
 "polars-plan",
 "polars-row",
 "polars-utils",
 "rayon",
 "smartstring",
 "uuid",
 "version_check",
]

[[package]]
name = "polars-plan"
version = "0.42.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "5d6b29cc53d6c086c09b11050b01c25c28f6a91339036ba1fb1250fcf0d89e74"
dependencies = [
 "ahash",
 "bitflags",
 "bytemuck",
 "chrono",
 "chrono-tz",
 "either",
 "hashbrown 0.14.5",
 "memmap2",
 "once_cell",
 "percent-encoding",
 "polars-arrow",
 "polars-core",
 "polars-io",
 "polars-ops",
 "polars-time",
 "polars-utils",
 "rayon",
 "recursive",
 "regex",
 "smartstring",
 "strum_macros",
 "version_check",
]

[[package]]
name = "polars-row"
version = "0.42.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6e11f43f48466c4b1caa6dc61c381dc10c2d67b87fcb74bc996e21c4f7b0a311"
dependencies = [
 "bytemuck",
 "polars-arrow",
 "polars-error",
 "polars-utils",
]

[[package]]
name = "polars-sql"
version = "0.42.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6e9338806e7254618eb819cc632c34b75b71d462222a913f9c1035ed81911ddc"
dependencies = [
 "hex",
 "once_cell",
 "polars-arrow",
 "polars-core",
 "polars-error",
 "polars-lazy",
 "polars-ops",
 "polars-plan",
 "polars-time",
 "rand",
 "serde",
 "serde_json",
 "sqlparser",
]

[[package]]
name = "polars-time"
version = "0.42.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "30a601ab9a62e733b8b560b37642321cb1933faa194864739f6a59d6dfc4d686"
dependencies = [
 "atoi",
 "bytemuck",
 "chrono",
 "chrono-tz",
 "now",
 "once_cell",
 "polars-arrow",
 "polars-core",
 "polars-error",
 "polars-ops",
 "polars-utils",
 "regex",
 "smartstring",
]

[[package]]
name = "polars-utils"
version = "0.42.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "19dd73207bd15efb0ae5c9c3ece3227927ed6a16ad63578acec342378e6bdcb4"
dependencies = [
 "ahash",
 "bytemuck",
 "bytes",
 "hashbrown 0.14.5",
 "indexmap",
 "memmap2",
 "num-traits",
 "once_cell",
 "polars-error",
 "raw-cpuid",
 "rayon",
 "smartstring",
 "stacker",
 "sysinfo",
 "version_check",
]

[[package]]
name = "ppv-lite86"
version = "0.2.21"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "85eae3c4ed2f50dcfe72643da4befc30deadb458a9b590d720cde2f2b1e97da9"
dependencies = [
 "zerocopy",
]

[[package]]
name = "proc-macro2"
version = "1.0.107"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "985e7ec9bb745e6ce6535b544d84d6cd6f7ad8bd711c398938ae983b91a766d9"
dependencies = [
 "unicode-ident",
]

[[package]]
name = "psm"
version = "0.1.32"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "4dcd034599e63b970727f70d79e02d62390a4a84f7c6b827c27c46d5ac3fa622"
dependencies = [
 "ar_archive_writer",
 "cc",
]

[[package]]
name = "pxfm"
version = "0.1.30"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d55d956fa96f5ec02be2e13af0e20391a5aa83d6a074e3ad368959d0fab299ea"

[[package]]
name = "qoi"
version = "0.4.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7f6d64c71eb498fe9eae14ce4ec935c555749aef511cca85b5568910d6e48001"
dependencies = [
 "bytemuck",
]

[[package]]
name = "quick-error"
version = "2.0.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a993555f31e5a609f617c12db6250dedcac1b0a85076912c436e6fc9b2c8e6a3"

[[package]]
name = "quick-xml"
version = "0.31.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1004a344b30a54e2ee58d66a71b32d2db2feb0a31f9a2d302bf0536f15de2a33"
dependencies = [
 "encoding_rs",
 "memchr",
]

[[package]]
name = "quote"
version = "1.0.47"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1fbf4db142a473a8d80c26bbf18454ed458bf8d26c8219c331daecfdbd079001"
dependencies = [
 "proc-macro2",
]

[[package]]
name = "r-efi"
version = "5.3.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "69cdb34c158ceb288df11e18b4bd39de994f6657d83847bdffdbd7f346754b0f"

[[package]]
name = "r-efi"
version = "6.0.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f8dcc9c7d52a811697d2151c701e0d08956f92b0e24136cf4cf27b57a6a0d9bf"

[[package]]
name = "rand"
version = "0.8.8"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e058c7de0b26af77780c769414d6257830bb240f3c38477dbc2c16e5f54d6d4c"
dependencies = [
 "libc",
 "rand_chacha",
 "rand_core",
]

[[package]]
name = "rand_chacha"
version = "0.3.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e6c10a63a0fa32252be49d21e7709d4d4baf8d231c2dbce1eaa8141b9b127d88"
dependencies = [
 "ppv-lite86",
 "rand_core",
]

[[package]]
name = "rand_core"
version = "0.6.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ec0be4795e2f6a28069bec0b5ff3e2ac9bafc99e6a9a7dc3547996c5c816922c"
dependencies = [
 "getrandom 0.2.17",
]

[[package]]
name = "rand_distr"
version = "0.4.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "32cb0b9bc82b0a0876c2dd994a7e7a2683d3e7390ca40e6886785ef0c7e3ee31"
dependencies = [
 "num-traits",
 "rand",
]

[[package]]
name = "raw-cpuid"
version = "11.6.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "498cd0dc59d73224351ee52a95fee0f1a617a2eae0e7d9d720cc622c73a54186"
dependencies = [
 "bitflags",
]

[[package]]
name = "rayon"
version = "1.12.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "fb39b166781f92d482534ef4b4b1b2568f42613b53e5b6c160e24cfbfa30926d"
dependencies = [
 "either",
 "rayon-core",
]

[[package]]
name = "rayon-core"
version = "1.13.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "22e18b0f0062d30d4230b2e85ff77fdfe4326feb054b9783a3460d8435c8ab91"
dependencies = [
 "crossbeam-deque",
 "crossbeam-utils",
]

[[package]]
name = "recursive"
version = "0.1.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0786a43debb760f491b1bc0269fe5e84155353c67482b9e60d0cfb596054b43e"
dependencies = [
 "recursive-proc-macro-impl",
 "stacker",
]

[[package]]
name = "recursive-proc-macro-impl"
version = "0.1.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "76009fbe0614077fc1a2ce255e3a1881a2e3a3527097d5dc6d8212c585e7e38b"
dependencies = [
 "quote",
 "syn 2.0.119",
]

[[package]]
name = "redox_syscall"
version = "0.5.18"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ed2bf2547551a7053d6fdfafda3f938979645c44812fbfcda098faae3f1a362d"
dependencies = [
 "bitflags",
]

[[package]]
name = "regex"
version = "1.13.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f020237b6c8eed93db2e2cb53c00c60a8e1bc73da7d073199a1180401450218d"
dependencies = [
 "aho-corasick",
 "memchr",
 "regex-automata",
 "regex-syntax",
]

[[package]]
name = "regex-automata"
version = "0.4.18"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ad8553b9b26413251cbf30e620595c7a41b3887f03da04579c0e6b0d6a06b4b2"
dependencies = [
 "aho-corasick",
 "memchr",
 "regex-syntax",
]

[[package]]
name = "regex-syntax"
version = "0.8.11"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d6f6ff9a378485b298a5286656da665ba74413d36db0979633275d2e708145d4"

[[package]]
name = "rustix"
version = "1.1.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "891efababe418670775f199f0d233d84843c227a0949a883ce15b37c78d6629d"
dependencies = [
 "bitflags",
 "errno",
 "libc",
 "linux-raw-sys",
 "windows-sys",
]

[[package]]
name = "rustversion"
version = "1.0.23"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "cf54715a573b99ac80df0bc206da022bcd442c974952c7b9720069370852e21f"

[[package]]
name = "ryu"
version = "1.0.23"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9774ba4a74de5f7b1c1451ed6cd5285a32eddb5cccb8cc655a4e50009e06477f"

[[package]]
name = "scopeguard"
version = "1.2.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "94143f37725109f92c262ed2cf5e59bce7498c01bcc1502d7b9afe439a4e9f49"

[[package]]
name = "serde"
version = "1.0.229"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "4148590afebada386688f18773da617792bf2ef03ffc1e4cbd2b1d45b023e0ba"
dependencies = [
 "serde_core",
 "serde_derive",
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
 "syn 3.0.7",
]

[[package]]
name = "serde_json"
version = "1.0.152"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1741ab7a6cc54a03a89b5d563ed60075c277d9e3cfa73ad0c1f23f23974703c6"
dependencies = [
 "itoa",
 "memchr",
 "serde",
 "serde_core",
 "zmij",
]

[[package]]
name = "shlex"
version = "2.0.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f8fadd59c855ef2080decdef8ff161eb6661b86933c9d82e5ba29dc602a55aba"

[[package]]
name = "simd-adler32"
version = "0.3.10"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3a219298ac11a56ea9a6d2120044824d6f01aeb034955e7af7bc16858527deea"

[[package]]
name = "simdutf8"
version = "0.1.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e3a9fe34e3e7a50316060351f37187a3f546bce95496156754b601a5fa71b76e"

[[package]]
name = "siphasher"
version = "1.0.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "33f4fe9184a62d842c9ef383018f3306d8ba224fd9d836f56d7288308847c256"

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
name = "smartstring"
version = "1.0.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3fb72c633efbaa2dd666986505016c32c3044395ceaf881518399d2f4127ee29"
dependencies = [
 "autocfg",
 "static_assertions",
 "version_check",
]

[[package]]
name = "sqlparser"
version = "0.49.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a4a404d0e14905361b918cb8afdb73605e25c1d5029312bd9785142dcb3aa49e"
dependencies = [
 "log",
]

[[package]]
name = "stacker"
version = "0.1.25"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "707f49d46706bacf8a2b00d51dace3f9de527c13eec3778f570c411f89e69967"
dependencies = [
 "cc",
 "cfg-if",
 "libc",
 "psm",
 "windows-sys",
]

[[package]]
name = "static_assertions"
version = "1.1.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a2eb9349b6444b326872e140eb1cf5e7c522154d69e7a0ffb0fb81c06b37543f"

[[package]]
name = "streaming-decompression"
version = "0.1.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "bf6cc3b19bfb128a8ad11026086e31d3ce9ad23f8ea37354b31383a187c44cf3"
dependencies = [
 "fallible-streaming-iterator",
]

[[package]]
name = "streaming-iterator"
version = "0.1.9"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "2b2231b7c3057d5e4ad0156fb3dc807d900806020c5ffa3ee6ff2c8c76fb8520"

[[package]]
name = "strength_reduce"
version = "0.2.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "fe895eb47f22e2ddd4dabc02bce419d2e643c8e3b585c78158b349195bc24d82"

[[package]]
name = "strum_macros"
version = "0.26.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "4c6bee85a5a24955dc440386795aa378cd9cf82acd5f764469152d2270e581be"
dependencies = [
 "heck",
 "proc-macro2",
 "quote",
 "rustversion",
 "syn 2.0.119",
]

[[package]]
name = "syn"
version = "1.0.109"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "72b64191b275b66ffe2469e8af2c1cfe3bafa67b529ead792a6d0160888b4237"
dependencies = [
 "proc-macro2",
 "quote",
 "unicode-ident",
]

[[package]]
name = "syn"
version = "2.0.119"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "872831b642d1a07999a962a351ed35b955ea2cfc8f3862091e2a240a84f17297"
dependencies = [
 "proc-macro2",
 "quote",
 "unicode-ident",
]

[[package]]
name = "syn"
version = "3.0.7"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d62a2e0561533f2ca2561d0cf27fd9fedb640a1bf2616ff5d5c80d99017faadc"
dependencies = [
 "proc-macro2",
 "quote",
 "unicode-ident",
]

[[package]]
name = "sysinfo"
version = "0.31.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "355dbe4f8799b304b05e1b0f05fc59b2a18d36645cf169607da45bde2f69a1be"
dependencies = [
 "core-foundation-sys",
 "libc",
 "memchr",
 "ntapi",
 "windows",
]

[[package]]
name = "target-features"
version = "0.1.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c1bbb9f3c5c463a01705937a24fdabc5047929ac764b2d5b9cf681c1f5041ed5"

[[package]]
name = "thiserror"
version = "1.0.69"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b6aaf5339b578ea85b50e080feb250a3e8ae8cfcdff9a461c9ec2904bc923f52"
dependencies = [
 "thiserror-impl",
]

[[package]]
name = "thiserror-impl"
version = "1.0.69"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "4fee6c4efc90059e10f81e6d42c60a18f76588c3d74cb83a0b242a2b6c7504c1"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 2.0.119",
]

[[package]]
name = "tiff"
version = "0.11.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b63feaf3343d35b6ca4d50483f94843803b0f51634937cc2ec519fc32232bc52"
dependencies = [
 "fax",
 "flate2",
 "half",
 "quick-error",
 "weezl",
 "zune-jpeg",
]

[[package]]
name = "unicode-ident"
version = "1.0.26"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d245f478577f809a851594d02313b640fb437e0bb33866753cff937863096954"

[[package]]
name = "unicode-reverse"
version = "1.0.9"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "4b6f4888ebc23094adfb574fdca9fdc891826287a6397d2cd28802ffd6f20c76"
dependencies = [
 "unicode-segmentation",
]

[[package]]
name = "unicode-segmentation"
version = "1.13.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c6f5d3c3b1bf09027a88a6bc961fc00497d651009560b5463668dc81b0fa87a8"

[[package]]
name = "unicode-width"
version = "0.2.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b4ac048d71ede7ee76d585517add45da530660ef4390e49b098733c6e897f254"

[[package]]
name = "uuid"
version = "1.28.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7cc1186384beb7dd8eedea376413fd654937285ea6c9cfbb928dc3043ea4b606"
dependencies = [
 "getrandom 0.4.3",
 "js-sys",
 "wasm-bindgen",
]

[[package]]
name = "version_check"
version = "0.9.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0b928f33d975fc6ad9f86c8f283853ad26bdd5b10b7f1542aa2fa15e2289105a"

[[package]]
name = "wasi"
version = "0.11.1+wasi-snapshot-preview1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ccf3ec651a847eb01de73ccad15eb7d99f80485de043efb2f370cd654f4ea44b"

[[package]]
name = "wasip2"
version = "1.0.4+wasi-0.2.12"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b67efb37e106e55ce722a510d6b5f9c17f083e5fc79afc2badeb12cc313d9487"
dependencies = [
 "wit-bindgen",
]

[[package]]
name = "wasm-bindgen"
version = "0.2.127"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1b70935747edd64d89de3efa29d73789b806c15798f8e7dca4d8ac356b50ce70"
dependencies = [
 "cfg-if",
 "once_cell",
 "rustversion",
 "wasm-bindgen-macro",
 "wasm-bindgen-shared",
]

[[package]]
name = "wasm-bindgen-macro"
version = "0.2.127"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "77775f8f3f7217702089053b94958f8f54061a3f663417df76e19cbdcca29bc1"
dependencies = [
 "quote",
 "wasm-bindgen-macro-support",
]

[[package]]
name = "wasm-bindgen-macro-support"
version = "0.2.127"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e11d33f857dc2fb11b8bc75aee111aa9cbeb12cd9f25efd3d4c2a3dd4e235284"
dependencies = [
 "bumpalo",
 "proc-macro2",
 "quote",
 "syn 2.0.119",
 "wasm-bindgen-shared",
]

[[package]]
name = "wasm-bindgen-shared"
version = "0.2.127"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7ef64dbcc55df09c7e5a46182d181c2cfa3e925f3da937ea764728b4bbb9dcbf"
dependencies = [
 "unicode-ident",
]

[[package]]
name = "weezl"
version = "0.1.12"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a28ac98ddc8b9274cb41bb4d9d4d5c425b6020c50c46f25559911905610b4a88"

[[package]]
name = "winapi"
version = "0.3.9"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "5c839a674fcd7a98952e593242ea400abe93992746761e38641405d28b00f419"
dependencies = [
 "winapi-i686-pc-windows-gnu",
 "winapi-x86_64-pc-windows-gnu",
]

[[package]]
name = "winapi-i686-pc-windows-gnu"
version = "0.4.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ac3b87c63620426dd9b991e5ce0329eff545bccbbb34f3be09ff6fb6ab51b7b6"

[[package]]
name = "winapi-x86_64-pc-windows-gnu"
version = "0.4.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "712e227841d057c1ee1cd2fb22fa7e5a5461ae8e48fa2ca79ec42cfc1931183f"

[[package]]
name = "windows"
version = "0.57.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "12342cb4d8e3b046f3d80effd474a7a02447231330ef77d71daa6fbc40681143"
dependencies = [
 "windows-core 0.57.0",
 "windows-targets",
]

[[package]]
name = "windows-core"
version = "0.57.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d2ed2439a290666cd67ecce2b0ffaad89c2a56b976b736e6ece670297897832d"
dependencies = [
 "windows-implement 0.57.0",
 "windows-interface 0.57.0",
 "windows-result 0.1.2",
 "windows-targets",
]

[[package]]
name = "windows-core"
version = "0.62.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b8e83a14d34d0623b51dce9581199302a221863196a1dde71a7663a4c2be9deb"
dependencies = [
 "windows-implement 0.60.2",
 "windows-interface 0.59.3",
 "windows-link",
 "windows-result 0.4.1",
 "windows-strings",
]

[[package]]
name = "windows-implement"
version = "0.57.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9107ddc059d5b6fbfbffdfa7a7fe3e22a226def0b2608f72e9d552763d3e1ad7"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 2.0.119",
]

[[package]]
name = "windows-implement"
version = "0.60.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "053e2e040ab57b9dc951b72c264860db7eb3b0200ba345b4e4c3b14f67855ddf"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 2.0.119",
]

[[package]]
name = "windows-interface"
version = "0.57.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "29bee4b38ea3cde66011baa44dba677c432a78593e202392d1e9070cf2a7fca7"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 2.0.119",
]

[[package]]
name = "windows-interface"
version = "0.59.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3f316c4a2570ba26bbec722032c4099d8c8bc095efccdc15688708623367e358"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 2.0.119",
]

[[package]]
name = "windows-link"
version = "0.2.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f0805222e57f7521d6a62e36fa9163bc891acd422f971defe97d64e70d0a4fe5"

[[package]]
name = "windows-result"
version = "0.1.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "5e383302e8ec8515204254685643de10811af0ed97ea37210dc26fb0032647f8"
dependencies = [
 "windows-targets",
]

[[package]]
name = "windows-result"
version = "0.4.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7781fa89eaf60850ac3d2da7af8e5242a5ea78d1a11c49bf2910bb5a73853eb5"
dependencies = [
 "windows-link",
]

[[package]]
name = "windows-strings"
version = "0.5.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7837d08f69c77cf6b07689544538e017c1bfcf57e34b4c0ff58e6c2cd3b37091"
dependencies = [
 "windows-link",
]

[[package]]
name = "windows-sys"
version = "0.61.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ae137229bcbd6cdf0f7b80a31df61766145077ddf49416a728b02cb3921ff3fc"
dependencies = [
 "windows-link",
]

[[package]]
name = "windows-targets"
version = "0.52.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9b724f72796e036ab90c1021d4780d4d3d648aca59e491e6b98e725b84e99973"
dependencies = [
 "windows_aarch64_gnullvm",
 "windows_aarch64_msvc",
 "windows_i686_gnu",
 "windows_i686_gnullvm",
 "windows_i686_msvc",
 "windows_x86_64_gnu",
 "windows_x86_64_gnullvm",
 "windows_x86_64_msvc",
]

[[package]]
name = "windows_aarch64_gnullvm"
version = "0.52.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "32a4622180e7a0ec044bb555404c800bc9fd9ec262ec147edd5989ccd0c02cd3"

[[package]]
name = "windows_aarch64_msvc"
version = "0.52.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "09ec2a7bb152e2252b53fa7803150007879548bc709c039df7627cabbd05d469"

[[package]]
name = "windows_i686_gnu"
version = "0.52.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8e9b5ad5ab802e97eb8e295ac6720e509ee4c243f69d781394014ebfe8bbfa0b"

[[package]]
name = "windows_i686_gnullvm"
version = "0.52.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0eee52d38c090b3caa76c563b86c3a4bd71ef1a819287c19d586d7334ae8ed66"

[[package]]
name = "windows_i686_msvc"
version = "0.52.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "240948bc05c5e7c6dabba28bf89d89ffce3e303022809e73deaefe4f6ec56c66"

[[package]]
name = "windows_x86_64_gnu"
version = "0.52.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "147a5c80aabfbf0c7d901cb5895d1de30ef2907eb21fbbab29ca94c5b08b1a78"

[[package]]
name = "windows_x86_64_gnullvm"
version = "0.52.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "24d5b23dc417412679681396f2b49f3de8c1473deb516bd34410872eff51ed0d"

[[package]]
name = "windows_x86_64_msvc"
version = "0.52.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "589f6da84c646204747d1270a2a5661ea66ed1cced2631d546fdfb155959f9ec"

[[package]]
name = "wit-bindgen"
version = "0.57.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1ebf944e87a7c253233ad6766e082e3cd714b5d03812acc24c318f549614536e"

[[package]]
name = "xxhash-rust"
version = "0.8.19"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "550a2b930b62486a393c52d5c3b84bff264b28aa437ed64694d31e93b1757af7"

[[package]]
name = "zerocopy"
version = "0.8.62"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "86502bf56ac7c77571a32e2647bb2a15894565e981fb2a48d7bde2d91c965a9d"
dependencies = [
 "zerocopy-derive",
]

[[package]]
name = "zerocopy-derive"
version = "0.8.62"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "5457206954b06561e2608c7e19cf58b1926586d999c246eebe4502f7e2039d1a"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 2.0.119",
]

[[package]]
name = "zip"
version = "0.6.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "760394e246e4c28189f19d488c058bf16f564016aefac5d32bb1f3b51d5e9261"
dependencies = [
 "byteorder",
 "crc32fast",
 "crossbeam-utils",
 "flate2",
]

[[package]]
name = "zlib-rs"
version = "0.6.8"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b268e58e7c693d7c271f93ffc4ba3b380412554231c85bf61ca7af91042a4112"

[[package]]
name = "zmij"
version = "1.0.23"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "29666d0abbfad1e3dc4dcf6144730dd3a3ab225bbbdac83319345b1b44ccfc1b"

[[package]]
name = "zstd"
version = "0.13.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e91ee311a569c327171651566e07972200e76fcfe2242a4fa446149a3881c08a"
dependencies = [
 "zstd-safe",
]

[[package]]
name = "zstd-safe"
version = "7.3.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "64d80649ab6db9d9f6f9c80a40becd948eda4714a0a5ac8c4d157a32231c7882"
dependencies = [
 "zstd-sys",
]

[[package]]
name = "zstd-sys"
version = "2.1.1+zstd.1.5.7"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "aeec9eaf2dffbbd09201e23bd0ffcbaa33bb8e9266a10734fd7ed90a85eca078"
dependencies = [
 "cc",
 "pkg-config",
]

[[package]]
name = "zune-core"
version = "0.5.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d56377fd46368984a170bc5aac5567e52ca5da874caa60bea39fcbca78fb658b"

[[package]]
name = "zune-jpeg"
version = "0.5.15"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "27bc9d5b815bc103f142aa054f561d9187d191692ec7c2d1e2b4737f8dbd7296"
dependencies = [
 "zune-core",
]
```
