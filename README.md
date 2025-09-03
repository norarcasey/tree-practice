# Tree Practice - Interview Preparation

A comprehensive collection of tree data structures and algorithms for technical interview preparation.

## Setup Instructions

### Prerequisites
- Node.js (version 14 or higher)
- npm (comes with Node.js)

### Getting Started

1. **Navigate to the project directory:**
   ```bash
   cd /Users/nora/src/norarcasey/tree-practice
   ```

2. **Install Jest for testing:**
   ```bash
   npm install
   ```

3. **Run tests:**
   ```bash
   npm test
   ```

4. **Run tests in watch mode (recommended for practice):**
   ```bash
   npm run test:watch
   ```

5. **Get test coverage:**
   ```bash
   npm run test:coverage
   ```

## What's Included

### 1. Binary Tree (`src/BinaryTree.js`)
- **Traversal Methods (Recursive & Iterative):**
  - Inorder traversal
  - Preorder traversal  
  - Postorder traversal
  - Level order traversal
  - Level order by levels

- **Search Methods:**
  - Recursive search
  - Iterative search (BFS)

- **Modification Methods:**
  - Insert (level order)
  - Delete with replacement

- **Utility Methods:**
  - Height calculation
  - Size calculation
  - Balance checking
  - Tree printing
  - Create from array

### 2. Binary Search Tree (`src/BST.js`)
- **Insert Methods:**
  - Recursive insert
  - Iterative insert

- **Search Methods:**
  - Recursive search
  - Iterative search

- **Delete Methods:**
  - Recursive delete (handles all 3 cases)
  - Iterative delete

- **Utility Methods:**
  - Find min/max
  - Find predecessor/successor
  - BST validation
  - Create from sorted array
  - Get sorted values

### 3. Interview Problems (`src/TreeProblems.js`)
20 common tree problems including:
- Maximum depth
- Same tree comparison
- Tree inversion
- Symmetric tree checking
- Path sum problems
- Lowest common ancestor
- Tree diameter
- Tree flattening
- Right side view
- Good nodes counting
- BST validation
- Kth smallest in BST
- Zigzag traversal
- Tree construction from arrays
- Serialization/deserialization
- Maximum path sum
- Subtree checking
- Bottom-up level order

## Practice Tips

### 1. **Start with Basics**
   - Understand tree terminology (root, leaf, height, depth)
   - Practice drawing trees on paper
   - Master the three main traversals

### 2. **Recursion vs Iteration**
   - Practice both approaches for each algorithm
   - Understand space/time trade-offs
   - Know when to use each approach

### 3. **Common Patterns**
   - **DFS with state:** Pass information down recursive calls
   - **Bottom-up:** Return information from recursive calls
   - **Level-order:** Use queues for breadth-first traversal
   - **Two-pointer:** Compare nodes from different parts of tree

### 4. **Key Interview Concepts**
   - **Base cases:** Always handle null nodes
   - **Edge cases:** Single node, empty tree, unbalanced trees
   - **Space complexity:** Recursive calls use stack space
   - **BST properties:** Left < Root < Right

### 5. **Testing Strategy**
   - Test with empty trees
   - Test with single nodes
   - Test with balanced and unbalanced trees
   - Test edge cases and boundary conditions

## Running Specific Tests

```bash
# Run all tests
npm test

# Run specific test file
npm test BinaryTree.test.js

# Run tests with coverage
npm run test:coverage

# Run in watch mode
npm run test:watch
```

## Practice Exercises

1. **Implement each traversal method without looking at the code**
2. **Solve tree problems step by step:**
   - Draw the tree
   - Trace through your algorithm
   - Consider edge cases
   - Optimize if possible

3. **Time yourself on common problems**
4. **Practice explaining your approach out loud**
5. **Implement solutions in different ways (recursive vs iterative)**

## Interview Tips

- **Always clarify the problem:** Ask about tree type, constraints, edge cases
- **Start with brute force:** Get a working solution first
- **Think out loud:** Explain your thought process
- **Consider edge cases:** Empty tree, single node, unbalanced tree
- **Analyze complexity:** Know time and space complexity of your solution
- **Test your code:** Walk through examples step by step

## File Structure

```
tree-practice/
├── package.json
├── README.md
└── src/
    ├── BinaryTree.js          # Basic binary tree implementation
    ├── BinaryTree.test.js     # Tests for binary tree
    ├── BST.js                 # Binary search tree implementation
    ├── TreeProblems.js        # 20 common interview problems
    └── TreeProblems.test.js   # Tests for interview problems
```

## Quick Start Example

```javascript
const { BinaryTree } = require('./src/BinaryTree');
const { BST } = require('./src/BST');

// Create a binary tree
const tree = new BinaryTree();
tree.insert(1);
tree.insert(2);
tree.insert(3);
console.log(tree.levelOrder()); // [1, 2, 3]

// Create a BST
const bst = new BST();
[5, 3, 7, 2, 4, 6, 8].forEach(val => bst.insertRecursive(val));
console.log(bst.getSortedValues()); // [2, 3, 4, 5, 6, 7, 8]
```

## Additional Resources

- Practice on LeetCode tree problems
- Visualize algorithms at VisuAlgo.net
- Draw trees by hand to understand patterns
- Time yourself to build speed

Happy practicing! 🌳