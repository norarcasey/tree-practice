class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

class BinaryTree {
  constructor() {
    this.root = null;
  }

  // ============ TRAVERSAL METHODS ============

  // RECURSIVE TRAVERSALS
  inorderRecursive(node = this.root, result = []) {
    if (!node) return result;
    this.inorderRecursive(node.left, result);
    result.push(node.val);
    this.inorderRecursive(node.right, result);
    return result;
  }

  preorderRecursive(node = this.root, result = []) {
    if (!node) return result;
    result.push(node.val);
    this.preorderRecursive(node.left, result);
    this.preorderRecursive(node.right, result);
    return result;
  }

  postorderRecursive(node = this.root, result = []) {
    if (!node) return result;
    this.postorderRecursive(node.left, result);
    this.postorderRecursive(node.right, result);
    result.push(node.val);
    return result;
  }

  // ITERATIVE TRAVERSALS
  inorderIterative() {
    const result = [];
    const stack = [];
    let current = this.root;

    while (current || stack.length > 0) {
      // Go to leftmost node
      while (current) {
        stack.push(current);
        current = current.left;
      }
      
      // Process node
      current = stack.pop();
      result.push(current.val);
      
      // Move to right subtree
      current = current.right;
    }
    
    return result;
  }

  preorderIterative() {
    if (!this.root) return [];
    
    const result = [];
    const stack = [this.root];

    while (stack.length > 0) {
      const node = stack.pop();
      result.push(node.val);
      
      // Push right first so left is processed first
      if (node.right) stack.push(node.right);
      if (node.left) stack.push(node.left);
    }

    return result;
  }

  postorderIterative() {
    if (!this.root) return [];
    
    const result = [];
    const stack = [];
    let lastVisited = null;
    let current = this.root;

    while (stack.length > 0 || current) {
      if (current) {
        stack.push(current);
        current = current.left;
      } else {
        const peekNode = stack[stack.length - 1];
        
        // If right child exists and hasn't been processed yet
        if (peekNode.right && lastVisited !== peekNode.right) {
          current = peekNode.right;
        } else {
          result.push(peekNode.val);
          lastVisited = stack.pop();
        }
      }
    }

    return result;
  }

  // LEVEL ORDER TRAVERSAL (BFS)
  levelOrder() {
    if (!this.root) return [];
    
    const result = [];
    const queue = [this.root];

    while (queue.length > 0) {
      const node = queue.shift();
      result.push(node.val);
      
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }

    return result;
  }

  // LEVEL ORDER BY LEVELS
  levelOrderByLevels() {
    if (!this.root) return [];
    
    const result = [];
    const queue = [this.root];

    while (queue.length > 0) {
      const levelSize = queue.length;
      const currentLevel = [];
      
      for (let i = 0; i < levelSize; i++) {
        const node = queue.shift();
        currentLevel.push(node.val);
        
        if (node.left) queue.push(node.left);
        if (node.right) queue.push(node.right);
      }
      
      result.push(currentLevel);
    }

    return result;
  }

  // ============ SEARCH METHODS ============

  searchRecursive(val, node = this.root) {
    if (!node) return null;
    if (node.val === val) return node;
    
    const leftResult = this.searchRecursive(val, node.left);
    if (leftResult) return leftResult;
    
    return this.searchRecursive(val, node.right);
  }

  searchIterative(val) {
    const queue = [this.root];
    
    while (queue.length > 0) {
      const node = queue.shift();
      if (!node) continue;
      
      if (node.val === val) return node;
      
      queue.push(node.left);
      queue.push(node.right);
    }
    
    return null;
  }

  // ============ INSERT METHODS ============

  // Insert in level order (complete binary tree style)
  insert(val) {
    const newNode = new TreeNode(val);
    
    if (!this.root) {
      this.root = newNode;
      return;
    }

    const queue = [this.root];
    
    while (queue.length > 0) {
      const node = queue.shift();
      
      if (!node.left) {
        node.left = newNode;
        return;
      } else if (!node.right) {
        node.right = newNode;
        return;
      } else {
        queue.push(node.left);
        queue.push(node.right);
      }
    }
  }

  // ============ DELETE METHODS ============

  // Delete node and replace with deepest rightmost node
  delete(val) {
    if (!this.root) return false;

    // If only one node and it's the target
    if (!this.root.left && !this.root.right) {
      if (this.root.val === val) {
        this.root = null;
        return true;
      }
      return false;
    }

    const queue = [this.root];
    let nodeToDelete = null;
    let deepestNode = null;
    let deepestParent = null;

    // Find the node to delete and the deepest rightmost node
    while (queue.length > 0) {
      const node = queue.shift();
      
      if (node.val === val) {
        nodeToDelete = node;
      }

      if (node.left) {
        deepestParent = node;
        deepestNode = node.left;
        queue.push(node.left);
      }
      
      if (node.right) {
        deepestParent = node;
        deepestNode = node.right;
        queue.push(node.right);
      }
    }

    if (!nodeToDelete) return false;

    // Replace the node to delete with deepest node's value
    nodeToDelete.val = deepestNode.val;

    // Remove the deepest node
    if (deepestParent) {
      if (deepestParent.left === deepestNode) {
        deepestParent.left = null;
      } else {
        deepestParent.right = null;
      }
    }

    return true;
  }

  // ============ UTILITY METHODS ============

  height(node = this.root) {
    if (!node) return -1;
    return 1 + Math.max(this.height(node.left), this.height(node.right));
  }

  size(node = this.root) {
    if (!node) return 0;
    return 1 + this.size(node.left) + this.size(node.right);
  }

  // Check if tree is balanced
  isBalanced(node = this.root) {
    if (!node) return true;
    
    const leftHeight = this.height(node.left);
    const rightHeight = this.height(node.right);
    
    return Math.abs(leftHeight - rightHeight) <= 1 && 
           this.isBalanced(node.left) && 
           this.isBalanced(node.right);
  }

  // Print tree structure
  printTree(node = this.root, prefix = "", isLast = true) {
    if (!node) return;

    console.log(prefix + (isLast ? "└── " : "├── ") + node.val);

    const children = [node.left, node.right].filter(Boolean);
    children.forEach((child, index) => {
      const isLastChild = index === children.length - 1;
      this.printTree(child, prefix + (isLast ? "    " : "│   "), isLastChild);
    });
  }

  // Create tree from array (level order)
  static fromArray(arr) {
    if (!arr.length) return new BinaryTree();
    
    const tree = new BinaryTree();
    tree.root = new TreeNode(arr[0]);
    const queue = [tree.root];
    let i = 1;

    while (queue.length > 0 && i < arr.length) {
      const node = queue.shift();
      
      if (i < arr.length && arr[i] !== null) {
        node.left = new TreeNode(arr[i]);
        queue.push(node.left);
      }
      i++;
      
      if (i < arr.length && arr[i] !== null) {
        node.right = new TreeNode(arr[i]);
        queue.push(node.right);
      }
      i++;
    }

    return tree;
  }
}

module.exports = { BinaryTree, TreeNode };