def sorted_squares(nums):
    """
    Returns the squares of a sorted array in non-decreasing order using two pointers.
    
    Args:
        nums (List[int]): Sorted array in non-decreasing order
        
    Returns:
        List[int]: Array of squares sorted in non-decreasing order
    """
    # Initialize two pointers at both ends
    left = 0
    right = len(nums) - 1
    
    # Index to fill the result array from right to left
    index = len(nums) - 1
    
    # Pre-allocate result array
    results = [0] * len(nums)
    
    # Compare squares from both ends, place larger one at the end
    while left <= right:
        lsquare = nums[left] ** 2
        rsquare = nums[right] ** 2
        
        if lsquare > rsquare:
            # Left square is larger, place it at current index
            results[index] = lsquare
            index -= 1
            left += 1
        else:
            # Right square is larger or equal, place it at current index
            results[index] = rsquare
            index -= 1
            right -= 1
    
    return results


# Example usage:
print(sorted_squares([-4, -1, 0, 3, 10]))
# Output: [0, 1, 9, 16, 100]

print(sorted_squares([-7, -3, 2, 3, 11]))
# Output: [4, 9, 9, 49, 121]

print(sorted_squares([-5, -3, -2, -1]))
# Output: [1, 4, 9, 25]
