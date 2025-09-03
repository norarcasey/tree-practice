const { TreeNode } = require('./BinaryTree');
const { TreeProblems } = require('./TreeProblems');

describe('TreeProblems', () => {
  
  // Helper function to create a test tree
  function createTestTree() {
    //       3
    //      / \
    //     9   20
    //        /  \
    //       15   7
    const root = new TreeNode(3);
    root.left = new TreeNode(9);
    root.right = new TreeNode(20);
    root.right.left = new TreeNode(15);
    root.right.right = new TreeNode(7);
    return root;
  }

  function createBST() {
    //       5
    //      / \
    //     3   8
    //    / \ / \
    //   2  4 6  9
    const root = new TreeNode(5);
    root.left = new TreeNode(3);
    root.right = new TreeNode(8);
    root.left.left = new TreeNode(2);
    root.left.right = new TreeNode(4);
    root.right.left = new TreeNode(6);
    root.right.right = new TreeNode(9);
    return root;
  }

  describe('Basic Tree Problems', () => {
    test('maxDepth', () => {
      const tree = createTestTree();
      expect(TreeProblems.maxDepth(tree)).toBe(3);
      expect(TreeProblems.maxDepth(null)).toBe(0);
      expect(TreeProblems.maxDepth(new TreeNode(1))).toBe(1);
    });

    test('isSameTree', () => {
      const tree1 = createTestTree();
      const tree2 = createTestTree();
      const tree3 = new TreeNode(1);
      
      expect(TreeProblems.isSameTree(tree1, tree2)).toBe(true);
      expect(TreeProblems.isSameTree(tree1, tree3)).toBe(false);
      expect(TreeProblems.isSameTree(null, null)).toBe(true);
      expect(TreeProblems.isSameTree(tree1, null)).toBe(false);
    });

    test('invertTree', () => {
      const tree = new TreeNode(4);
      tree.left = new TreeNode(2);
      tree.right = new TreeNode(7);
      tree.left.left = new TreeNode(1);
      tree.left.right = new TreeNode(3);
      tree.right.left = new TreeNode(6);
      tree.right.right = new TreeNode(9);

      const inverted = TreeProblems.invertTree(tree);
      
      expect(inverted.val).toBe(4);
      expect(inverted.left.val).toBe(7);
      expect(inverted.right.val).toBe(2);
      expect(inverted.left.left.val).toBe(9);
      expect(inverted.left.right.val).toBe(6);
    });

    test('isSymmetric', () => {
      // Create symmetric tree
      const symmetric = new TreeNode(1);
      symmetric.left = new TreeNode(2);
      symmetric.right = new TreeNode(2);
      symmetric.left.left = new TreeNode(3);
      symmetric.left.right = new TreeNode(4);
      symmetric.right.left = new TreeNode(4);
      symmetric.right.right = new TreeNode(3);

      expect(TreeProblems.isSymmetric(symmetric)).toBe(true);
      expect(TreeProblems.isSymmetric(createTestTree())).toBe(false);
      expect(TreeProblems.isSymmetric(null)).toBe(true);
    });
  });

  describe('Path Sum Problems', () => {
    test('hasPathSum', () => {
      const tree = createTestTree();
      expect(TreeProblems.hasPathSum(tree, 12)).toBe(true); // 3 + 9
      expect(TreeProblems.hasPathSum(tree, 23)).toBe(true); // 3 + 20
      expect(TreeProblems.hasPathSum(tree, 38)).toBe(true); // 3 + 20 + 15
      expect(TreeProblems.hasPathSum(tree, 50)).toBe(false);
      expect(TreeProblems.hasPathSum(null, 0)).toBe(false);
    });

    test('pathSumII', () => {
      const tree = new TreeNode(5);
      tree.left = new TreeNode(4);
      tree.right = new TreeNode(8);
      tree.left.left = new TreeNode(11);
      tree.left.left.left = new TreeNode(7);
      tree.left.left.right = new TreeNode(2);
      tree.right.left = new TreeNode(13);
      tree.right.right = new TreeNode(4);
      tree.right.right.left = new TreeNode(5);
      tree.right.right.right = new TreeNode(1);

      const paths = TreeProblems.pathSumII(tree, 22);
      expect(paths).toContainEqual([5, 4, 11, 2]);
      expect(paths).toContainEqual([5, 8, 4, 5]);
      expect(paths.length).toBe(2);
    });
  });

  describe('BST Problems', () => {
    test('lowestCommonAncestorBST', () => {
      const bst = createBST();
      const node2 = bst.left.left;
      const node4 = bst.left.right;
      const node8 = bst.right;

      const lca = TreeProblems.lowestCommonAncestorBST(bst, node2, node4);
      expect(lca.val).toBe(3);

      const lca2 = TreeProblems.lowestCommonAncestorBST(bst, node2, node8);
      expect(lca2.val).toBe(5);
    });

    test('isValidBST', () => {
      const validBST = createBST();
      expect(TreeProblems.isValidBST(validBST)).toBe(true);

      // Create invalid BST
      const invalidBST = new TreeNode(5);
      invalidBST.left = new TreeNode(1);
      invalidBST.right = new TreeNode(4);
      invalidBST.right.left = new TreeNode(3);
      invalidBST.right.right = new TreeNode(6);

      expect(TreeProblems.isValidBST(invalidBST)).toBe(false);
    });

    test('kthSmallest', () => {
      const bst = createBST();
      expect(TreeProblems.kthSmallest(bst, 1)).toBe(2);
      expect(TreeProblems.kthSmallest(bst, 3)).toBe(4);
      expect(TreeProblems.kthSmallest(bst, 7)).toBe(9);
    });
  });

  describe('Tree Structure Problems', () => {
    test('diameterOfBinaryTree', () => {
      const tree = new TreeNode(1);
      tree.left = new TreeNode(2);
      tree.right = new TreeNode(3);
      tree.left.left = new TreeNode(4);
      tree.left.right = new TreeNode(5);

      expect(TreeProblems.diameterOfBinaryTree(tree)).toBe(3); // 4-2-5-1-3
    });

    test('rightSideView', () => {
      const tree = createTestTree();
      expect(TreeProblems.rightSideView(tree)).toEqual([3, 20, 7]);

      const singleNode = new TreeNode(1);
      expect(TreeProblems.rightSideView(singleNode)).toEqual([1]);

      expect(TreeProblems.rightSideView(null)).toEqual([]);
    });

    test('goodNodes', () => {
      const tree = new TreeNode(3);
      tree.left = new TreeNode(1);
      tree.right = new TreeNode(4);
      tree.left.left = new TreeNode(3);
      tree.right.left = new TreeNode(1);
      tree.right.right = new TreeNode(5);

      expect(TreeProblems.goodNodes(tree)).toBe(4); // 3, 4, 3, 5
    });
  });

  describe('Advanced Problems', () => {
    test('zigzagLevelOrder', () => {
      const tree = createTestTree();
      const expected = [[3], [20, 9], [15, 7]];
      expect(TreeProblems.zigzagLevelOrder(tree)).toEqual(expected);
    });

    test('buildTree from preorder and inorder', () => {
      const preorder = [3, 9, 20, 15, 7];
      const inorder = [9, 3, 15, 20, 7];
      
      const tree = TreeProblems.buildTree(preorder, inorder);
      
      expect(tree.val).toBe(3);
      expect(tree.left.val).toBe(9);
      expect(tree.right.val).toBe(20);
      expect(tree.right.left.val).toBe(15);
      expect(tree.right.right.val).toBe(7);
    });

    test('serialize and deserialize', () => {
      const tree = createTestTree();
      const serialized = TreeProblems.serialize(tree);
      const deserialized = TreeProblems.deserialize(serialized);
      
      expect(TreeProblems.isSameTree(tree, deserialized)).toBe(true);
    });

    test('maxPathSum', () => {
      // Tree: [1,2,3]
      const tree1 = new TreeNode(1);
      tree1.left = new TreeNode(2);
      tree1.right = new TreeNode(3);
      expect(TreeProblems.maxPathSum(tree1)).toBe(6);

      // Tree: [-10,9,20,null,null,15,7]
      const tree2 = new TreeNode(-10);
      tree2.left = new TreeNode(9);
      tree2.right = new TreeNode(20);
      tree2.right.left = new TreeNode(15);
      tree2.right.right = new TreeNode(7);
      expect(TreeProblems.maxPathSum(tree2)).toBe(42); // 15 + 20 + 7
    });

    test('isSubtree', () => {
      const mainTree = createTestTree();
      
      const subTree = new TreeNode(20);
      subTree.left = new TreeNode(15);
      subTree.right = new TreeNode(7);
      
      expect(TreeProblems.isSubtree(mainTree, subTree)).toBe(true);
      
      const notSubTree = new TreeNode(20);
      notSubTree.left = new TreeNode(15);
      
      expect(TreeProblems.isSubtree(mainTree, notSubTree)).toBe(false);
    });

    test('levelOrderBottom', () => {
      const tree = createTestTree();
      const expected = [[15, 7], [9, 20], [3]];
      expect(TreeProblems.levelOrderBottom(tree)).toEqual(expected);
    });
  });

  describe('Edge Cases', () => {
    test('empty tree handling', () => {
      expect(TreeProblems.maxDepth(null)).toBe(0);
      expect(TreeProblems.hasPathSum(null, 0)).toBe(false);
      expect(TreeProblems.rightSideView(null)).toEqual([]);
      expect(TreeProblems.zigzagLevelOrder(null)).toEqual([]);
      expect(TreeProblems.levelOrderBottom(null)).toEqual([]);
    });

    test('single node tree', () => {
      const single = new TreeNode(5);
      expect(TreeProblems.maxDepth(single)).toBe(1);
      expect(TreeProblems.hasPathSum(single, 5)).toBe(true);
      expect(TreeProblems.rightSideView(single)).toEqual([5]);
      expect(TreeProblems.isValidBST(single)).toBe(true);
      expect(TreeProblems.goodNodes(single)).toBe(1);
    });
  });
});