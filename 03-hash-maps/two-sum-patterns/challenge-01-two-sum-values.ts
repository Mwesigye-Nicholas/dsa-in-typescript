/**
 * challenge:You are given an array of integers nums and an integer target, Instead of returning the indices of the two numbers, return the actual numbers that add up to the target.

You may assume that each input would have exactly one solution, and you may not use the same element twice.

Input:
nums = [2, 7, 11, 15]
target = 9

Output:
[2, 7]

Requirements:
- Use a hash map.
- Return the actual values.
- Maintain O(n) average time complexity.

 */

const returnValue = (nums: number[], target: number):number[] => {

    let myHashMap = new Map<number, undefined>();

    for (let i = 0; i < nums.length; i++){
        let remainingNumber = target - nums[i];

        if (myHashMap.has(remainingNumber)){
            return [remainingNumber, nums[i]];
        }
        myHashMap.set(nums[i], undefined);
    }
    return[];

}
console.log(returnValue([2, 7, 11, 15], 9));