import { NotImplementedError } from "../extensions/index.js";

/**
 * Implement the Stack with a given interface via array.
 *
 * @example
 * const stack = new Stack();
 *
 * stack.push(1); // adds the element to the stack
 * stack.peek(); // returns the peek, but doesn't delete it, returns 1
 * stack.pop(); // returns the top element from stack and deletes it, returns 1
 * stack.pop(); // undefined
 *
 */
export default class Stack {
  push(element) {
    if (!this.items) this.items = [];
    this.items.push(element);
    // remove line with error and write your code here
  }

  pop() {
    return this.items ? this.items.pop() : undefined;
    // remove line with error and write your code here
  }

  peek() {
    return this.items ? this.items[this.items.length - 1] : undefined;
    // remove line with error and write your code here
  }
}
