// adultAgeは18
const adultAge = 18;

let age: number;
age = adultAge;

console.log(age);

const a = 'a';
const b = 'b';

// abの定義前でも、type of ab(型エイリアス) は参照できる
const test: typeof ab = 'a';
// ↓これはコンパイルエラー
// console.log("ab", ab)

const ab: typeof a | typeof b = 'b';

/** p36
 * 過剰プロパティチェックをすり抜けるパターン
 * */
// あらかじめオブジェクトリテラルでオブジェクトを作成して変数に代入
const person = {
  name: 'alice',
  age: 30,
  gender: 'male',
};
type Person = {
  name: string;
  age: number;
};
const aliceAsPerson: Person = person; // 過剰プロパティチェックはならない

// p37 ?とundefined型の違い
// | undefinedは必須、?はプロパティごと省略可能
type Person2 = {
  name?: string;
  gender: string | undefined;
  age: 30;
};

const bob: Person2 = {
  age: 30,
  gender: undefined,
};

const nums = [1, 2, 3];
// 追加できない
// nums.push('test');

// [number, string]　のTuple型
const alice: [string, number] = ['alice', 1];
console.log(alice[0].toUpperCase());
console.log(alice[1].toString());

interface RGB {
  RGB: [red: number, green: number, blue: number];
  log: () => void;
}
const rgb: RGB = {
  RGB: [1, 2, 3],
  log: () => console.log('2'),
};

// anyとunknown
const anyThing: any = 1234;
let someStr = 'hoge';
someStr = anyThing;
console.log(someStr);

const unknownThing: unknown = 2222;
let unStr = 'unknown';
// ↓これはエラーになる
// unStr = unknownThing;

// undefined と null
const nullCheck = {
  age: 25,
  firstName: Math.random() > 0.5 ? 'Alice' : null,
};
console.log(nullCheck.firstName?.toUpperCase);

// 関数
function addNum(a: unknown, b: unknown) {
  return typeof a === 'number' && typeof b === 'number' && a + b;
}

function returnVoid(a: number): void {
  console.log(a);
}

function returnUndefined(b: number): undefined {
  console.log(b);
}
returnVoid(333);
returnUndefined(444);

// never型を使う場合
function throwError(m: string): never {
  throw new Error(m);
}

throwError('err');
