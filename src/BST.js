const { TreeNode } = require('./BinaryTree');

class BST {
  constructor() {
    this.root = null;
  }

  // ============ INSERT METHODS ============

  insertRecursive(val, node = this.root) {
    if (!this.root) {
      this.root = new TreeNode(val);
      return;
    }

    if (val < node.val) {
      if (!node.left) {
        node.left = new TreeNode(val);
      } else {
        this.insertRecursive(val, node.left);
      }
    } else if (val > node.val) {
      if (!node.right) {
        node.right = new TreeNode(val);
      } else {
        this.insertRecursive(val, node.right);
      }
    }
    // If val === node.val, don't insert (no duplicates)
  }

  insertIterative(val) {
    const newNode = new TreeNode(val);
    
    if (!this.root) {
      this.root = newNode;
      return;
    }

    let current = this.root;
    
    while (true) {
      if (val < current.val) {
        if (!current.left) {
          current.left = newNode;
          break;
        }
        current = current.left;
      } else if (val > current.val) {
        if (!current.right) {
          current.right = newNode;
          break;
        }
        current = current.right;
      } else {
        // Value already exists, don't insert
        break;
      }
    }
  }

  // ============ SEARCH METHODS ============

  searchRecursive(val, node = this.root) {
    if (!node || node.val === val) return node;
    
    if (val < node.val) {
      return this.searchRecursive(val, node.left);
    } else {
      return this.searchRecursive(val, node.right);
    }
  }

  searchIterative(val) {
    let current = this.root;
    
    while (current) {
      if (val === current.val) return current;
      else if (val < current.val) current = current.left;
      else current = current.right;
    }
    
    return null;
  }

  // ============ DELETE METHODS ============

  deleteRecursive(val, node = this.root) {
    if (!node) return null;

    if (val < node.val) {
      node.left = this.deleteRecursive(val, node.left);
    } else if (val > node.val) {
      node.right = this.deleteRecursive(val, node.right);
    } else {
      // Node to delete found
      
      // Case 1: No children (leaf)
      if (!node.left && !node.right) {
        return null;
      }
      
      // Case 2: One child
      if (!node.left) return node.right;
      if (!node.right) return node.left;
      
      // Case 3: Two children
      // Find inorder successor (smallest in right subtree)
      const successor = this.findMin(node.right);
      node.val = successor.val;
      node.right = this.deleteRecursive(successor.val, node.right);
    }
    
    return node;
  }

  deleteIterative(val) {
    let parent = null;
    let current = this.root;
    
    // Find the node to delete and its parent
    while (current && current.val !== val) {
      parent = current;
      if (val < current.val) {
        current = current.left;
      } else {
        current = current.right;
      }
    }
    
    if (!current) return false; // Node not found
    
    // Case 1: No children (leaf)
    if (!current.left && !current.right) {
      if (!parent) {
        this.root = null;
      } else if (parent.left === current) {
        parent.left = null;
      } else {
        parent.right = null;
      }
    }
    // Case 2: One child
    else if (!current.left || !current.right) {
      const child = current.left || current.right;
      
      if (!parent) {
        this.root = child;
      } else if (parent.left === current) {
        parent.left = child;
      } else {
        parent.right = child;
      }
    }
    // Case 3: Two children
    else {
      // Find inorder successor
      let successorParent = current;
      let successor = current.right;
      
      while (successor.left) {
        successorParent = successor;
        successor = successor.left;
      }
      
      // Replace current's value with successor's value
      current.val = successor.val;
      
      // Delete successor
      if (successorParent.left === successor) {
        successorParent.left = successor.right;
      } else {
        successorParent.right = successor.right;
      }
    }
    
    return true;
  }

  delete(val) {
    this.root = this.deleteRecursive(val, this.root);
  }

  // ============ UTILITY METHODS ============

  findMin(node = this.root) {
    if (!node) return null;
    while (node.left) {
      node = node.left;
    }
    return node;
  }

  findMax(node = this.root) {
    if (!node) return null;
    while (node.right) {
      node = node.right;
    }
    return node;
  }

  // Find inorder predecessor
  findPredecessor(val) {
    let predecessor = null;
    let current = this.root;
    
    while (current) {
      if (val > current.val) {
        predecessor = current;
        current = current.right;
      } else {
        current = current.left;
      }
    }
    
    return predecessor;
  }

  // Find inorder successor
  findSuccessor(val) {
    let successor = null;
    let current = this.root;
    
    while (current) {
      if (val < current.val) {
        successor = current;
        current = current.left;
      } else {
        current = current.right;
      }
    }
    
    return successor;
  }

  // Validate if tree is a valid BST
  isValidBST(node = this.root, min = -Infinity, max = Infinity) {
    if (!node) return true;
    
    if (node.val <= min || node.val >= max) return false;
    
    return this.isValidBST(node.left, min, node.val) &&
           this.isValidBST(node.right, node.val, max);
  }

  // Convert sorted array to BST
  static fromSortedArray(arr) {
    const bst = new BST();
    
    function buildBST(start, end) {
      if (start > end) return null;
      
      const mid = Math.floor((start + end) / 2);
      const node = new TreeNode(arr[mid]);
      
      node.left = buildBST(start, mid - 1);
      node.right = buildBST(mid + 1, end);
      
      return node;
    }
    
    bst.root = buildBST(0, arr.length - 1);
    return bst;
  }

  // Get all values in sorted order
  getSortedValues() {
    const result = [];
    
    function inorder(node) {
      if (!node) return;
      inorder(node.left);
      result.push(node.val);
      inorder(node.right);
    }
    
    inorder(this.root);
    return result;
  }

  // Print tree structure (inherited concept)
  printTree(node = this.root, prefix = "", isLast = true) {
    if (!node) return;

    console.log(prefix + (isLast ? "└── " : "├── ") + node.val);

    const children = [node.left, node.right].filter(Boolean);
    children.forEach((child, index) => {
      const isLastChild = index === children.length - 1;
      this.printTree(child, prefix + (isLast ? "    " : "│   "), isLastChild);
    });
  }
}

module.exports = { BST };