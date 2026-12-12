let nextId = 1;

export class BSTNode {
  constructor(key, parent = null) {
    this.id = nextId++;
    this.key = key;
    this.left = null;
    this.right = null;
    this.parent = parent;
  }
}

export class BST {
  constructor() {
    this.root = null;
  }

  static fromKeys(keys) {
    const tree = new BST();
    for (const key of keys) tree.insert(key);
    return tree;
  }

  search(key, start = this.root) {
    let node = start;
    while (node) {
      if (key === node.key) return node;
      node = key < node.key ? node.left : node.right;
    }
    return null;
  }

  insert(key) {
    if (this.root === null) {
      this.root = new BSTNode(key, null);
      return this.root;
    }
    let node = this.root;
    while (true) {
      if (key === node.key) return null;
      if (key < node.key) {
        if (node.left === null) {
          node.left = new BSTNode(key, node);
          return node.left;
        }
        node = node.left;
      } else {
        if (node.right === null) {
          node.right = new BSTNode(key, node);
          return node.right;
        }
        node = node.right;
      }
    }
  }

  minNode(node = this.root) {
    if (!node) return null;
    while (node.left) node = node.left;
    return node;
  }

  maxNode(node = this.root) {
    if (!node) return null;
    while (node.right) node = node.right;
    return node;
  }

  delete(key) {
    const node = this.search(key);
    if (!node) return null;
    if (node.left && node.right) {
      const successor = this.minNode(node.right);
      const successorKey = successor.key;
      node.key = successorKey;
      this.#unlink(successor);
      return { removed: successorKey, replaced: key };
    }
    this.#unlink(node);
    return { removed: key, replaced: null };
  }

  #unlink(node) {
    const child = node.left || node.right || null;
    if (child) child.parent = node.parent;
    if (!node.parent) {
      this.root = child;
      return;
    }
    if (node.parent.left === node) node.parent.left = child;
    else node.parent.right = child;
  }

  height(node = this.root) {
    return heightOf(node);
  }

  clone() {
    const copy = new BST();
    const walk = (node, parent) => {
      if (!node) return null;
      const born = new BSTNode(node.key, parent);
      born.id = node.id;
      born.left = walk(node.left, born);
      born.right = walk(node.right, born);
      return born;
    };
    copy.root = walk(this.root, null);
    return copy;
  }
}

export function heightOf(node) {
  if (!node) return -1;
  return 1 + Math.max(heightOf(node.left), heightOf(node.right));
}

export function inorder(node, acc = []) {
  if (!node) return acc;
  inorder(node.left, acc);
  acc.push(node.key);
  inorder(node.right, acc);
  return acc;
}

export function isBST(node, min = -Infinity, max = Infinity) {
  if (!node) return true;
  if (!(min < node.key && node.key < max)) return false;
  return isBST(node.left, min, node.key) && isBST(node.right, node.key, max);
}

export function violatingIds(node, min = -Infinity, max = Infinity, acc = []) {
  if (!node) return acc;
  if (!(min < node.key && node.key < max)) acc.push(node.id);
  violatingIds(node.left, min, node.key, acc);
  violatingIds(node.right, node.key, max, acc);
  return acc;
}

export function plainNode(key, left = null, right = null, id = null) {
  return { id: id ?? `n${key}`, key, left, right };
}
