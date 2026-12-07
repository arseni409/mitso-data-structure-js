import { NotImplementedError } from "../extensions/index.js";

import { Node } from '../extensions/list-tree.js';

/**
 * Implement simple binary search tree according to task description
 * using Node from extensions
 */
export default class BinarySearchTree {
  root() {
    return this.rootNode ?? null;
    // remove line with error and write your code here
  }

  add(data) {
    if (!this.rootNode) {
      this.rootNode = new Node(data);
      return;
    }

    let node = this.rootNode;
    while (node.data !== data) {
      const side = data < node.data ? 'left' : 'right';

      if (!node[side]) {
        node[side] = new Node(data);
        return;
      }

      node = node[side];
    }
    // remove line with error and write your code here
  }

  has(data) {
    return this.find(data) !== null;
    // remove line with error and write your code here
  }

  find(data) {
    let node = this.rootNode;
    while (node) {
      if (node.data === data) return node;

      if (data < node.data) {
        node = node.left;
      } else {
        node = node.right;
      }
    }

    return null;
    // remove line with error and write your code here
  }

  remove(/* data */) {
    throw new NotImplementedError("Not implemented");
    // remove line with error and write your code here
  }

  min() {
    throw new NotImplementedError("Not implemented");
    // remove line with error and write your code here
  }

  max() {
    throw new NotImplementedError("Not implemented");
    // remove line with error and write your code here
  }
};
