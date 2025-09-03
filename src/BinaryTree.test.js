const { BinaryTree, TreeNode } = require("./BinaryTree");

describe("BinaryTree", () => {
  let tree;

  beforeEach(() => {
    // Create a test tree:
    //       1
    //      / \
    //     2   3
    //    / \
    //   4   5
    tree = new BinaryTree();
    tree.root = new TreeNode(1);
    tree.root.left = new TreeNode(2);
    tree.root.right = new TreeNode(3);
    tree.root.left.left = new TreeNode(4);
    tree.root.left.right = new TreeNode(5);
  });

  describe("Traversal Methods", () => {
    test("inorder traversal - recursive", () => {
      expect(tree.inorderRecursive()).toEqual([4, 2, 5, 1, 3]);
    });

    test("inorder traversal - iterative", () => {
      expect(tree.inorderIterative()).toEqual([4, 2, 5, 1, 3]);
    });

    test("preorder traversal - recursive", () => {
      expect(tree.preorderRecursive()).toEqual([1, 2, 4, 5, 3]);
    });

    test("preorder traversal - iterative", () => {
      expect(tree.preorderIterative()).toEqual([1, 2, 4, 5, 3]);
    });

    test("postorder traversal - recursive", () => {
      expect(tree.postorderRecursive()).toEqual([4, 5, 2, 3, 1]);
    });

    test("postorder traversal - iterative", () => {
      expect(tree.postorderIterative()).toEqual([4, 5, 2, 3, 1]);
    });

    test("level order traversal", () => {
      expect(tree.levelOrder()).toEqual([1, 2, 3, 4, 5]);
    });

    test("level order by levels", () => {
      expect(tree.levelOrderByLevels()).toEqual([[1], [2, 3], [4, 5]]);
    });
  });

  describe("Search Methods", () => {
    test("search recursive - found", () => {
      const node = tree.searchRecursive(5);
      expect(node).toBeTruthy();
      expect(node.val).toBe(5);
    });

    test("search recursive - not found", () => {
      expect(tree.searchRecursive(99)).toBeNull();
    });

    test("search iterative - found", () => {
      const node = tree.searchIterative(3);
      expect(node).toBeTruthy();
      expect(node.val).toBe(3);
    });

    test("search iterative - not found", () => {
      expect(tree.searchIterative(99)).toBeNull();
    });
  });

  describe("Insert and Delete", () => {
    test("insert nodes", () => {
      const newTree = new BinaryTree();
      newTree.insert(1);
      newTree.insert(2);
      newTree.insert(3);

      expect(newTree.levelOrder()).toEqual([1, 2, 3]);
    });

    test("delete node", () => {
      expect(tree.delete(5)).toBe(true);
      expect(tree.searchRecursive(5)).toBeNull();
    });

    test("delete non-existent node", () => {
      expect(tree.delete(99)).toBe(false);
    });
  });

  describe("Utility Methods", () => {
    test("height calculation", () => {
      expect(tree.height()).toBe(2);
    });

    test("size calculation", () => {
      expect(tree.size()).toBe(5);
    });

    test("is balanced", () => {
      expect(tree.isBalanced()).toBe(true);
    });

    test("create from array", () => {
      const arrayTree = BinaryTree.fromArray([1, 2, 3, 4, 5]);
      expect(arrayTree.levelOrder()).toEqual([1, 2, 3, 4, 5]);
    });
  });

  describe("Empty Tree", () => {
    test("empty tree traversals", () => {
      const emptyTree = new BinaryTree();
      expect(emptyTree.inorderRecursive()).toEqual([]);
      expect(emptyTree.preorderRecursive()).toEqual([]);
      expect(emptyTree.postorderRecursive()).toEqual([]);
      expect(emptyTree.levelOrder()).toEqual([]);
    });
  });
});
