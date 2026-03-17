function sumDistinctElements(set1, set2) {
    let sum = 0;

    // Check elements in Set 1 that are not in Set 2
    for (let i = 0; i < set1.length; i++) {
        let found = false;
        for (let j = 0; j < set2.length; j++) {
            if (set1[i] === set2[j]) {
                found = true;
                break;
            }
        }
        if (!found) {
            sum += set1[i];
        }
    }

    // Check elements in Set 2 that are not in Set 1
    for (let i = 0; i < set2.length; i++) {
        let found = false;
        for (let j = 0; j < set1.length; j++) {
            if (set2[i] === set1[j]) {
                found = true;
                break;
            }
        }
        if (!found) {
            sum += set2[i];
        }
    }

    return sum;
}

// Example usage:
const set1 = [3, 1, 7, 9];
const set2 = [2, 4, 1, 9, 3];
console.log(sumDistinctElements(set1, set2)); // Output: 13