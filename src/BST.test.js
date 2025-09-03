const { BST } = require("./BST");

describe("BST (Binary Search Tree)", () => {
  let bst;

  beforeEach(() => {
    bst = new BST();
    // Insert values: 5, 3, 7, 2, 4, 6, 8
    [5, 3, 7, 2, 4, 6, 8].forEach((val) => bst.insertRecursive(val));
  });

  describe("Insert Methods", () => {
    test("insert recursive", () => {
      const newBst = new BST();
      newBst.insertRecursive(5);
      newBst.insertRecursive(3);
      newBst.insertRecursive(7);

      expect(newBst.getSortedValues()).toEqual([3, 5, 7]);
    });

    test("insert iterative", () => {
      const newBst = new BST();
      newBst.insertIterative(5);
      newBst.insertIterative(3);
      newBst.insertIterative(7);

      expect(newBst.getSortedValues()).toEqual([3, 5, 7]);
    });

    test("no duplicate insertion", () => {
      bst.insertRecursive(5); // Try to insert duplicate
      expect(bst.getSortedValues()).toEqual([2, 3, 4, 5, 6, 7, 8]);
    });
  });

  describe("Search Methods", () => {
    test("search recursive - found", () => {
      const node = bst.searchRecursive(4);
      expect(node).toBeTruthy();
      expect(node.val).toBe(4);
    });

    test("search recursive - not found", () => {
      expect(bst.searchRecursive(99)).toBeNull();
    });

    test("search iterative - found", () => {
      const node = bst.searchIterative(6);
      expect(node).toBeTruthy();
      expect(node.val).toBe(6);
    });

    test("search iterative - not found", () => {
      expect(bst.searchIterative(99)).toBeNull();
    });
  });

  describe("Delete Methods", () => {
    test("delete leaf node", () => {
      bst.delete(2);
      expect(bst.getSortedValues()).toEqual([3, 4, 5, 6, 7, 8]);
    });

    test("delete node with one child", () => {
      bst.delete(6);
      expect(bst.getSortedValues()).toEqual([2, 3, 4, 5, 7, 8]);
    });

    test("delete node with two children", () => {
      bst.delete(3);
      expect(bst.getSortedValues()).toEqual([2, 4, 5, 6, 7, 8]);
    });

    test("delete root node", () => {
      bst.delete(5);
      expect(bst.getSortedValues()).toEqual([2, 3, 4, 6, 7, 8]);
    });
  });

  describe("Utility Methods", () => {
    test("find min", () => {
      expect(bst.findMin().val).toBe(2);
    });

    test("find max", () => {
      expect(bst.findMax().val).toBe(8);
    });

    test("find predecessor", () => {
      expect(bst.findPredecessor(5).val).toBe(4);
      expect(bst.findPredecessor(2)).toBeNull();
    });

    test("find successor", () => {
      expect(bst.findSuccessor(5).val).toBe(6);
      expect(bst.findSuccessor(8)).toBeNull();
    });

    test("is valid BST", () => {
      expect(bst.isValidBST()).toBe(true);
    });

    test("create from sorted array", () => {
      const sortedBst = BST.fromSortedArray([1, 2, 3, 4, 5, 6, 7]);
      expect(sortedBst.getSortedValues()).toEqual([1, 2, 3, 4, 5, 6, 7]);
      expect(sortedBst.isValidBST()).toBe(true);
    });
  });

  describe("Edge Cases", () => {
    test("empty BST operations", () => {
      const emptyBst = new BST();
      expect(emptyBst.findMin()).toBeNull();
      expect(emptyBst.findMax()).toBeNull();
      expect(emptyBst.searchRecursive(5)).toBeNull();
      expect(emptyBst.getSortedValues()).toEqual([]);
    });

    test("single node BST", () => {
      const singleBst = new BST();
      singleBst.insertRecursive(42);

      expect(singleBst.findMin().val).toBe(42);
      expect(singleBst.findMax().val).toBe(42);
      expect(singleBst.searchRecursive(42).val).toBe(42);

      singleBst.delete(42);
      expect(singleBst.getSortedValues()).toEqual([]);
    });
  });
});
