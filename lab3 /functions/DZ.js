function canGetArray(arr1, arr2) {
    if (arr1.length !== arr2.length) {
      return false;
    }

    const counts = new Map();

    for (const item of arr1) {
      counts.set(item, (counts.get(item) || 0) + 1);
    }

    for (const item of arr2) {
      if (!counts.has(item)) {
        return false;
      }

      const nextCount = counts.get(item) - 1;

      if (nextCount === 0) {
        counts.delete(item);
      } else {
        counts.set(item, nextCount);
      }
    }

    return counts.size === 0;
}



console.log(canGetArray([1, 2, 3, 8, -2], [2, 3, 8, 1, -2])); // true
console.log(canGetArray([1, 2, 2], [2, 1, 2])); // true
console.log(canGetArray([1, 2, 3], [1, 2, 2])); // false
console.log(canGetArray([1, 2], [1, 2, 3])); // false
