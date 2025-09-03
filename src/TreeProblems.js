const { TreeNode } = require('./BinaryTree');

// ============ COMMON INTERVIEW PROBLEMS ============

class TreeProblems {
  
  // 1. Maximum Depth of Binary Tree
  static maxDepth(root) {
    if (!root) return 0;
    return 1 + Math.max(this.maxDepth(root.left), this.maxDepth(root.right));
  }

  // 2. Same Tree - Check if two trees are identical
  static isSameTree(p, q) {
    if (!p && !q) return true;
    if (!p || !q) return false;
    if (p.val !== q.val) return false;
    
    return this.isSameTree(p.left, q.left) && this.isSameTree(p.right, q.right);
  }

  // 3. Invert Binary Tree
  static invertTree(root) {
    if (!root) return null;
    
    // Swap children
    [root.left, root.right] = [root.right, root.left];
    
    // Recursively invert subtrees
    this.invertTree(root.left);
    this.invertTree(root.right);
    
    return root;
  }

  // 4. Symmetric Tree - Check if tree is mirror of itself
  static isSymmetric(root) {
    if (!root) return true;
    
    function isMirror(left, right) {
      if (!left && !right) return true;
      if (!left || !right) return false;
      
      return left.val === right.val && 
             isMirror(left.left, right.right) && 
             isMirror(left.right, right.left);
    }
    
    return isMirror(root.left, root.right);
  }

  // 5. Path Sum - Check if there's a root-to-leaf path with given sum
  static hasPathSum(root, targetSum) {
    if (!root) return false;
    
    // If leaf node, check if remaining sum equals node value
    if (!root.left && !root.right) {
      return targetSum === root.val;
    }
    
    const remainingSum = targetSum - root.val;
    return this.hasPathSum(root.left, remainingSum) || 
           this.hasPathSum(root.right, remainingSum);
  }

  // 6. All Root-to-Leaf Paths with Target Sum
  static pathSumII(root, targetSum) {
    const result = [];
    
    function dfs(node, currentSum, path) {
      if (!node) return;
      
      path.push(node.val);
      currentSum += node.val;
      
      // If leaf and sum matches
      if (!node.left && !node.right && currentSum === targetSum) {
        result.push([...path]);
      }
      
      // Continue DFS
      dfs(node.left, currentSum, path);
      dfs(node.right, currentSum, path);
      
      // Backtrack
      path.pop();
    }
    
    dfs(root, 0, []);
    return result;
  }

  // 7. Lowest Common Ancestor (BST)
  static lowestCommonAncestorBST(root, p, q) {
    if (!root) return null;
    
    // If both nodes are in left subtree
    if (p.val < root.val && q.val < root.val) {
      return this.lowestCommonAncestorBST(root.left, p, q);
    }
    
    // If both nodes are in right subtree
    if (p.val > root.val && q.val > root.val) {
      return this.lowestCommonAncestorBST(root.right, p, q);
    }
    
    // If one node is in left and other in right, or one is root
    return root;
  }

  // 8. Lowest Common Ancestor (Binary Tree)
  static lowestCommonAncestor(root, p, q) {
    if (!root || root === p || root === q) return root;
    
    const left = this.lowestCommonAncestor(root.left, p, q);
    const right = this.lowestCommonAncestor(root.right, p, q);
    
    if (left && right) return root; // p and q found in different subtrees
    return left || right; // p and q found in same subtree
  }

  // 9. Diameter of Binary Tree
  static diameterOfBinaryTree(root) {
    let maxDiameter = 0;
    
    function height(node) {
      if (!node) return 0;
      
      const leftHeight = height(node.left);
      const rightHeight = height(node.right);
      
      // Update diameter (longest path through this node)
      maxDiameter = Math.max(maxDiameter, leftHeight + rightHeight);
      
      return 1 + Math.max(leftHeight, rightHeight);
    }
    
    height(root);
    return maxDiameter;
  }

  // 10. Flatten Binary Tree to Linked List
  static flatten(root) {
    if (!root) return;
    
    this.flatten(root.left);
    this.flatten(root.right);
    
    const rightSubtree = root.right;
    
    // Move left subtree to right
    root.right = root.left;
    root.left = null;
    
    // Find the rightmost node of the moved subtree
    let current = root;
    while (current.right) {
      current = current.right;
    }
    
    // Attach original right subtree
    current.right = rightSubtree;
  }

  // 11. Binary Tree Right Side View
  static rightSideView(root) {
    if (!root) return [];
    
    const result = [];
    const queue = [root];
    
    while (queue.length > 0) {
      const levelSize = queue.length;
      
      for (let i = 0; i < levelSize; i++) {
        const node = queue.shift();
        
        // Add rightmost node of each level
        if (i === levelSize - 1) {
          result.push(node.val);
        }
        
        if (node.left) queue.push(node.left);
        if (node.right) queue.push(node.right);
      }
    }
    
    return result;
  }

