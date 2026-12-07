import { NotImplementedError } from "../extensions/index.js";

export default class BloomFilter {
  /**
   * @param {number} size - the size of the storage.
   */
  constructor(size = 100) {
    // Bloom filter size directly affects the likelihood of false positives.
    // The bigger the size the lower the likelihood of false positives.
    if (!Number.isInteger(size) || size < 1) {
      throw new RangeError('Size must be a positive integer');
    }

    this.size = size;
    this.store = this.createStore(size);
  }

  /**
   * @param {string} item
   */
  insert(item) {
    for (const index of this.getHashValues(item)) {
      this.store.setValue(index);
    }
    // remove line with error and write your code here
  }

  /**
   * @param {string} item
   * @return {boolean}
   */
  mayContain(item) {
    return this.getHashValues(item).every((index) => this.store.getValue(index));
    // remove line with error and write your code here
  }

  /**
   * Creates the data store for our filter.
   * We use this method to generate the store in order to
   * encapsulate the data itself and only provide access
   * to the necessary methods.
   *
   * @param {number} size
   * @return {Object}
   */
  createStore(size) {
    const bytes = new Uint8Array(Math.ceil(size / 8));

    function getValue(index) {
      const byteIndex = Math.floor(index / 8);
      const bitValue = 2 ** (index % 8);
      return Math.floor(bytes[byteIndex] / bitValue) % 2 === 1;
    }

    return {
      getValue,

      setValue(index) {
        if (!getValue(index)) {
          const byteIndex = Math.floor(index / 8);
          bytes[byteIndex] += 2 ** (index % 8);
        }
      },
    };
    // remove line with error and write your code here
  }

  /**
   * @param {string} item
   * @return {number}
   */
  hash1(item) {
    const signed = new Int32Array(1);
    let hash = 0;
    for (let i = 0; i < item.length; i += 1) {
      signed[0] = hash * 33 + item.charCodeAt(i);
      hash = Math.abs(signed[0]);
    }
    return hash % this.size;
    // remove line with error and write your code here
  }

  /**
   * @param {string} item
   * @return {number}
   */
  hash2(item) {
    const signed = new Int32Array(1);
    let hash = 5381;
    for (let i = 0; i < item.length; i += 1) {
      signed[0] = hash * 32;
      hash = signed[0] + hash + item.charCodeAt(i);
    }
    return Math.abs(hash % this.size);
    // remove line with error and write your code here
  }

  /**
   * @param {string} item
   * @return {number}
   */
  hash3(item) {
    const hash = new Int32Array(1);
    for (let i = 0; i < item.length; i += 1) {
      hash[0] = hash[0] * 31 + item.charCodeAt(i);
    }
    return Math.abs(hash[0] % this.size);
    // remove line with error and write your code here
  }

  /**
   * Runs all 3 hash functions on the input and returns an array of results.
   *
   * @param {string} item
   * @return {number[]}
   */
  getHashValues(item) {
    return [this.hash1(item), this.hash2(item), this.hash3(item)];
    // remove line with error and write your code here
  }
}
