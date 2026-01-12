/** Node: node for a singly linked list. */

class Node {
  constructor(val) {
    this.val = val;
    this.next = null;
  }
}

/** LinkedList: chained together nodes. */

class LinkedList {
  constructor(vals = []) {
    this.head = null;
    this.tail = null;
    this.length = 0;

    for (let val of vals) this.push(val);
  }

  /** _get(idx): retrieve node at idx. */

  _get(idx) {
    let cur = this.head;
    let count = 0;

    while (cur !== null && count != idx) {
      count += 1;
      cur = cur.next;
    }

    return cur;
  } 

  /** push(val): add new value to end of list. */

  push(val) {
    const node = new Node(val);

    if (this.head === null) {
      this.head = node;
      this.tail = node;
    } else {
      this.tail.next = node;
      this.tail = node;
    }

    this.length += 1;
  }

  /** unshift(val): add new value to start of list. */

  unshift(val) {
    const node = new Node(val);

    if (this.head === null) {
      this.head = node;
      this.tail = node;
    } else {
      node.next = this.head;
      this.head = node;
    }

    this.length += 1;
  }

  /** pop(): return & remove last item. */

  pop() {
    if (this.length === 0) throw new Error("List is empty");

    if (this.length === 1) {
      const val = this.head.val;
      this.head = null;
      this.tail = null;
      this.length = 0;
      return val;
    }

    // find second-to-last node
    let curr = this.head;
    while (curr.next !== this.tail) {
      curr = curr.next;
    }

    const val = this.tail.val;
    curr.next = null;
    this.tail = curr;
    this.length -= 1;
    return val;
  }

  /** shift(): return & remove first item. */

  shift() {
    if (this.length === 0) throw new Error("List is empty");

    const val = this.head.val;
    this.head = this.head.next;
    this.length -= 1;

    if (this.length === 0) this.tail = null;

    return val;
  }

  /** getAt(idx): get val at idx. */

  getAt(idx) {
    if (idx < 0 || idx >= this.length) throw new Error("Invalid index");

    let curr = this.head;
    for (let i = 0; i < idx; i++) {
      curr = curr.next;
    }

    return curr.val;
  }

  /** setAt(idx, val): set val at idx to val */

  setAt(idx, val) {
    if (idx < 0 || idx >= this.length) throw new Error("Invalid index");

    let curr = this.head;
    for (let i = 0; i < idx; i++) {
      curr = curr.next;
    }

    curr.val = val;
  }

  /** insertAt(idx, val): add node w/val before idx. */

  insertAt(idx, val) {
    if (idx < 0 || idx > this.length) throw new Error("Invalid index");

    if (idx === 0) return this.unshift(val);
    if (idx === this.length) return this.push(val);

    const node = new Node(val);
    let prev = this.head;
    for (let i = 0; i < idx - 1; i++) {
      prev = prev.next;
    }

    node.next = prev.next;
    prev.next = node;
    this.length += 1;
  }

  /** removeAt(idx): return & remove item at idx, */

  removeAt(idx) {
    if (idx < 0 || idx >= this.length) throw new Error("Invalid index");

    if (idx === 0) return this.shift();
    if (idx === this.length - 1) return this.pop();

    let prev = this.head;
    for (let i = 0; i < idx - 1; i++) {
      prev = prev.next;
    }

    const removed = prev.next;
    prev.next = removed.next;
    this.length -= 1;
    return removed.val;
  }

  /** average(): return an average of all values in the list */

  average() {
    if (this.length === 0) return 0;

    let sum = 0;
    let curr = this.head;
    while (curr) {
      sum += curr.val;
      curr = curr.next;
    } 

    return sum / this.length;
  }
}

module.exports = LinkedList;
