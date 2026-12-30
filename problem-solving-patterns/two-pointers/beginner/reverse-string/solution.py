def reverse_string(s):
    """
    Reverses a string in-place using the two-pointer technique.
    
    Args:
        s (List[str]): Array of characters to reverse
        
    Returns:
        None: Modifies the array in-place
    """
    # Initialize two pointers
    left = 0              # Start from the beginning
    right = len(s) - 1    # Start from the end
    
    # Continue swapping until pointers meet in the middle
    while left < right:
        # Swap characters at left and right positions
        s[left], s[right] = s[right], s[left]
        
        # Move pointers toward the center
        left += 1
        right -= 1
    
    # No return needed - array is modified in-place


# Example usage:
s1 = ["h", "e", "l", "l", "o"]
reverse_string(s1)
print(s1)  # ["o", "l", "l", "e", "h"]

s2 = ["H", "a", "n", "n", "a", "h"]
reverse_string(s2)
print(s2)  # ["h", "a", "n", "n", "a", "H"]
