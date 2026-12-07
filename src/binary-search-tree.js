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

  remove(data) {
    let parent = null;
    let node = this.rootNode;

    while (node) {
      if (node.data === data) break;

      parent = node;
      node = data < node.data ? node.left : node.right;
    }
    if (!node) return;

    let child;
    if (!node.left) {
      child = node.right;
    } else if (!node.right) {
      child = node.left;
    } else {
      let nextParent = node;
      let next = node.right;
      while (next.left) {
        nextParent = next;
        next = next.left;
      }

      node.data = next.data;
      parent = nextParent;
      node = next;
      child = next.right;
    }

    if (!parent) {
      this.rootNode = child;
    } else if (parent.left === node) {
      parent.left = child;
    } else {
      parent.right = child;
    }
    // remove line with error and write your code here
  }

  min() {
    let node = this.rootNode;
    if (!node) return null;

    while (node.left) {
      node = node.left;
    }
    return node.data;
    // remove line with error and write your code here
  }

  max() {
    let node = this.rootNode;
    if (!node) return null;

    while (node.right) {
      node = node.right;
    }
    return node.data;
    // remove line with error and write your code here
  }

};
