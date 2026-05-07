TypeScript helps developers catch errors before running code, but the any type removes this safety by allowing any value to be used without checking. This is why any is called a type safety hole, because it can hide mistakes and cause runtime bugs. The unknown type is a safer choice because it also accepts unpredictable data, but it forces developers to check the value before using it. This process is called type narrowing, where a broad type is checked and converted into a more specific type, such as confirming a value is a string before using string methods. By using unknown instead of any, developers can handle API data, user input, or third-party data more safely while keeping TypeScript code clean, reliable, and professional.
type PrintLength = (value: any) => number;

const printLength: PrintLength = (value) => {
  return value.length;
};

console.log(printLength("TypeScript")); //works
console.log(printLength(42)); // No error, but unsafe