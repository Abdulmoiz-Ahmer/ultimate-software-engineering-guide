def contains_duplicate(nums):
    """
    Checks if an array contains any duplicate elements.
    
    Args:
        nums (List[int]): The input array of integers
        
    Returns:
        bool: True if any value appears at least twice, False otherwise
    """
    # Create a set to track elements we've already seen
    seen = set()
    
    # Iterate through each number in the array
    for num in nums:
        # Check if we've already encountered this number
        if num in seen:
            return True  # Duplicate found, return immediately
        
        # Add the current number to our set of seen numbers
        seen.add(num)
    
    # No duplicates found after checking all elements
    return False