  // 12. Count Good Nodes (nodes where all ancestors are smaller)
  static goodNodes(root) {
    function dfs(node, maxSoFar) {
      if (!node) return 0;
      
      let count = 0;
      if (node.val >= maxSoFar) {
        count = 1;
        maxSoFar = node.val;
      }
      
      count += dfs(node.left, maxSoFar);
      count += dfs(node.right, maxSoFar);
      
      return count;
    }
    
    return dfs(root, -Infinity);
  }

  // 13. Validate Binary Search Tree
  static isValidBST(root) {
    function validate(node, min, max) {
      if (!node) return true;
      
      if (node.val <= min || node.val >= max) return false;
      
      return validate(node.left, min, node.val) && 
             validate(node.right, node.val, max);
    }
    
    return validate(root, -Infinity, Infinity);
  }

  // 14. Kth Smallest Element in BST
  static kthSmallest(root, k) {
    let count = 0;
    let result = null;
    
    function inorder(node) {
      if (!node || result !== null) return;
      
      inorder(node.left);
      
      count++;
      if (count === k) {
        result = node.val;
        return;
      }
      
      inorder(node.right);
    }
    
    inorder(root);
    return result;
  }

  // 15. Binary Tree Zigzag Level Order Traversal
  static zigzagLevelOrder(root) {
    if (!root) return [];
    
    const result = [];
    const queue = [root];
    let leftToRight = true;
    
    while (queue.length > 0) {
      const levelSize = queue.length;
      const currentLevel = [];
      
      for (let i = 0; i < levelSize; i++) {
        const node = queue.shift();
        
        if (leftToRight) {
          currentLevel.push(node.val);
        } else {
          currentLevel.unshift(node.val);
        }
        
        if (node.left) queue.push(node.left);
        if (node.right) queue.push(node.right);
      }
      
      result.push(currentLevel);
      leftToRight = !leftToRight;
    }
    
    return result;
  }

  // 16. Construct Binary Tree from Preorder and Inorder
  static buildTree(preorder, inorder) {
    if (!preorder.length || !inorder.length) return null;
    
    const root = new TreeNode(preorder[0]);
    const mid = inorder.indexOf(preorder[0]);
    
    root.left = this.buildTree(
      preorder.slice(1, mid + 1),
      inorder.slice(0, mid)
    );
    
    root.right = this.buildTree(
      preorder.slice(mid + 1),
      inorder.slice(mid + 1)
    );
    
    return root;
  }

  // 17. Serialize and Deserialize Binary Tree
  static serialize(root) {
    const result = [];
    
    function preorder(node) {
      if (!node) {
        result.push('null');
        return;
      }
      
      result.push(node.val.toString());
      preorder(node.left);
      preorder(node.right);
    }
    
    preorder(root);
    return result.join(',');
  }

  static deserialize(data) {
    const values = data.split(',');
    let index = 0;
    
    function buildTree() {
      if (index >= values.length || values[index] === 'null') {
        index++;
        return null;
      }
      
      const node = new TreeNode(parseInt(values[index++]));
      node.left = buildTree();
      node.right = buildTree();
      
      return node;
    }
    
    return buildTree();
  }

  // 18. Binary Tree Maximum Path Sum
  static maxPathSum(root) {
    let maxSum = -Infinity;
    
    function maxPathDown(node) {
      if (!node) return 0;
      
      const leftMax = Math.max(0, maxPathDown(node.left));
      const rightMax = Math.max(0, maxPathDown(node.right));
      
      // Update global maximum with path through current node
      maxSum = Math.max(maxSum, node.val + leftMax + rightMax);
      
      // Return maximum path down from current node
      return node.val + Math.max(leftMax, rightMax);
    }
    
    maxPathDown(root);
    return maxSum;
  }

  // 19. Subtree of Another Tree
  static isSubtree(root, subRoot) {
    if (!root) return false;
    
    if (this.isSameTree(root, subRoot)) return true;
    
    return this.isSubtree(root.left, subRoot) || this.isSubtree(root.right, subRoot);
  }

  // 20. Binary Tree Level Order Traversal II (bottom-up)
  static levelOrderBottom(root) {
    if (!root) return [];
    
    const result = [];
    const queue = [root];
    
    while (queue.length > 0) {
      const levelSize = queue.length;
      const currentLevel = [];
      
      for (let i = 0; i < levelSize; i++) {
        const node = queue.shift();
        currentLevel.push(node.val);
        
        if (node.left) queue.push(node.left);
        if (node.right) queue.push(node.right);
      }
      
      result.unshift(currentLevel); // Add to beginning
    }
    
    return result;
  }
}

module.exports = { TreeProblems };